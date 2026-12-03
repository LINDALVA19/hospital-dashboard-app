# 📱 App Mobile - CH em Números (Front-end)

Este é o aplicativo mobile (front-end) do projeto de extensão **"Plataforma para Gestão, Visualização e Transparência de Indicadores Hospitalares"**, baseado no relatório oficial **"CH em Números"** do Complexo Hospitalar da UPE (CISAM, HUOC e PROCAPE)[span_18](start_span)[span_18](end_span)[span_19](start_span)[span_19](end_span).

O aplicativo foi construído utilizando **React Native**, **Expo** e **TypeScript**, e atualmente consome os dados servidos pela API do back-end para exibir os indicadores no aplicativo[span_20](start_span)[span_20](end_span)[span_21](start_span)[span_21](end_span)[span_22](start_span)[span_22](end_span).

## 🛠️ Pré-requisitos

Para rodar este projeto no seu computador, você precisará ter instalado:
*   [Node.js](https://nodejs.org/)[span_23](start_span)[span_23](end_span)
*   [Git](https://git-scm.com/) (Opcional, para clonar o repositório)
*   [Expo Go](https://expo.dev/go) instalado no celular (Android ou iOS) **ou** emulador Android / navegador web[span_24](start_span)[span_24](end_span)
*   VS Code (Recomendado)

## 🚀 Como rodar o projeto localmente

1. Abra o terminal do seu VS Code.
2. Navegue até a pasta do projeto front-end.
3. Instale todas as dependências (bibliotecas) necessárias:
   ```bash
   npm install

 * Inicie o servidor de desenvolvimento do Expo:
   npx expo start -c

   (Scripts disponíveis no package.json: npm start, npm run android, npm run ios e npm run web).
 * Se tudo der certo, as opções de execução aparecerão no terminal:
   * Celular físico: abra o Expo Go e escaneie o QR Code exibido no terminal.
   * Emulador Android: pressione a no terminal (ou rode npm run android).
   * Navegador (Web): pressione w no terminal (ou rode npm run web).
🔗 Endpoints da API Consumidos
O aplicativo está configurado para consumir a API na porta 3333 (http://${HOST}:3333/api):
 * Resumo Geral:
   * GET /api/indicadores/resumo
   * Retorna: Ano, unidade, leitos, internamentos, procedimentos ambulatoriais e cirurgias.
 * Taxa de Ocupação:
   * GET /api/indicadores/ocupacao (com suporte a ?unidade= quando diferente de TODOS)
   * Retorna: Unidade e taxa de ocupação hospitalar.
 * Comparativo de Internamentos:
   * GET /api/indicadores/comparativo
   * Retorna: Unidade e quantidades de ano2023 e ano2024.
 * Transplantes:
   * GET /api/indicadores/transplantes
   * Retorna: Unidade, órgão, ano e quantidade.
💻 Como o Front-end consome esta API
Testando no Emulador Android ou Navegador (PC)
Em src/services/api.ts, o HOST é definido automaticamente como 10.0.2.2 no Android e localhost nas demais plataformas, apontando para a porta 3333.
Testando no Celular Físico (Importante!)
Se o aplicativo estiver rodando em um dispositivo físico na mesma rede Wi-Fi, o localhost aponta para o próprio celular e não para o computador.
 * Descubra o seu IP local no terminal:
   * Windows: ipconfig (procure por "Endereço IPv4", ex.: 192.168.0.15)
   * Mac/Linux: ifconfig ou ip a
 * Em src/services/api.ts, substitua o uso do localhost pelo IPv4 da sua máquina na API_BASE_URL (ex.: http://192.168.0.15:3333/api).
Caso a requisição à API falhe, o aplicativo utiliza FALLBACK_DATA automaticamente e exibe "Modo Offline (Cache)" no cabeçalho (quando online, exibe "API Conectada (3333)").
>
✨ Funcionalidades do DashboardScreen
 * Filtros de Consulta: Filtragem por unidade (TODOS / Consolidado CH/UPE, CISAM, HUOC, PROCAPE), categoria (TODAS, Infraestrutura, Assistencial, Cirurgico), período (2024 / Ano 2024, 2024-S1 / 1° Sem (Proj.), 2024-S2 / 2° Sem (Proj.), aplicando fator 0.5 nos períodos semestrais) e botão Resetar.
 * Grade de KPIs: Exibição de Leitos Operacionais, Internações Hospitalares, Procedimentos Ambulatoriais e Internações Cirúrgicas.
 * Gráficos de Barras: Comparativo de internamentos (2023 vs. 2024) por unidade e taxa de ocupação hospitalar (%).
 * Unidades do Complexo Hospitalar da UPE: Cards com informações de CISAM, HUOC e PROCAPE e atalho para filtrar por unidade.
 * Detalhamento dos Indicadores: Lista com busca textual por nome, categoria, unidade ou observação, além de atualização por pull-to-refresh.
 * Notícias e Rodapé: Cards informativos (Anuário 2025, Pós-Graduação, Saúde Pública) e rodapé institucional.
>
📂 Estrutura de Pastas
 * index.ts: Ponto de entrada configurado no package.json.
 * App.tsx: Componente raiz que renderiza DashboardScreen.
 * app.json: Configurações do Expo.
 * package.json: Dependências e scripts do projeto.
 * tsconfig.json: Configuração do TypeScript estendendo expo/tsconfig.base.
 * src/screens/DashboardScreen.tsx: Tela principal com filtros, KPIs, gráficos, unidades, detalhamento, notícias e rodapé.
 * src/services/api.ts: Configuração de API_BASE_URL, FALLBACK_DATA e funções fetchResumo, fetchTaxaOcupacao, fetchComparativo e fetchTransplantes.
 * src/themes/colors.ts: Paleta de cores utilizada na interface.
 * src/types/indicadores.ts: Interfaces e tipos (ResumoGeralItem, TaxaOcupacaoItem, ComparativoInternamentoItem, TransplanteItem, UnidadeFiltro, CategoriaFiltro, PeriodoFiltro).

