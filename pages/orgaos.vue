<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
    <h3 class="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-6">Órgãos Conectados</h3>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <!-- IBAMA -->
      <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition">
        <div class="flex items-center justify-between mb-3">
          <div class="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
            <UIcon name="i-lucide-leaf" class="text-green-600 dark:text-green-400 w-6 h-6" />
          </div>
          <span class="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
            <UIcon name="i-lucide-check-circle" class="w-3 h-3" />
            Conectado
          </span>
        </div>
        <h4 class="font-semibold text-gray-800 dark:text-gray-100">IBAMA</h4>
        <p class="text-xs text-gray-600 dark:text-gray-400 mt-1">Instituto Brasileiro do Meio Ambiente</p>
        <p class="text-xs text-gray-500 dark:text-gray-500 mt-2">Última sincronização: há 10 minutos</p>
      </div>

      <!-- INPI -->
      <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition">
        <div class="flex items-center justify-between mb-3">
          <div class="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
            <UIcon name="i-lucide-shield-check" class="text-blue-600 dark:text-blue-400 w-6 h-6" />
          </div>
          <span class="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
            <UIcon name="i-lucide-check-circle" class="w-3 h-3" />
            Conectado
          </span>
        </div>
        <h4 class="font-semibold text-gray-800 dark:text-gray-100">INPI</h4>
        <p class="text-xs text-gray-600 dark:text-gray-400 mt-1">Instituto Nacional da Propriedade Industrial</p>
        <p class="text-xs text-gray-500 dark:text-gray-500 mt-2">Última sincronização: há 30 minutos</p>
      </div>

      <!-- Receita Federal -->
      <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition">
        <div class="flex items-center justify-between mb-3">
          <div class="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center">
            <UIcon name="i-lucide-wallet" class="text-yellow-600 dark:text-yellow-400 w-6 h-6" />
          </div>
          <span class="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
            <UIcon name="i-lucide-check-circle" class="w-3 h-3" />
            Conectado
          </span>
        </div>
        <h4 class="font-semibold text-gray-800 dark:text-gray-100">Receita Federal</h4>
        <p class="text-xs text-gray-600 dark:text-gray-400 mt-1">Ministério da Fazenda</p>
        <p class="text-xs text-gray-500 dark:text-gray-500 mt-2">Última sincronização: há 1 hora</p>
      </div>

      <!-- Prefeitura SP -->
      <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition">
        <div class="flex items-center justify-between mb-3">
          <div class="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
            <UIcon name="i-lucide-building" class="text-purple-600 dark:text-purple-400 w-6 h-6" />
          </div>
          <span class="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
            <UIcon name="i-lucide-check-circle" class="w-3 h-3" />
            Conectado
          </span>
        </div>
        <h4 class="font-semibold text-gray-800 dark:text-gray-100">Prefeitura de São Paulo</h4>
        <p class="text-xs text-gray-600 dark:text-gray-400 mt-1">Governo Municipal</p>
        <p class="text-xs text-gray-500 dark:text-gray-500 mt-2">Última sincronização: há 2 horas</p>
      </div>

      <!-- Governo SP -->
      <div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition">
        <div class="flex items-center justify-between mb-3">
          <div class="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
            <UIcon name="i-lucide-landmark" class="text-red-600 dark:text-red-400 w-6 h-6" />
          </div>
          <span class="text-xs text-green-600 dark:text-green-400 font-semibold flex items-center gap-1">
            <UIcon name="i-lucide-check-circle" class="w-3 h-3" />
            Conectado
          </span>
        </div>
        <h4 class="font-semibold text-gray-800 dark:text-gray-100">Governo do Estado de SP</h4>
        <p class="text-xs text-gray-600 dark:text-gray-400 mt-1">Governo Estadual</p>
        <p class="text-xs text-gray-500 dark:text-gray-500 mt-2">Última sincronização: há 3 horas</p>
      </div>

      <!-- Adicionar Novo -->
      <div class="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 flex flex-col items-center justify-center hover:border-blue-400 dark:hover:border-blue-500 transition cursor-pointer">
        <UIcon name="i-lucide-plus-circle" class="w-8 h-8 text-gray-400 dark:text-gray-500 mb-2" />
        <p class="text-sm font-medium text-gray-600 dark:text-gray-400">Conectar novo órgão</p>
      </div>
    </div>
  </div>
</template>
