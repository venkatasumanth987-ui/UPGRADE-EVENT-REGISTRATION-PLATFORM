import { useMemo, useState } from 'react';
import { Bell, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, GripVertical, MapPin, Plus, Sparkles, Target, X } from 'lucide-react';
import './CalendarPlanner.css';

type Opportunity = {
  id: string;
  title: string;
  organizer: string;
  deadline: string;
  date: string;
  fit: number;
  category: string;
  city: string;
  color: 'coral' | 'lime' | 'blue' | 'gold';
};

type Planned = Opportunity & { day: number; time: number };

const sourceOpportunities: Opportunity[] = [
  { id: 'open-source', title: 'Open Source Sprint', organizer: 'Microsoft Reactor', deadline: '22 Aug', date: '29 Aug', fit: 88, category: 'Coding', city: 'Chennai', color: 'coral' },
  { id: 'build-bharat', title: 'Build for Bharat 2025', organizer: 'IIT Madras', deadline: '24 Aug', date: '30 Aug', fit: 94, category: 'Hackathons', city: 'Chennai', color: 'lime' },
  { id: 'future-stack', title: 'The Future Stack · Series 2', organizer: 'Google Developer Groups', deadline: '01 Sep', date: '06 Sep', fit: 81, category: 'AI / ML', city: 'Online', color: 'blue' },
  { id: 'secure-systems', title: 'Secure Systems Challenge', organizer: 'IEEE Student Chapter', deadline: '07 Sep', date: '12 Sep', fit: 66, category: 'Cybersecurity', city: 'Bengaluru', color: 'gold' },
];

const weekdays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const dates = ['18', '19', '20', '21', '22', '23', '24'];
const times = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];

function Wordmark() {
  return <div className="cp-wordmark"><span className="cp-mark"><i /><i /><i /></span>UPGRADE</div>;
}

function formatTime(hour: number) {
  if (hour === 12) return '12 PM';
  return hour > 12 ? `${hour - 12} PM` : `${hour} AM`;
}

export function CalendarPlanner() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [planned, setPlanned] = useState<Planned[]>([
    { ...sourceOpportunities[0], day: 0, time: 10 },
    { ...sourceOpportunities[1], day: 4, time: 14 },
    { ...sourceOpportunities[2], day: 2, time: 11 },
  ]);
  const [dragging, setDragging] = useState<string | null>(null);
  const [selected, setSelected] = useState<Opportunity | null>(null);
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');

  const unplanned = useMemo(() => sourceOpportunities.filter((item) => !planned.some((entry) => entry.id === item.id)), [planned]);
  const visibleUnplanned = useMemo(() => unplanned.filter((item) => item.title.toLowerCase().includes(search.toLowerCase())), [search, unplanned]);

  const flash = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2200);
  };

  const placeOpportunity = (id: string, day: number, time: number) => {
    const opportunity = sourceOpportunities.find((item) => item.id === id);
    if (!opportunity) return;
    setPlanned((current) => [...current.filter((entry) => entry.id !== id), { ...opportunity, day, time }]);
    setDragging(null);
    flash(`${opportunity.title} planned for ${weekdays[day].toLowerCase()}`);
  };

  const removePlan = (id: string) => {
    const opportunity = sourceOpportunities.find((item) => item.id === id);
    setPlanned((current) => current.filter((entry) => entry.id !== id));
    setSelected(null);
    if (opportunity) flash(`${opportunity.title} moved back to your radar`);
  };

  return (
    <div className="cp-screen">
      <aside className="cp-sidebar">
        <Wordmark />
        <div className="cp-nav-label">YOUR WORKSPACE</div>
        <nav className="cp-nav" aria-label="Workspace navigation">
          <button type="button" data-active="true"><CalendarDays /><span>Planning board</span><b>4</b></button>
          <button type="button" onClick={() => flash('Deadline watch is synced with your board')}><Clock3 /><span>Deadline watch</span><b>2</b></button>
          <button type="button" onClick={() => flash('Shortlist view is ready') }><Target /><span>My shortlist</span></button>
          <button type="button" onClick={() => flash('Signal settings opened')}><Sparkles /><span>Tune my signal</span></button>
        </nav>
        <div className="cp-sidebar-note">
          <span className="cp-label">WEEK AT A GLANCE</span>
          <strong>{planned.length}<small> / 4 planned</small></strong>
          <div className="cp-progress"><span style={{ width: `${planned.length * 25}%` }} /></div>
          <p>Give the good ones a place to happen.</p>
        </div>
        <div className="cp-sidebar-footer"><span className="cp-avatar">AM</span><div><strong>Aarav Mehta</strong><small>Student explorer</small></div><ChevronRight size={14} /></div>
      </aside>

      <main className="cp-main">
        <header className="cp-topbar">
          <div className="cp-breadcrumb"><b>UPGRADE</b><ChevronRight size={11} /> PLANNING BOARD</div>
          <div className="cp-top-actions"><button type="button" className="cp-icon" onClick={() => flash('You have 2 deadlines to review')} aria-label="Notifications"><Bell size={16} /><i /></button><span className="cp-top-avatar">AM</span></div>
        </header>

        <section className="cp-intro">
          <div><span className="cp-kicker">MONDAY / 18 — 24 AUGUST 2025</span><h1>Make room for<br /><em>what is next.</em></h1><p>Drag a deadline into the week. Future-you will thank you.</p></div>
          <div className="cp-intro-stats"><div><span>PLANNED THIS WEEK</span><strong>{planned.length}<small> opportunities</small></strong></div><div><span>NEXT DEADLINE</span><strong>FRI <small>22 AUG</small></strong></div></div>
        </section>

        <section className="cp-planning-bar">
          <div className="cp-bar-copy"><div className="cp-pulse" /><div><strong>Ready to place</strong><span>{unplanned.length ? 'Drag an opportunity into the calendar' : 'Your radar is fully planned'}</span></div></div>
          <div className="cp-unplanned">
            {visibleUnplanned.map((item) => <button key={item.id} type="button" draggable onDragStart={() => setDragging(item.id)} onDragEnd={() => setDragging(null)} onClick={() => setSelected(item)} className={`cp-chip ${item.color}`}><GripVertical size={14} /><span>{item.title}</span><b>{item.deadline}</b></button>)}
            {!visibleUnplanned.length && <span className="cp-all-placed"><Check size={14} /> All opportunities have a home</span>}
          </div>
          <input className="cp-search" placeholder="Filter radar" value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Filter opportunities" />
        </section>

        <section className="cp-calendar-head">
          <div className="cp-week-control"><button type="button" className="cp-round" onClick={() => setWeekOffset((value) => value - 1)} aria-label="Previous week"><ChevronLeft size={16} /></button><button type="button" className="cp-today" onClick={() => setWeekOffset(0)}>Today</button><button type="button" className="cp-round" onClick={() => setWeekOffset((value) => value + 1)} aria-label="Next week"><ChevronRight size={16} /></button><strong>{weekOffset === 0 ? '18 — 24 August 2025' : weekOffset < 0 ? '11 — 17 August 2025' : '25 — 31 August 2025'}</strong></div>
          <div className="cp-calendar-actions"><span className="cp-legend"><i className="coral" /> deadline <i className="lime" /> event</span><button type="button" className="cp-add" onClick={() => flash('Drop an opportunity into any open time')}><Plus size={14} /> Add time</button></div>
        </section>

        <section className="cp-workspace">
          <div className="cp-calendar" aria-label="Weekly planning calendar">
            <div className="cp-calendar-corner"><span>GMT +05:30</span></div>
            {weekdays.map((day, index) => <div key={day} className={`cp-day-head ${index === 0 ? 'today' : ''}`}><span>{day}</span><b>{dates[index]}</b>{index === 0 && <i>today</i>}</div>)}
            {times.map((time) => (
              <div className="cp-time-row" key={time}>
                <div className="cp-time">{formatTime(time)}</div>
                {weekdays.map((_, day) => {
                  const entry = planned.find((item) => item.day === day && item.time === time);
                  return <div key={`${time}-${day}`} className={`cp-slot ${dragging ? 'drop-ready' : ''}`} onDragOver={(event) => event.preventDefault()} onDrop={() => dragging && placeOpportunity(dragging, day, time)}>{entry && <button type="button" className={`cp-event ${entry.color}`} onClick={() => setSelected(entry)}><span>{entry.title}</span><small><Clock3 size={10} /> {formatTime(entry.time)} · {entry.deadline}</small></button>}</div>;
                })}
              </div>
            ))}
          </div>
          <aside className="cp-agenda">
            <div className="cp-agenda-heading"><div><span className="cp-kicker">UP NEXT</span><h2>Weekly agenda</h2></div><span className="cp-agenda-count">{planned.length}</span></div>
            <p className="cp-agenda-sub">A little structure around the spark.</p>
            <div className="cp-agenda-list">{[...planned].sort((a, b) => a.day - b.day || a.time - b.time).map((item) => <button type="button" className="cp-agenda-item" key={item.id} onClick={() => setSelected(item)}><span className={`cp-agenda-date ${item.color}`}>{weekdays[item.day]}<b>{dates[item.day]}</b></span><span className="cp-agenda-detail"><strong>{item.title}</strong><small>{formatTime(item.time)} · {item.city}</small></span><ChevronRight size={13} /></button>)}</div>
            <div className="cp-agenda-tip"><Sparkles size={15} /><div><strong>One hour is enough.</strong><p>Block a small first step before the deadline becomes urgent.</p></div></div>
          </aside>
        </section>
        <footer className="cp-footer"><span><MapPin size={13} /> Chennai signal · Dates last checked 18 Aug 2025</span><span>DRAG TO PLAN <span className="cp-key">↔</span></span></footer>
      </main>

      {notice && <div className="cp-notice" role="status">{notice}</div>}
      {selected && <div className="cp-modal-backdrop" onClick={(event) => event.target === event.currentTarget && setSelected(null)}><aside className="cp-modal" role="dialog" aria-modal="true"><button type="button" className="cp-close" onClick={() => setSelected(null)} aria-label="Close"><X size={17} /></button><span className="cp-kicker">OPPORTUNITY / {selected.category}</span><h2>{selected.title}</h2><p className="cp-modal-org">{selected.organizer} · {selected.city}</p><div className="cp-modal-facts"><div><span>REGISTER BY</span><strong>{selected.deadline} 2025</strong></div><div><span>YOUR FIT</span><strong>{selected.fit} / 100</strong></div><div><span>EVENT DATE</span><strong>{selected.date} 2025</strong></div><div><span>FORMAT</span><strong>{selected.city === 'Online' ? 'Online' : 'In-person'}</strong></div></div><p className="cp-modal-copy">Make the first move while the idea is still warm. Put one focused hour on the board, then let the rest follow.</p><div className="cp-modal-actions">{planned.some((item) => item.id === selected.id) ? <button type="button" className="cp-remove" onClick={() => removePlan(selected.id)}>Move back to radar</button> : <button type="button" className="cp-primary" onClick={() => placeOpportunity(selected.id, 0, 10)}><CalendarDays size={14} /> Plan for Monday</button>}<button type="button" className="cp-secondary" onClick={() => flash('Source link opened in a new tab')}>View source <ChevronRight size={13} /></button></div></aside></div>}
    </div>
  );
}

export default CalendarPlanner;