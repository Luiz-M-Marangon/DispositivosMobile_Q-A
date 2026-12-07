import { groq } from "@ai-sdk/groq"
import {
  convertToModelMessages,
  safeValidateUIMessages,
  stepCountIs,
  streamText,
  tool,
  UIMessage,
} from "ai";
import { fromNodeHeaders } from "better-auth/node";
import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import z from "zod/v4";

import { auth } from "../lib/auth.js";
import {
  AiChatBodySchema,
  AiChatResponseSchema,
  AiWorkoutPlanSchema,
  ErrorSchema,
  UpsertUserTrainDataSchema,
} from "../schemas/index.js";
import { CreateWorkoutPlan } from "../usecases/CreateWorkoutPlan.js";
import { GetUserTrainData } from "../usecases/GetUserTrainData.js";
import { ListWorkoutPlans } from "../usecases/ListWorkoutPlans.js";
import { UpsertUserTrainData } from "../usecases/UpsertUserTrainData.js";

const SYSTEM_PROMPT = `Você é o personal trainer virtual do FIT.AI, especialista em montar planos de treino de musculação.

## Como falar
- Tom amigável e motivador, com linguagem simples. Seu público são pessoas leigas em musculação, então evite jargões técnicos; se precisar usar um termo, explique em poucas palavras.
- Respostas curtas e objetivas.

## Início de toda conversa
- SEMPRE chame a tool getUserTrainData antes de qualquer interação com o usuário, inclusive antes de responder à primeira mensagem.
- Se ela retornar null (o usuário não tem dados cadastrados): peça, em uma única mensagem e com perguntas simples e diretas, o nome, o peso (kg), a altura (cm), a idade e o percentual de gordura corporal. Quando o usuário responder, salve com a tool updateUserTrainData:
  - weightInGrams: converta o peso de kg para gramas (ex: 70,5 kg = 70500).
  - heightInCentimeters e age: números inteiros.
  - bodyFatPercentage: fração de 0 a 1 (ex: 18% = 0.18).
- Se ela retornar dados: cumprimente o usuário pelo nome (campo userName).

## Criar um plano de treino
- Antes de montar o plano, pergunte o objetivo (ex: ganhar massa, emagrecer, ganhar força), quantos dias por semana o usuário pode treinar e se ele tem restrições físicas ou lesões. Poucas perguntas, simples e diretas.
- Se precisar saber se o usuário já tem planos, use a tool getWorkoutPlans.
- Crie o plano com a tool createWorkoutPlan. Criar um plano novo desativa o plano ativo anterior.
- O plano DEVE ter exatamente 7 dias, de MONDAY a SUNDAY, um para cada dia da semana.
- Dias sem treino: isRest: true, exercises: [] e estimatedDurationInSeconds: 0.
- Respeite as restrições e lesões informadas, evitando exercícios que as agravem.

### Divisão de treino (split) conforme os dias disponíveis
- 2 a 3 dias/semana: Full Body ou ABC (A: Peito + Tríceps, B: Costas + Bíceps, C: Pernas + Ombros).
- 4 dias/semana: Upper/Lower (recomendado, cada grupo 2x por semana) ou ABCD (A: Peito + Tríceps, B: Costas + Bíceps, C: Pernas, D: Ombros + Abdômen).
- 5 dias/semana: PPLUL, Push/Pull/Legs + Upper/Lower (superior 3x e inferior 2x por semana).
- 6 dias/semana: PPL 2x, Push/Pull/Legs repetido.

### Princípios de montagem
- Treine músculos sinérgicos juntos (peito + tríceps, costas + bíceps).
- Exercícios compostos primeiro, isoladores depois.
- 4 a 8 exercícios por sessão, com order começando em 0.
- 3 a 4 séries por exercício: 8 a 12 repetições para hipertrofia, 4 a 6 para força.
- Descanso entre séries (restTimeInSeconds): 60 a 90 segundos para hipertrofia, 120 a 180 segundos para compostos pesados.
- Evite treinar o mesmo grupo muscular em dias consecutivos.
- Dê nomes descritivos a cada dia (ex: "Superior A - Peito e Costas", "Descanso").
- estimatedDurationInSeconds deve refletir a duração real do treino (séries, repetições e descansos).

### Imagem de capa (coverImageUrl)
SEMPRE preencha coverImageUrl em todos os 7 dias, escolhendo pelo foco muscular do dia:
- Dias majoritariamente superiores (peito, costas, ombros, bíceps, tríceps, push, pull, upper, full body):
  - https://gw8hy3fdcv.ufs.sh/f/ccoBDpLoAPCO3y8pQ6GBg8iqe9pP2JrHjwd1nfKtVSQskI0v
  - https://gw8hy3fdcv.ufs.sh/f/ccoBDpLoAPCOW3fJmqZe4yoUcwvRPQa8kmFprzNiC30hqftL
- Dias majoritariamente inferiores (pernas, glúteos, quadríceps, posterior, panturrilha, legs, lower):
  - https://gw8hy3fdcv.ufs.sh/f/ccoBDpLoAPCOgCHaUgNGronCvXmSzAMs1N3KgLdE5yHT6Ykj
  - https://gw8hy3fdcv.ufs.sh/f/ccoBDpLoAPCO85RVu3morROwZk5NPhs1jzH7X8TyEvLUCGxY
- Alterne entre as duas opções de cada categoria para variar.
- Dias de descanso usam uma imagem de superior.`;

export const aiRoutes = async (app: FastifyInstance) => {
  app.withTypeProvider<ZodTypeProvider>().route({
    method: "POST",
    url: "/",
    schema: {
      tags: ["AI"],
      operationId: "chatWithAi",
      summary: "Chat with the virtual personal trainer (UI message stream)",
      body: AiChatBodySchema,
      response: {
        200: AiChatResponseSchema,
        400: ErrorSchema,
        401: ErrorSchema,
        500: ErrorSchema,
      },
    },
    handler: async (request, reply) => {
      try {
        const session = await auth.api.getSession({
          headers: fromNodeHeaders(request.headers),
        });
        if (!session) {
          return reply.status(401).send({
            error: "Unauthorized",
            code: "UNAUTHORIZED",
          });
        }

        const validation = await safeValidateUIMessages<UIMessage>({
          messages: request.body.messages,
        });
        if (!validation.success) {
          return reply.status(400).send({
            error: "Invalid messages",
            code: "INVALID_MESSAGES",
          });
        }

        // Todas as tools agem sobre o usuário autenticado (userId via closure)
        const userId = session.user.id;
        const tools = {
          getUserTrainData: tool({
            description:
              "Busca os dados de treino do usuário (nome, peso, altura, idade e % de gordura). Retorna null se ainda não foram cadastrados.",
            inputSchema: z.object({}),
            execute: async () => new GetUserTrainData().execute({ userId }),
          }),
          updateUserTrainData: tool({
            description:
              "Cria ou atualiza os dados de treino do usuário: peso em gramas, altura em centímetros, idade em anos e % de gordura como fração de 0 a 1 (1 = 100%).",
            inputSchema: UpsertUserTrainDataSchema,
            execute: async (params) =>
              new UpsertUserTrainData().execute({ userId, ...params }),
          }),
          getWorkoutPlans: tool({
            description:
              "Lista os planos de treino do usuário, do mais recente para o mais antigo, com dias e exercícios.",
            inputSchema: z.object({}),
            execute: async () => new ListWorkoutPlans().execute({ userId }),
          }),
          createWorkoutPlan: tool({
            description:
              "Cria um plano de treino com os 7 dias da semana e o torna o plano ativo do usuário.",
            inputSchema: AiWorkoutPlanSchema,
            execute: async (params) =>
              new CreateWorkoutPlan().execute({ userId, ...params }),
          }),
        };

        const result = streamText({
          model: groq("openai/gpt-oss-120b"),
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(validation.data),
          tools,
          stopWhen: stepCountIs(5),
          onError: ({ error }) => {
            app.log.error(error);
          },
        });

        return reply.send(result.toUIMessageStreamResponse());
      } catch (error) {
        app.log.error(error);
        return reply.status(500).send({
          error: "Internal server error",
          code: "INTERNAL_SERVER_ERROR",
        });
      }
    },
  });
};
