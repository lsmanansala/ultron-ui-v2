<template>
  <UModal
    v-model="open"
    :title="props.data?._id ? 'Edit Income Source' : 'Add Income Source'"
    width="800"
  >
    <v-row>
      <v-col cols="12" sm="6">
        <u-text-field v-model="income.source" label="Source" />
      </v-col>
      <v-col cols="12" sm="6">
        <u-select
          v-model="income.type"
          :items="['zeny', 'gold', 'credit']"
          label="Type"
        />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" sm="6">
        <u-text-field v-model="income.amount" label="Amount" type="number" />
      </v-col>
    </v-row>

    <template #actions>
      <v-btn text="Close" variant="plain" @click="emits('update:modelValue', false)" />
      <v-btn color="primary" text="Save" variant="tonal" @click="saveIncome" />
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { IncomeSource, IncomeSourceDTO } from '@/types/ragnarok.interface'
import IncomeService from '@/services/ragnarok/IncomeService'

const props = defineProps<{
  modelValue: boolean
  data?: IncomeSource
}>()

const emits = defineEmits(['update:modelValue', 'add:success'])

const open = ref(props.modelValue)
const $incomeService = new IncomeService()

const income = ref<IncomeSourceDTO>({
  source: '',
  type: 'zeny',
  amount: 0,
})

async function saveIncome() {
  if ((props.data as IncomeSource)?._id) {
    await $incomeService.updateIncome({ ...(props.data as IncomeSource), ...income.value })
  } else {
    await $incomeService.createIncome(income.value)
  }
  emits('update:modelValue', false)
  emits('add:success')
}

watch(
  () => props.data,
  (newVal) => {
    if (newVal) {
      income.value = {
        source: newVal.source,
        type: newVal.type,
        amount: newVal.amount,
      }
    } else {
      income.value = { source: '', type: 'zeny', amount: 0 }
    }
  },
  { immediate: true, deep: true }
)

watch(
  () => props.modelValue,
  (val) => (open.value = val)
)
</script>
