<template>
  <v-card class="d-flex flex-column overflow-auto" height="50vh">
    <v-divider />
    <v-card-text class="flex-grow-1 overflow-y-auto" ref="messagesContainer">
      <div
        v-for="(msg, i) in messages"
        :key="i"
        class="mb-3"
      >
        <div
          :class="[
            'px-3 py-2 rounded-lg',
            msg.sender === 'user'
              ? 'bg-teal-darken-4 text-white text-right ml-auto'
              : 'bg-grey-darken-3 text-white text-left mr-auto'
          ]"
          style="width: fit-content; max-width: 50%; word-wrap: break-word; white-space: pre-wrap;"
        >
          {{ msg.text }}
        </div>
      </div>
    </v-card-text>

    <v-divider />

    <!-- Input -->
    <v-card-actions>
      <v-text-field
        v-model="input"
        variant="outlined"
        placeholder="Type your message..."
        density="comfortable"
        hide-details
        class="flex-grow-1"
        @keyup.enter="sendMessage"
        :disabled="loading"
      />
      <v-btn
        color="teal"
        icon="mdi-send"
        :loading="loading"
        :disabled="!input.trim()"
        @click="sendMessage"
      />
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import ChatService from '@/services/ChatService'

interface Message {
  sender: 'user' | 'ultron'
  text: string
}

const messages = ref<Message[]>([
])

const input = ref('')
const loading = ref(false)
const messagesContainer = ref<HTMLElement | null>(null)
const $chatService = new ChatService()
async function sendMessage() {
  if (!input.value.trim()) return

  // Push user message
  messages.value.push({ sender: 'user', text: input.value })
  const userMessage = input.value
  input.value = ''
  loading.value = true

  try {
    const res = await $chatService.sendMessage({ input: userMessage })
    messages.value.push({
      sender: 'ultron',
      text: res.reply,
    })
  } catch (err) {
    messages.value.push({
      sender: 'ultron',
      text: '⚠️ Connection failed. Ultron is unreachable.',
    })
  } finally {
    loading.value = false
  }
}

// Auto-scroll to bottom when new messages come in
watch(
  messages,
  async () => {
    await nextTick()
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  },
  { deep: true }
)
</script>
