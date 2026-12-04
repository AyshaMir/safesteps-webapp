import { getGuides, getGuide } from '../features/learn/guidesApi';

// After the app loads, quietly fetch every published guide once so the whole
// set is cached by the service worker for offline use (PLAN.md §9). Best-effort:
// if we're offline or the server is down, we just try again next load.
let started = false;

export async function prefetchGuides() {
  if (started) return;
  started = true;
  try {
    const { guides } = await getGuides();
    await Promise.all(guides.map((g) => getGuide(g.slug).catch(() => {})));
  } catch {
    // Offline or server unavailable: nothing to warm yet.
    started = false;
  }
}
