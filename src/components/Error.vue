<template>
  <Card class="border-destructive bg-destructive/5">
    <CardHeader class="flex flex-row items-center gap-3">
      <span class="text-3xl">🌀</span>
      <div>
        <CardTitle class="text-destructive"> Portal Malfunction! </CardTitle>
        <CardDescription>
          W-wait Morty... something's wrong with the portal gun!
        </CardDescription>
      </div>
    </CardHeader>

    <CardContent class="space-y-3">
      <p class="text-sm text-muted-foreground">
        We tried jumping dimensions but something exploded.
      </p>

      <div
        v-if="error"
        class="text-sm font-mono bg-muted p-3 rounded-md border"
      >
        {{ formattedError }}
      </div>
    </CardContent>

    <CardFooter class="flex gap-3">
      <Button variant="destructive" @click="reload">
        Retry Portal Jump
      </Button>

      <Button variant="outline" @click="goHome"> Go Back </Button>
    </CardFooter>
  </Card>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "./ui/card";
import { Button } from "./ui/button";

const props = defineProps<{
  error?: unknown;
}>();

const router = useRouter();

const formattedError = computed(() => {
  if (!props.error) return "";
  if (props.error instanceof Error) return props.error.message;
  return String(props.error);
});

const reload = () => {
  window.location.reload();
};

const goHome = () => {
  router.replace({ query: {} });
};
</script>
