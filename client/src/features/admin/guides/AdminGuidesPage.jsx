import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../AdminLayout';
import WarningBox from '../../../components/WarningBox';
import { listGuides, setPublished } from './adminGuidesApi';

const CATEGORY_LABELS = { medical: 'Medical', natural: 'Disasters' };

// Admin: Guides (SCREENS.md §15). Table with search and a "Show drafts" toggle,
// each guide marked Draft or Published. No delete: unpublish instead.
export default function AdminGuidesPage() {
  const [guides, setGuides] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [search, setSearch] = useState('');
  const [showDrafts, setShowDrafts] = useState(true);

  const fetchGuides = useCallback(
    () =>
      listGuides()
        .then((data) => setGuides(data.guides))
        .catch((err) => setLoadError(err.message)),
    []
  );

  useEffect(() => {
    fetchGuides();
  }, [fetchGuides]);

  function retry() {
    setLoadError(null);
    fetchGuides();
  }

  const replace = (guide) =>
    setGuides((prev) => prev.map((g) => (g._id === guide._id ? guide : g)));

  const groups = useMemo(() => {
    const term = search.trim().toLowerCase();
    const matches = (g) =>
      (showDrafts || g.published) &&
      (!term ||
        g.title.toLowerCase().includes(term) ||
        g.slug.toLowerCase().includes(term) ||
        (g.pickerLabel ?? '').toLowerCase().includes(term));
    const rows = (guides ?? []).filter(matches);
    return ['medical', 'natural']
      .map((category) => ({ category, rows: rows.filter((g) => g.category === category) }))
      .filter((group) => group.rows.length > 0);
  }, [guides, search, showDrafts]);

  const publishedCount = (guides ?? []).filter((g) => g.published).length;

  return (
    <AdminLayout>
      <div className="admin-page">
        <div className="admin-page__head">
          <h1 className="h1">Guides</h1>
          {guides && (
            <p className="muted">
              {publishedCount} of {guides.length} published. Users only see published guides.
            </p>
          )}
        </div>

        {loadError && (
          <WarningBox title="Couldn't load guides" onRetry={retry}>
            {loadError}
          </WarningBox>
        )}

        {!guides && !loadError && (
          <div className="skeleton" aria-busy="true" aria-label="Loading">
            <div className="skeleton__block" />
            <div className="skeleton__block" />
            <div className="skeleton__block" />
          </div>
        )}

        {guides && (
          <div className="admin-toolbar">
            <input
              className="field__input admin-toolbar__search"
              type="search"
              placeholder="Search guides"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search guides"
            />
            <label className="admin-toolbar__toggle">
              <input
                type="checkbox"
                checked={showDrafts}
                onChange={(e) => setShowDrafts(e.target.checked)}
              />
              Show drafts
            </label>
            <Link to="/admin/guides/new" className="btn btn--primary">
              New guide
            </Link>
          </div>
        )}

        {guides && groups.length === 0 && (
          <p className="empty">No guides match. Try a different search, or add one.</p>
        )}

        {groups.map(({ category, rows }) => (
          <section key={category} className="admin-group">
            <h2 className="h2">{CATEGORY_LABELS[category]}</h2>
            <ul className="admin-list">
              {rows.map((guide) => (
                <GuideRow key={guide._id} guide={guide} onSaved={replace} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </AdminLayout>
  );
}

function GuideRow({ guide, onSaved }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function togglePublished(published) {
    setBusy(true);
    setError(null);
    try {
      const data = await setPublished(guide._id, published);
      onSaved(data.guide);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <li className="admin-row">
      <span className="admin-row__name">
        {guide.title}
        <span className="admin-row__sub">{guide.pickerLabel}</span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={guide.published}
        aria-label={`${guide.title}: ${guide.published ? 'Published' : 'Draft'}`}
        className={`status-toggle ${guide.published ? 'status-toggle--on' : ''}`}
        disabled={busy}
        onClick={() => togglePublished(!guide.published)}
      >
        <span className="status-toggle__knob" aria-hidden="true" />
        <span className="status-toggle__label">{guide.published ? 'Published' : 'Draft'}</span>
      </button>
      <Link to={`/admin/guides/${guide._id}/edit`} className="text-btn">
        Edit
      </Link>
      {error && (
        <p className="field__error admin-row__error">
          <span className="bang" aria-hidden="true">
            !
          </span>
          {error}
        </p>
      )}
    </li>
  );
}
