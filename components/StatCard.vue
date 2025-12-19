<template>
  <div class="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
    <div class="flex items-center justify-between mb-2">
      <span class="text-gray-500 dark:text-gray-400 text-sm font-medium">{{ title }}</span>
      <div :class="`w-10 h-10 ${iconBgColor} rounded-lg flex items-center justify-center`">
        <UIcon :name="icon" :class="`${iconColor} w-5 h-5`" />
      </div>
    </div>
    <p class="text-3xl font-bold text-gray-800 dark:text-gray-100">{{ value }}</p>
    <p :class="`text-sm mt-2 flex items-center gap-1 ${trendColor}`">
      <UIcon :name="trendIcon" class="w-4 h-4" />
      {{ trendText }}
    </p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  value: string | number
  icon: string
  iconBgColor?: string
  iconColor?: string
  trendText?: string
  trendIcon?: string
  trendColor?: string
}

withDefaults(defineProps<Props>(), {
  iconBgColor: 'bg-blue-100 dark:bg-blue-900/30',
  iconColor: 'text-blue-600 dark:text-blue-400',
  trendIcon: 'i-lucide-trending-up',
  trendColor: 'text-green-600 dark:text-green-400'
})
</script>
