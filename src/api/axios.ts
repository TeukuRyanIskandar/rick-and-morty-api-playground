import axios from "axios";

export const api = axios.create({
  baseURL: "https://rickandmortyapi.com/api",
});

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

api.interceptors.request.use(async (config) => {
  const { default: router } = await import("../router");

  const network = router.currentRoute.value.query.network;

  if (network === "yellow") {
    await delay(2500);
  }

  if (network === "red") {
    return Promise.reject(new Error("Network offline"));
  }

  return config;
});
