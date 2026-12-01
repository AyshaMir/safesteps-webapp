// Data source for guides. The Learn and Guide screens call these, never the
// API directly, so there is a single place to swap or add caching later.
// The API returns the shapes the screens expect: { guides } and { guide }.
// api() throws ApiError (with .status) on failure, so a missing slug surfaces
// as a 404 the Guide page already handles.

import { api } from '../../api/api';

export const getGuides = (category) =>
  api(category ? `/guides?category=${encodeURIComponent(category)}` : '/guides');

export const getGuide = (slug) => api(`/guides/${encodeURIComponent(slug)}`);
