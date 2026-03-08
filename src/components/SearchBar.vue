<template>
  <div class="flex w-full gap-6 content-end">
    <InputGroup class="w-md">
      <InputGroupInput
        v-model="search"
        placeholder="Search"
        @keyup.enter="submitSearch"
      />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
    </InputGroup>

    <Button @click="submitSearch">Go</Button>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Search } from "lucide-vue-next";
import InputGroup from "./ui/input-group/InputGroup.vue";
import InputGroupAddon from "./ui/input-group/InputGroupAddon.vue";
import InputGroupInput from "./ui/input-group/InputGroupInput.vue";
import Button from "./ui/button/Button.vue";

const emit = defineEmits<{
  (e: "search", value: string): void;
}>();

const search = ref("");

const submitSearch = () => {
  emit("search", search.value);
};
</script>
