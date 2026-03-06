import { apiRoutes } from "./apiRoutes";
import { api } from "./axios";

export const getCharacters = async () => {
  const { data } = await api.get(apiRoutes.characters);
  return data;
};

export const getCharacterById = async (id: number | string) => {
  const { data } = await api.get(apiRoutes.characterById(id));
  return data;
};

export const getCharactersPaginated = async (page: number) => {
  const { data } = await api.get(apiRoutes.characters, {
    params: { page },
  });

  return data;
};