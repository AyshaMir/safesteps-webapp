import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../AdminLayout';
import Button from '../../../components/Button';
import TextField from '../../../components/TextField';
import WarningBox from '../../../components/WarningBox';
import { createGuide, getGuide, SECTION_TEMPLATES, updateGuide } from './adminGuidesApi';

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
    const template = SECTION_TEMPLATES[category] ?? [];
    setForm((f) => {
      const byKey = Object.fromEntries((f.sections ?? []).map((s) => [s.key, s.items]));
      const sections = template.map((t) => ({ key: t.key, title: t.title, items: byKey[t.key] ?? [] }));
      return { ...f, category, sections };
    });
    setErrors((e) => ({ ...e, category: null }));
  }

  const setSectionItems = (key, text) =>
    setForm((f) => ({
      ...f,
      sections: f.sections.map((s) => (s.key === key ? { ...s, items: text.split('\n') } : s)),
    }));

  // Emergency steps ------------------------------------------------------------
  const setSteps = (steps) => setForm((f) => ({ ...f, emergencySteps: steps }));
  const updateStep = (i, patch) =>
    setSteps(form.emergencySteps.map((st, idx) => (idx === i ? { ...st, ...patch } : st)));
  const addStep = () =>
    setSteps([...form.emergencySteps, { type: 'instruction', text: '', yes: null, no: null }]);
  const removeStep = (i) => setSteps(form.emergencySteps.filter((_, idx) => idx !== i));
  const moveStep = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= form.emergencySteps.length) return;
    const steps = [...form.emergencySteps];
    [steps[i], steps[j]] = [steps[j], steps[i]];
    setSteps(steps);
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
        title: s.title,
        items: s.items.map((i) => i.trim()).filter(Boolean),
      })),
      emergencySteps: form.emergencySteps
        .filter((st) => st.text.trim())
        .map((st) =>
          st.type === 'question'
            ? { type: 'question', text: st.text.trim(), yes: st.yes, no: st.no }
            : { type: 'instruction', text: st.text.trim() }
        ),
      sources: form.sources
        .map((s) => ({ label: s.label.trim(), url: s.url.trim() }))
        .filter((s) => s.label && s.url),
      published,
    };
  }

  async function save(published) {
    const found = {};
    if (!form.title.trim()) found.title = 'Enter a title';
    if (!form.slug.trim()) found.slug = 'Enter a slug';
    if (!['natural', 'medical'].includes(form.category)) found.category = 'Choose a category';
    if (!form.pickerLabel.trim()) found.pickerLabel = 'Enter a picker label';
    setErrors(found);
    setFormError(null);
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      if (isNew) await createGuide(buildPayload(published));
      else await updateGuide(id, buildPayload(published));
      navigate('/admin');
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
        <div className="admin-page__head">
          <h1 className="h1">{isNew ? 'New guide' : 'Edit guide'}</h1>
          <button type="button" className="text-btn" onClick={() => navigate('/admin')}>
            ‹ Back to guides
          </button>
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
            {!form.category && <p className="muted">Choose a category to set the sections.</p>}
            {form.sections.map((section) => (
              <div className="field" key={section.key}>
                <label className="field__label" htmlFor={`sec-${section.key}`}>{section.title}</label>
                <textarea
                  id={`sec-${section.key}`}
                  className="field__input editor__textarea"
                  rows={5}
                  value={section.items.join('\n')}
                  onChange={(e) => setSectionItems(section.key, e.target.value)}
                />
                <p className="field__hint">One bullet per line.</p>
              </div>
            ))}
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
          </fieldset>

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
