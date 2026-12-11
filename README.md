# UPGRADE 🚀
### Discover. Connect. Participate. Grow.
**A student-centric events and opportunities platform by TECHLURA.**

## 1. About UPGRADE
UPGRADE is being developed as a centralized platform for discovering, organizing, and participating in student events.
It brings students, colleges, universities, companies, and event organizers into a common ecosystem.
Our goal is to turn scattered opportunities into accessible, actionable experiences that support student growth.
UPGRADE is designed for undergraduate, postgraduate, doctoral, medical, commerce, engineering, and other learners.

## 2. The Problem
- Event announcements are scattered across social media, messaging groups, posters, and institutional websites.
- Students miss valuable opportunities because of late information and unclear registration deadlines.
- Finding teammates with relevant skills and interests is often difficult.
- Students lack a unified way to manage events, applications, schedules, and achievements.
- Organizers need a more structured way to reach relevant student audiences.

## 3. Our Solution
UPGRADE aims to combine event discovery, personal planning, skill-based networking, and AI-assisted search in one platform.
Students can explore opportunities, make informed decisions, find teammates, and track their participation.
The product follows a simple principle: less scrolling, more doing.

## 4. Core Product Features
- **Discover & Explore:** Browse hackathons, workshops, competitions, technical talks, and other opportunities.
- **Search & Filters:** Find events by date, location, domain, organizer, company, and time period.
- **Event Details:** View eligibility, deadlines, venue, organizer, event information, and registration links.
- **Calendar:** View all platform events in a monthly calendar.
- **My Schedule:** Maintain a personal list of selected events, separate from the global calendar.
- **Saved & Applied:** Bookmark opportunities and track application status without implying organizer confirmation.
- **For You:** Present personalized opportunities based on student interests and preferences after login.
- **Student Profiles:** Showcase usernames, skills, achievements, past results, and areas of expertise.
- **Team Up:** Discover potential teammates using username, skill, or achievement-based search.
- **Connections:** Send and accept connection requests instead of using a follower-based model.
- **Messages & Requests:** Keep communication and connection requests organized in separate sections.
- **Ask UPGRADE:** Use natural-language queries to discover relevant events from the platform database.
- **Accessibility:** Support responsive layouts, clear navigation, and light and dark themes.

## 5. Student Workflow
1. Explore public opportunities before creating an account or signing in.
2. Create a profile and configure interests, skills, and preferences.
3. Discover relevant events using search, filters, or Ask UPGRADE.
4. Review event details, eligibility requirements, and registration deadlines.
5. Save events, register through the supported process, and track application status.
6. Add selected events to a personal schedule and review upcoming commitments.
7. Find teammates by skills, send connection requests, and message accepted connections.
8. Participate in events and progressively build a record of achievements and results.

## 6. Organizer Workflow and Event Integrity
- During MVP development, demonstration events may be used for testing and product validation.
- In production, events should be submitted by colleges, universities, companies, or authorized organizers.
- Organizers will provide structured event information, eligibility, dates, venues, and registration details.
- Organizer verification, moderation, duplicate prevention, and event updates are planned safeguards.
- UPGRADE aims to become a trusted discovery layer rather than fabricate or independently host every event.

## 7. Ask UPGRADE — AI-Assisted Discovery
Students will be able to ask questions such as:
- "Show me AI hackathons happening this week."
- "Find workshops in Chennai related to cybersecurity."
- "Which companies are conducting student competitions this month?"
The assistant will interpret queries into structured filters and retrieve matching event records.
AI responses should rely on available event data and clearly indicate when no matching opportunities exist.

## 8. Technology and Architecture
The current repository uses a TypeScript-based pnpm workspace structure.
- **Frontend tooling:** React, Vite, and Tailwind CSS are listed in the workspace configuration.
- **Backend:** Node.js and Express.
- **Database:** PostgreSQL with Drizzle ORM.
- **API contracts and validation:** OpenAPI, Orval, and Zod.
- **Repository structure:** `artifacts/`, `lib/`, and `scripts/` organize application and shared packages.
The architecture is intended to keep user interfaces, API logic, data access, and shared contracts modular.

## 9. Scalability, Security, and Privacy
- Use indexed queries, pagination, efficient filtering, and caching where appropriate.
- Design for concurrent users through optimized data access, load testing, and performance monitoring.
- Validate inputs, enforce server-side authorization, and apply rate limits to sensitive operations.
- Keep credentials and API keys outside source control using secure environment configuration.
- Allow students to control their Team Up visibility; direct messaging follows accepted connections.
- Limit public teammate discovery to relevant usernames, skills, and achievements.

## 10. Development Roadmap
- **Phase 1 — MVP:** Establish discovery, event details, search, calendar, schedule, profiles, and saved events.
- **Phase 2 — Engagement:** Complete application tracking, team discovery, connections, messaging, and AI search.
- **Phase 3 — Organizer ecosystem:** Introduce organizer onboarding, verified listings, and event management.
- **Phase 4 — Expansion:** Improve personalization, achievement tracking, reliability, and institutional adoption.
- **Phase 5 — Scale:** Expand across regions and disciplines while continuously measuring product performance.

## 11. Getting Started
Install Node.js 24 and pnpm, then clone the repository:
```bash
git clone https://github.com/venkatasumanth987-ui/upgrade-event.git
cd upgrade-event
pnpm install
```
Configure `DATABASE_URL` securely with a PostgreSQL connection string before using database-backed features.
Use `pnpm run typecheck` for type validation and `pnpm run build` to build the workspace.
The current export documents `pnpm --filter @workspace/api-server run dev` for API development.
The frontend launch command and platform-specific setup should be confirmed in the relevant package configuration.

## 12. Project Status and Long-Term Vision
UPGRADE is an evolving MVP; the features above describe the product scope and roadmap, not a production-readiness claim.
Our long-term vision is to make meaningful opportunities easier to access for every student, regardless of institution or background.
**Built by TECHLURA — empowering students to discover opportunities, build connections, and upgrade their future.**
