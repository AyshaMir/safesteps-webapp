import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import LoadingPage from '../../components/LoadingPage';
import WarningBox from '../../components/WarningBox';

import {
  ChevronRightIcon,
  HeartPulseIcon,
  ShieldCheckIcon,
} from '../../components/icons';

import {
  BleedingArt,
  BurnArt,
  ChokingArt,
  FaintingArt,
} from '../../components/guideArt';

import {
  HouseLine,
  Fire,
  CloudRain,
  Sun,
} from '@phosphor-icons/react';

import { getGuides } from './guidesApi';

// One illustration per emergency, keyed by the guide's `icon` field. Medical
// cards show body "universal signs"; disasters show warning-sign placards, all
// in the Learn palette. New guides fall back to their category icon until they
// get an entry here.
const GUIDE_ICONS = {
  earthquake: HouseLine,
  fire: Fire,
  'heavy-rainfall': CloudRain,
  heatwave: Sun,
  'severe-bleeding': BleedingArt,
  burns: BurnArt,
  choking: ChokingArt,
  fainting: FaintingArt,
};

// Learn (SCREENS.md §5): one screen, Medical then Disasters, 4 cards each.
// Each card opens the full guide at /guides/:slug.
export default function LearnPage() {
  const [guides, setGuides] = useState(null);
  const [error, setError] = useState(false);

  function load() {
    setError(false);
    setGuides(null);
    getGuides()
      .then((data) => setGuides(data.guides))
      .catch(() => setError(true));
  }

  useEffect(() => {
    let cancelled = false;
    getGuides()
      .then((data) => !cancelled && setGuides(data.guides))
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <Layout>
        <div className="learn">
          <h1 className="h1">Learn</h1>
          <WarningBox title="Couldn't load the guides" onRetry={load}>
            <p>Please check your connection and try again.</p>
          </WarningBox>
        </div>
      </Layout>
    );
  }

  if (!guides) return <LoadingPage />;

  const medical = guides.filter((g) => g.category === 'medical');
  const disasters = guides.filter((g) => g.category === 'natural');

  return (
    <Layout>
      <div className="learn">
        <header className="prepare-heading">
          <h2>Learn</h2>
          <p>First aid and disaster guides to read calmly.</p>
        </header>

        <GuideSection title="MEDICAL EMERGENCIES" category="medical" guides={medical} />
        <GuideSection title="DISASTERS" category="natural" guides={disasters} />
      </div>
    </Layout>
  );
}

function GuideSection({ title, category, guides }) {
  if (guides.length === 0) return null;
  const fallback = category === 'medical' ? HeartPulseIcon : ShieldCheckIcon;

  return (
    <section className="emergency-section">
      <h2 className="h2">{title}</h2>
      <div className="learn__list">
        {guides.map((guide) => {
          const Icon = GUIDE_ICONS[guide.icon] ?? fallback;
          return (
            <Link key={guide.slug} to={`/guides/${guide.slug}`} className="prepare-card learn-card">
              <span className={`learn-card__icon learn-card__icon--${category}`}>
                {category === 'medical' ? (
                  <Icon size={40} />
                ) : (
                  <Icon size={32} weight="duotone" />
                )}
              </span>
              <span className="learn-card__text">
                <span className="card__title">{guide.title}</span>
              </span>
              <ChevronRightIcon className="learn-card__chevron" size={20} />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
