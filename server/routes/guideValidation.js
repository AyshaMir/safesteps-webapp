function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidUrl(value) {
  if (!isNonEmptyString(value)) return false;

  try {
    const url = new URL(value.trim());
    return ['http:', 'https:'].includes(url.protocol);
  } catch {
    return false;
  }
}

function validateEmergencySteps(steps, published) {
  if (!Array.isArray(steps)) {
    return 'Emergency steps must be an array.';
  }

  if (steps.length === 0) {
    return published
      ? 'Add at least one emergency step before publishing.'
      : null;
  }

  const edges = [];

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];

    if (!step || !['instruction', 'question'].includes(step.type)) {
      return `Step ${i + 1} has an invalid type.`;
    }

    if (!isNonEmptyString(step.text)) {
      return `Step ${i + 1} cannot be empty.`;
    }

    if (step.type === 'question') {
      const targets = [step.yes, step.no];

      for (const target of targets) {
        if (target === null) continue;

        if (
          !Number.isInteger(target) ||
          target < 0 ||
          target >= steps.length
        ) {
          return `Step ${i + 1} has an invalid branching destination.`;
        }

        if (target === i) {
          return `Step ${i + 1} cannot point to itself.`;
        }
      }

      edges.push(targets);
    } else {
      edges.push([
        i + 1 < steps.length ? i + 1 : null
      ]);
    }
  }

  if (!published) return null;

  const reachable = new Set();
  const pending = [0];

  while (pending.length > 0) {
    const current = pending.pop();

    if (current === null || reachable.has(current)) {
      continue;
    }

    reachable.add(current);

    for (const target of edges[current]) {
      pending.push(target);
    }
  }

  for (let i = 0; i < steps.length; i++) {
    if (!reachable.has(i)) {
      return `Step ${i + 1} cannot be reached from the first step.`;
    }
  }

  const canFinish = new Set();
  let changed = true;

  while (changed) {
    changed = false;

    for (let i = 0; i < edges.length; i++) {
      if (canFinish.has(i)) continue;

      const hasExit = edges[i].some(
        target => target === null || canFinish.has(target)
      );

      if (hasExit) {
        canFinish.add(i);
        changed = true;
      }
    }
  }

  for (let i = 0; i < steps.length; i++) {
    if (!canFinish.has(i)) {
      return `Step ${i + 1} has no possible path to the end.`;
    }
  }

  return null;
}

function validateGuide(guide) {
  if (!guide || typeof guide !== 'object') {
    return 'Invalid guide data.';
  }

  if (!isNonEmptyString(guide.title)) {
    return 'Enter a guide title.';
  }

  if (
    !isNonEmptyString(guide.slug) ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(guide.slug.trim())
  ) {
    return 'Use a valid lowercase slug.';
  }

  if (!['medical', 'natural'].includes(guide.category)) {
    return 'Choose a valid category.';
  }

  if (!isNonEmptyString(guide.pickerLabel)) {
    return 'Enter a picker label.';
  }

  if (typeof guide.published !== 'boolean') {
    return 'Published must be true or false.';
  }

  const stepError = validateEmergencySteps(
    guide.emergencySteps ?? [],
    guide.published
  );

  if (stepError) return stepError;

  const sources = guide.sources ?? [];

  if (!Array.isArray(sources)) {
    return 'Sources must be an array.';
  }

  for (const source of sources) {
    if (
      !source ||
      !isNonEmptyString(source.label) ||
      !isValidUrl(source.url)
    ) {
      return 'Each source must have a label and valid HTTP or HTTPS URL.';
    }
  }

  if (guide.published) {
    if (!isNonEmptyString(guide.summary)) {
      return 'Add a summary before publishing.';
    }

    if (
      !Array.isArray(guide.sections) ||
      guide.sections.length === 0
    ) {
      return 'Add at least one guide section before publishing.';
    }

    const sectionKeys = new Set();

    for (const section of guide.sections) {
      if (
        !section ||
        !isNonEmptyString(section.key) ||
        !isNonEmptyString(section.title)
      ) {
        return 'Every section must have a key and title.';
      }

      if (sectionKeys.has(section.key)) {
        return 'Guide section keys must be unique.';
      }

      sectionKeys.add(section.key);

      if (
        !Array.isArray(section.items) ||
        section.items.length === 0 ||
        !section.items.every(isNonEmptyString)
      ) {
        return `Complete the ${section.title} section before publishing.`;
      }
    }

    if (sources.length === 0) {
      return 'Add reference sources before publishing.';
    }
  }

  return null;
}

module.exports = {
  validateGuide,
  validateEmergencySteps,
};