<template>
  <Card
    class="w-full max-w-sm mx-auto overflow-hidden bg-[#0f172a]/80 backdrop-blur-md border border-green-400/30 rounded-xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(34,197,94,0.7)] hover:-translate-y-1"
  >
    <CardContent class="p-0">
      <div v-if="isLoading" class="space-y-4 p-4">
        <Skeleton class="h-50 w-full rounded-lg bg-green-900/30" />
        <div class="space-y-2">
          <Skeleton class="h-4 w-62.5 bg-green-900/30" />
          <Skeleton class="h-4 w-50 bg-green-900/30" />
        </div>
      </div>
      <div v-else-if="displayData">
        <div class="relative overflow-hidden">
          <img
            :src="displayData.image"
            :alt="displayData.name"
            class="w-full h-auto object-cover transition-transform duration-300 hover:scale-105"
          />
          <div
            class="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent"
          />
          <div
            class="absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full"
            :class="statusClass"
          >
            {{ displayData.status }}
          </div>
        </div>
        <div class="p-4 text-green-100">
          <div class="mb-4">
            <h3 class="text-xl font-bold text-green-300">
              {{ displayData.name }}
            </h3>

            <p class="text-sm text-purple-300 capitalize">
              {{ displayData.species }}
            </p>
          </div>

          <div class="mb-3">
            <p
              class="text-[11px] uppercase tracking-wider text-green-400/70 font-semibold"
            >
              Last known location
            </p>
            <p class="text-sm text-green-200">
              {{ displayData.location }}
            </p>
          </div>
          <div>
            <p
              class="text-[11px] uppercase tracking-wider text-green-400/70 font-semibold"
            >
              First seen in
            </p>
            <p class="text-xs truncate text-green-300/80">
              {{ displayData.firstSeen }}
            </p>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { Character } from "../types/character.types";
import { Card, CardContent } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

const props = defineProps<{
  characterData: Character | null;
  isLoading: boolean;
}>();

// Map API fields to UI
const displayData = computed(() => {
  if (!props.characterData) return null;
  return {
    name: props.characterData.name,
    image: props.characterData.image,
    status: props.characterData.status,
    species: props.characterData.species,
    location: props.characterData.location.name,
    firstSeen: props.characterData.episode[0],
  };
});

const statusClass = computed(() => {
  switch (displayData.value?.status) {
    case "alive":
      return "bg-green-500 text-black shadow-[0_0_10px_rgba(34,197,94,0.8)]";
    case "dead":
      return "bg-red-500 text-white shadow-[0_0_10px_rgba(239,68,68,0.7)]";
    default:
      return "bg-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.7)]";
  }
});
</script>
