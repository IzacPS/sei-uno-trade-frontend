# 🚀 Quick Start - ConectaSEI Nuxt

## Instalação Rápida

```bash
# 1. Entre no diretório
cd frontend-nuxt

# 2. Instale as dependências
npm install

# 3. Execute o servidor de desenvolvimento
npm run dev
```

Acesse: **http://localhost:3000**

## 📱 O que você verá

### Dashboard (/)
- 4 cards de estatísticas
- Lista de processos recentes
- Próximos prazos
- Assistente IA
- Timeline de atividades

### Navegação Lateral

Clique nos itens da sidebar para navegar:

1. **Dashboard** - Visão geral
2. **Meus Processos** (badge: 8) - Lista completa com filtros
3. **Intimações** (badge: 3 + 🔴) - Alertas urgentes
4. **Peticionar** - Formulário de peticionamento
5. **Documentos** - Em desenvolvimento
6. **Órgãos Conectados** (badge: 5) - Grid de órgãos
7. **Relatórios** - Gráficos e analytics
8. **Configurações** - Notificações e plano

## 🔍 Funcionalidades Interativas

### 1. Clique em um Processo
Clique em qualquer processo para abrir o **modal de detalhes** com:
- Status e prazos
- Timeline de andamentos
- Documentos do processo
- Botões de ação

### 2. Use os Filtros
Na página **Processos**:
- Filtre por status (Ativos, Com intimação, Concluídos)
- Filtre por órgão (IBAMA, INPI, etc)
- Busque por número de processo

### 3. Cards Interativos
- **Stats Cards** - Hover para animação
- **Process Cards** - Urgentes têm borda vermelha
- **Timeline** - Cores diferentes por tipo de evento

## 🎨 Dark Mode

O sistema detecta automaticamente o tema do seu sistema operacional.

Para forçar um tema (temporário):
```javascript
// No console do browser:
document.documentElement.classList.add('dark')    // Dark
document.documentElement.classList.remove('dark')  // Light
```

## 📊 Dados de Exemplo

O sistema usa **dados mockados** para demonstração:

- **8 processos** de exemplo
- **3 intimações** pendentes
- **5 órgãos** conectados
- **Timeline** de atividades

Todos os dados estão em: [composables/useMockData.ts](composables/useMockData.ts)

## 🔌 Conectar ao Backend Real

Quando o backend estiver pronto:

### 1. Configure a URL da API

```bash
# Crie um arquivo .env
cp .env.example .env

# Edite a URL
NUXT_PUBLIC_API_BASE=https://sua-api.com/api
```

### 2. Substitua Mock Data

Exemplo na página de processos:

```typescript
// ANTES (mock)
const { mockData } = useMockData()
const processes = ref(mockData.processes)

// DEPOIS (API real)
const { api } = useApi()
const { data: processes } = await useAsyncData('processes',
  () => api.getProcesses()
)
```

## 🛠️ Comandos Úteis

```bash
# Desenvolvimento (hot reload)
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Gerar site estático
npm run generate
```

## 📁 Estrutura de Arquivos

```
frontend-nuxt/
├── pages/              ← Adicione novas páginas aqui
├── components/         ← Adicione componentes aqui
├── composables/        ← Adicione lógica reutilizável
├── assets/css/         ← Estilos globais
└── layouts/            ← Templates de layout
```

## 🎯 Próximos Passos

1. ✅ **Explore todas as páginas** (8 no total)
2. ✅ **Teste os filtros** em Processos
3. ✅ **Abra o modal** clicando em um processo
4. ✅ **Navegue pelos relatórios**
5. 🔜 **Conecte ao backend** quando estiver pronto

## ❓ Problemas Comuns

### Porta 3000 ocupada?

```bash
# Use outra porta
PORT=3001 npm run dev
```

### Erro ao instalar dependências?

```bash
# Limpe cache e reinstale
rm -rf node_modules .nuxt
npm install
```

### Hot reload não funciona?

```bash
# Reinicie o servidor
# Ctrl+C e depois:
npm run dev
```

## 📚 Documentação

- [README.md](README.md) - Documentação completa
- [Nuxt Docs](https://nuxt.com/docs) - Framework
- [NuxtUI Docs](https://ui.nuxt.com) - Componentes

---

**Divirta-se explorando! 🎉**
