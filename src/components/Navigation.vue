<template>
  <nav
    :class="[
      'fixed top-0 left-0 w-full z-50 transition-transform duration-300 bg-gray-900 bg-opacity-90 backdrop-blur-md shadow-md',
      isHidden ? '-translate-y-full' : 'translate-y-0',
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex h-16 items-center justify-between">
        <div class="shrink-0 flex items-center">
          <slot name="brand">
            <span
              class="text-white font-bold text-lg sm:text-xl cursor-pointer hover:text-green-400 transition-colors"
              @click="resetApp"
            >
              Rick & Morty
            </span>
          </slot>
        </div>

        <div class="hidden md:flex md:items-center md:space-x-4">
          <NetworkThrottler />
          <SearchBar
            :initial-value="
              (Array.isArray(route.query.name)
                ? route.query.name[0]
                : route.query.name) ?? ''
            "
            @search="$emit('search', $event)"
          />
        </div>

        <div class="flex md:hidden">
          <button
            @click="isMobileMenuOpen = !isMobileMenuOpen"
            class="text-white focus:outline-none"
          >
            <svg
              class="h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      <div v-show="isMobileMenuOpen" class="md:hidden py-2 space-y-2">
        <NetworkThrottler />
        <SearchBar
          :initial-value="
            (Array.isArray(route.query.name)
              ? route.query.name[0]
              : route.query.name) ?? ''
          "
          @search="$emit('search', $event)"
        />
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import NetworkThrottler from "./NetworkThrottler.vue";
import SearchBar from "./SearchBar.vue";

defineEmits<{
  search: [value: string];
}>();

const route = useRoute();
const router = useRouter();

const isMobileMenuOpen = ref(false);
const isHidden = ref(false);
let lastScroll = 0;

const handleScroll = () => {
  const currentScroll = window.scrollY;
  isHidden.value = currentScroll > lastScroll && currentScroll > 100;
  lastScroll = currentScroll;
};

onMounted(() => window.addEventListener("scroll", handleScroll));
onUnmounted(() => window.removeEventListener("scroll", handleScroll));

const resetApp = () => {
  router.replace({ query: {} }).then(() => {
    window.location.reload();
  });
};
</script>
