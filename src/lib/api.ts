import axios from 'axios';
import { serverApi } from '../config';

const api = axios.create({
  baseURL: serverApi,
  withCredentials: true,
});

export default api;
