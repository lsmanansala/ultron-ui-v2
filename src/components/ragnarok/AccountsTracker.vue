<template>
  <v-card max-height="fit-content">
    <v-card-title>Accounts Tracker</v-card-title>
    <v-divider />

    <v-data-table
      v-model:items-per-page="itemsPerPage"
      v-model:page="page"
      :headers="headers"
      :items="accounts"
      :search="search"
      class="elevation-1"
      dense
    >
      <template v-slot:top>
        <u-text-field placeholder="Search account" v-model="search"/>
      </template>
      <template #item.action="{ item }">
        <v-btn
          icon="mdi-account-details"
          variant="plain"
          color="primary"
          @click="view(item)"
        />
      </template>
      <template v-slot:bottom>
        <div class="text-center pt-2">
          <v-pagination
            v-model="page"
            :length="pageCount"
          ></v-pagination>
        </div>
      </template>
    </v-data-table>

    <v-card-actions>
      <v-btn
        color="teal"
        variant="flat"
        @click="createModal = true"
      >
        + Add Account
      </v-btn>
    </v-card-actions>
  </v-card>
  <create-account-modal
    v-model="createModal"
    :data="selectedAccount"
    @add:success="fetchAccounts"
    @update:model-value="catchUpdateModal"
  />
</template>

<script setup lang="ts">
import { cloneDeep } from 'lodash';
import { ref, computed, onBeforeMount } from 'vue'
import AccountService from '@/services/ragnarok/AccountsService'
import type { Account } from '@/types/ragnarok.interface'

const $accountService = new AccountService()
const emptyAccount: Account = {
  _id: '',
  username: '',
  purpose: '',
  description: ''
}
const createModal = ref(false)
const itemsPerPage = ref(5)
const page = ref(1)
const search = ref('')
const accounts = ref<Account[]>([])
const selectedAccount = ref<Account>()


const pageCount = computed(() => {
  return Math.ceil(accounts.value.length / itemsPerPage.value)
})

const headers = [
  { title: 'Username', key: 'username' },
  { title: 'Description', key: 'description' },
  { title: 'Purpose', key: 'purpose' },
  { title: '', key: 'action', sortable: false }
]

function view (item: any) {
  selectedAccount.value = item
  createModal.value = true
}

async function fetchAccounts () {
  accounts.value = await $accountService.getAllAccounts()
}

const catchUpdateModal = (val: any) => {
  createModal.value = val
  selectedAccount.value = cloneDeep(emptyAccount)
}

onBeforeMount(async () => {
  await fetchAccounts()
})
</script>
