# ConectaSEI - Frontend Nuxt 4

Interface web moderna para gestão inteligente de processos administrativos do SEI (Sistema Eletrônico de Informações).

> **Versão Atual:** Nuxt 4.2.2 + NuxtUI 4.2.1 (Dezembro 2025)
> **Migrado de:** index.html (protótipo HTML/JS vanilla) → Nuxt 4 + Vue 3 + TypeScript

---

## 🚀 Stack Tecnológico (Dezembro 2025)

- **Nuxt 4.2.2** - Full-stack framework Vue (lançado jul/2025)
- **NuxtUI 4.2.1** - 110+ componentes gratuitos (lançado set/2025)
- **Vue 3.5.25** - Progressive JavaScript framework (dez/2025)
- **TypeScript 5.9.3** - Type safety (out/2025)
- **Tailwind CSS v4** - Utility-first CSS (5× mais rápido)
- **Lucide Icons 1.2.81** - Ícones modernos via NuxtUI (dez/2025)

---

## 📦 Instalação

```bash
npm install
```

## 🔧 Desenvolvimento

```bash
npm run dev
```

Acesse: **http://localhost:3000**

## 🏗️ Build para Produção

```bash
npm run build
```

## 📊 Geração Estática (SSG)

```bash
npm run generate
```

Gera site estático em `.output/public/`

---

## 📱 Funcionalidades Implementadas

### ✅ 8 Páginas Completas

| Rota | Descrição | Features |
|------|-----------|----------|
| `/` | **Dashboard** | Stats cards, processos recentes, prazos, timeline, assistente IA |
| `/processos` | **Meus Processos** | Lista completa, filtros por status/órgão, busca, badges urgentes |
| `/intimacoes` | **Intimações** | Alertas urgentes, prazos destacados, ações rápidas |
| `/peticionar` | **Peticionamento** | Formulário assistido, upload de docs, sugestões IA |
| `/documentos` | **Documentos** | Repositório centralizado (em desenvolvimento) |
| `/orgaos` | **Órgãos Conectados** | Grid com 5 órgãos + adicionar novo |
| `/relatorios` | **Relatórios** | Gráficos de status e tempo médio por órgão |
| `/configuracoes` | **Configurações** | Notificações, plano atual |

### 🎨 Componentes

- **AppSidebar** - Navegação lateral com badges e notificações
- **AppHeader** - Cabeçalho com busca e título dinâmico
- **StatCard** - Card de estatística reutilizável
- **ProcessModal** - Modal de detalhes do processo com documentos e timeline

### 🔧 Composables

- **useMockData** - Dados mockados para desenvolvimento
- **useApi** - Cliente API com autenticação JWT

---

## 🆕 Novidades Nuxt 4 & NuxtUI 4

### Nuxt 4.2.2
- ✅ **TypeScript DX** aprimorado
- ✅ **Error Handling** robusto
- ✅ **Data Fetching** otimizado
- ✅ **Performance** superior

### NuxtUI 4.2.1
- 🎁 **GRÁTIS TOTAL** - UI Pro agora gratuito
- 📦 **110+ Componentes** (antes eram 55)
- 🎨 **12 Templates** prontos
- 🖼️ **Figma Kit** completo
- ⚡ **Tailwind v4** - Builds 5× mais rápidos

**Leia mais:** [NUXT4_UPGRADE.md](NUXT4_UPGRADE.md)

---

## 📂 Estrutura do Projeto

```
frontend-nuxt/
├── app.vue                    # Root component
├── nuxt.config.ts             # Configuração Nuxt 4
│
├── assets/
│   └── css/
│       └── main.css           # Estilos globais + Tailwind v4
│
├── components/
│   ├── AppSidebar.vue         # Sidebar com navegação
│   ├── AppHeader.vue          # Header dinâmico
│   ├── StatCard.vue           # Card de estatística
│   └── ProcessModal.vue       # Modal de processo
│
├── composables/
│   ├── useMockData.ts         # Mock data
│   └── useApi.ts              # API client
│
├── layouts/
│   └── default.vue            # Layout padrão (sidebar + header)
│
├── pages/
│   ├── index.vue              # Dashboard
│   ├── processos.vue          # Lista de processos
│   ├── intimacoes.vue         # Intimações
│   ├── peticionar.vue         # Peticionamento
│   ├── documentos.vue         # Documentos
│   ├── orgaos.vue             # Órgãos conectados
│   ├── relatorios.vue         # Relatórios
│   └── configuracoes.vue      # Configurações
│
├── package.json
├── README.md
├── QUICK_START.md             # Guia rápido
├── NUXT4_UPGRADE.md           # Detalhes do upgrade
└── MIGRATION_SUMMARY.md       # Resumo da migração HTML→Nuxt
```

---

## 🎯 Features Nuxt 4

- ✅ **File-based Routing** - Rotas automáticas de `/pages`
- ✅ **Auto-imports** - Zero imports de componentes/composables
- ✅ **TypeScript Strict** - Type safety completo
- ✅ **NuxtUI 4** - 110+ componentes gratuitos
- ✅ **Dark Mode** - Suporte nativo a tema escuro
- ✅ **SPA Mode** - Single Page Application
- ✅ **HMR** - Hot Module Replacement ultrarrápido
- ✅ **Tailwind v4** - Builds até 100× mais rápidos

---

## 🔌 Integração com Backend

### Configurar API Base URL

Edite [nuxt.config.ts](nuxt.config.ts#L46-L51):

```typescript
runtimeConfig: {
  public: {
    apiBase: 'https://sua-api.com/api'
  }
}
```

Ou use variável de ambiente:

```bash
NUXT_PUBLIC_API_BASE=https://sua-api.com/api npm run dev
```

### Substituir Mock Data

O projeto usa dados mockados para desenvolvimento. Para conectar ao backend real:

1. **Configure a URL da API** (acima)

2. **Remova Mock Data** nas páginas:
   ```typescript
   // Ao invés de:
   const { mockData } = useMockData()
   const processes = ref(mockData.processes)

   // Use:
   const { api } = useApi()
   const { data: processes } = await useAsyncData('processes', () => api.getProcesses())
   ```

3. **Endpoints disponíveis** no `useApi`:
   - `api.login(email, password)`
   - `api.getProcesses(filters)`
   - `api.getProcessDetail(id)`
   - `api.getProcessDocuments(id)`
   - `api.getDashboardStats()`
   - E mais... (veja [composables/useApi.ts](composables/useApi.ts))

---

## 🎨 Customização de Estilos

### Cores Principais

Cores definidas em [assets/css/main.css](assets/css/main.css):

```css
.gradient-bg {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Status Badges

4 tipos de status com cores automáticas:

- `.status-ativo` - Azul (em análise)
- `.status-intimacao` - Amarelo (intimação)
- `.status-concluido` - Verde (concluído)
- `.status-aguardando` - Roxo (aguardando)

### Dark Mode

Todos os componentes suportam dark mode usando classes Tailwind v4:

```html
<div class="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
```

---

## 📊 Migração do index.html

### O que foi convertido:

| Original (index.html) | Nuxt 4 | Status |
|----------------------|--------|--------|
| Sidebar HTML | `AppSidebar.vue` | ✅ |
| Header HTML | `AppHeader.vue` | ✅ |
| 8 seções inline | 8 páginas em `/pages` | ✅ |
| Modal inline | `ProcessModal.vue` | ✅ |
| `js/app.js` | Composables | ✅ |
| `js/api.js` | `useApi.ts` | ✅ |
| `js/config.js` | `nuxt.config.ts` | ✅ |
| CSS inline | `main.css` + Tailwind v4 | ✅ |
| TailwindCSS CDN | TailwindCSS v4 local | ✅ |
| FontAwesome CDN | Lucide Icons | ✅ |

### Melhorias sobre o original:

- ✅ **Type Safety** - TypeScript completo
- ✅ **Reatividade** - Vue 3 Composition API
- ✅ **Componentização** - Single File Components
- ✅ **Roteamento** - File-based routing automático
- ✅ **Build Process** - Vite 7 + otimizações
- ✅ **Auto-imports** - Zero imports manuais
- ✅ **Dark Mode** - Suporte nativo
- ✅ **Performance** - Tailwind v4 (5× mais rápido)
- ✅ **110+ Components** - NuxtUI 4 gratuito

---

## 🚀 Próximos Passos

### Para Produção:

1. **Implementar Backend** FastAPI + PostgreSQL
2. **Conectar API** - Substituir mock data
3. **Autenticação** - JWT real
4. **WebSocket** - Real-time updates
5. **Deploy** - Vercel/Netlify/Docker

### Features Futuras:

- [ ] Autenticação completa (login/logout)
- [ ] Upload real de documentos
- [ ] Visualizador de PDF
- [ ] Filtros avançados
- [ ] Exportar relatórios (PDF/Excel)
- [ ] Notificações push
- [ ] Paginação
- [ ] Testes (Vitest)

---

## 📚 Documentação

- [Nuxt 4 Docs](https://nuxt.com/docs/4.x)
- [NuxtUI Docs](https://ui.nuxt.com)
- [Vue 3 Docs](https://vuejs.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [NUXT4_UPGRADE.md](NUXT4_UPGRADE.md) - Detalhes do upgrade
- [QUICK_START.md](QUICK_START.md) - Guia rápido
- [MIGRATION_SUMMARY.md](MIGRATION_SUMMARY.md) - Resumo da migração

---

## 🤝 Contribuindo

Este projeto foi convertido do protótipo HTML vanilla para Nuxt 4. Os arquivos originais estão em:

- `../index.html` - Protótipo original
- `../js/` - Scripts originais

---

## 📝 Licença

Privado - Uso interno

---

## 🎉 Versão Atual

**Nuxt:** 4.2.2 (Dezembro 2025)
**NuxtUI:** 4.2.1 (110+ componentes GRÁTIS)
**Vue:** 3.5.25 (Dezembro 2025)
**TypeScript:** 5.9.3 (Outubro 2025)
**Lucide Icons:** 1.2.81 (Dezembro 2025)
**Tailwind:** v4 (5× mais rápido)

**Criado com Nuxt 4** 🚀
