export const API_URL = "http://127.0.0.1:3000";

import axios from 'axios';

export const api = axios.create({
  baseURL:API_URL,
  timeout: 10000,
});
