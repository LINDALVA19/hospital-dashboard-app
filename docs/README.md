# 📊 Plataforma CH em Números — Complexo Hospitalar da UPE (Back-end & Front-end)

Este é o repositório principal do projeto de extensão **"Plataforma para Gestão, Visualização e Transparência de Indicadores Hospitalares"**, baseado no relatório oficial **"CH em Números"** do Complexo Hospitalar da UPE (CISAM, HUOC e PROCAPE)[span_0](start_span)[span_0](end_span)[span_1](start_span)[span_1](end_span).

O projeto é dividido em uma **API REST (back-end)** construída com **Node.js**, **TypeScript** e **Express**[span_2](start_span)[span_2](end_span)[span_3](start_span)[span_3](end_span) e um **aplicativo mobile (front-end)** construído com **React Native**, **Expo** e **TypeScript**[span_4](start_span)[span_4](end_span)[span_5](start_span)[span_5](end_span)[span_6](start_span)[span_6](end_span) para visualização interativa dos indicadores.

## 🛠️ Pré-requisitos

Para rodar o back-end e o front-end localmente, você precisará ter instalado:
*   [Node.js](https://nodejs.org/)[span_7](start_span)[span_7](end_span)
*   [Git](https://git-scm.com/) (Opcional, para clonar o repositório)
*   [Expo Go](https://expo.dev/go) instalado no celular (Android ou iOS) **ou** emulador Android / navegador web (para o front-end)[span_8](start_span)[span_8](end_span)
*   VS Code (Recomendado)

## 🚀 Como rodar o projeto localmente

### 1. Back-end (API na porta `3333`)

1. Abra o terminal do seu VS Code[span_9](start_span)[span_9](end_span).
2. Navegue até a pasta do back-end (`backend-ch-em-numeros`)[span_10](start_span)[span_10](end_span).
3. Instale todas as dependências necessárias:
   ```bash
   npm install

 * Inicie o servidor em modo de desenvolvimento:
   npm run dev

   (Scripts disponíveis no package.json do back-end: npm run dev e npm test).
 * Se tudo der certo, o servidor iniciará na porta 3333 exibindo:
   * Servidor rodando com sucesso em http://localhost:3333
   * Teste o resumo em: http://localhost:3333/api/indicadores/resumo
2. Front-end (App Mobile com Expo)
> Importante: Antes de iniciar o front-end, certifique-se de que o servidor do back-end esteja rodando na porta 3333.
> 
 * Abra um terminal no seu VS Code.
 * Navegue até a pasta do projeto front-end.
 * Instale todas as dependências necessárias:
   npm install

 * Inicie o servidor de desenvolvimento do Expo:
   npx expo start -c

   (Scripts disponíveis no package.json do front-end: npm start, npm run android, npm run ios e npm run web).
 * Escolha como visualizar o aplicativo:
   * Celular físico: abra o Expo Go e escaneie o QR Code exibido no terminal.
   * Emulador Android: pressione a no terminal (ou rode npm run android).
   * Navegador (Web): pressione w no terminal (ou rode npm run web).
🔗 Endpoints da API (http://localhost:3333/api)
O back-end roda na porta 3333 (com cors() e express.json() habilitados, além da rota raiz GET / que retorna "API do CH em Números está funcionando!") e expõe as seguintes rotas sob /api:
 * Resumo Geral:
   * GET /api/indicadores/resumo
   * Retorna: resumoGeral (ano, unidade, leitos, internamentos, procedimentosAmbulatoriais e cirurgias).
 * Taxa de Ocupação:
   * GET /api/indicadores/ocupacao (suporta filtro opcional via query string ?unidade=)
   * GET /api/indicadores/ocupacao/:unidade (retorna uma unidade específica ou 404 com { erro: 'Unidade não encontrada' })
   * Retorna: taxaOcupacao (unidade e taxa).
 * Comparativo de Internamentos:
   * GET /api/indicadores/comparativo
   * Retorna: comparativoInternamentos (unidade, ano2023 e ano2024).
 * Transplantes:
   * GET /api/indicadores/transplantes
   * Retorna: transplantes (unidade, orgao, ano e quantidade).
💻 Integração e Testes de Conexão
Testando no Navegador ou Emulador (PC)
 * Back-end no navegador: acesse http://localhost:3333/ ou http://localhost:3333/api/indicadores/resumo.
 * Front-end: em src/services/api.ts, o HOST é definido automaticamente como 10.0.2.2 no Android e localhost nas demais plataformas, montando API_BASE_URL como http://${HOST}:3333/api.
Testando no Celular Físico (Importante!)
Ao rodar o app em um celular físico na mesma rede Wi-Fi, o localhost aponta para o próprio aparelho e não para o computador.
 * Descubra o seu IP local no terminal:
   * Windows: ipconfig (procure por "Endereço IPv4", ex.: 192.168.0.15)
   * Mac/Linux: ifconfig ou ip a
 * Em src/services/api.ts, substitua o uso do localhost pelo IPv4 da sua máquina na API_BASE_URL (ex.: http://192.168.0.15:3333/api).
Caso a requisição à API falhe, o aplicativo utiliza FALLBACK_DATA automaticamente e exibe "Modo Offline (Cache)" no cabeçalho (quando online, exibe "API Conectada (3333)").
>
✨ Funcionalidades do Aplicativo (DashboardScreen)
 * Filtros de Consulta: Filtragem por unidade (TODOS / Consolidado CH/UPE, CISAM, HUOC, PROCAPE), categoria (TODAS, Infraestrutura, Assistencial, Cirurgico), período (2024 / Ano 2024, 2024-S1 / 1° Sem (Proj.), 2024-S2 / 2° Sem (Proj.), aplicando fator 0.5 nos períodos semestrais) e botão Resetar.
 * Grade de KPIs: Exibição de Leitos Operacionais, Internações Hospitalares, Procedimentos Ambulatoriais e Internações Cirúrgicas.
 * Gráficos de Barras: Comparativo de internamentos (2023 vs. 2024) por unidade e taxa de ocupação hospitalar (%).
 * Unidades do Complexo Hospitalar da UPE: Cards com informações de CISAM, HUOC e PROCAPE e atalho para filtrar por unidade.
 * Detalhamento dos Indicadores: Lista com busca textual por nome, categoria, unidade ou observação, além de atualização por pull-to-refresh.
 * Notícias e Rodapé: Cards informativos (Anuário 2025, Pós-Graduação, Saúde Pública) e rodapé institucional.
>
📂 Estrutura dos Arquivos
Back-end
 * package.json: Dependências (cors, express) e scripts (dev, test) do back-end.
 * tsconfig.json: Configuração do TypeScript (ES2020, commonjs, ./src -> ./dist, strict: true).
 * src/server.ts: Inicializa o Express na porta 3333, configura middlewares e registra as rotas em /api.
 * src/routes/routes.ts: Define as rotas da API de indicadores.
 * src/controllers/IndicadorController.ts: Implementa getResumo, getTaxaOcupacao, getTaxaOcupacaoPorUnidade, getComparativo e getTransplantes.
 * src/database/dadosMockados.ts: Contém os conjuntos resumoGeral, taxaOcupacao, comparativoInternamentos e transplantes.
>
Front-end
 * index.ts: Ponto de entrada configurado no package.json.
 * App.tsx: Componente raiz que renderiza DashboardScreen.
 * app.json: Configurações do Expo.
 * package.json: Dependências (expo, expo-status-bar, react, react-native, typescript) e scripts (start, android, ios, web).
 * tsconfig.json: Configuração do TypeScript estendendo expo/tsconfig.base.
 * src/screens/DashboardScreen.tsx: Tela principal com filtros, KPIs, gráficos, unidades, detalhamento, notícias e rodapé.
 * src/services/api.ts: Configuração de API_BASE_URL, FALLBACK_DATA e funções fetchResumo, fetchTaxaOcupacao, fetchComparativo e fetchTransplantes.
 * src/themes/colors.ts: Paleta de cores utilizada na interface.
 * src/types/indicadores.ts: Interfaces e tipos (ResumoGeralItem, TaxaOcupacaoItem, ComparativoInternamentoItem, TransplanteItem, UnidadeFiltro, CategoriaFiltro, PeriodoFiltro).

