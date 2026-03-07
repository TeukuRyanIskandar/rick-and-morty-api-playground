<template>
  <div
    class="p-8 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
  >
    <div v-if="status === 'error'">
      <p>Something went wrong: {{ error }}</p>
    </div>

    <template v-else>
      <CharacterCard
        v-for="char in data?.results || [1, 2, 3]"
        :key="typeof char === 'number' ? char : char.id"
        :character-data="typeof char === 'number' ? null : char"
        :is-loading="status === 'pending'"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { useCharactersPaginated } from "../lib/api.utils";
import CharacterCard from "./CharacterCard.vue";

const page = 2;

const { data, status, error } = useCharactersPaginated(page);
</script>
