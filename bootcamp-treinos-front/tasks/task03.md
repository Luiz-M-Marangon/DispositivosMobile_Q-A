# Tarefa
Crie a tela que está em https://www.figma.com/design/E55wd1PnHiOaxgHtTsClZQ/FIT.AI-Luiz?node-id=3606-680&t=PFbXWXHKB6UcaZD6-4. Seja 100% FIEL AO FIGMA.

# Requisitos Técnicos
- Crie a tela em app/workout-plans/[id]/days/[dayId]/page.tsx (rota dinâmica).
- O usuário deve ser redirecionado para ela ao clicar no componente WorkoutDayCard.
- Recupere os dados necessários com a função getWorkoutDay (app/_lib/api/fetch-generated/index.ts).
- Caso o usuário já tenha alguma sessão de treino para o dia (veja o objeto sessions retornado pela API), exiba o botão "Marcar como concluído" <link Figma do botão>.
- Caso ele não tenha uma sessão iniciada, exiba o botão "Iniciar treino" <link Figma>. Esse botão deve chamar a função startWorkoutSession.
- Após chamar startWorkoutSession, chame revalidatePath do Next para recarregar a página.
- Caso o dia tenha uma sessão concluída, exiba um botão ghost no lugar de iniciar treino, com o texto "Concluído".
- Ao clicar no botão de interrogação (?) nos exercícios do dia, não faça nada por enquanto.
- O botão de voltar na top bar deve voltar para a página anterior.
- O botão com ícone de calendário na bottom nav deve estar ativo nessa página e, ao clicá-lo, devemos ir para a página do plano de treino (busque o plano ativo chamando getHomeData na bottom nav também).
- A página NÃO deve ser um client component. Transforme em client component apenas os componentes necessários dentro dela.
