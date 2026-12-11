export type Category = 'Hackathons' | 'Workshops' | 'Coding' | 'AI / ML' | 'Cybersecurity' | 'Competitions' | 'Paper presentations' | 'Ideathons' | 'Robotics' | 'Conferences' | 'Symposiums';

export type Event = {
  id: string; title: string; category: Category; organizer: string; organizerType: string; location: string; city: string; state: string; online: boolean;
  startDate: string; endDate: string; registrationDeadline: string; fee: number; prize: string; eligibility: string; yearEligibility: string;
  departments: string[]; skills: string[]; teamSize: string; description: string; registrationUrl: string; sourceUrl: string;
  verificationStatus: 'verified' | 'pending'; lastVerified: string; createdAt: string;
};

export type User = {
  name: string; email: string; education: string; department: string; year: string; city: string; state: string;
  interests: string[]; skillLevel: string; participationPreference: string; savedEvents: string[];
  username?: string; skills?: string[]; achievements?: Achievement[];
};

export type ApplicationStatus = 'Saved' | 'Applied' | 'In Progress' | 'Awaiting Result' | 'Selected' | 'Not Selected' | 'Completed';
export type Application = { eventId: string; status: ApplicationStatus; appliedAt?: string; updatedAt: string };
export type Achievement = { title: string; detail: string; year: string };
export type Person = { id: string; username: string; skills: string[]; achievements: string[]; networkCount: number };
export type Team = { id: string; eventId: string; name: string; members: string[]; openSkill: string; status: 'Looking for teammates' | 'Ready to compete' | 'Completed' };

export const categories: Category[] = ['Hackathons', 'Workshops', 'Coding', 'AI / ML', 'Cybersecurity', 'Competitions', 'Paper presentations', 'Ideathons', 'Robotics', 'Conferences', 'Symposiums'];
const cityData = [
  ['Chennai', 'Tamil Nadu'], ['Bengaluru', 'Karnataka'], ['Hyderabad', 'Telangana'], ['Mumbai', 'Maharashtra'],
  ['Pune', 'Maharashtra'], ['Delhi', 'Delhi'], ['Kochi', 'Kerala'], ['Ahmedabad', 'Gujarat'], ['Jaipur', 'Rajasthan'],
  ['Kolkata', 'West Bengal'], ['Bhubaneswar', 'Odisha'], ['Noida', 'Uttar Pradesh'],
] as const;
const names = [
  'Build for Bharat', 'Open Source Sprint', 'The Future Stack', 'Circuit Breakers', 'Data for Good',
  'Designing Tomorrow', 'Secure Systems Challenge', 'Code & Coffee', 'RoboRashtra', 'Research in Motion',
  'Product Minds', 'Quantum Leap', 'Cloud Native Days', 'GreenTech Assemble', 'Founders After Dark',
];
const organizations = ['IIT Madras', 'Microsoft Reactor', 'Google Developer Groups', 'NASSCOM FutureSkills', 'IEEE Student Chapter', 'AWS Community Builders', 'Tech4Good India'];
const dateOffsets = [12, 21, 29, 38, 47, 56, 64, 74, 83, 92, 104, 116];

export const seedEvents: Event[] = Array.from({ length: 42 }, (_, index) => {
  const cat = categories[index % categories.length];
  const city = cityData[index % cityData.length];
  const offset = dateOffsets[index % dateOffsets.length] + Math.floor(index / 12) * 9;
  const start = new Date(Date.now() + offset * 86400000);
  const end = new Date(start.getTime() + (cat === 'Conferences' ? 2 : 1) * 86400000);
  const deadline = new Date(start.getTime() - 4 * 86400000);
  const iso = (date: Date) => date.toISOString().slice(0, 10);
  const online = index % 5 === 0;
  return {
    id: `evt-${index + 1}`,
    title: `${names[index % names.length]} ${index % 3 === 0 ? '2025' : 'Series ' + (index % 4 + 1)}`,
    category: cat, organizer: organizations[index % organizations.length],
    organizerType: index % 3 === 0 ? 'University' : index % 3 === 1 ? 'Community' : 'Industry',
    location: online ? 'Online' : `${city[0]} Innovation District`,
    city: city[0], state: city[1], online, startDate: iso(start), endDate: iso(end), registrationDeadline: iso(deadline),
    fee: index % 4 === 0 ? 0 : index % 4 === 1 ? 199 : 499, prize: index % 3 === 0 ? '₹1,00,000 in prizes' : index % 3 === 1 ? 'Mentorship + certificates' : '₹50,000 in prizes',
    eligibility: index % 3 === 0 ? 'Open to all students' : 'Undergraduate and postgraduate students',
    yearEligibility: index % 3 === 0 ? 'Any year' : '1st–4th year',
    departments: index % 2 === 0 ? ['Computer Science', 'Electronics'] : ['All departments'],
    skills: cat === 'AI / ML' ? ['Python', 'Machine learning', 'Data'] : cat === 'Cybersecurity' ? ['Linux', 'Networks', 'Security'] : ['Problem solving', 'Communication', 'Technology'],
    teamSize: index % 3 === 0 ? '1–4 members' : 'Individual or teams of 2–4',
    description: `A hands-on ${cat.toLowerCase()} experience for curious students who want to ship something real, meet sharp peers, and leave with proof of progress. Bring your questions and your point of view.`,
    registrationUrl: 'https://example.com/register', sourceUrl: 'https://example.com/source',
    verificationStatus: index % 4 === 0 ? 'pending' : 'verified', lastVerified: iso(new Date(Date.now() - (index % 8) * 86400000)), createdAt: iso(new Date(Date.now() - 30 * 86400000)),
  };
});

export const demoUser: User = {
  name: 'Aarav Mehta', email: 'aarav@upgrade.demo', education: 'B.Tech', department: 'Computer Science', year: '2nd year',
  city: 'Chennai', state: 'Tamil Nadu', interests: ['Hackathons', 'AI / ML', 'Coding'], skillLevel: 'Building confidence', participationPreference: 'Both online and in-person', savedEvents: ['evt-1', 'evt-9'],
  username: 'aarav_builds', skills: ['Python', 'React', 'AI / ML'], achievements: [
    { title: 'Hackathon finalist', detail: 'Build for Bharat', year: '2025' },
    { title: 'Workshop participation', detail: 'Cloud Native Days', year: '2025' },
  ],
};

export const people: Person[] = [
  { id: 'person-1', username: 'rahul_ml', skills: ['Python', 'Machine Learning', 'TensorFlow'], achievements: ['2 hackathon finalist finishes', 'AI research poster'], networkCount: 18 },
  { id: 'person-2', username: 'meera_codes', skills: ['React', 'Node.js', 'UI/UX'], achievements: ['Open Source Sprint winner', 'Design systems workshop'], networkCount: 31 },
  { id: 'person-3', username: 'dev_cyber', skills: ['Linux', 'Networks', 'Cybersecurity'], achievements: ['CTF top 10', 'Security research talk'], networkCount: 24 },
  { id: 'person-4', username: 'isha_data', skills: ['Python', 'Data Science', 'SQL'], achievements: ['Data for Good finalist', 'Analytics certification'], networkCount: 12 },
];

export const seedTeams: Team[] = [
  { id: 'team-1', eventId: 'evt-1', name: 'Signal Shift', members: ['@aarav_builds', '@meera_codes'], openSkill: 'Backend / APIs', status: 'Looking for teammates' },
  { id: 'team-2', eventId: 'evt-9', name: 'RoboRashtra Crew', members: ['@aarav_builds', '@dev_cyber', '@isha_data'], openSkill: 'Hardware / IoT', status: 'Ready to compete' },
];

export function readStore<T>(key: string, fallback: T): T {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
}
export function writeStore<T>(key: string, value: T) { localStorage.setItem(key, JSON.stringify(value)); }