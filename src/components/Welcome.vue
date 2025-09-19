<template>
  <v-container
    class="fill-height"
    max-width="900"
  >
    <v-row
      justify="center"
      align="center"
    >
      <v-col class="text-center">
        <v-img
          class="mb-4"
          max-height="500"
          :src="neonLogo"
        />
        <span> Hello Master </span>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import neonLogo from '@/assets/ultron-logo-neon.png'

</script>
