<template>
  <div class="flex justify-center py-6">
    <Pagination
      v-slot="{ page }"
      :items-per-page="1"
      :total="displayPagination.total"
      :default-page="displayPagination.currentPage"
      @update:page="handlePageChange"
    >
      <PaginationContent
        v-slot="{ items }"
        class="flex items-center gap-2 bg-[#0f172a]/80 backdrop-blur-md px-4 py-2 rounded-xl border border-green-400/30 shadow-[0_0_20px_rgba(34,197,94,0.35)]"
      >
        <PaginationPrevious
          class="cursor-pointer text-green-300 hover:text-green-200 hover:scale-110 transition-all duration-200"
        />
        <template v-for="(item, index) in items" :key="index">
          <PaginationItem
            v-if="item.type === 'page'"
            :value="item.value"
            :is-active="item.value === page"
            class="cursor-pointer text-green-200 border border-green-500/30 rounded-md px-3 py-1 transition-all duration-200 hover:bg-green-500/20 hover:shadow-[0_0_10px_rgba(34,197,94,0.8)]"
            :class="{
              'bg-green-500 text-black font-bold shadow-[0_0_15px_rgba(34,197,94,1)]':
                item.value === page,
            }"
          >
            {{ item.value }}
          </PaginationItem>
        </template>
        <PaginationEllipsis
          v-if="displayPagination.total > 5"
          :index="4"
          class="text-green-300"
        />
        <PaginationNext
          class="cursor-pointer text-green-300 hover:text-green-200 hover:scale-110 transition-all duration-200"
        />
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
