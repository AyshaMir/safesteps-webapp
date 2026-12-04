
import { ApiError } from '../../api/api';

const BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function publicGuideRequest(path) {
  let response;

  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: 'GET',
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    throw new ApiError(
      0,
      'Emergency guidance is unavailable.'
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data?.error || 'Could not load guide.'
    );
  }

  if (!data) {
    throw new ApiError(0, 'Invalid guide response.');
  }

  return data;
}

export const getGuides = (category) =>
  publicGuideRequest(
    category
      ? `/guides?category=${encodeURIComponent(category)}`
      : '/guides'
  );

export const getGuide = (slug) =>
  publicGuideRequest(
    `/guides/${encodeURIComponent(slug)}`
  );
