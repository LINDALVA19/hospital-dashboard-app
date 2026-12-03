# 🏥 CH em Números - Plataforma de Indicadores Hospitalares

Este é o repositório do projeto de extensão **"Plataforma para Gestão, Visualização e Transparência de Indicadores Hospitalares"**, baseado no relatório oficial **"CH em Números"** (Anuário 2025, ano-base 2024) do Complexo Hospitalar da UPE (CISAM, HUOC e PROCAPE)[cite: 2, 17].

O projeto é composto por uma **API REST em Node.js, TypeScript e Express** (back-end) e um **aplicativo mobile em React Native, Expo e TypeScript** (front-end) para visualização interativa dos indicadores[cite: 1, 34, 36].

## 🛠️ Pré-requisitos

Para rodar o back-end e o front-end localmente, você precisará ter instalado:
*   [Node.js](https://nodejs.org/) (Versão LTS 18 ou superior)
*   [Git](https://git-scm.com/) (Opcional, para clonar o repositório)
*   [Expo Go](https://expo.dev/go) no celular (Android ou iOS) **ou** emulador Android / navegador web (para o front-end)
*   VS Code (Recomendado)

## 🚀 Como rodar o projeto localmente

### 1. Back-end (API)
1. Abra o terminal do seu VS Code.
2. Navegue até a pasta do back-end:
   ```bash
   cd backend-ch-em-numeros

```

3. Instale todas as dependências necessárias:
```bash
npm install

```


4. Inicie o servidor em modo de desenvolvimento:
```bash
npm run dev

```


5. Se tudo der certo, o terminal exibirá:
`✅ Servidor rodando com sucesso em http://localhost:3333`



### 2. Front-end (App Mobile)

> **Importante:** Antes de iniciar o front-end, certifique-se de que o servidor do **back-end** esteja rodando na porta `3333`.

1. Abra outro terminal do seu VS Code.
2. Navegue até a pasta do front-end:
```bash
cd docs/Front-end

```


3. Instale todas as dependências necessárias:
```bash
npm install

```


4. Inicie o servidor de desenvolvimento do Expo:
```bash
npx expo start -c

```


5. Escolha como visualizar o aplicativo:
* **No celular físico:** abra o app **Expo Go** e escaneie o QR Code exibido no terminal.
* **No navegador (Web):** pressione a tecla `w` no terminal.
* **No emulador Android:** pressione a tecla `a` no terminal.



## 🔗 Endpoints da API (Rotas disponíveis)

O back-end roda na porta `3333` (`http://localhost:3333/api`):

* **Tela Início (Resumo Geral / KPIs):**
* `GET /api/indicadores/resumo`


* *Retorna: Leitos operacionais, internamentos, procedimentos ambulatoriais e cirurgias (ano-base 2024).*




* **Tela de Indicadores (Taxa de Ocupação):**
* `GET /api/indicadores/ocupacao` *(com suporte a filtro via query param `?unidade=`)*


* *Retorna: A taxa de ocupação das unidades CISAM, HUOC e PROCAPE.*




* **Taxa de Ocupação por Unidade (Parâmetro de rota):**
* `GET /api/indicadores/ocupacao/:unidade`


* *Retorna: O indicador de ocupação da unidade informada (ou status `404` caso não encontrada).*




* **Tela Comparar Períodos:**
* `GET /api/indicadores/comparativo`


* *Retorna: Números de internamentos de 2023 e 2024 por unidade.*




* **Transplantes:**
* `GET /api/indicadores/transplantes`


* *Retorna: Dados de transplantes por unidade, órgão, ano e quantidade.*





## 💻 Conexão entre Front-end e Back-end

### Testando no Navegador ou Emulador

* No navegador: acesse diretamente rotas como `http://localhost:3333/api/indicadores/resumo` ou abra o app web do Expo.


* No front-end (`src/services/api.ts`), o `HOST` é definido automaticamente como `10.0.2.2` no Android (`Platform.OS === "android"`) e `localhost` nas demais plataformas.



### Testando no Celular Físico (Importante!)

Ao rodar via **Expo Go em um celular físico**, o `localhost` aponta para o próprio aparelho e não para o computador. O celular precisa acessar o IP local da sua máquina na mesma rede Wi-Fi.

1. Garanta que o celular e o computador estejam na **mesma rede Wi-Fi**.


2. Descubra o seu IP local no terminal:
* Windows: `ipconfig` (procure por "Endereço IPv4", ex: `192.168.1.15` ou `192.168.0.15`)


* Mac/Linux: `ifconfig` ou `ip a`


3. Atualize a `API_BASE_URL` no arquivo `src/services/api.ts` do front-end com o IPv4 da sua máquina na porta `3333`:
```ts
export const API_BASE_URL = "[http://192.168.1.15:3333/api](http://192.168.1.15:3333/api)";

```



> **Modo Offline (Fallback):** Caso a API não responda, o front-end utiliza automaticamente os dados de `FALLBACK_DATA` e exibe o status **"Modo Offline (Cache)"** no cabeçalho.
> 
> 

## ✨ Principais Funcionalidades

* **Status da API em Tempo Real:** Indica se o aplicativo está em `API Conectada (3333)` ou `Modo Offline (Cache)`.


* **Filtros e Busca:** Filtro por unidade (`Consolidado CH/UPE`, `CISAM`, `HUOC`, `PROCAPE`), categoria (`Todas`, `Infraestrutura`, `Assistencial`, `Cirurgico`), período (`2024`, `2024-S1`, `2024-S2`), busca textual e *pull-to-refresh*.


* **Visualização de Indicadores:** Cards de KPIs, gráficos de barras (comparativo 2023 vs. 2024 e taxa de ocupação), detalhamento dos registros, cards das unidades e notícias.



## 📂 Estrutura do Repositório

* `backend-ch-em-numeros/`: API REST em Node.js, TypeScript e Express.


* `src/controllers/IndicadorController.ts`: Lógica das rotas de indicadores.


* `src/database/dadosMockados.ts`: Dados extraídos do relatório "CH em Números".


* `src/routes/routes.ts`: Definição das rotas da API.


* `src/server.ts`: Inicialização do servidor Express na porta `3333`.




* `docs/Front-end/`: Aplicativo mobile em React Native, Expo e TypeScript.


* `App.tsx`: Componente raiz da aplicação.


* `src/screens/DashboardScreen.tsx`: Tela principal com filtros, KPIs, gráficos e listas.


* `src/services/api.ts`: Configuração de `API_BASE_URL`, requisições HTTP e `FALLBACK_DATA`.


* `src/themes/colors.ts`: Paleta de cores do aplicativo.
* `src/types/indicadores.ts`: Interfaces e tipos TypeScript dos indicadores.

