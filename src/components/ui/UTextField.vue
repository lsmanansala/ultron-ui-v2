<template>
  <span class="text-caption">{{ label }}</span>
  <v-text-field
    :model-value="modelValue"
    variant="outlined"
    :placeholder="placeholder"
    v-bind="$attrs"
    :required="required"
    @update:model-value="onUpdate"
  ></v-text-field>
</template>
<script setup lang="ts">
defineProps<{
  label?: string;
  required?: boolean;
  modelValue: string | number;
  placeholder?: string;
}>()

const emits = defineEmits(['update:modelValue'])

const onUpdate = (value: string) => {
  emits('update:modelValue', value)
}

</script>
