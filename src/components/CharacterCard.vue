<template>
  <Button 
    class=""
    @click="refetch"
  >
    Fetch Characters
  </Button>

  <pre>{{ data }}</pre>
</template>

<script setup lang="ts">
import { useQuery } from "@tanstack/vue-query"
import Button from "./ui/button/Button.vue"
import axios from "axios"

const fetchCharacters = async () => {
  const res = await axios.get("https://rickandmortyapi.com/api/character")
  return res.data
}

const { data, refetch } = useQuery({
  queryKey: ["characters"],
  queryFn: fetchCharacters,
  enabled: false,
})
</script>

