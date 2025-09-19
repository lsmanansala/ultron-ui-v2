<template>
  <v-card>
    <v-card-title>
      <v-row class="pa-4" align="center">
        <span>Income Tracker</span>
        <v-spacer></v-spacer>
        <span class="text-subtitle-2">Total saved up: {{ formatLargeNumber(totalIncome.totalZenny) }}</span>
      </v-row>
    </v-card-title>
    <v-divider />

    <v-card-text>
      <v-list v-if="incomeSources.length">
        <v-list-item
          v-for="(source, i) in incomeSources"
          :key="source._id || i"
        >
          <template #title>
            {{ source.source }}
          </template>
          <template #subtitle>
            {{ source.type }} — {{ formatNumber(source.amount) }}
          </template>
          <template #append>
            <v-btn
              icon="mdi-pencil"
              variant="text"
              color="teal"
              @click="editIncome(source)"
            />
          </template>
        </v-list-item>
      </v-list>

      <v-row v-else align="center" justify="center" class="my-8">
        No income sources tracked yet.
      </v-row>
    </v-card-text>

    <v-card-actions>
      <v-btn color="teal" variant="flat" @click="createNew">
        + Add Income Source
      </v-btn>
    </v-card-actions>
  </v-card>

  <CreateIncomeModal
    v-model="modalOpen"
    :data="selectedIncome"
    @add:success="fetchIncome"
    @update:model-value="catchUpdateModal"
  />
</template>

<script setup lang="ts">
import { ref, onBeforeMount } from 'vue'
import type { IncomeSource, IncomeSourceDTO, IncomeSummary } from '@/types/ragnarok.interface'
import IncomeService from '@/services/ragnarok/IncomeService'
import { formatNumber, formatLargeNumber } from '@/utils/formatting'
import { cloneDeep } from 'lodash'

const $incomeService = new IncomeService()

const modalOpen = ref(false)
const incomeSources = ref<IncomeSource[]>([])
const totalIncome = ref<IncomeSummary>({
  totalCredits: 0,
  totalGold: 0,
  entriesCount: 0,
  totalZenny: 0
})
const selectedIncome = ref<IncomeSource>()

async function fetchIncome() {
  incomeSources.value = await $incomeService.getAllIncome()
}

async function fetchIncomSummary() {
  totalIncome.value = await $incomeService.getIncomeSummary()
}

function createNew() {
  selectedIncome.value = { source: '', type: 'zeny', amount: 0}
  modalOpen.value = true
}

function editIncome(item: IncomeSource) {
  selectedIncome.value = cloneDeep(item)
  modalOpen.value = true
}

function catchUpdateModal(val: boolean) {
  modalOpen.value = val
  if (!val) selectedIncome.value = { source: '', type: 'zeny', amount: 0}
}

onBeforeMount(async() =>{
  await fetchIncome()
  await fetchIncomSummary()
})
</script>
