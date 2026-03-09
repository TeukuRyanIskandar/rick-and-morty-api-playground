<template>
  <div class="flex flex-col min-h-screen">
    <Navigation @search="handleSearch" />

    <main class="mt-10 p-8 flex flex-col gap-8">
      <div class="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <Error v-if="status === 'error'" :error="error" />
        <template v-else>
          <CharacterCard
            v-for="char in data?.results || [1, 2, 3, 4]"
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
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useCharactersPaginated } from "../lib/api.utils";
import { useRoute, useRouter } from "vue-router";
import CharacterCard from "./CharacterCard.vue";
import Paginator from "./Paginator.vue";
import Navigation from "./Navigation.vue";
import Error from "./Error.vue";

const route = useRoute();
const router = useRouter();

const query = computed(() => ({
  page: Number(route.query.page ?? 1),
  name: (route.query.name as string) ?? "",
  network: (route.query.network as "green" | "yellow" | "red") ?? "green",
}));

const { data, status, error } = useCharactersPaginated(query);

const handlePageChange = (newPage: number) => {
  router.replace({ query: { ...route.query, page: newPage } });
};

const handleSearch = (value: string) => {
  router.replace({ query: { ...route.query, name: value, page: 1 } });
};
</script>