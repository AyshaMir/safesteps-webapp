
import {
  getGuides,
  getGuide,
} from '../features/learn/guidesApi';

let started = false;

export async function prefetchGuides() {
  if (
    started ||
    !navigator.onLine ||
    !('serviceWorker' in navigator) ||
    import.meta.env.DEV
  ) {
    return;
  }

  started = true;

  try {
    await navigator.serviceWorker.ready;

    if (!navigator.serviceWorker.controller) {
      await new Promise(resolve => {
        navigator.serviceWorker.addEventListener(
          'controllerchange',
          resolve,
          { once: true }
        );
      });
    }

    const { guides } = await getGuides();

    const results = await Promise.allSettled(
      guides.map(guide => getGuide(guide.slug))
    );

    const failed = results.filter(
      result => result.status === 'rejected'
    ).length;

    console.info(
      `SafeSteps offline guides: ${guides.length - failed}/${guides.length} fetched`
    );

    if (failed > 0) {
      started = false;
    }
  } catch {
    started = false;
  }
}
