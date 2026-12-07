# Tarefa
Crie a tela que está em https://www.figma.com/design/E55wd1PnHiOaxgHtTsClZQ/FIT.AI-Luiz?node-id=3606-1053&t=PFbXWXHKB6UcaZD6-4. Seja 100% fiel ao Figma.

# Requisitos Técnicos
- Caso o usuário não tenha dados de treino e/ou plano de treino ativo, leve-o para essa nova página. Ela deve estar em /onboarding.
- Ela deve renderizar o chat.tsx (componente Chat).
- Para recuperar essas informações, use as funções getHomeData e getUserTrainData (app/_lib/api/fetch-generated/index.ts).
- Faça essa verificação em TODAS as páginas (o usuário pode acessar qualquer rota diretamente).
- Coloque um botão "Acessar FIT.AI" na top bar, que leva o usuário para a página inicial.
- A mensagem inicial enviada ao chat deve ser "Quero começar a melhorar minha saúde".
