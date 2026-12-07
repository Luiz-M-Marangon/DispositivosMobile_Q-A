# Tarefa
Crie a tela que está em https://www.figma.com/design/E55wd1PnHiOaxgHtTsClZQ/FIT.AI-Luiz?node-id=3606-2&t=PFbXWXHKB6UcaZD6-4. Seja 100% FIEL AO FIGMA.

# Requisitos Técnicos
- Crie a barra de navegação (bottom nav) <link Figma>. Os demais botões, com exceção da home, não farão nada por enquanto.
- Crie a tela em app/page.tsx.
- Essa tela deve ser um server component (não há interatividade: cliques apenas levam a outras telas).
- Recupere os dados por meio da função getHomeData (app/_lib/api/fetch-generated/index.ts).
- Crie um componente que renderize o dia de treino (workout-day-card) para reutilizá-lo em outros lugares.
- Os quadradinhos com os dias da semana ficam totalmente azuis caso o usuário já tenha completado um treino naquele dia; meio azuis caso apenas tenha iniciado; totalmente brancos caso não tenha iniciado nem completado. Para obter essas informações, chame getHomeData e veja o objeto consistencyByDay.
- Os botões "Ver treinos" e "Ver histórico" não devem fazer nada por enquanto.
- Ao clicar no treino de hoje, não faça nada por enquanto.
