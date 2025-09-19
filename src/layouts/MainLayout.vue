<template>
  <v-app>
    <v-navigation-drawer
      app
      permanent
      width="100"
      color="transparent"
    >
      <div class="d-flex flex-column justify-center align-center py-4">
        <v-avatar :image="NeonLogo" class="cursor-pointer" @click="$router.push({name: '/conversation'})"></v-avatar>
      </div>

      <v-divider></v-divider>
      <v-list
        class="text-center"
        bg-color="transparent"
      >
        <v-list-item
          v-for="(item, index) in menu"
          :key="index"
          :to="item.to"
          class="d-flex flex-column align-center justify-center"
        >
          <v-icon
            size="32"
            color="primary"
          >{{ item.icon }}</v-icon>
          <span class="text-caption mt-1">{{ item.title }}</span>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <div class="pa-4">
        <router-view />
      </div>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import NeonLogo from '@/assets/ultron-logo-neon.png'
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

// optional: Vuetify imports here

const $router = useRouter()
const menu = [
  {
    title: 'Dashboard',
    icon: 'mdi-home',
    to: '/dashboard'
  },
  {
    title: 'Settings',
    icon: 'mdi-cog',
    to: '/settings'
  },
  {
    title: 'History',
    icon: 'mdi-history',
    to: '/history'
  },
  {
    title: 'Modules',
    icon: 'mdi-cube',
    to: '/modules'
  },
  {
    title: 'Ragnarok',
    icon: 'mdi-axe-battle',
    to: '/ragnarok'
  },
]
</script>
