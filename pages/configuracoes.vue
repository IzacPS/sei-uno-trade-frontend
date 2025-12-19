<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
    <h3 class="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-6">Configurações</h3>

    <div class="space-y-6">
      <!-- Notificações -->
      <div>
        <h4 class="font-semibold text-gray-800 dark:text-gray-100 mb-3">Notificações</h4>
        <div class="space-y-3">
          <label class="flex items-center cursor-pointer">
            <input type="checkbox" v-model="settings.emailAlerts" class="w-4 h-4 text-blue-600 rounded">
            <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">Alertas por e-mail</span>
          </label>
          <label class="flex items-center cursor-pointer">
            <input type="checkbox" v-model="settings.pushNotifications" class="w-4 h-4 text-blue-600 rounded">
            <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">Notificações push</span>
          </label>
          <label class="flex items-center cursor-pointer">
            <input type="checkbox" v-model="settings.smsUrgent" class="w-4 h-4 text-blue-600 rounded">
            <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">SMS para prazos urgentes</span>
          </label>
          <label class="flex items-center cursor-pointer">
            <input type="checkbox" v-model="settings.whatsapp" class="w-4 h-4 text-blue-600 rounded">
            <span class="ml-3 text-sm text-gray-700 dark:text-gray-300">WhatsApp</span>
          </label>
        </div>
      </div>

      <hr class="border-gray-200 dark:border-gray-700">

      <!-- Plano Atual -->
      <div>
        <h4 class="font-semibold text-gray-800 dark:text-gray-100 mb-3">Plano Atual</h4>
        <div class="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg p-4">
          <p class="font-semibold">Plano Profissional</p>
          <p class="text-sm opacity-90 mt-1">R$ 149/mês</p>
          <button class="mt-3 bg-white text-purple-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition">
            Fazer upgrade para Business
          </button>
        </div>
      </div>

      <!-- Salvar -->
      <div class="pt-4">
        <button
          @click="saveSettings"
          class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition inline-flex items-center gap-2"
        >
          <UIcon name="i-lucide-save" class="w-4 h-4" />
          Salvar Configurações
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const settings = ref({
  emailAlerts: true,
  pushNotifications: true,
  smsUrgent: false,
  whatsapp: false
})

const saveSettings = () => {
  console.log('Saving settings:', settings.value)
  // TODO: Implementar salvamento
}
</script>
