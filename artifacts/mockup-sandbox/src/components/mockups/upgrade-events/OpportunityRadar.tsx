import { useMemo, useState } from 'react';
import { Bell, Bookmark, BookmarkCheck, CalendarDays, Check, ChevronRight, CircleHelp, Clock3, ExternalLink, Filter, MapPin, Settings2, ShieldCheck, Sparkles, Target, X } from 'lucide-react';
import './OpportunityRadar.css';

type Opportunity = {
  id: string;
  title: string;
  organizer: string;
  category: string;
  city: string;
  date: string;
  deadline: string;
  format: string;
  fee: string;
  fit: number;
  note: string;
  description: string;
};

const opportunities: Opportunity[] = [
  {
    id: 'open-source',
    title: 'Open Source Sprint',
    organizer: 'Microsoft Reactor',
    category: 'Coding',
    city: 'Chennai',
    date: '29 Aug 2025',
    deadline: '22 Aug',
    format: 'In-person',
    fee: 'Free',
    fit: 88,
    note: 'Strong match for your coding + Chennai signal',
    description: 'A focused weekend for first contributions, good issues, and the people who maintain the tools you already use.',
  },
  {
    id: 'build-bharat',
    title: 'Build for Bharat 2025',
    organizer: 'IIT Madras',
    category: 'Hackathons',
    city: 'Chennai',
    date: '30 Aug 2025',
    deadline: '24 Aug',
    format: 'In-person',
    fee: 'Free',
    fit: 94,
    note: 'Matches 3 of your saved interests',
    description: 'Build a useful prototype with a small team, real users in mind, and mentors close enough to challenge your first idea.',
  },
  {
    id: 'future-stack',
    title: 'The Future Stack · Series 2',
    organizer: 'Google Developer Groups',
    category: 'AI / ML',
    city: 'Online',
    date: '06 Sep 2025',
    deadline: '01 Sep',
    format: 'Online',
    fee: '₹199',
    fit: 81,
    note: 'A stretch opportunity for your AI / ML interest',
    description: 'A practical online lab moving from model concepts to small, explainable products you can show in a portfolio.',
  },
  {
    id: 'secure-systems',
    title: 'Secure Systems Challenge',
    organizer: 'IEEE Student Chapter',
    category: 'Cybersecurity',
    city: 'Bengaluru',
    date: '12 Sep 2025',
    deadline: '07 Sep',
    format: 'Online',
    fee: '₹199',
    fit: 66,
    note: 'A useful adjacent skill to explore',
    description: 'Work through a realistic security brief, learn from the debrief, and leave with a clear map of what to learn next.',
  },
];

type FilterKey = 'for-you' | 'week' | 'online';

const navItems = [
  { id: 'for-you', label: 'For you', icon: Target },
  { id: 'week', label: 'Deadline watch', icon: Clock3 },
  { id: 'saved', label: 'My shortlist', icon: Bookmark },
];

function Wordmark() {
  return (
    <div className="oe-wordmark" aria-label="UPGRADE">
      <span className="oe-mark" aria-hidden="true"><i /><i /><i /></span>
      UPGRADE
    </div>
  );
}

export function OpportunityRadar() {
  const [activeNav, setActiveNav] = useState('for-you');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('for-you');
  const [saved, setSaved] = useState<string[]>(['build-bharat']);
  const [selected, setSelected] = useState<Opportunity | null>(null);
  const [tuneOpen, setTuneOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [signal, setSignal] = useState('coding, AI / ML, Chennai');

  const visible = useMemo(() => {
    if (activeNav === 'saved') return opportunities.filter((item) => saved.includes(item.id));
    if (activeFilter === 'week') return opportunities.filter((item) => ['22 Aug', '24 Aug'].includes(item.deadline));
    if (activeFilter === 'online') return opportunities.filter((item) => item.format === 'Online');
    return opportunities;
  }, [activeFilter, activeNav, saved]);

  const toggleSaved = (id: string) => {
    setSaved((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      setNotice(current.includes(id) ? 'Removed from your shortlist' : 'Added to your shortlist');
      window.setTimeout(() => setNotice(''), 2200);
      return next;
    });
  };

  const selectNav = (id: string) => {
    setActiveNav(id);
    if (id === 'week') setActiveFilter('week');
    if (id === 'for-you') setActiveFilter('for-you');
  };

  const applySignal = () => {
    setTuneOpen(false);
    setNotice('Your signal is tuned for the next refresh');
    window.setTimeout(() => setNotice(''), 2200);
  };

  return (
    <div className="oe-screen">
      <aside className="oe-sidebar">
        <Wordmark />
        <div className="oe-nav-label">YOUR WORKSPACE</div>
        <nav className="oe-nav" aria-label="Opportunity views">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" data-active={activeNav === id} onClick={() => selectNav(id)}>
              <Icon />
              <span>{label}</span>
              {id === 'saved' && <span className="oe-nav-count">{saved.length}</span>}
              {id === 'week' && <span className="oe-nav-count">2</span>}
            </button>
          ))}
          <button type="button" data-active={false} onClick={() => { setActiveNav('for-you'); setTuneOpen(true); }}>
            <Settings2 />
            <span>Tune my signal</span>
          </button>
        </nav>
        <div className="oe-sidebar-bottom">
          <div className="oe-signal-mini">
            <span className="oe-mono">SIGNAL STRENGTH</span>
            <strong>78 / 100</strong>
            <p>Save one more event to sharpen your next shortlist.</p>
          </div>
          <button type="button" className="oe-tune" onClick={() => setTuneOpen((open) => !open)}>
            <Filter size={13} /> {tuneOpen ? 'Close signal editor' : 'Edit preferences'}
          </button>
          {tuneOpen && (
            <div className="oe-tune-panel">
              <p>Tell the radar what should move closer to the top.</p>
              <input className="oe-tune-input" value={signal} onChange={(event) => setSignal(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && applySignal()} aria-label="Edit opportunity signal" />
              <button type="button" className="oe-tune" onClick={applySignal}><Check size={13} /> Save signal</button>
            </div>
          )}
        </div>
      </aside>

      <main className="oe-main">
        <header className="oe-topbar">
          <div className="oe-breadcrumb"><b>UPGRADE</b> <ChevronRight size={11} /> Opportunity radar</div>
          <div className="oe-top-actions">
            <button type="button" className="oe-icon-button" aria-label="Open notifications" onClick={() => { setNotice('You have 2 deadlines to review'); window.setTimeout(() => setNotice(''), 2200); }}>
              <Bell size={16} /><span className="oe-notification-dot" />
            </button>
            <span className="oe-avatar" aria-label="Aarav Mehta">AM</span>
          </div>
        </header>

        <section className="oe-hero">
          <div>
            <span className="oe-kicker">MONDAY / 18 AUGUST 2025</span>
            <h1>Put your <em>curiosity</em> on a calendar.</h1>
            <p>One clear view of the opportunities worth making time for.</p>
          </div>
          <div className="oe-date-stamp">
            <span className="oe-kicker">NEXT SIGNAL</span>
            <strong>2 deadlines</strong>
            <span>before the weekend</span>
          </div>
        </section>

        <section className="oe-board" aria-label="Opportunity overview">
          <article className="oe-feature">
            <div className="oe-feature-header">
              <span className="oe-kicker">BEST FIT RIGHT NOW</span>
              <span className="oe-fit"><b>88</b> / 100 fit</span>
            </div>
            <h2>Open Source<br />Sprint</h2>
            <p>Microsoft Reactor · Coding · Chennai</p>
            <div className="oe-feature-meta">
              <span><CalendarDays size={14} /> 29 AUG</span>
              <span><MapPin size={14} /> IN-PERSON</span>
              <span><Sparkles size={14} /> FREE</span>
            </div>
          </article>
          <article className="oe-deadline-panel">
            <header>
              <div>
                <span className="oe-kicker">DEADLINE WATCH</span>
                <strong>Don’t miss the window.</strong>
              </div>
              <Clock3 size={18} />
            </header>
            <div className="oe-deadline-row">
              <div className="oe-deadline-day">FRI</div>
              <div><strong>Open Source Sprint</strong><span>Microsoft Reactor</span></div>
              <span className="oe-deadline-tag">4 days</span>
            </div>
            <div className="oe-deadline-row">
              <div className="oe-deadline-day">SUN</div>
              <div><strong>Build for Bharat 2025</strong><span>IIT Madras</span></div>
              <span className="oe-deadline-tag">6 days</span>
            </div>
            <button type="button" className="oe-tune" onClick={() => { setActiveNav('week'); setActiveFilter('week'); }}>
              View deadline watch <ChevronRight size={13} />
            </button>
          </article>
        </section>

        <section className="oe-controls">
          <div className="oe-filter-tabs" role="tablist" aria-label="Filter opportunities">
            {[
              ['for-you', 'For you'],
              ['week', 'This week'],
              ['online', 'Online only'],
            ].map(([id, label]) => (
              <button key={id} type="button" role="tab" data-active={activeFilter === id && activeNav !== 'saved'} onClick={() => { setActiveNav('for-you'); setActiveFilter(id as FilterKey); }}>
                {label}
              </button>
            ))}
          </div>
          <span className="oe-results-count">{visible.length} OPPORTUNITIES / SORTED BY FIT</span>
        </section>

        <section aria-labelledby="queue-heading">
          <div className="oe-queue-heading">
            <div>
              <h2 id="queue-heading">{activeNav === 'saved' ? 'Your shortlist' : 'The shortlist queue'}</h2>
              <p>{activeNav === 'saved' ? 'The ones you chose not to lose.' : 'A considered order, not an endless scroll.'}</p>
            </div>
            <span className="oe-mono">{String(visible.length).padStart(2, '0')} RESULTS</span>
          </div>
          <div className="oe-queue">
            {visible.length === 0 ? (
              <div className="oe-empty">
                <strong>Your shortlist is quiet.</strong>
                <p>Save an opportunity when it gives you a reason to move.</p>
                <button type="button" className="oe-reset" onClick={() => { setActiveNav('for-you'); setActiveFilter('for-you'); }}>Return to radar</button>
              </div>
            ) : visible.map((item) => (
              <div className="oe-queue-row" key={item.id} data-saved={saved.includes(item.id)}>
                <button type="button" className="oe-save" data-saved={saved.includes(item.id)} onClick={() => toggleSaved(item.id)} aria-label={saved.includes(item.id) ? `Remove ${item.title} from shortlist` : `Save ${item.title}`}>
                  {saved.includes(item.id) ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                </button>
                <div className="oe-event-title">
                  <strong>{item.title}</strong>
                  <span>{item.organizer} · {item.category}</span>
                </div>
                <div className="oe-cell">
                  <span className="oe-cell-label">Register by</span>
                  <span className="oe-cell-value">{item.deadline} <span className="oe-cell-label" style={{ display: 'inline', marginLeft: 3 }}>2025</span></span>
                </div>
                <div className="oe-cell">
                  <span className="oe-cell-label">Where</span>
                  <span className="oe-cell-value">{item.city}</span>
                </div>
                <div className="oe-row-fit high">{item.fit}</div>
                <button type="button" className="oe-row-action" onClick={() => setSelected(item)}>Open <ChevronRight size={12} /></button>
              </div>
            ))}
          </div>
        </section>

        <div style={{ display: 'flex', gap: 7, alignItems: 'center', marginTop: 18, color: 'var(--oe-subtle)', fontSize: 10 }}>
          <ShieldCheck size={13} color="var(--oe-coral)" /> Dates and details last checked 18 Aug 2025
        </div>
      </main>

      {notice && <div className="oe-notice" role="status">{notice}</div>}

      {selected && (
        <div className="oe-drawer-backdrop" role="presentation" onClick={(event) => event.target === event.currentTarget && setSelected(null)}>
          <aside className="oe-drawer" role="dialog" aria-modal="true" aria-labelledby="oe-drawer-title">
            <div className="oe-drawer-top">
              <span className="oe-kicker">OPPORTUNITY / DETAIL</span>
              <button type="button" className="oe-close" onClick={() => setSelected(null)} aria-label="Close opportunity details"><X size={18} /></button>
            </div>
            <h2 id="oe-drawer-title">{selected.title}</h2>
            <p className="oe-drawer-organizer">{selected.organizer} · {selected.category} · {selected.city}</p>
            <p className="oe-drawer-lede">{selected.description}</p>
            <div className="oe-drawer-facts">
              <div className="oe-drawer-fact"><span className="oe-cell-label">DATE</span><strong>{selected.date}</strong></div>
              <div className="oe-drawer-fact"><span className="oe-cell-label">FEE</span><strong>{selected.fee}</strong></div>
              <div className="oe-drawer-fact"><span className="oe-cell-label">FORMAT</span><strong>{selected.format}</strong></div>
              <div className="oe-drawer-fact"><span className="oe-cell-label">YOUR FIT</span><strong>{selected.fit} / 100</strong></div>
            </div>
            <section className="oe-drawer-section">
              <h3>Why it surfaced</h3>
              <ul className="oe-steps">
                <li><span className="oe-step-number">01</span>{selected.note}</li>
                <li><span className="oe-step-number">02</span>Registration closes {selected.deadline} — plan one hour this week.</li>
                <li><span className="oe-step-number">03</span>Verified by the UPGRADE index team.</li>
              </ul>
            </section>
            <div className="oe-drawer-actions">
              <button type="button" className="oe-primary" onClick={() => toggleSaved(selected.id)}>
                {saved.includes(selected.id) ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                {saved.includes(selected.id) ? 'Saved to shortlist' : 'Save to shortlist'}
              </button>
              <button type="button" className="oe-secondary" onClick={() => { setNotice('Source link opened in a new tab'); window.open('https://example.com/source', '_blank', 'noopener,noreferrer'); }}>
                <ExternalLink size={14} /> Source
              </button>
            </div>
            <div style={{ marginTop: 29, display: 'flex', gap: 7, color: 'var(--oe-subtle)', fontSize: 10 }}>
              <CircleHelp size={14} /> Always confirm details with the organizer before registering.
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default OpportunityRadar;