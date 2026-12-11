import { useMemo, useState } from 'react';
import { Link, useLocation } from 'wouter';
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  MessageCircle,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  categories,
  demoUser,
  people,
  readStore,
  seedEvents,
  seedTeams,
  type Application,
  type ApplicationStatus,
  type Event,
  type Person,
  type Team,
  type User,
  writeStore,
} from '@/data';

const dateShort = (v: string) => new Date(`${v}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
const dateLong = (v: string) => new Date(`${v}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
const iso = (date: Date) => date.toISOString().slice(0, 10);
const money = (n: number) => n === 0 ? 'Free' : `₹${n}`;
const eventsFromStore = () => readStore<Event[]>('upgrade-events', seedEvents);
const userFromStore = () => readStore<User>('upgrade-user', demoUser);
const appsFromStore = () => readStore<Application[]>('upgrade-applications', []);
const acceptedConnections = () => readStore<string[]>('upgrade-connections', []);
const requestsFromStore = () => readStore<{ personId: string; status: 'pending' | 'accepted' | 'declined' }[]>('upgrade-requests', []);

function StatusPill({ status }: { status: ApplicationStatus }) {
  return <span className={`journey-status status-${status.toLowerCase().replaceAll(' ', '-')}`} data-testid={`status-application-${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span>;
}

function FeatureEventRow({ event, status, onOpen }: { event: Event; status?: ApplicationStatus; onOpen?: () => void }) {
  const [, setLocation] = useLocation();
  return <article className="feature-event-row" data-testid={`row-feature-event-${event.id}`}>
    <div className="feature-event-date"><strong>{new Date(`${event.startDate}T12:00:00`).getDate()}</strong><span>{new Date(`${event.startDate}T12:00:00`).toLocaleDateString('en-IN', { month: 'short' })}</span></div>
    <div className="feature-event-copy"><div className="feature-event-kicker"><span>{event.category}</span>{event.verificationStatus === 'verified' && <ShieldCheck size={13} />}</div><h3>{event.title}</h3><p>{event.organizer} <span>·</span> {event.online ? 'Online' : event.city} <span>·</span> {money(event.fee)}</p></div>
    <div className="feature-event-action">{status ? <StatusPill status={status} /> : <button onClick={() => onOpen ? onOpen() : setLocation(`/event/${event.id}`)} data-testid={`button-view-feature-event-${event.id}`}><ArrowRight size={16} /></button>}</div>
  </article>;
}

export function CalendarPage() {
  const events = eventsFromStore();
  const [month, setMonth] = useState(() => new Date());
  const [selected, setSelected] = useState(() => events[0]?.startDate ?? iso(new Date()));
  const [filter, setFilter] = useState('All');
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const firstCell = new Date(first);
  firstCell.setDate(1 - first.getDay());
  const days = Array.from({ length: 42 }, (_, index) => { const d = new Date(firstCell); d.setDate(firstCell.getDate() + index); return d; });
  const visibleEvents = events.filter((event) => filter === 'All' || event.category === filter);
  const selectedEvents = visibleEvents.filter((event) => event.startDate === selected);
  const monthName = month.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const moveMonth = (delta: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + delta, 1));
  return <div className="page-shell planning-page">
    <div className="page-heading planning-heading"><div><span className="eyebrow">THE UPGRADE CALENDAR</span><h1>Everything happening<span className="pink-dot">.</span></h1><p>All opportunities in the index, organized by when they happen.</p></div><div className="planning-stat"><BarChart3 size={18} /><strong>{visibleEvents.length}</strong><span>opportunities<br />in view</span></div></div>
    <div className="planning-toolbar"><div className="planning-tabs"><span className="planning-tab active">Calendar</span><Link href="/schedule" className="planning-tab" data-testid="link-calendar-schedule">Schedule</Link></div><label>Domain<select value={filter} onChange={(event) => setFilter(event.target.value)} data-testid="select-calendar-domain"><option value="All">All domains</option>{categories.map((category) => <option key={category} value={category}>{category}</option>)}</select></label></div>
    <div className="calendar-layout"><section className="calendar-card">
      <div className="calendar-head"><button onClick={() => moveMonth(-1)} aria-label="Previous month" data-testid="button-calendar-previous"><ChevronLeft size={18} /></button><h2>{monthName}</h2><button onClick={() => moveMonth(1)} aria-label="Next month" data-testid="button-calendar-next"><ChevronRight size={18} /></button></div>
      <div className="calendar-weekdays">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <span key={day}>{day}</span>)}</div>
      <div className="calendar-grid">{days.map((day) => { const dayIso = iso(day); const dayEvents = visibleEvents.filter((event) => event.startDate === dayIso); const inMonth = day.getMonth() === month.getMonth(); return <button key={dayIso} className={`calendar-day ${inMonth ? '' : 'outside'} ${selected === dayIso ? 'selected' : ''}`} onClick={() => setSelected(dayIso)} data-testid={`button-calendar-day-${dayIso}`}><span>{day.getDate()}</span>{dayEvents.length > 0 && <div className="calendar-dots">{dayEvents.slice(0, 3).map((event) => <i key={event.id} title={event.title} />)}</div>}<small>{dayEvents.length ? `${dayEvents.length} ${dayEvents.length === 1 ? 'event' : 'events'}` : ''}</small></button>; })}</div>
      <div className="calendar-legend"><span><i className="legend-dot pink" />Deadline-aware opportunity</span><span><i className="legend-dot gold" />Multiple events</span></div>
    </section><aside className="calendar-agenda"><div className="agenda-heading"><div><span className="eyebrow">SELECTED DAY</span><h2>{selected ? dateLong(selected) : 'Choose a date'}</h2></div><CalendarDays size={18} /></div>{selectedEvents.length ? selectedEvents.map((event) => <FeatureEventRow key={event.id} event={event} />) : <div className="planning-empty"><Compass size={23} /><strong>No events on this date</strong><p>Select a day with an indicator to see what is happening.</p></div>}</aside></div>
  </div>;
}

export function SchedulePage() {
  const events = eventsFromStore();
  const user = userFromStore();
  const [applications, setApplications] = useState<Application[]>(appsFromStore);
  const saved = readStore<string[]>('upgrade-saved', user.savedEvents);
  const tracked = events.filter((event) => saved.includes(event.id) || applications.some((application) => application.eventId === event.id));
  const updateStatus = (eventId: string, status: ApplicationStatus) => {
    const next = applications.some((application) => application.eventId === eventId)
      ? applications.map((application) => application.eventId === eventId ? { ...application, status, updatedAt: iso(new Date()) } : application)
      : [...applications, { eventId, status, updatedAt: iso(new Date()) }];
    setApplications(next); writeStore('upgrade-applications', next);
  };
  const stats = ['Applied', 'In Progress', 'Awaiting Result', 'Selected'].map((status) => [status, applications.filter((application) => application.status === status).length] as const);
  return <div className="page-shell planning-page">
    <div className="page-heading planning-heading"><div><span className="eyebrow">YOUR OPPORTUNITY JOURNEY</span><h1>Schedule, not noise<span className="pink-dot">.</span></h1><p>Only the events you care about, saved or applied to, belong here.</p></div><div className="planning-stat"><Clock3 size={18} /><strong>{tracked.length}</strong><span>tracked<br />opportunities</span></div></div>
    <div className="planning-toolbar"><div className="planning-tabs"><Link href="/calendar" className="planning-tab" data-testid="link-schedule-calendar">Calendar</Link><span className="planning-tab active">Schedule</span></div><Link href="/explore" className="btn btn-dark btn-small" data-testid="link-schedule-explore">Find more opportunities <ArrowRight size={14} /></Link></div>
    <div className="journey-stats">{stats.map(([status, count]) => <div key={status}><span>{status}</span><strong>{count}</strong></div>)}</div>
    {tracked.length ? <div className="schedule-list">{tracked.sort((a, b) => a.startDate.localeCompare(b.startDate)).map((event) => { const application = applications.find((item) => item.eventId === event.id); const status = application?.status ?? 'Saved'; return <div key={event.id} className="schedule-item"><FeatureEventRow event={event} status={status} /><div className="schedule-item-footer"><span>{application ? `Updated ${dateShort(application.updatedAt)}` : 'Saved to your schedule'}</span><label>Update status<select value={status} onChange={(change) => updateStatus(event.id, change.target.value as ApplicationStatus)} data-testid={`select-status-${event.id}`}><option>Saved</option><option>Applied</option><option>In Progress</option><option>Awaiting Result</option><option>Selected</option><option>Not Selected</option><option>Completed</option></select></label></div></div>; })}</div> : <div className="planning-empty large"><Compass size={28} /><strong>Your schedule is ready when you are</strong><p>Save an opportunity or apply to one and it will appear here.</p><Link href="/explore" className="btn btn-primary" data-testid="link-empty-schedule">Explore opportunities <ArrowRight size={15} /></Link></div>}
  </div>;
}

type AskFilters = { query: string; category?: string; city?: string; online?: boolean; free?: boolean; organizer?: string };
function matchAsk(events: Event[], filters: AskFilters) {
  return events.filter((event) => {
    const text = `${event.title} ${event.category} ${event.organizer} ${event.city} ${event.skills.join(' ')}`.toLowerCase();
    return (!filters.query || text.includes(filters.query.toLowerCase())) && (!filters.category || event.category.toLowerCase().includes(filters.category.toLowerCase()) || event.skills.join(' ').toLowerCase().includes(filters.category.toLowerCase())) && (!filters.city || event.city.toLowerCase() === filters.city.toLowerCase()) && (!filters.online || event.online) && (!filters.free || event.fee === 0) && (!filters.organizer || event.organizer.toLowerCase().includes(filters.organizer.toLowerCase()));
  });
}
function parseAsk(text: string, previous: AskFilters = { query: '' }): AskFilters {
  const lower = text.toLowerCase();
  const next: AskFilters = { ...previous, query: '' };
  if (lower.includes('microsoft')) next.organizer = 'Microsoft';
  if (lower.includes('chennai')) next.city = 'Chennai';
  if (lower.includes('bangalore') || lower.includes('bengaluru')) next.city = 'Bengaluru';
  if (lower.includes('hyderabad')) next.city = 'Hyderabad';
  if (lower.includes('mumbai')) next.city = 'Mumbai';
  if (lower.includes('online')) next.online = true;
  if (lower.includes('remove online')) next.online = false;
  if (lower.includes('free')) next.free = true;
  if (lower.includes('hackathon')) next.category = 'Hackathons';
  else if (lower.includes('workshop')) next.category = 'Workshops';
  else if (lower.includes('coding') || lower.includes('programming')) next.category = 'Coding';
  else if (lower.includes('cyber')) next.category = 'Cybersecurity';
  else if (lower.includes('ai') || lower.includes('machine learning')) next.category = 'AI / ML';
  else if (lower.includes('robot')) next.category = 'Robotics';
  else if (lower.includes('data')) next.category = 'Data';
  if (!next.category && !next.city && !next.organizer && !next.online && !next.free) next.query = text;
  return next;
}

export function AskPage() {
  const events = eventsFromStore();
  const [filters, setFilters] = useState<AskFilters>({ query: '' });
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([{ role: 'assistant', text: 'Tell me what kind of opportunity would make this week more useful. I’ll search only the UPGRADE index.' }]);
  const results = useMemo(() => matchAsk(events, filters), [events, filters]);
  const ask = (text: string) => { const next = parseAsk(text, filters); setFilters(next); setMessages((current) => [...current, { role: 'user', text }, { role: 'assistant', text: `I found ${matchAsk(events, next).length} matching opportunities in the index. You can refine this shortlist with another instruction.` }]); setInput(''); };
  const suggestions = ['AI hackathons in Chennai', 'Free web development workshops', 'Only Microsoft events', 'Remove online events'];
  return <div className="page-shell ask-page"><div className="page-heading ask-heading"><div><span className="eyebrow">DISCOVERY ASSISTANT</span><h1>Ask UPGRADE<span className="pink-dot">.</span></h1><p>Natural language in. Real opportunities from the index out.</p></div><div className="ask-trust"><Sparkles size={18} /><span>Rule-based demo<br />never fabricates events</span></div></div><div className="ask-layout"><section className="ask-conversation"><div className="ask-messages">{messages.map((message, index) => <div key={`${message.role}-${index}`} className={`ask-message ${message.role}`} data-testid={`text-ask-message-${index}`}><span>{message.role === 'assistant' ? 'UPGRADE' : 'You'}</span><p>{message.text}</p></div>)}</div><div className="ask-composer"><input value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && input.trim() && ask(input.trim())} placeholder="Try “online hackathons for second-year students”" aria-label="Ask UPGRADE" data-testid="input-ask-page" /><button onClick={() => input.trim() && ask(input.trim())} aria-label="Send Ask UPGRADE request" data-testid="button-send-ask-page"><ArrowRight size={18} /></button></div><div className="ask-suggestions">{suggestions.map((suggestion) => <button key={suggestion} onClick={() => ask(suggestion)} data-testid={`button-ask-suggestion-${suggestion.slice(0, 4)}`}>{suggestion}</button>)}</div></section><aside className="ask-results"><div className="results-head"><span className="eyebrow">MATCHING THE SIGNAL</span><strong>{results.length} events</strong></div>{results.length ? results.slice(0, 8).map((event) => <FeatureEventRow key={event.id} event={event} />) : <div className="planning-empty"><Search size={22} /><strong>No exact matches</strong><p>Try a broader location, domain, or format.</p></div>}</aside></div></div>;
}

function profileForUser() {
  const user = userFromStore();
  return { ...user, username: user.username ?? 'aarav_builds', skills: user.skills ?? ['Python', 'React'], achievements: user.achievements ?? [] };
}

export function UpgradeIdPage() {
  const [user, setUser] = useState(profileForUser);
  const [skillInput, setSkillInput] = useState('');
  const applications = appsFromStore();
  const connections = acceptedConnections();
  const addSkill = () => { const skill = skillInput.trim(); if (!skill || user.skills?.includes(skill)) return; const next = { ...user, skills: [...(user.skills ?? []), skill] }; setUser(next); writeStore('upgrade-user', next); setSkillInput(''); };
  const history = applications.map((application) => ({ application, event: eventsFromStore().find((event) => event.id === application.eventId) })).filter((item) => item.event);
  return <div className="page-shell id-page"><div className="id-hero"><div><span className="eyebrow">UPGRADE ID</span><h1>@{user.username}</h1><p>{user.name} · {user.department} · {user.city}</p></div><div className="id-network"><Users size={18} /><strong>{connections.length}</strong><span>Network</span></div></div><div className="id-grid"><section className="id-main"><div className="id-card"><div className="id-card-head"><div><span className="eyebrow">SKILLS</span><h2>What you bring.</h2></div><span className="id-card-count">{user.skills?.length ?? 0}</span></div><div className="skill-list">{user.skills?.map((skill) => <span key={skill} className="skill-chip">{skill}</span>)}</div><div className="skill-add"><input value={skillInput} onChange={(event) => setSkillInput(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && addSkill()} placeholder="Add a skill" aria-label="Add a skill" data-testid="input-add-skill" /><button onClick={addSkill} data-testid="button-add-skill"><Plus size={16} /></button></div></div><div className="id-card"><div className="id-card-head"><div><span className="eyebrow">ACHIEVEMENTS</span><h2>Proof of progress.</h2></div><TrophyMark /></div>{user.achievements?.length ? <div className="achievement-list">{user.achievements.map((achievement) => <div key={achievement.title} className="achievement-row"><div className="achievement-mark"><Check size={15} /></div><div><strong>{achievement.title}</strong><span>{achievement.detail} · {achievement.year}</span></div></div>)}</div> : <div className="planning-empty compact"><strong>Your next milestone belongs here.</strong><p>Complete an opportunity to start your history.</p></div>}</div></section><aside className="id-aside"><div className="id-card activity-card"><span className="eyebrow">OPPORTUNITY HISTORY</span><h2>Your trail.</h2><div className="activity-counts">{['Saved', 'Applied', 'Selected', 'Completed'].map((status) => <div key={status}><strong>{status === 'Saved' ? readStore<string[]>('upgrade-saved', user.savedEvents).length : applications.filter((application) => application.status === status).length}</strong><span>{status}</span></div>)}</div>{history.length ? history.slice(0, 5).map(({ application, event }) => <div className="history-row" key={application.eventId}><div><strong>{event?.title}</strong><span>{dateShort(application.updatedAt)}</span></div><StatusPill status={application.status} /></div>) : <p className="muted">Your saved and applied opportunities will appear here.</p>}</div><Link href="/find" className="btn btn-dark w-full" data-testid="link-id-find-network">Find people for your next move <Users size={15} /></Link></aside></div></div>;
}
function TrophyMark() { return <span className="trophy-mark">✦</span>; }

function PersonCard({ person, connected, onConnect }: { person: Person; connected: boolean; onConnect: () => void }) {
  return <article className="person-card" data-testid={`card-person-${person.id}`}><div className="person-avatar">{person.username.slice(0, 2).toUpperCase()}</div><div className="person-copy"><Link href={`/profile/${person.username}`} data-testid={`link-person-${person.id}`}>@{person.username}</Link><p>{person.skills.join(' · ')}</p><span>{person.achievements[0]}</span></div><button className={`connect-button ${connected ? 'connected' : ''}`} disabled={connected} onClick={onConnect} data-testid={`button-connect-${person.id}`}>{connected ? <><Check size={14} /> Connected</> : <><UserPlus size={14} /> Connect</>}</button></article>;
}

export function FindPage() {
  const [query, setQuery] = useState('');
  const [requests, setRequests] = useState(requestsFromStore);
  const results = people.filter((person) => `${person.username} ${person.skills.join(' ')} ${person.achievements.join(' ')}`.toLowerCase().includes(query.toLowerCase()));
  const connect = (personId: string) => { const next = [...requests.filter((request) => request.personId !== personId), { personId, status: 'pending' as const }]; setRequests(next); writeStore('upgrade-requests', next); };
  return <div className="page-shell network-page"><div className="page-heading"><div><span className="eyebrow">OPPORTUNITY NETWORK</span><h1>Find your people<span className="pink-dot">.</span></h1><p>Search by username, skill, or achievement. No noise, just useful connections.</p></div><div className="network-links"><Link href="/find" className="active" data-testid="link-network-find">Find</Link><Link href="/requests" data-testid="link-network-requests">Requests</Link><Link href="/messages" data-testid="link-network-messages">Messages</Link></div></div><div className="network-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Python, @rahul_ml, hackathon finalist..." aria-label="Search people" data-testid="input-find-people" /></div><div className="network-results">{results.map((person) => <PersonCard key={person.id} person={person} connected={requests.some((request) => request.personId === person.id && request.status === 'accepted')} onConnect={() => connect(person.id)} />)}</div></div>;
}

export function RequestsPage() {
  const [requests, setRequests] = useState(requestsFromStore);
  const update = (personId: string, status: 'accepted' | 'declined') => { const next = requests.map((request) => request.personId === personId ? { ...request, status } : request); setRequests(next); writeStore('upgrade-requests', next); if (status === 'accepted') writeStore('upgrade-connections', [...new Set([...acceptedConnections(), personId])]); };
  const pending = requests.filter((request) => request.status === 'pending');
  return <div className="page-shell network-page"><div className="page-heading"><div><span className="eyebrow">OPPORTUNITY NETWORK / REQUESTS</span><h1>Useful introductions<span className="pink-dot">.</span></h1><p>Accept connections when there is a real opportunity to work on together.</p></div><div className="network-links"><Link href="/find" data-testid="link-requests-find">Find</Link><Link href="/requests" className="active" data-testid="link-requests-current">Requests</Link><Link href="/messages" data-testid="link-requests-messages">Messages</Link></div></div>{pending.length ? <div className="request-list">{pending.map((request) => { const person = people.find((item) => item.id === request.personId); if (!person) return null; return <article className="request-card" key={person.id}><div className="person-avatar">{person.username.slice(0, 2).toUpperCase()}</div><div><strong>@{person.username}</strong><p>{person.skills.join(' · ')}</p></div><div className="request-actions"><button className="btn btn-soft btn-small" onClick={() => update(person.id, 'accept' as 'accepted')} data-testid={`button-accept-request-${person.id}`}><Check size={14} /> Accept</button><button className="btn btn-outline btn-small" onClick={() => update(person.id, 'declined')} data-testid={`button-decline-request-${person.id}`}>Decline</button></div></article>; })}</div> : <div className="planning-empty large"><UserPlus size={26} /><strong>No pending requests</strong><p>Find people who share the kind of work you want to do.</p><Link href="/find" className="btn btn-primary" data-testid="link-empty-requests">Find people <ArrowRight size={15} /></Link></div>}</div>;
}

export function MessagesPage() {
  const connections = acceptedConnections();
  const [messages, setMessages] = useState<Record<string, string[]>>(() => readStore('upgrade-messages', {}));
  const [draft, setDraft] = useState('');
  const [active, setActive] = useState(connections[0] ?? '');
  const person = people.find((item) => item.id === active);
  const send = () => { if (!draft.trim() || !active) return; const next = { ...messages, [active]: [...(messages[active] ?? []), draft.trim()] }; setMessages(next); writeStore('upgrade-messages', next); setDraft(''); };
  return <div className="page-shell network-page"><div className="page-heading"><div><span className="eyebrow">OPPORTUNITY NETWORK / MESSAGES</span><h1>Talk with intent<span className="pink-dot">.</span></h1><p>Messaging opens after a connection request is accepted.</p></div><div className="network-links"><Link href="/find" data-testid="link-messages-find">Find</Link><Link href="/requests" data-testid="link-messages-requests">Requests</Link><Link href="/messages" className="active" data-testid="link-messages-current">Messages</Link></div></div>{person ? <div className="message-layout"><aside className="conversation-list">{connections.map((connection) => { const item = people.find((candidate) => candidate.id === connection); if (!item) return null; return <button className={active === connection ? 'conversation-active' : ''} key={connection} onClick={() => setActive(connection)} data-testid={`button-conversation-${connection}`}><strong>@{item.username}</strong><span>{messages[connection]?.at(-1) ?? 'Start a useful conversation'}</span></button>; })}</aside><section className="message-panel"><div className="message-head"><div className="person-avatar">{person.username.slice(0, 2).toUpperCase()}</div><div><strong>@{person.username}</strong><span>{person.skills.join(' · ')}</span></div></div><div className="message-body">{(messages[active] ?? []).map((message, index) => <p className="sent-message" key={`${message}-${index}`}>{message}</p>)}{!messages[active]?.length && <div className="planning-empty compact"><MessageCircle size={21} /><strong>Start with the opportunity.</strong><p>Ask about a team, event, or shared skill.</p></div>}</div><div className="message-composer"><input value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && send()} placeholder="Write a message" aria-label="Write a message" data-testid="input-message" /><button onClick={send} data-testid="button-send-message"><ArrowRight size={16} /></button></div></section></div> : <div className="planning-empty large"><MessageCircle size={27} /><strong>Your messages are intentionally quiet</strong><p>Connect with someone first, then start a useful conversation.</p><Link href="/find" className="btn btn-primary" data-testid="link-empty-messages">Find people <Users size={15} /></Link></div>}</div>;
}

export function TeamsPage() {
  const [teams, setTeams] = useState<Team[]>(() => readStore('upgrade-teams', seedTeams));
  const joinTeam = (teamId: string) => setTeams((current) => { const next = current.map((team) => team.id === teamId && !team.members.includes('@aarav_builds') ? { ...team, members: [...team.members, '@aarav_builds'], status: 'Ready to compete' as const } : team); writeStore('upgrade-teams', next); return next; });
  return <div className="page-shell teams-page"><div className="page-heading"><div><span className="eyebrow">OPPORTUNITY TEAMS</span><h1>Build with people<span className="pink-dot">.</span></h1><p>Small teams for specific events. Nothing more complicated than that.</p></div><div className="planning-stat"><Users size={18} /><strong>{teams.length}</strong><span>demo<br />teams</span></div></div><div className="team-grid">{teams.map((team) => { const event = eventsFromStore().find((item) => item.id === team.eventId); const joined = team.members.includes('@aarav_builds'); return <article className="team-card" key={team.id}><div className="team-card-top"><span className="tag">{event?.category ?? 'Opportunity'}</span><span className={`team-status ${joined ? 'ready' : ''}`}>{team.status}</span></div><h2>{team.name}</h2><p>{event?.title ?? 'Technical opportunity'}</p><div className="team-members">{team.members.map((member) => <span key={member}>{member}</span>)}</div><div className="team-open"><span>Looking for</span><strong>{team.openSkill}</strong></div>{joined ? <Link href={`/event/${team.eventId}`} className="btn btn-soft w-full" data-testid={`link-team-event-${team.id}`}>Open event <ArrowRight size={14} /></Link> : <button className="btn btn-dark w-full" onClick={() => joinTeam(team.id)} data-testid={`button-join-team-${team.id}`}>Join team <UserPlus size={14} /></button>}</article>; })}<article className="team-card team-card-create"><Plus size={25} /><h2>Start from an event.</h2><p>Open an event and find teammates based on the skills it needs.</p><Link href="/explore" className="text-link" data-testid="link-team-explore">Explore events <ArrowRight size={14} /></Link></article></div></div>;
}

export function PublicProfilePage({ username }: { username: string }) {
  const person = people.find((candidate) => candidate.username === username);
  if (!person) return <div className="page-shell"><div className="planning-empty large"><strong>That UPGRADE ID is not in the demo network.</strong><Link href="/find" className="btn btn-primary" data-testid="link-profile-not-found">Back to Find</Link></div></div>;
  return <div className="page-shell public-profile-page"><button className="back-link" onClick={() => window.history.back()} data-testid="button-back-profile"><ChevronLeft size={16} /> Back</button><div className="public-profile-card"><div className="public-avatar">{person.username.slice(0, 2).toUpperCase()}</div><span className="eyebrow">UPGRADE ID</span><h1>@{person.username}</h1><p>Public opportunity profile · Network {person.networkCount}</p><div className="profile-section"><span className="eyebrow">SKILLS</span><div className="skill-list">{person.skills.map((skill) => <span key={skill} className="skill-chip">{skill}</span>)}</div></div><div className="profile-section"><span className="eyebrow">ACHIEVEMENTS</span><div className="achievement-list">{person.achievements.map((achievement) => <div className="achievement-row" key={achievement}><div className="achievement-mark"><Check size={15} /></div><strong>{achievement}</strong></div>)}</div></div></div></div>;
}