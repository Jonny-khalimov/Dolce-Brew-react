import axios, { AxiosError } from 'axios';
import { serverApi } from '../config';
import { ApiResponseError } from './apiResponse';

const api = axios.create({
  baseURL: serverApi,
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => {
    const data: unknown = response.data;
    if (typeof data === 'string' && data.trimStart().startsWith('<!')) {
      return Promise.reject(
        new ApiResponseError(
          serverApi
            ? 'Received HTML instead of JSON from the API.'
            : 'REACT_APP_API_URL is not configured; requests are hitting the frontend host.',
        ),
      );
    }
    return response;
  },
  (error: AxiosError) => Promise.reject(error),
);

export default api;
