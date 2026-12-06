import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../AdminLayout';
import Button from '../../../components/Button';
import TextField from '../../../components/TextField';
import WarningBox from '../../../components/WarningBox';
import { createGuide, getGuide, SECTION_TEMPLATES, updateGuide } from './adminGuidesApi';
import EmergencyPreview from './EmergencyPreview';

const BLANK = {
  title: '', slug: '', category: '', pickerLabel: '', summary: '', note: '', icon: '',
  sections: [], emergencySteps: [], sources: [],
};

// Shapes a loaded guide into editable form state (items/steps/sources always arrays).
function toForm(guide) {
  return {
    title: guide.title ?? '', slug: guide.slug ?? '', category: guide.category ?? '',
    pickerLabel: guide.pickerLabel ?? '', summary: guide.summary ?? '',
    note: guide.note ?? '', icon: guide.icon ?? '',
    sections: (guide.sections ?? []).map((s) => ({ key: s.key, title: s.title, items: [...(s.items ?? [])] })),
    emergencySteps: (guide.emergencySteps ?? []).map((st) => ({
      type: st.type, text: st.text ?? '',
      image: st.image ?? '',
      yes: st.yes ?? null, no: st.no ?? null,
    })),
    sources: (guide.sources ?? []).map((s) => ({ label: s.label ?? '', url: s.url ?? '' })),
  };
}

export default function GuideEditorPage() {
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();

  const [form, setForm] = useState(isNew ? BLANK : null);
  const [loadError, setLoadError] = useState(null);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (isNew) return;
    let cancelled = false;
    getGuide(id)
      .then((data) => !cancelled && setForm(toForm(data.guide)))
      .catch((err) => !cancelled && setLoadError(err.message));
    return () => {
      cancelled = true;
    };
  }, [id, isNew]);

  if (loadError) {
    return (
      <AdminLayout>
        <div className="admin-page">
          <WarningBox title="Couldn't load this guide">{loadError}</WarningBox>
        </div>
      </AdminLayout>
    );
  }

  if (!form) {
    return (
      <AdminLayout>
        <div className="skeleton" aria-busy="true" aria-label="Loading">
          <div className="skeleton__block" />
          <div className="skeleton__block" />
        </div>
      </AdminLayout>
    );
  }

  const set = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: null }));
  };

  // Switching category resets the section list to that format's keys, keeping
  // any items whose key still exists.

  function changeCategory(category) {
    setForm((f) => ({
      ...f,
      category,
      sections: f.sections.length > 0
        ? f.sections
        : (SECTION_TEMPLATES[category] ?? []).map((section) => ({
          key: section.key,
          title: section.title,
          items: [],
        })),
    }));

    setErrors((e) => ({ ...e, category: null }));
  }

  function updateSection(key, patch) {
    setForm((f) => ({
      ...f,
      sections: f.sections.map((section) =>
        section.key === key
          ? { ...section, ...patch }
          : section
      ),
    }));
  }

  function addSection() {
    setForm((f) => {
      let number = 1;

      while (
        f.sections.some(
          (section) => section.key === `section-${number}`
        )
      ) {
        number++;
      }

      return {
        ...f,
        sections: [
          ...f.sections,
          {
            key: `section-${number}`,
            title: '',
            items: [],
          },
        ],
      };
    });
  }

  function removeSection(key) {
    setForm((f) => ({
      ...f,
      sections: f.sections.filter(
        (section) => section.key !== key
      ),
    }));
  }

  function moveSection(index, direction) {
    setForm((f) => {
      const target = index + direction;

      if (target < 0 || target >= f.sections.length) {
        return f;
      }

      const sections = [...f.sections];

      [sections[index], sections[target]] = [
        sections[target],
        sections[index],
      ];

      return { ...f, sections };
    });
  }


  // Emergency steps ------------------------------------------------------------
  const setSteps = (steps) => setForm((f) => ({ ...f, emergencySteps: steps }));
  const updateStep = (i, patch) =>
    setSteps(form.emergencySteps.map((st, idx) => (idx === i ? { ...st, ...patch } : st)));
  const addStep = () =>
    setSteps([
      ...form.emergencySteps,
      {
        type: 'instruction',
        text: '',
        image: '',
        yes: null,
        no: null,
      },
    ]);
  const removeStep = (i) => {
    const referenced = form.emergencySteps.some(
      (step, index) =>
        index !== i &&
        step.type === 'question' &&
        (step.yes === i || step.no === i)
    );

    if (referenced) {
      setFormError(
        `Step ${i + 1} is referenced by a question. Change its branching destinations before removing it.`
      );
      return;
    }

    const remap = (target) => {
      if (target === null) return null;
      return target > i ? target - 1 : target;
    };

    const steps = form.emergencySteps
      .filter((_, index) => index !== i)
      .map((step) => ({
        ...step,
        yes: remap(step.yes),
        no: remap(step.no),
      }));

    setFormError(null);
    setSteps(steps);
  };

  const moveStep = (i, dir) => {
    const j = i + dir;

    if (j < 0 || j >= form.emergencySteps.length) return;

    const steps = [...form.emergencySteps];

    [steps[i], steps[j]] = [steps[j], steps[i]];

    const remap = (target) => {
      if (target === i) return j;
      if (target === j) return i;
      return target;
    };

    setSteps(
      steps.map((step) => ({
        ...step,
        yes: remap(step.yes),
        no: remap(step.no),
      }))
    );

    setFormError(null);
  };

  // Sources --------------------------------------------------------------------
  const setSources = (sources) => setForm((f) => ({ ...f, sources }));
  const updateSource = (i, patch) =>
    setSources(form.sources.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));
  const addSource = () => setSources([...form.sources, { label: '', url: '' }]);
  const removeSource = (i) => setSources(form.sources.filter((_, idx) => idx !== i));

  // Save -----------------------------------------------------------------------
  function buildPayload(published) {
    return {
      title: form.title.trim(),
      slug: form.slug.trim().toLowerCase(),
      category: form.category,
      pickerLabel: form.pickerLabel.trim(),
      summary: form.summary.trim(),
      note: form.note.trim(),
      icon: form.icon.trim(),
      sections: form.sections.map((s) => ({
        key: s.key,
        title: s.title.trim(),
        items: s.items.map((i) => i.trim()).filter(Boolean),
      })),
      emergencySteps: form.emergencySteps.map((st) => ({
        type: st.type,
        text: st.text.trim(),
        image: st.image ?? '',
        yes: st.type === 'question' ? st.yes : null,
        no: st.type === 'question' ? st.no : null,
      })),
      sources: form.sources
        .map((s) => ({ label: s.label.trim(), url: s.url.trim() }))
        .filter((s) => s.label && s.url),
      published,
    };
  }

  function validateSteps(published) {
    const steps = form.emergencySteps;

    if (published && steps.length === 0) {
      return 'Add at least one emergency step before publishing.';
    }

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];

      if (!step.text.trim()) {
        return `Step ${i + 1} cannot be empty.`;
      }

      if (step.type === 'question') {
        for (const target of [step.yes, step.no]) {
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
      }
    }

    return null;
  }

  function isValidSourceUrl(value) {
    try {
      const url = new URL(value.trim());

      return ['http:', 'https:'].includes(url.protocol);
    } catch {
      return false;
    }
  }

  async function save(published) {
    const found = {};
    if (!form.title.trim()) found.title = 'Enter a title';
    if (!form.slug.trim()) {
      found.slug = 'Enter a slug';
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug.trim())) {
      found.slug = 'Use lowercase letters, numbers and hyphens only';
    }
    if (!['natural', 'medical'].includes(form.category)) found.category = 'Choose a category';
    if (!form.pickerLabel.trim()) found.pickerLabel = 'Enter a picker label';
    setErrors(found);
    setFormError(null);
    if (Object.keys(found).length) return;

    const stepError = validateSteps(published);

    if (stepError) {
      setFormError(stepError);
      return;
    }

    if (published) {
      if (!form.summary.trim()) {
        setFormError('Add a summary before publishing.');
        return;
      }

      if (
        form.sections.length === 0 ||
        form.sections.some(
          section =>
            !section.title.trim() ||
            !section.items.some(item => item.trim()))
      ) {
        setFormError(
          'Complete all guide sections before publishing.'
        );
        return;
      }

      if (
        form.sources.length === 0 ||
        form.sources.some(
          source => !source.label.trim() || !source.url.trim()
        )
      ) {
        setFormError(
          'Add complete reference sources before publishing.'
        );
        return;
      }
    }
    const invalidSource = form.sources.some(
      source =>
        source.url.trim() &&
        !isValidSourceUrl(source.url)
    );

    if (invalidSource) {
      setFormError(
        'Reference URLs must be valid HTTP or HTTPS links.'
      );
      return;
    }

    setBusy(true);
    try {
      if (isNew) await createGuide(buildPayload(published));
      else await updateGuide(id, buildPayload(published));
      navigate('/admin/guides');
    } catch (err) {
      if (err.fields && Object.keys(err.fields).length) setErrors(err.fields);
      else setFormError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AdminLayout>
      <div className="admin-page editor">
        <div className="admin-page__head editor-heading">
          <button
            type="button"
            className="text-btn editor-back"
            onClick={() => navigate('/admin/guides')}
          >
            ‹ Back to guides
          </button>

          <h1 className="h1">
            {isNew ? 'Add emergency' : 'Edit emergency'}
          </h1>

          <p className="muted">
            Manage guide content and emergency instructions.
          </p>
        </div>

        {formError && <WarningBox title={formError} />}

        <form
          className="editor__form"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          {/* Basics */}
          <fieldset className="editor__group">
            <legend className="h2">Basics</legend>
            <TextField label="Title" value={form.title} onChange={(e) => set('title', e.target.value)} error={errors.title} />
            <TextField
              label="Slug"
              value={form.slug}
              onChange={(e) => set('slug', e.target.value)}
              error={errors.slug}
              hint="URL id, lowercase with hyphens, e.g. severe-bleeding"
            />
            <div className={`field ${errors.category ? 'field--error' : ''}`}>
              <label className="field__label" htmlFor="guide-category">Category</label>
              <select
                id="guide-category"
                className="field__input"
                value={form.category}
                onChange={(e) => changeCategory(e.target.value)}
              >
                <option value="">Choose…</option>
                <option value="medical">Medical</option>
                <option value="natural">Disasters (natural)</option>
              </select>
              {errors.category && (
                <p className="field__error"><span className="bang" aria-hidden="true">!</span>{errors.category}</p>
              )}
            </div>
            <TextField label="Picker label" value={form.pickerLabel} onChange={(e) => set('pickerLabel', e.target.value)} error={errors.pickerLabel} hint="Everyday words for the Emergency picker, e.g. Bad bleeding" />
            <TextField label="Summary" value={form.summary} onChange={(e) => set('summary', e.target.value)} />
            <TextField label="Icon" value={form.icon} onChange={(e) => set('icon', e.target.value)} hint="Icon keyword, usually the slug" />
            <div className="field">
              <label className="field__label" htmlFor="guide-note">Note (optional)</label>
              <textarea id="guide-note" className="field__input" rows={2} value={form.note} onChange={(e) => set('note', e.target.value)} />
              <p className="field__hint">Shown under the title, e.g. the choking age note.</p>
            </div>
          </fieldset>

          {/* Sections */}

          <fieldset className="editor__group">
            <legend className="h2">Sections</legend>

            <p className="muted">
              Add and arrange the detailed information shown in Learn.
            </p>

            {form.sections.map((section, index) => (
              <div className="step-card" key={section.key}>
                <div className="step-card__head">
                  <span className="step-card__num">
                    Section {index + 1}
                  </span>

                  <div className="step-card__move">
                    <button
                      type="button"
                      className="text-btn"
                      onClick={() => moveSection(index, -1)}
                      disabled={index === 0}
                      aria-label="Move section up"
                    >
                      ↑
                    </button>

                    <button
                      type="button"
                      className="text-btn"
                      onClick={() => moveSection(index, 1)}
                      disabled={index === form.sections.length - 1}
                      aria-label="Move section down"
                    >
                      ↓
                    </button>

                    <button
                      type="button"
                      className="text-btn text-btn--danger"
                      onClick={() => removeSection(section.key)}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <TextField
                  label="Section title"
                  value={section.title}
                  onChange={(e) =>
                    updateSection(section.key, {
                      title: e.target.value,
                    })
                  }
                />

                <div className="field">
                  <label
                    className="field__label"
                    htmlFor={`sec-${section.key}`}
                  >
                    Content
                  </label>

                  <textarea
                    id={`sec-${section.key}`}
                    className="field__input editor__textarea"
                    rows={5}
                    value={section.items.join('\n')}
                    onChange={(e) =>
                      updateSection(section.key, {
                        items: e.target.value.split('\n'),
                      })
                    }
                  />

                  <p className="field__hint">
                    One bullet per line.
                  </p>
                </div>
              </div>
            ))}

            <Button variant="secondary" onClick={addSection}>
              Add section
            </Button>
          </fieldset>


          {/* Emergency Mode steps */}
          <fieldset className="editor__group">
            <legend className="h2">Emergency Mode steps</legend>
            <p className="muted">
              One step per screen, 8 words or fewer. A question jumps to a step or ends; an instruction goes to the next step.
            </p>
            {form.emergencySteps.map((step, i) => (
              <StepCard
                key={i}
                step={step}
                index={i}
                total={form.emergencySteps.length}
                onChange={(patch) => updateStep(i, patch)}
                onMove={(dir) => moveStep(i, dir)}
                onRemove={() => removeStep(i)}
              />
            ))}
            <Button variant="secondary" onClick={addStep}>Add step</Button>
            <Button
              variant="secondary"
              onClick={() => setShowPreview(true)}
              disabled={form.emergencySteps.length === 0}
            >
              Preview Emergency Mode
            </Button>
          </fieldset>
          {showPreview && (
            <EmergencyPreview
              steps={form.emergencySteps}
              onClose={() => setShowPreview(false)}
            />
          )}
          {/* Sources */}
          <fieldset className="editor__group">
            <legend className="h2">Sources</legend>
            {form.sources.map((source, i) => (
              <div className="editor__source" key={i}>
                <TextField label="Label" value={source.label} onChange={(e) => updateSource(i, { label: e.target.value })} />
                <TextField label="URL" value={source.url} onChange={(e) => updateSource(i, { url: e.target.value })} />
                <button type="button" className="text-btn text-btn--danger" onClick={() => removeSource(i)}>Remove</button>
              </div>
            ))}
            <Button variant="secondary" onClick={addSource}>Add source</Button>
          </fieldset>

          <div className="editor__actions">
            <Button variant="secondary" onClick={() => save(false)} disabled={busy}>
              {busy ? 'Saving…' : 'Save as draft'}
            </Button>
            <Button onClick={() => save(true)} disabled={busy}>
              {busy ? 'Saving…' : 'Publish'}
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}

function StepCard({ step, index, total, onChange, onMove, onRemove }) {
  const isQuestion = step.type === 'question';
  const words = step.text.trim() ? step.text.trim().split(/\s+/).length : 0;

  return (
    <div className="step-card">
      <div className="step-card__head">
        <span className="step-card__num">Step {index + 1}</span>
        <div className="step-card__move">
          <button type="button" className="text-btn" onClick={() => onMove(-1)} disabled={index === 0} aria-label="Move up">↑</button>
          <button type="button" className="text-btn" onClick={() => onMove(1)} disabled={index === total - 1} aria-label="Move down">↓</button>
          <button type="button" className="text-btn text-btn--danger" onClick={onRemove}>Remove</button>
        </div>
      </div>

      <div className="step-card__row">
        <div className="field step-card__type">
          <label className="field__label" htmlFor={`step-type-${index}`}>Type</label>
          <select
            id={`step-type-${index}`}
            className="field__input"
            value={step.type}
            onChange={(e) => onChange({ type: e.target.value })}
          >
            <option value="instruction">Instruction</option>
            <option value="question">Question</option>
          </select>
        </div>
        <div className="field step-card__text">
          <label className="field__label" htmlFor={`step-text-${index}`}>Text on screen</label>
          <input
            id={`step-text-${index}`}
            className="field__input"
            value={step.text}
            onChange={(e) => onChange({ text: e.target.value })}
          />
          <p className={`field__hint ${words > 8 ? 'field__hint--warn' : ''}`}>{words}/8 words</p>
        </div>
      </div>

      <div className="field">
        <label className="field__label" htmlFor={`step-image-${index}`}>Illustration path</label>
        <input
          id={`step-image-${index}`}
          className="field__input"
          value={step.image}
          placeholder="/images/emergency/example.webp"
          onChange={(e) => onChange({ image: e.target.value.trim() })}
        />
      </div>

      {isQuestion && (
        <div className="step-card__jumps">
          <JumpSelect label="If YES go to" value={step.yes} total={total} onChange={(v) => onChange({ yes: v })} />
          <JumpSelect label="If NO go to" value={step.no} total={total} onChange={(v) => onChange({ no: v })} />
        </div>
      )}
    </div>
  );
}

// Value is a 0-based step index or null (= End / What now).
function JumpSelect({ label, value, total, onChange }) {
  return (
    <div className="field">
      <label className="field__label">{label}</label>
      <select
        className="field__input"
        value={value === null || value === undefined ? 'end' : String(value)}
        onChange={(e) => onChange(e.target.value === 'end' ? null : Number(e.target.value))}
      >
        <option value="end">End (What now)</option>
        {Array.from({ length: total }, (_, i) => (
          <option key={i} value={i}>Step {i + 1}</option>
        ))}
      </select>
    </div>
  );
}
