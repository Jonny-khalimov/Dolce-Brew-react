function normalizeBaseUrl(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

const rawApiUrl = process.env.REACT_APP_API_URL ?? '';
export const serverApi: string = normalizeBaseUrl(rawApiUrl);

if (process.env.NODE_ENV === 'production' && !serverApi) {
  // eslint-disable-next-line no-console
  console.error(
    '[Dolce Brew] REACT_APP_API_URL is not set. API requests will hit the frontend host and fail.',
  );
}

export const Messages = {
  error1: 'Something went wrong!',
  error2: 'Please login first!',
  error3: 'Please fulfill all inputs!',
  error4: 'Message is empty!',
  error5: 'Only images with jpeg, jpg, png format allowed!',
};
