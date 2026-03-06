export const apiRoutes = {
  characters: "/character",
  characterById: (id: number | string) => `/character/${id}`,
};