import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Layout from '../../components/Layout';
import LoadingPage from '../../components/LoadingPage';
import WarningBox from '../../components/WarningBox';
import { getGuide } from './guidesApi';
import { ArrowLeft } from '@phosphor-icons/react';
import { variantGroupFor } from './guideVariants';

// Shown once at the top of every guide (SCREENS.md §6 note).
const DISCLAIMER = "First-aid guidance only. It doesn't replace training or a doctor.";

// Section keys whose items are "Don't" advice: shown in warning amber with "!".
const DONT_KEYS = new Set(['doNot', 'whatNotToDo', 'mistakes']);

export default function GuidePage() {
  const { slug } = useParams();
  const [state, setState] = useState({ slug: null, guide: null, error: null });

  function load() {
    getGuide(slug)
      .then((data) => setState({ slug, guide: data.guide, error: null }))
      .catch((err) =>
        setState({ slug, guide: null, error: err.status === 404 ? 'notfound' : 'load' })
      );
  }

  useEffect(() => {
    let cancelled = false;
    getGuide(slug)
      .then((data) => !cancelled && setState({ slug, guide: data.guide, error: null }))
      .catch(
        (err) =>
          !cancelled &&
          setState({ slug, guide: null, error: err.status === 404 ? 'notfound' : 'load' })
      );
    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Only trust data that matches the slug in the URL right now (shows loading
  // while navigating from one guide to another).
  const ready = state.slug === slug;
  const guide = ready ? state.guide : null;
  const error = ready ? state.error : null;

  const active = useActiveSection(guide ? guide.sections.map((s) => s.key) : []);

  if (error === 'notfound') {
    return (
      <Layout>
        <div className="guide">
          <h1 className="h1">Guide not found</h1>
          <p className="muted">That guide doesn&apos;t exist or isn&apos;t published yet.</p>
          <Link to="/learn" className="btn btn--secondary guide__start">
            Back to all guides
          </Link>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="guide">
          <WarningBox title="Couldn't load this guide" onRetry={load}>
            <p>Please check your connection and try again.</p>
          </WarningBox>
        </div>
      </Layout>
    );
  }

  if (!guide) return <LoadingPage />;

  function jumpTo(key) {
    document.getElementById(`section-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <Layout>
      <article className="guide">
        <Link
          to="/learn"
          className="back-button"
          aria-label="Back to Learn"
        >
          <ArrowLeft size={26} weight="bold" />
        </Link>

        <header className="guide__head">
          <h1>{guide.title}</h1>
          {guide.summary && <p>{guide.summary}</p>}
        </header>

        {variantGroupFor(guide.slug) && (
          <AgeToggle group={variantGroupFor(guide.slug)} current={guide.slug} />
        )}

        <p className="guide__disclaimer">{DISCLAIMER}</p>

        {guide.note && <p className="guide__note">{guide.note}</p>}

        <Link to={`/emergency/${guide.slug}`} className="btn btn--primary guide__start">
          Start step-by-step
        </Link>

        <nav className="guide-jump" aria-label="Guide sections">
          {guide.sections.map((s) => (
            <button
              key={s.key}
              type="button"
              className={`guide-jump__chip ${active === s.key ? 'is-active' : ''}`}
              onClick={() => jumpTo(s.key)}
            >
              {s.title}
            </button>
          ))}
        </nav>

        <div className="guide__sections">
          {guide.sections.map((section) => (
            <GuideSection key={section.key} section={section} />
          ))}
        </div>

        {guide.sources?.length > 0 && <Sources sources={guide.sources} />}
      </article>
    </Layout>
  );
}

// Age chooser shown on guides that have an under-1 / over-1 variant (choking).
// The current guide is the active chip; the other is a link to its guide.
function AgeToggle({ group, current }) {
  return (
    <div className="guide-agetoggle">
      <span className="guide-agetoggle__q">{group.question}</span>
      <div className="guide-agetoggle__options" role="group" aria-label={group.question}>
        {group.options.map((o) =>
          o.slug === current ? (
            <span key={o.slug} className="guide-agetoggle__btn is-active" aria-current="true">
              {o.label}
            </span>
          ) : (
            <Link key={o.slug} to={`/guides/${o.slug}`} className="guide-agetoggle__btn">
              {o.label}
            </Link>
          )
        )}
      </div>
      {group.caption && <p className="guide-agetoggle__caption">{group.caption}</p>}
    </div>
  );
}

function GuideSection({ section }) {
  const isDont = DONT_KEYS.has(section.key);
  return (
    <section id={`section-${section.key}`} className="guide-section">
      <h2 className="h2">{section.title}</h2>
      <ul className={`guide-list ${isDont ? 'guide-list--dont' : ''}`}>
        {section.items.map((item, i) => (
          <li key={i} className="guide-list__item">
            {isDont && (
              <span className="bang" aria-hidden="true">
                !
              </span>
            )}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Sources({ sources }) {
  return (
    <footer className="guide-sources">
      <h2 className="h2">Sources</h2>
      <ul className="guide-sources__list">
        {sources.map((s, i) => (
          <li key={i}>
            <a href={s.url} target="_blank" rel="noreferrer noopener">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

// Highlights the jump-bar chip for the section currently in view.
function useActiveSection(keys) {
  const signature = keys.join(',');
  const [active, setActive] = useState(keys[0]);

  useEffect(() => {
    const els = keys
      .map((k) => document.getElementById(`section-${k}`))
      .filter(Boolean);
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id.replace('section-', ''));
      },
      { rootMargin: '-70px 0px -60% 0px', threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signature]);

  return active;
}
