<template>
  <Card class="w-full max-w-sm mx-auto overflow-hidden">
    <CardContent class="p-0">
      <div v-if="isLoading" class="space-y-4 p-4">
        <Skeleton class="h-[200px] w-full rounded-xl" />
        <div class="space-y-2">
          <Skeleton class="h-4 w-[250px]" />
          <Skeleton class="h-4 w-[200px]" />
        </div>
      </div>

      <div v-else-if="displayData">
        <div class="overflow-hidden">
          <img
            :src="displayData.image"
            :alt="displayData.name"
            class="w-full h-auto object-cover"
          />
        </div>

        <div class="p-4">
          <div class="mb-4">
            <h3 class="text-2xl font-bold">{{ displayData.name }}</h3>
            <p class="text-sm capitalize">
              {{ displayData.status }} - {{ displayData.species }}
            </p>
          </div>

          <div class="mb-4">
            <p class="text-muted-foreground text-xs uppercase font-semibold">
              Last known location:
            </p>
            <p>{{ displayData.location }}</p>
          </div>

          <div>
            <p class="text-muted-foreground text-xs uppercase font-semibold">
              First seen in:
            </p>
            <p class="text-xs truncate text-muted-foreground">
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
</script>
