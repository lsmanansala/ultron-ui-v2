<template>
  <h1>Dashboard</h1>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import SessionService from '@/services/sessionService';

const $sessionService = new SessionService()

onMounted(() => {
  $sessionService.getAll()
})
</script>
