import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 60000,
  headers: { "Content-Type": "application/json" },
});

export async function reviewCode(code, language = "auto") {
  const { data } = await api.post("/review", { code, language });
  return data.data;
}

export async function fetchLanguages() {
  const { data } = await api.get("/review/languages");
  return data.languages;
}