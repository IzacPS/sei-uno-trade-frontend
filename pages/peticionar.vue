<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 max-w-4xl">
    <h3 class="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-6">Peticionamento Assistido</h3>

    <form @submit.prevent="submitPetition" class="space-y-6">
      <!-- Tipo de Peticionamento -->
      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tipo de Peticionamento
        </label>
        <select
          v-model="form.type"
          class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        >
          <option value="">Selecione o tipo...</option>
          <option value="novo">Novo Processo</option>
          <option value="intercorrente">Peticionamento Intercorrente</option>
          <option value="resposta">Resposta a Intimação</option>
        </select>
      </div>

      <!-- Órgão Destinatário -->
      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Órgão Destinatário
        </label>
        <select
          v-model="form.organ"
          class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        >
          <option value="">Selecione o órgão...</option>
          <option value="ibama">IBAMA</option>
          <option value="inpi">INPI</option>
          <option value="receita">Receita Federal</option>
          <option value="prefeitura-sp">Prefeitura de São Paulo</option>
          <option value="governo-sp">Governo do Estado de São Paulo</option>
        </select>
      </div>

      <!-- Assunto -->
      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Assunto
        </label>
        <input
          v-model="form.subject"
          type="text"
          class="w-full border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          placeholder="Ex: Solicitação de Licença Ambiental"
        >
      </div>

      <!-- Documentos -->
      <div>
        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Documentos
        </label>
        <div class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-blue-400 dark:hover:border-blue-500 transition cursor-pointer">
          <UIcon name="i-lucide-cloud-upload" class="w-12 h-12 text-gray-400 dark:text-gray-500 mx-auto mb-3" />
          <p class="text-sm text-gray-600 dark:text-gray-400">Arraste arquivos aqui ou clique para selecionar</p>
          <p class="text-xs text-gray-500 dark:text-gray-500 mt-2">PDF, DOC, DOCX (Máx. 50MB)</p>
        </div>
      </div>

      <!-- Sugestão da IA -->
      <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div class="flex items-start">
          <UIcon name="i-lucide-lightbulb" class="text-blue-600 dark:text-blue-400 mt-1 mr-3 w-5 h-5" />
          <div>
            <p class="text-sm font-semibold text-blue-900 dark:text-blue-300">Sugestão da IA</p>
            <p class="text-sm text-blue-800 dark:text-blue-400 mt-1">
              Para este tipo de petição, recomendamos incluir também: Comprovante de endereço, Certidão negativa de débitos.
            </p>
          </div>
        </div>
      </div>

      <!-- Botões -->
      <div class="flex gap-3">
        <button
          type="submit"
          class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition flex-1 inline-flex items-center justify-center gap-2"
        >
          <UIcon name="i-lucide-send" class="w-4 h-4" />
          Enviar Petição
        </button>
        <button
          type="button"
          class="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition inline-flex items-center gap-2"
        >
          <UIcon name="i-lucide-save" class="w-4 h-4" />
          Salvar Rascunho
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
const form = ref({
  type: '',
  organ: '',
  subject: '',
  documents: []
})

const submitPetition = () => {
  console.log('Submitting petition:', form.value)
  // TODO: Implementar envio da petição
}
</script>
