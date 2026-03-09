<template>
  <div class="flex flex-row items-center gap-6">
    <InputGroup
      class="w-full md:max-w-md bg-[#0f172a]/80 backdrop-blur-md border border-green-400/30 rounded-xl overflow-hidden shadow-[0_0_18px_rgba(34,197,94,0.35)]"
    >
      <InputGroupInput
        v-model="search"
        placeholder="Search characters..."
        @keyup.enter="submitSearch"
        class="bg-transparent text-green-200 placeholder:text-green-400/60 focus-visible:ring-0 focus-visible:ring-offset-0"
      />

      <InputGroupAddon
        class="text-green-300 px-3 flex items-center border-l border-green-500/30"
      >
        <Search
          class="w-5 h-5 text-green-300 transition-all duration-200 hover:text-green-200 hover:scale-110"
        />
      </InputGroupAddon>
    </InputGroup>

    <Button
      @click="submitSearch"
      class="bg-green-500 text-black font-bold px-6 py-2 md:py-0 h-11 md:h-10 rounded-xl border border-green-300/40 transition-all duration-200 hover:bg-green-400 hover:shadow-[0_0_15px_rgba(34,197,94,0.9)] active:scale-95"
    >
      Go
    </Button>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import { Search } from "lucide-vue-next";
import InputGroup from "./ui/input-group/InputGroup.vue";
import InputGroupAddon from "./ui/input-group/InputGroupAddon.vue";
import InputGroupInput from "./ui/input-group/InputGroupInput.vue";
import Button from "./ui/button/Button.vue";

const props = defineProps<{
  initialValue?: string;
}>();

const emit = defineEmits<{
  (e: "search", value: string): void;
}>();

const search = ref(props.initialValue ?? "");

watch(
  () => props.initialValue,
  (newVal) => {
    search.value = newVal ?? "";
  },
);

const submitSearch = () => {
  emit("search", search.value);
};
</script>
