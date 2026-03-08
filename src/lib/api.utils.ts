import { useQuery } from "@tanstack/vue-query";
import {
  getCharacters,
  getCharactersPaginated,
  getCharacterById,
} from "../api/character";
import { queryKeys } from "./queryKeys";
import { computed, unref, type MaybeRef } from "vue";

export const useCharacters = () =>
  useQuery({
    queryKey: queryKeys.characters.all,
    queryFn: getCharacters,
  });

export const useCharactersPaginated = (
  query: MaybeRef<{ page: number; name: string }>
) =>
  useQuery({
    queryKey: computed(() => ["characters", unref(query)]),

    queryFn: () =>
      getCharactersPaginated({
        page: unref(query).page,
        name: unref(query).name,
      }),

    placeholderData: (prev) => prev,
  });

export const useCharacter = (id: number | string) =>
  useQuery({
    queryKey: queryKeys.character.detail(id),
    queryFn: () => getCharacterById(id),
    // If id is not available, query will not run
    enabled: !!id,
  });
