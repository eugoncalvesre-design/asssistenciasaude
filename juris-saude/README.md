# ⚖️ JurisSaúde — Sistema de Análise Jurídica para Negativas de Planos de Saúde

Ferramenta de apoio jurídico com IA para análise de casos de negativas de planos de saúde — TEA/autismo, oncologia, doenças raras e todas as especialidades.

---

## 📁 Estrutura do Projeto

```
juris-saude/
├── backend/          ← Node.js + Express (protege a chave da API)
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/         ← React + Vite (interface do usuário)
    ├── src/
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- Node.js 18+ instalado (baixe em nodejs.org)
- Chave de API Anthropic (obtenha em console.anthropic.com)

### 1. Configurar o Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edite o arquivo `.env` e coloque sua chave:
```
ANTHROPIC_API_KEY=sk-ant-SUA_CHAVE_AQUI
```

Inicie o servidor backend:
```bash
npm run dev
```
✅ Backend rodando em http://localhost:3001

### 2. Configurar o Frontend (outro terminal)

```bash
cd frontend
npm install
npm run dev
```
✅ Site rodando em http://localhost:5173

---

## ☁️ Deploy em Produção (gratuito)

### Backend → Railway ou Render

1. Crie conta em **railway.app** ou **render.com**
2. Importe a pasta `backend/` do GitHub
3. Defina a variável de ambiente: `ANTHROPIC_API_KEY=sk-ant-...`
4. Anote a URL do backend (ex: `https://juris-saude-api.railway.app`)

### Frontend → Vercel

1. Crie conta em **vercel.com**
2. Importe a pasta `frontend/` do GitHub
3. Defina variável: `VITE_API_URL=https://juris-saude-api.railway.app`
4. Em `vite.config.js`, substitua o proxy pela URL de produção

---

## 🔒 Segurança

- A chave da API Anthropic **nunca fica exposta** no frontend
- Toda comunicação com a Anthropic passa pelo backend
- Rate limiting: 20 requisições por minuto por IP
- CORS configurado para aceitar apenas o domínio do frontend

---

## ✨ Funcionalidades

- ✅ Upload real de PDFs e imagens (laudos, negativas, receitas)
- ✅ Leitura e extração de conteúdo dos documentos pela IA
- ✅ 20 categorias de doenças/especialidades
- ✅ Análise de viabilidade jurídica (0–100%)
- ✅ Identificação do tipo de petição e rito
- ✅ Fundamentos legais completos (Lei 12.764/12, CDC, CF/88, ANS...)
- ✅ Jurisprudência aplicável (STJ, STF, TJs)
- ✅ Valor da causa calibrado ao mercado JusBrasil
- ✅ Análise NAT-JUS integrada
- ✅ Esboço da petição (fatos, direito, pedidos)
- ✅ Dados salvos automaticamente no localStorage

---

## ⚠️ Aviso Legal

Este sistema é uma ferramenta de apoio jurídico baseada em IA.
Não substitui a consultoria de um advogado habilitado pela OAB.
