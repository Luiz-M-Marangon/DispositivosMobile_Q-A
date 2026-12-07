# Tarefa
Crie um chatbot que chame a rota AI da API (não use orval).

# Requisitos Técnicos
- Use Vercel AI SDK. Exemplo:
  <código de exemplo com useChat>
- Armazene o estado de abertura do chat na URL e também uma mensagem inicial que será enviada automaticamente. Use a biblioteca nuqs para isso.
  Exemplo: /?chatOpen=true&initialMessage=Como fazer supino
- Abra o chatbot ao clicar no botão central da barra de navegação (ícone sparkles).
- Abra o chatbot ao clicar no botão de interrogação (?) de cada exercício. Crie um componente ExerciseCard (app/workout-plans/[id]/days/[dayId]/_components/exercise-card.tsx) e renderize-o no exercises.map. A mensagem inicial passada via URL deve ser "Como executar o exercício X corretamente?".
- Use a biblioteca streamdown para formatar as mensagens do chatbot.
- Ao abrir o chatbot e não haver nenhuma mensagem, exiba as mensagens sugeridas (ex.: "Monte meu plano de treino") conforme o Figma https://www.figma.com/design/E55wd1PnHiOaxgHtTsClZQ/FIT.AI-Luiz?node-id=3606-936&t=PFbXWXHKB6UcaZD6-4.
- Seja 100% fiel ao Figma https://www.figma.com/design/E55wd1PnHiOaxgHtTsClZQ/FIT.AI-Luiz?node-id=3606-1090&t=PFbXWXHKB6UcaZD6-4.
