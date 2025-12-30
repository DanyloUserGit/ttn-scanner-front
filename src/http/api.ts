import axios from "axios";

export const $api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  timeout: 35000,
  headers: {'Content-Type': 'application/json'}
});