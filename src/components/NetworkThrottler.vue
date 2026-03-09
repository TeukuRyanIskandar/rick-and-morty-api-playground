<template>
  <div class="flex gap-2">
    <HoverCard>
      <HoverCardTrigger as-child>
        <Button
          variant="ghost"
          class="hover:cursor-pointer transition-colors duration-200 border-2 rounded-md text-green-400 bg-gray-900 border-green-500 hover:bg-green-900 hover:text-white flex items-center justify-center"
          :class="{
            'bg-green-800 text-white': selected === 'green',
            'border-green-400': selected === 'green',
          }"
          @click="selected = 'green'"
        >
          <Circle :size="12" class="fill-green-500 text-green-500" />
        </Button>
      </HoverCardTrigger>
      <HoverCardContent
        class="bg-gray-800 text-green-400 border-green-500 border-2 rounded-md"
      >
        Normal network conditions
      </HoverCardContent>
    </HoverCard>

    <HoverCard>
      <HoverCardTrigger as-child>
        <Button
          variant="ghost"
          class="hover:cursor-pointer transition-colors duration-200 border-2 rounded-md text-yellow-400 bg-gray-900 border-yellow-500 hover:bg-yellow-900 hover:text-white flex items-center justify-center"
          :class="{
            'bg-yellow-800 text-white': selected === 'yellow',
            'border-yellow-400': selected === 'yellow',
          }"
          @click="selected = 'yellow'"
        >
          <Circle :size="12" class="fill-yellow-400 text-yellow-400" />
        </Button>
      </HoverCardTrigger>
      <HoverCardContent
        class="bg-gray-800 text-yellow-400 border-yellow-500 border-2 rounded-md"
      >
        Degraded network conditions
      </HoverCardContent>
    </HoverCard>

    <HoverCard>
      <HoverCardTrigger as-child>
        <Button
          variant="ghost"
          class="hover:cursor-pointer transition-colors duration-200 border-2 rounded-md text-red-500 bg-gray-900 border-red-500 hover:bg-red-900 hover:text-white flex items-center justify-center"
          :class="{
            'bg-red-800 text-white': selected === 'red',
            'border-red-400': selected === 'red',
          }"
          @click="selected = 'red'"
        >
          <Circle :size="12" class="fill-red-500 text-red-500" />
        </Button>
      </HoverCardTrigger>
      <HoverCardContent
        class="bg-gray-900 text-red-400 border-red-500 border-2 rounded-md"
      >
        No network connection
      </HoverCardContent>
    </HoverCard>
  </div>
</template>

<script setup lang="ts">
import { Circle } from "lucide-vue-next";
import Button from "./ui/button/Button.vue";
import HoverCard from "./ui/hover-card/HoverCard.vue";
import HoverCardTrigger from "./ui/hover-card/HoverCardTrigger.vue";
import HoverCardContent from "./ui/hover-card/HoverCardContent.vue";
import { useRoute, useRouter } from "vue-router";
import { computed } from "vue";

const route = useRoute();
const router = useRouter();

type NetworkMode = "green" | "yellow" | "red";

const selected = computed<NetworkMode>({
  get: () => (route.query.network as NetworkMode) ?? "green",

  set: (value) => {
    router.replace({
      query: {
        ...route.query,
        network: value,
      },
    });
  },
});
</script>
