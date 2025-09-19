<template>
  <UModal
    v-model="open"
    title="Add new item to Craft"
    width="800"
  >
    <v-row>
      <v-col
        cols="12"
        sm="6"
      >
        <u-text-field
          v-model="craftingItem.itemName"
          label="Item name"
        />
      </v-col>
    </v-row>

    <v-divider class="my-4" />

    <span class="text-subtitle-1">Requirements</span>
    <v-row
      v-for="(req, index) in craftingItem.requirements"
      :key="index"
      class="align-center"
    >
      <v-col
        cols="12"
        sm="4"
      >
        <u-text-field
          v-model="req.name"
          label="Name"
        />
      </v-col>

      <v-col
        cols="12"
        sm="4"
      >
        <u-text-field
          v-model.number="req.owned"
          label="Owned"
          type="number"
        />
      </v-col>

      <v-col
        cols="12"
        sm="3"
      >
        <u-number-field
          v-model.number="req.required"
          label="Required"
          type="number"
        />
      </v-col>

      <v-col
        cols="12"
        sm="1"
        class="d-flex justify-end"
      >
        <v-btn
          icon="mdi-delete"
          color="red"
          variant="text"
          @click="removeRequirement(index)"
        />
      </v-col>
    </v-row>

    <!-- Add requirement button -->
    <v-row justify="end">
      <v-col cols="auto">
        <v-btn
          prepend-icon="mdi-plus"
          variant="text"
          @click="addRequirement"
        >
          Add Requirement
        </v-btn>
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
        @click="saveCraftingItem"
      />
    </template>
  </UModal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { CraftingItem, CraftingItemDTO } from '@/types/ragnarok.interface'
import CraftingService from '@/services/ragnarok/CraftingService';

const props = defineProps<{
  modelValue: boolean
  data?: CraftingItem | undefined
}>()

const emits = defineEmits(['update:modelValue', 'add:success'])
const $craftingService = new CraftingService()

const open = ref(props.modelValue)

const craftingItem = ref<CraftingItem>({
  itemName: '',
  requirements: [
    { name: '', required: 0, owned: 0 }
  ],
})

function addRequirement () {
  craftingItem.value.requirements.push({
    name: '',
    required: 0,
    owned: 0
  })
}

function removeRequirement (index: number) {
  craftingItem.value.requirements.splice(index, 1)
}

async function updateCraftingItem () {
  try {
    const response = await $craftingService.updateCrafting(craftingItem.value)
    emits('update:modelValue', false)
    if (response.success) {
      emits('add:success')
    }
  } catch (error) {
    console.error(error)
  }
}

async function saveCraftingItem () {
  if (craftingItem.value._id) {
    await updateCraftingItem()
  } else {
    try {
      const response = await $craftingService.createCrafting(craftingItem.value)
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
    if (newVal && Array.isArray(newVal.requirements)) {
      craftingItem.value = {
        _id: newVal._id,
        itemName: newVal.itemName,
        requirements: [...newVal.requirements]
      }
    } else {
      craftingItem.value = {
        itemName: '',
        requirements: [{ name: '', required: 0, owned: 0 }]
      }
    }
  },
  { deep: true, immediate: true }
)
</script>
