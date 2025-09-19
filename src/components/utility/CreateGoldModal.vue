<template>
  <UModal
    v-model="open"
    :title="props.data?._id ? 'Edit Gold Session' : 'Add Gold Session'"
    width="800"
  >
    <v-row>
      <v-col
        cols="12"
        sm="4"
      >
        <!-- <u-text-field v-model="session.account" label="Account" /> -->
        <u-select
          v-model="session.account"
          :items="accounts"
          label="Type"
        />
      </v-col>
      <v-col
        cols="12"
        sm="4"
      >
        <u-text-field
          v-model="session.goldEarned"
          label="Gold Earned"
          type="number"
        />
      </v-col>
      <v-col
        cols="12"
        sm="4"
      >
        <u-text-field
          v-model="session.hours"
          label="Hours"
          type="number"
        />
      </v-col>
    </v-row>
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
        @click="saveSession"
      />
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { IncomeSourceDTO, GoldSession, GoldSessionDTO } from '@/types/ragnarok.interface'
import GoldService from '@/services/ragnarok/GoldService'

const props = defineProps<{
  modelValue: boolean
  data?: GoldSession;
  accounts?: string[]
}>()

const emits = defineEmits(['update:modelValue', 'add:success'])
const open = ref(props.modelValue)
const $goldService = new GoldService()

const session = ref<GoldSessionDTO>({
  account: '',
  goldEarned: 0,
  hours: 0,
})

async function saveSession () {
  if ((props.data as GoldSession)?._id) {
    await $goldService.updateSession({ ...(props.data as GoldSession), ...session.value })
  } else {
    await $goldService.createSession(session.value)
  }
  emits('update:modelValue', false)
  emits('add:success')
}

watch(
  () => props.data,
  (newVal) => {
    if (newVal) {
      session.value = {
        account: newVal.account,
        goldEarned: newVal.goldEarned,
        hours: newVal.hours,
      }
    } else {
      session.value = { account: '', goldEarned: 0, hours: 0 }
    }
  },
  { immediate: true, deep: true }
)

watch(
  () => props.modelValue,
  (val) => (open.value = val)
)
</script>
