Aqui está o README.md do Front-end ajustado para seguir exatamente o mesmo padrão visual, tom, estrutura de tópicos, emojis e formatação de blocos de código do README.md do Back-end (incluindo a correção no link markdown dentro do bloco de código API_BASE_URL para não quebrar no GitHub).
Basta clicar no botão de copiar no canto superior direito do bloco abaixo e colar direto no seu repositório:
# 📱 App Mobile - CH em Números (Front-end)

Este é o aplicativo mobile (front-end) do projeto de extensão "Plataforma para Gestão, Visualização e Transparência de Indicadores Hospitalares", baseado no relatório oficial "CH em Números" do Complexo Hospitalar da UPE (CISAM, HUOC e PROCAPE).

O aplicativo foi construído utilizando **React Native**, **Expo** e **TypeScript**, e atualmente consome os dados servidos pela API REST do back-end para exibição interativa dos indicadores.

## 🛠️ Pré-requisitos

Para rodar este projeto no seu computador, você precisará ter instalado:
*   [Node.js](https://nodejs.org/) (Versão LTS 18 ou superior)
*   [Git](https://git-scm.com/) (Opcional, para clonar o repositório)
*   [Expo Go](https://expo.dev/go) instalado no celular (Android ou iOS) **ou** emulador Android / navegador web
*   VS Code (Recomendado)

## 🚀 Como rodar o projeto localmente

> **Importante:** Antes de iniciar o front-end, certifique-se de que o servidor do **back-end** esteja rodando na porta `3333`.

1. Abra o terminal do seu VS Code.
2. Navegue até a pasta do front-end:
   ```bash
   cd docs/Front-end

 * Instale todas as dependências (bibliotecas) necessárias:
   npm install

 * Inicie o servidor de desenvolvimento do Expo:
   npx expo start -c

 * Se tudo der certo, o QR Code e o menu do Expo aparecerão no terminal. Escolha como visualizar o aplicativo:
   * No celular físico: abra o app Expo Go e escaneie o QR Code exibido no terminal.
   * No navegador (Web): pressione a tecla w no terminal.
   * No emulador Android: pressione a tecla a no terminal.
🔗 Endpoints da API Consumidos
O aplicativo está configurado para consumir a API do back-end na porta 3333. As requisições alimentam as telas e gráficos do app:
 * Tela Início (Resumo Geral / KPIs):
   * GET http://localhost:3333/api/indicadores/resumo
   * Retorna: Leitos Operacionais, Internações Hospitalares, Procedimentos Ambulatoriais e Internações Cirúrgicas.
 * Tela de Indicadores (Taxa de Ocupação):
   * GET http://localhost:3333/api/indicadores/ocupacao
   * Retorna: A taxa de ocupação hospitalar por unidade (com suporte a filtro via ?unidade=).
 * Tela Comparar Períodos:
   * GET http://localhost:3333/api/indicadores/comparativo
   * Retorna: Números de internamentos de 2023 e 2024 para visualização proporcional.
 * Indicadores Específicos (Transplantes):
   * GET http://localhost:3333/api/indicadores/transplantes
   * Retorna: Dados consolidados de transplantes realizados no complexo.
💻 Como conectar com o Back-end
Testando no Emulador ou Navegador (PC)
No emulador Android (10.0.2.2) e no navegador web (localhost), a conexão com a API ocorre automaticamente sem necessidade de alterar o código.
Testando no Celular Físico (Importante!)
Se você estiver rodando o aplicativo no celular físico (via Expo Go), o localhost apontará para o próprio aparelho e não para o computador. O celular precisa acessar o IP da sua máquina na rede Wi-Fi.
 * Garanta que o celular e o computador estejam conectados na mesma rede Wi-Fi.
 * Descubra o seu IP local. No terminal do VS Code, digite:
   * Windows: ipconfig (procure por "Endereço IPv4", ex: 192.168.1.15)
   * Mac/Linux: ifconfig ou ip a
 * Abra o arquivo src/services/api.ts e substitua o localhost pelo seu IP na constante API_BASE_URL:
   export const API_BASE_URL = "[http://192.168.1.15:3333/api](http://192.168.1.15:3333/api)";

> Modo Offline (Fallback): Caso a API esteja offline durante testes visuais, o aplicativo utiliza automaticamente os dados em cache local e exibe o indicador "Modo Offline (Cache)" no cabeçalho.
> 
✨ Funcionalidades Disponíveis
 * Indicador de Status da API: Sinaliza em tempo real se os dados estão vindo da API (API Conectada (:3333)) ou do cache local.
 * Filtros Dinâmicos: Filtragem por Unidade (Consolidado CH/UPE, CISAM, HUOC, PROCAPE), Categoria (Todas, Infraestrutura, Assistencial, Cirurgico) e Período (Ano 2024 e projeções semestrais).
 * Cards de KPIs: Exibição consolidada dos principais números assistenciais e de infraestrutura.
 * Gráficos Comparativos: Visualização proporcional de internamentos (2023 vs. 2024) e taxa de ocupação por unidade.
 * Detalhamento e Busca Textual: Listagem completa dos indicadores com campo de pesquisa por palavra-chave e pull-to-refresh (puxar para atualizar).
 * Unidades e Comunicados: Cartões informativos das três unidades hospitalares e notícias institucionais do anuário.
>
📂 Estrutura de Pastas
 * App.tsx: Ponto de entrada principal do aplicativo.
 * app.json: Configurações e manifesto do Expo.
 * src/screens/DashboardScreen.tsx: Tela principal contendo filtros, cards de KPIs, gráficos e listagens.
 * src/services/api.ts: Configuração da URL base (API_BASE_URL), requisições HTTP e fallback offline.
 * src/themes/colors.ts: Paleta de cores institucional (identidade visual clínica).
 * src/types/indicadores.ts: Interfaces e tipagens TypeScript dos dados retornados pela API.