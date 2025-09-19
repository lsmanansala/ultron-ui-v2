<template>
  <span class="text-caption">{{ label }}</span>
  <v-select
    :model-value="modelValue"
    variant="outlined"
    :placeholder="placeholder"
    v-bind="$attrs"
    :required="required"
    @update:model-value="onUpdate"
  ></v-select>
</template>
<script setup lang="ts">
defineProps<{
  label?: string;
  required?: boolean;
  modelValue: string;
  placeholder?: string;
}>()

const emits = defineEmits(['update:modelValue'])

const onUpdate = (value: string) => {
  emits('update:modelValue', value)
}

</script>
