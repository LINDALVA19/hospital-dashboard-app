# 📱 App Mobile - CH em Números (Front-end)

Este é o aplicativo mobile (front-end) do projeto de extensão **"Plataforma para Gestão, Visualização e Transparência de Indicadores Hospitalares"**, desenvolvido para apresentar de forma acessível e interativa os indicadores oficiais do relatório **"CH em Números"** do Complexo Hospitalar da UPE (CISAM, HUOC e PROCAPE).

A aplicação foi construída utilizando **React Native**, **Expo** e **TypeScript**, consumindo os dados servidos pela API REST do back-end.

## 🛠️ Pré-requisitos

Para rodar este projeto no seu computador, você precisará ter instalado:
- [Node.js](https://nodejs.org/) (Versão LTS 18 ou superior)
- [Git](https://git-scm.com/) (Opcional, para clonar o repositório)
- [Expo Go](https://expo.dev/go) instalado no celular (Android ou iOS) **ou** emulador Android / navegador web
- VS Code (Recomendado)

## 🚀 Como rodar o projeto localmente

> **Importante:** Antes de iniciar o front-end, certifique-se de que o servidor do **back-end** esteja rodando na porta `3333`.

1. Abra o terminal do seu VS Code.
2. Navegue até a pasta do front-end:
   ```bash
   cd docs/Front-end

```

3. Instale todas as dependências (bibliotecas) necessárias:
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



## 🔗 Conexão com o Back-end (API)

O aplicativo consome os endpoints da API configurada na porta `3333` (`http://localhost:3333/api`):

* **Resumo Geral (KPIs):** `GET /api/indicadores/resumo`
* **Taxa de Ocupação:** `GET /api/indicadores/ocupacao` (com suporte a filtro por `?unidade=`)
* **Comparativo 2023 vs. 2024:** `GET /api/indicadores/comparativo`
* **Transplantes:** `GET /api/indicadores/transplantes`

### Configurando o IP para testar no Celular Físico (Importante!)

No emulador Android (`10.0.2.2`) e no navegador (`localhost`), a conexão funciona automaticamente. Porém, ao rodar via **Expo Go em um celular físico**, o `localhost` aponta para o próprio aparelho e não para o computador.

1. Garanta que o celular e o computador estejam na **mesma rede Wi-Fi**.
2. Descubra o IP local da sua máquina no terminal:
* Windows: `ipconfig` (procure por **Endereço IPv4**, ex.: `192.168.1.15`)
* Mac/Linux: `ifconfig` ou `ip a`


3. Abra o arquivo `src/services/api.ts` e atualize a constante `API_BASE_URL` com o IPv4 da sua máquina:
```ts
export const API_BASE_URL = "[http://192.168.1.15:3333/api](http://192.168.1.15:3333/api)";

```



*(Nota: Caso a API esteja offline durante testes visuais, o aplicativo utiliza automaticamente dados em cache local e exibe o indicador **"Modo Offline (Cache)"** no cabeçalho).*

## ✨ Funcionalidades Disponíveis

* **Indicador de Status da API:** sinaliza em tempo real se os dados estão sendo carregados da API (`API Conectada (:3333)`) ou do cache local.
* **Filtros Dinâmicos:** filtragem por **Unidade** (`Consolidado CH/UPE`, `CISAM`, `HUOC`, `PROCAPE`), **Categoria** (`Todas`, `Infraestrutura`, `Assistencial`, `Cirurgico`) e **Período** (`Ano 2024` e projeções semestrais).
* **Cards de KPIs:** exibição consolidada de Leitos Operacionais, Internações Hospitalares, Procedimentos Ambulatoriais e Internações Cirúrgicas.
* **Gráficos Comparativos:** visualização proporcional de internamentos (2023 vs. 2024) e taxa de ocupação hospitalar por unidade.
* **Detalhamento e Busca Textual:** listagem completa dos indicadores com campo de pesquisa por palavra-chave e pull-to-refresh (puxar para atualizar).
* **Unidades e Comunicados:** cartões informativos das três unidades hospitalares e notícias institucionais do anuário.

## 📂 Estrutura de Pastas

```text
docs/Front-end/
├── App.tsx                         # Ponto de entrada do aplicativo
├── app.json                        # Configurações e manifesto do Expo
├── package.json                    # Dependências e scripts do projeto
└── src/
    ├── screens/
    │   └── DashboardScreen.tsx     # Tela principal com filtros, KPIs, gráficos e listas
    ├── services/
    │   └── api.ts                  # Configuração da URL base, requisições HTTP e fallback
    ├── themes/
    │   └── colors.ts               # Paleta de cores institucional (identidade visual clínica)
    └── types/
        └── indicadores.ts          # Interfaces e tipagens TypeScript dos dados da API

```