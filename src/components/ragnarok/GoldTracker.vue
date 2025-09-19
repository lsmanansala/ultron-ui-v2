<template>
  <v-card>
    <v-card-title>Gold Tracker</v-card-title>
    <v-divider />

    <v-card-text>
      <v-list v-if="sessions.length">
        <v-list-item
          v-for="s in sessions"
          :key="s._id"
        >
          <template #title>
            <span class="font-weight-medium">{{ s.account }}</span>
          </template>

          <template #subtitle>
            {{ new Date(s.createdAt).toLocaleDateString() }}
            — {{ s.hours }}h
          </template>

          <template #append>
            <span class="text-teal mr-2">
              {{ formatNumber(s.goldEarned) }} Gold
            </span>
            <v-btn
              icon="mdi-pencil"
              variant="text"
              color="teal"
              @click="editSession(s)"
            />
          </template>
        </v-list-item>
      </v-list>

      <v-row
        v-else
        align="center"
        justify="center"
        class="my-8"
      >
        No gold sessions logged yet.
      </v-row>
    </v-card-text>

    <v-card-actions>
      <v-btn
        color="teal"
        variant="flat"
        @click="createNew"
      >
        + Add Gold Session
      </v-btn>
    </v-card-actions>
  </v-card>

  <CreateGoldModal
    v-model="modalOpen"
    :data="selectedSession"
    :accounts="accountOptions"
    @add:success="fetchSessions"
    @update:model-value="catchUpdateModal"
  />
</template>

<script setup lang="ts">
import { ref, onBeforeMount } from 'vue'
import type { GoldSession, GoldSessionDTO } from '@/types/ragnarok.interface'

import GoldService from '@/services/ragnarok/GoldService'
import AccountService from '@/services/ragnarok/AccountsService';
import { formatNumber } from '@/utils/formatting'
import { cloneDeep } from 'lodash'

const $goldService = new GoldService()
const $accountService = new AccountService()

const modalOpen = ref(false)
const sessions = ref<GoldSession[]>([])
const selectedSession = ref<GoldSession>()
const accountOptions = ref<string[]>([])

async function fetchSessions () {
  sessions.value = await $goldService.getAllSessions()
}

async function fetchAccounts () {
  const response = await $accountService.getAllAccounts()
  accountOptions.value = response.map((acc) => {
    return acc.username
  })
}

function createNew () {
  selectedSession.value = {
    account: '',
    goldEarned: 0,
    hours: 0,
  }
  modalOpen.value = true
}

function editSession (s: GoldSession) {
  selectedSession.value = cloneDeep(s)
  modalOpen.value = true
}

function catchUpdateModal (val: boolean) {
  modalOpen.value = val
  if (!val) selectedSession.value = {
    account: '',
    goldEarned: 0,
    hours: 0,
  }
}

onBeforeMount(async () => {
  await fetchSessions()
  await fetchAccounts()
})
</script>
