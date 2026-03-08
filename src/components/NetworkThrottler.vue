<template>
  <div>
    <HoverCard>
      <HoverCardTrigger as-child>
        <Button
          variant="ghost"
          class="hover:cursor-pointer hover:bg-gray-800"
          :class="{ 'bg-gray-800': selected === 'green' }"
          @click="selected = 'green'"
        >
          <Circle class="text-green-500 fill-green-500" :size="12" />
        </Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <p>Normal network conditions</p>
      </HoverCardContent>
    </HoverCard>

    <HoverCard>
      <HoverCardTrigger as-child>
        <Button
          variant="ghost"
          class="hover:cursor-pointer hover:bg-gray-800"
          :class="{ 'bg-gray-800': selected === 'yellow' }"
          @click="selected = 'yellow'"
        >
          <Circle class="text-yellow-400 fill-yellow-400" :size="12" />
        </Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <p>Degraded network conditions</p>
      </HoverCardContent>
    </HoverCard>

    <HoverCard>
      <HoverCardTrigger as-child>
        <Button
          variant="ghost"
          class="hover:cursor-pointer hover:bg-gray-800"
          :class="{ 'bg-gray-800': selected === 'red' }"
          @click="selected = 'red'"
        >
          <Circle class="text-red-500 fill-red-500" :size="12" />
        </Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <p>No network connection</p>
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