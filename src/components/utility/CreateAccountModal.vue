<template>
  <UModal
    v-model="open"
    title="Add Account"
    width="650"
  >
    <!-- Content -->
    <v-row>
      <v-col
        cols="12"
        sm="6"
      >
        <u-text-field
          v-model="account.username"
          label="Username"
        />
      </v-col>
      <v-col
        cols="12"
        sm="6"
      >
        <u-select
          v-model="account.purpose"
          :items="config.purposeOptions"
          label="Purpose"
        />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <u-text-field
          v-model="account.description"
          label="Description"
        />
      </v-col>
    </v-row>

    <!-- Actions -->
    <template #actions>
      <v-btn
        text="Close"
        variant="plain"
        @click="emits('update:modelValue', false)"
      />
      <v-btn
        color="primary"
        text="Save"
        variant="tonal"
        @click="saveAccount"
      />
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Account, AccountDTO } from '@/types/ragnarok.interface'
import AccountService from '@/services/ragnarok/AccountsService'
import config from '@/config';

const props = defineProps<{
  modelValue: boolean
  data: Account | undefined
}>()

const emits = defineEmits(['update:modelValue', 'add:success'])

const open = ref(props.modelValue)
const account = ref<AccountDTO>({
  username: '',
  purpose: '',
  description: ''
})

const $accountService = new AccountService()

async function updateAccount () {
  try {
    const response = await $accountService.updateAccount(props.data._id, account.value)
    emits('update:modelValue', false)
    if (response.success) {
      emits('add:success')
    }
  } catch (error) {
    console.error(error)
  }
}

async function saveAccount () {
  if (props.data?._id) {
    await updateAccount()
  } else {
    try {
      const response = await $accountService.createAccount(account.value)
      emits('update:modelValue', false)
      if (response.success) {
        emits('add:success')
      }
    } catch (error) {
      console.error(error)
    }
  }
}

watch(
  () => props.modelValue,
  (val) => (open.value = val)
)

watch(
  () => props.data,
  (newVal) => {
    if (newVal) {
      account.value = {
        username: newVal.username,
        purpose: newVal.purpose,
        description: newVal.description
      }
    }
  },
  { deep: true, immediate: true }
)
</script>
