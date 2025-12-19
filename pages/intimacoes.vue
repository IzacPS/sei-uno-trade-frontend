<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
    <h3 class="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-6">Intimações Eletrônicas</h3>

    <div class="space-y-4">
      <!-- Intimação Urgente -->
      <div class="border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 p-4 rounded-r-lg">
        <div class="flex justify-between items-start mb-2">
          <div>
            <h4 class="font-semibold text-gray-800 dark:text-gray-100">Intimação Urgente</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">Processo 12345.678/2024-10 - IBAMA</p>
          </div>
          <span class="text-xs text-red-600 dark:text-red-400 font-semibold">PRAZO: 3 DIAS</span>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300 my-3">
          Apresentar complementação de documentação técnica referente ao estudo de impacto ambiental...
        </p>
        <div class="flex gap-2">
          <button class="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition inline-flex items-center gap-2">
            <UIcon name="i-lucide-reply" class="w-4 h-4" />
            Responder
          </button>
          <button class="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition inline-flex items-center gap-2">
            <UIcon name="i-lucide-eye" class="w-4 h-4" />
            Ver completa
          </button>
        </div>
      </div>

      <!-- Ciência de Despacho -->
      <div class="border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-r-lg">
        <div class="flex justify-between items-start mb-2">
          <div>
            <h4 class="font-semibold text-gray-800 dark:text-gray-100">Ciência de Despacho</h4>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">Processo 55555.111/2024-08 - Prefeitura SP</p>
          </div>
          <span class="text-xs text-yellow-600 dark:text-yellow-400 font-semibold">PRAZO: 10 DIAS</span>
        </div>
        <p class="text-sm text-gray-700 dark:text-gray-300 my-3">
          Tomar ciência do despacho que determina a apresentação de documentos complementares...
        </p>
        <div class="flex gap-2">
          <button class="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition inline-flex items-center gap-2">
            <UIcon name="i-lucide-check" class="w-4 h-4" />
            Dar Ciência
          </button>
          <button class="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition inline-flex items-center gap-2">
            <UIcon name="i-lucide-eye" class="w-4 h-4" />
            Ver completa
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
