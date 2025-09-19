<template>
  <v-card>
    <v-card-title>Crafting Tracker</v-card-title>
    <v-divider />

    <v-card-text>
      <v-expansion-panels
        v-if="craftingItems.length"
        multiple
      >
        <v-expansion-panel
          v-for="item in craftingItems"
          :key="item._id || item.itemName"
        >
          <v-expansion-panel-title>
            <div class="d-flex align-center justify-space-between w-100">
              <!-- Left: Item name + status -->
              <div class="d-flex align-center gap-2">
                <span class="font-weight-medium">{{ item.itemName }}</span>
                <v-chip
                  :color="isCraftable(item) ? 'teal' : 'red'"
                  size="small"
                >
                  {{ isCraftable(item) ? '✅ Craftable' : '❌ Missing Materials' }}
                </v-chip>
              </div>

              <!-- Middle: extra info -->
              <div class="d-flex flex-column text-right mr-4">
                <span class="text-caption">
                  Max Craftable: {{ formatNumber(calculateNumberCraftableItems(item)) }}
                </span>
                <span class="text-caption text-grey">
                  Requirements: {{ item.requirements.length }}
                </span>
              </div>

              <!-- Right: action button -->
              <v-btn
                size="small"
                icon="mdi-pencil"
                variant="text"
                color="teal"
                @click.stop="editItem(item)"
              />
            </div>
          </v-expansion-panel-title>

          <v-expansion-panel-text>
            <div
              v-for="req in item.requirements"
              :key="req.name"
              class="mb-3"
            >
              <div class="d-flex align-center justify-space-between my-2">
                <span class="text-caption">{{ req.name }}</span>
                <span class="text-caption">
                  {{ formatNumber(req.owned) }}/{{ formatNumber(req.required) }}
                </span>
              </div>
              <v-progress-linear
                :model-value="req.required > 0 ? (req.owned / req.required) * 100 : 0"
                height="8"
                rounded
                :color="req.owned >= req.required ? 'teal' : 'red'"
              />
            </div>
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>

      <!-- Empty state -->
      <v-row
        v-else
        align="center"
        justify="center"
        class="my-8"
      >
        No items left to craft.
      </v-row>
    </v-card-text>

    <v-card-actions>
      <v-btn
        color="teal"
        variant="flat"
        @click="createNew"
      >
        + Add Crafting Item
      </v-btn>
    </v-card-actions>
  </v-card>

  <!-- Create/Edit modal -->
  <CreateCraftingModal
    v-model="createModal"
    :data="selectedCraft"
    @add:success="fetchCraftings"
    @update:model-value="catchUpdateModal"
  />
</template>

<script setup lang="ts">
import { onBeforeMount, ref } from 'vue'
import type { CraftingItem, CraftingItemDTO } from '@/types/ragnarok.interface'
import CraftingService from '@/services/ragnarok/CraftingService'
import { calculateNumberCraftableItems } from '@/utils/calculations'
import { formatNumber } from '@/utils/formatting'
import { cloneDeep } from 'lodash'

const $craftingService = new CraftingService()

const createModal = ref(false)
const selectedCraft = ref<CraftingItem>()
const craftingItems = ref<CraftingItem[]>([])

const emptyCraftingItem: CraftingItemDTO = {
  itemName: '',
  requirements: [
    {
      name: '',
      owned: 0,
      required: 0
    }
  ],
}

function isCraftable(item: CraftingItem) {
  return item.requirements.every((req) => req.owned >= req.required)
}

async function fetchCraftings() {
  craftingItems.value = await $craftingService.getAllCraftings()
  console.log(craftingItems.value)
}

function catchUpdateModal(val: boolean) {
  createModal.value = val
  if (!val) {
    selectedCraft.value = emptyCraftingItem
  }
}

function createNew() {
  selectedCraft.value = cloneDeep(emptyCraftingItem)
  createModal.value = true
}

function editItem(item: CraftingItem) {
  selectedCraft.value = cloneDeep(item)
  createModal.value = true
}

onBeforeMount(async () => {
  await fetchCraftings()
})
</script>
