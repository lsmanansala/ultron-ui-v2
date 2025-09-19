<template>
  <v-dialog v-model="isOpen" :max-width="width" persistent>
    <v-card>
      <!-- Header -->
      <v-toolbar dense flat>
        <v-toolbar-title>{{ title }}</v-toolbar-title>
        <!-- <v-spacer />
        <v-btn icon @click="close">
          <v-icon>mdi-close</v-icon>
        </v-btn> -->
      </v-toolbar>

      <v-divider />

      <!-- Content slot -->
      <v-card-text>
        <slot />
      </v-card-text>

      <!-- Actions slot -->
      <v-divider v-if="$slots.actions" />
      <v-card-actions v-if="$slots.actions">
        <slot name="actions" />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

interface Props {
  modelValue: boolean
  title: string
  width?: string | number
}

const props = withDefaults(defineProps<Props>(), {
  width: 500,
})

const emit = defineEmits(['update:modelValue', 'close'])

const isOpen = ref(props.modelValue)

// Sync v-model
watch(
  () => props.modelValue,
  (val) => (isOpen.value = val)
)

watch(isOpen, (val) => {
  emit('update:modelValue', val)
  if (!val) emit('close')
})

function close() {
  emit('update:modelValue', false)
}
</script>
