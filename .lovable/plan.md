

# Poshan Guardian — Implementation Plan

## Overview
A full-stack Anganwadi ecosystem management app with Supabase auth, role-based dashboards, and the "Serene Scholar" pastel theme.

## Theme & Design System
- **Colors**: Soft green (#E8F5E9, #4CAF50), sky blue (#E3F2FD, #42A5F5), warm beige (#FFF8E1), coral alerts (#FF7043)
- **Style**: Rounded corners (12-16px), card-based layouts, soft shadows, calm typography
- **Mobile-first** responsive design with bottom nav on mobile, sidebar on desktop

## Authentication & Roles
- Supabase Auth with email/password login
- `user_roles` table with enum: `parent`, `aww`, `supervisor`, `cdpo`
- Splash screen → Role-based login selection → Dashboard redirect
- RLS policies on all tables scoped by role

## Database Schema (Key Tables)
- `profiles` — user details, linked centre
- `user_roles` — role assignments
- `centres` — Anganwadi centre info, supervisor, budget
- `children` — name, DOB, parent, centre, gender
- `growth_records` — height, weight, date, BMI (auto-calculated)
- `attendance` — daily child attendance
- `vaccinations` — schedule and completion status
- `meals` — daily meal distribution log
- `tasks` — supervisor-assigned tasks for AWWs
- `feedback` — parent complaints/feedback
- `announcements` — centre-level announcements
- `budget_allocations` — fund tracking per centre

## Screens & Features

### Splash & Auth Flow
- Animated splash with app name and tagline
- Role selection screen (Parent / AWW / Supervisor / CDPO)
- Login form per role type

### Parent Dashboard
- Child profile card with photo, age, nutrition status badge
- Growth chart (height/weight over time) using Recharts
- Attendance summary card
- Vaccination alerts (color-coded due/overdue)
- Meal history list
- Announcements feed
- Feedback form (text input)

### AWW Dashboard
- Summary cards: total children, today's attendance, malnutrition alerts, pending tasks
- **Child Management**: add/edit children, record growth measurements, auto BMI
- **Attendance**: daily marking with checkboxes
- **Nutrition Tracking**: meal log entry, auto-classification (normal/underweight/severe)
- **Health**: vaccination entry, health check updates
- Alert cards highlighting at-risk children

### Supervisor Dashboard
- Cards: centres monitored, performance score, alerts, budget used
- Centre list with performance indicators
- Centre comparison bar chart
- Malnutrition trend line graph
- Task assignment to AWWs with status tracking
- Parent complaints inbox
- Report generation view

### CDPO/DPO Dashboard
- Block/district-level summary cards
- **Budget section** (MAIN HIGHLIGHT): funds allocated, used, remaining with utilization donut chart
- High-risk centre identification with color-coded list
- District performance overview chart
- Supervisor activity monitoring
- Resource allocation tracking table

### Shared Components
- Sidebar navigation (Dashboard, Children, Attendance, Nutrition, Reports, Alerts, Feedback, Settings)
- Notification bell with alerts/messages
- Stat cards with icons and trend indicators
- Recharts-powered graphs throughout

## Navigation
- Desktop: collapsible sidebar with role-appropriate menu items
- Mobile: bottom tab bar with key actions
- Role-based route protection — users only see their permitted screens

## Pages Structure
- `/` — Splash
- `/login` — Role selection + login
- `/parent/*` — Parent routes
- `/aww/*` — AWW routes
- `/supervisor/*` — Supervisor routes
- `/cdpo/*` — CDPO routes
- Each role gets: dashboard, children, attendance, nutrition, reports, alerts, feedback, settings

