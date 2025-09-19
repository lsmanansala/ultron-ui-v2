<template>
  <v-container
    fluid
    class="pa-4"
  >
    <v-row dense>
      <v-col
        cols="12"
        md="6"
        lg="4"
      >
        <AccountsTracker />
      </v-col>

      <v-col
        cols="12"
        md="6"
        lg="4"
      >
        <CraftingTracker />
      </v-col>
      <v-col
        cols="12"
        md="6"
        lg="4"
      >
        <IncomeTracker />
      </v-col>
    </v-row>

    <v-row dense>
      <v-col
        cols="12"
        md="6"
        lg="4"
      >
        <GoldTracker />
      </v-col>
    </v-row>

    <v-row dense>
      <v-col
        cols="12"
        md="6"
        lg="4"
      >
        <!-- <ItemGoalsTracker /> -->
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
</script>
