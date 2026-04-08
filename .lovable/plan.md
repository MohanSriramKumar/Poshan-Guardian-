# Civic Bloom Theme + Feature Overhaul

## Phase 1: Theme — "Civic Bloom" (Saffron + Green + Navy)
- **Primary**: Deep saffron/orange (`#E65100` → `#FF8F00`)
- **Secondary**: Indian green (`#2E7D32` → `#43A047`)  
- **Accent**: Navy blue (`#1A237E` → `#283593`)
- **Background**: Warm cream (`#FFFDE7`), cards white
- **Destructive**: Red for alerts
- Update `index.css` + `tailwind.config.ts` with new HSL tokens
- Update Nunito → keep, or switch to a more civic feel

## Phase 2: AWW Dashboard & Features (7 modules)
1. **Early Childhood Care** — Learning modules, activity planner, student progress tracker
2. **Nutrition & Feeding** — Growth monitoring, malnutrition alerts, meal tracker, inventory
3. **Health Services** — Vaccination tracker, health records, health camps
4. **Maternal Care** — Pregnancy tracking, reminders, emergency alerts
5. **Records & Reporting** — Digital registers, auto reports, analytics dashboard
6. **Community Outreach** — Awareness campaigns, home visit tracker, parent feedback
7. **Identification & Referral** — Risk detection, referral management, case tracking

## Phase 3: Supervisor Dashboard
- Multi-centre monitoring (10-25 AWCs)
- Field visit logs & inspection reports
- Record verification tools
- Malnutrition follow-up tracking
- Performance scorecards per AWW

## Phase 4: CDPO/DPO Dashboard
- Block/district-level analytics
- Fund allocation & budget management
- Supervisor coordination
- Training & review meeting scheduler
- Policy compliance monitoring
- State reporting tools

## Phase 5: Parent Dashboard
- Child growth charts with descriptions
- Health records & vaccination schedule
- Attendance history
- Meal/nutrition info

## Phase 6: Polish
- Add descriptive text to all graphs/charts
- Generate relevant images for sections
- Ensure mobile responsiveness

## Navigation Changes
- AWW: Dashboard, Children, Nutrition, Health, Maternal Care, Attendance, Reports, Community, Referrals, Settings
- Supervisor: Dashboard, Centres, Inspections, Reports, Alerts, Settings
- CDPO: Dashboard, Analytics, Budget, Training, Reports, Settings
- Parent: Dashboard, My Child, Health, Attendance, Nutrition, Feedback
