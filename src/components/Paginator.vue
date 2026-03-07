<template>
  <div class="flex flex-col gap-6">
    <Pagination
      v-slot="{ page }"
      :items-per-page="1"
      :total="displayPagination.total"
      :default-page="displayPagination.currentPage"
      @update:page="handlePageChange"
    >
      <PaginationContent v-slot="{ items }">
        <PaginationPrevious />

        <template v-for="(item, index) in items" :key="index">
          <PaginationItem
            v-if="item.type === 'page'"
            :value="item.value"
            :is-active="item.value === page"
          >
            {{ item.value }}
          </PaginationItem>
        </template>

        <PaginationEllipsis v-if="displayPagination.total > 5" :index="4" />

        <PaginationNext />
      </PaginationContent>
    </Pagination>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { CharactersInfo } from "../types/character.types";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";

const props = defineProps<CharactersInfo>();

const emit = defineEmits<{
  (e: "page-change", page: number): void;
}>();

const displayPagination = computed(() => {
  return {
    total: props.pages,
    currentPage: props.prev
      ? Number(new URL(props.prev).searchParams.get("page")) + 1
      : 1,
  };
});

const handlePageChange = (page: number) => {
  emit("page-change", page);
};
</script>
