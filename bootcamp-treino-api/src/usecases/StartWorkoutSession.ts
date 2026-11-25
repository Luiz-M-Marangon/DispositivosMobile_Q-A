import dayjs from "dayjs";

import {
  NotFoundError,
  SessionAlreadyStartedError,
  WorkoutPlanNotActiveError,
} from "../errors/index.js";
import { prisma } from "../lib/db.js";

interface InputDto {
  userId: string;
  workoutPlanId: string;
  workoutDayId: string;
}

interface OutputDto {
  userWorkoutSessionId: string;
}

export class StartWorkoutSession {
  async execute(dto: InputDto): Promise<OutputDto> {
    const workoutPlan = await prisma.workoutPlan.findUnique({
      where: { id: dto.workoutPlanId },
    });

    // A posse é checada antes do status para não revelar planos de outro usuário.
    if (!workoutPlan || workoutPlan.userId !== dto.userId) {
      throw new NotFoundError("Workout plan not found");
    }

    if (!workoutPlan.isActive) {
      throw new WorkoutPlanNotActiveError("Workout plan is not active");
    }

    const workoutDay = await prisma.workoutDay.findUnique({
      where: { id: dto.workoutDayId },
    });

    if (!workoutDay || workoutDay.workoutPlanId !== dto.workoutPlanId) {
      throw new NotFoundError("Workout day not found");
    }

    return prisma.$transaction(async (tx) => {
      // Trava a linha do dia para que requisições simultâneas não criem duas sessões em andamento.
      await tx.$executeRaw`SELECT id FROM "WorkoutDay" WHERE id = ${dto.workoutDayId} FOR UPDATE`;

      // Só uma sessão em andamento (completedAt nulo) bloqueia; sessões concluídas não,
      // porque o mesmo dia do plano se repete toda semana.
      const existingSession = await tx.workoutSession.findFirst({
        where: {
          workoutDayId: dto.workoutDayId,
          completedAt: null,
        },
      });

      if (existingSession) {
        throw new SessionAlreadyStartedError(
          "A session for this day has already been started",
        );
      }

      const session = await tx.workoutSession.create({
        data: {
          id: crypto.randomUUID(),
          workoutDayId: dto.workoutDayId,
          startedAt: dayjs().toDate(),
        },
      });

      return { userWorkoutSessionId: session.id };
    });
  }
}
