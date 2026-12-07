# Tarefa
Crie a tela que está em https://www.figma.com/design/E55wd1PnHiOaxgHtTsClZQ/FIT.AI-Luiz?node-id=3606-212&t=PFbXWXHKB6UcaZD6-4 e https://www.figma.com/design/E55wd1PnHiOaxgHtTsClZQ/FIT.AI-Luiz?node-id=3606-410&t=PFbXWXHKB6UcaZD6-4. SEJA 100% FIEL AO FIGMA.

# Requisitos Técnicos
- Os dados necessários são retornados pela função getStats.
- Para referência de como exibir os dias de consistência, veja a página inicial (consistency tracker).
- Caso o workoutStreak seja zero, exibir a sequência na cor cinza; senão, na cor de destaque (vermelho/primary).
- conclusionRate é um decimal entre 0 e 1 (multiplique por 100 para exibir em %).
- O heatmap de consistência deve exibir os últimos três meses (calcule from/to e passe para getStats).
- O heatmap não diferencia visualmente datas futuras de datas passadas (trate isso).
