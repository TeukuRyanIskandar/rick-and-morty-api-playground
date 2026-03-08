<template>
  <div class="p-8 flex flex-col gap-8">
    <div
      class="flex flex-col md:flex-row justify-center md:justify-end w-full gap-3 md:gap-4 items-center px-2"
    >
      <NetworkThrottler />
      <SearchBar @search="handleSearch" />
    </div>
    <div
      class="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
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
    <Paginator
      v-if="data?.info"
      v-bind="data.info"
      :page="query.page"
      @page-change="handlePageChange"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useCharactersPaginated } from "../lib/api.utils";
import CharacterCard from "./CharacterCard.vue";
import Paginator from "./Paginator.vue";
import SearchBar from "./SearchBar.vue";
import NetworkThrottler from "./NetworkThrottler.vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const query = computed(() => ({
  page: Number(route.query.page ?? 1),
  name: (route.query.name as string) ?? "",
  network: (route.query.network as "green" | "yellow" | "red") ?? "green",
}));

const { data, status, error } = useCharactersPaginated(query);

const handlePageChange = (newPage: number) => {
  router.replace({
    query: {
      ...route.query,
      page: newPage,
    },
  });
};

const handleSearch = (value: string) => {
  router.replace({
    query: {
      ...route.query,
      name: value,
      page: 1,
    },
  });
};
</script>
