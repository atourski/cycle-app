# flo — App Specification

**Version:** 1.0
**Last Updated:** January 4, 2026

This document provides a comprehensive overview of the flo period tracking application, including design system, functionality, data architecture, engineering implementation, and content framework.

---

## Table of Contents

1. [App Overview](#app-overview)
2. [Design System](#design-system)
3. [User Flows & Functionality](#user-flows--functionality)
4. [Data Architecture](#data-architecture)
5. [Engineering Architecture](#engineering-architecture)
6. [Content Framework](#content-framework)
7. [Technical Implementation](#technical-implementation)
8. [Future Enhancements](#future-enhancements)

---

## App Overview

### Purpose

**flo** is a minimal, science-based menstrual cycle tracker designed to help users understand how their hormones affect energy, mood, and body throughout the month. The app is based on the "In the FLO" framework by Alisa Vitti, which divides the menstrual cycle into four distinct phases aligned with seasonal metaphors.

### Core Philosophy

- **Education over tracking**: Focus on understanding hormonal changes and their effects
- **Privacy-first**: All user data stays secure; no selling or sharing of personal information
- **Minimal design**: Clean, sophisticated interface that reduces cognitive load
- **Science-based**: Grounded in hormonal cycle physiology and infradian rhythm research

### Key Features

1. **Calendar view** with visual period indicators
2. **Phase-based education** for each day of the cycle
3. **Daily logging** of mood, energy, symptoms, and notes
4. **Cycle management** with customizable cycle and period lengths
5. **Secure authentication** using Supabase

---

## Design System

### Color Palette

**Primary Colors:**
- Black: `#000000` / `neutral-900` - Primary text, buttons, selected states
- White: `#FFFFFF` / `white` - Background, button text
- Beige accent: `#A67B5B` - Period indicators on calendar

**Neutral Scale:**
- `neutral-50` - Hover states, subtle backgrounds
- `neutral-100` - Borders, dividers
- `neutral-200` - Input borders, unselected button borders
- `neutral-300` - Disabled/inactive text (other months on calendar)
- `neutral-400` - Labels, helper text, logged day indicators
- `neutral-500` - Secondary text, labels
- `neutral-600` - Hover text states
- `neutral-700` - Form labels
- `neutral-800` - Button hover states
- `neutral-900` - Primary text, selected buttons, headers

**Color Usage Rules:**
- NEVER use purple, indigo, or violet hues unless specifically requested
- Use neutral tones for all UI elements
- Beige is reserved exclusively for period indicators
- Maintain high contrast ratios for accessibility (especially text on backgrounds)

### Typography

**Font Family:**
- System font stack (default browser fonts for performance)

**Font Weights:**
- Light (300): Primary font weight for all body text, buttons, labels
- Normal (400): Used sparingly, typically in special emphasis contexts

**Font Sizes:**
- `text-3xl` (30px): Onboarding headlines
- `text-2xl` (24px): Welcome screens
- `text-lg` (18px): App logo in header
- `text-base` (16px): Standard body text in descriptions
- `text-sm` (14px): Primary UI text, button labels, phase descriptions
- `text-xs` (12px): Labels, helper text, calendar day names, metadata

**Line Height:**
- Body text: 150% (`leading-relaxed`)
- Headlines: 120% (`leading-tight`)

**Letter Spacing:**
- Headers: `tracking-wide` or `tracking-wider` for sophistication
- Body text: Default tracking
- Buttons: `tracking-wide` for readability

### Spacing System

**Base Unit:** 8px

**Common Spacing Values:**
- Gap between elements: `gap-2` (8px), `gap-3` (12px)
- Section spacing: `space-y-4` (16px), `space-y-6` (24px), `space-y-8` (32px)
- Large section breaks: `space-y-12` (48px)
- Component padding: `p-2` (8px), `p-3` (12px), `p-4` (16px), `p-6` (24px)
- Margin top for sections: `mt-6` (24px), `mt-8` (32px), `mt-12` (48px)

### Component Styles

#### Buttons

**Primary Button** (Black)
```
- Background: bg-neutral-900
- Text: text-white
- Padding: py-3 px-4 (or full width)
- Font: text-sm font-light tracking-wide
- Hover: hover:bg-neutral-800
- Disabled: disabled:opacity-50 disabled:cursor-not-allowed
```

**Secondary Button** (Outlined)
```
- Border: border border-neutral-200
- Text: text-neutral-900
- Padding: py-1.5 px-3 (for small), py-2 px-4 (for medium)
- Font: text-xs font-light or text-sm font-light
- Hover: hover:border-neutral-400
```

**Toggle Button** (Multi-select, like mood/symptoms)
```
- Default: bg-white text-neutral-600 border-neutral-200
- Selected: bg-neutral-900 text-white border-neutral-900
- Padding: px-3 py-1.5
- Font: text-xs font-light
```

**Icon Button**
```
- Padding: p-2
- Background: transparent
- Hover: hover:bg-neutral-50
- Icon stroke: strokeWidth={1} (thin, minimal)
```

#### Inputs

**Text Input / Date Input**
```
- Border: border border-neutral-200
- Background: bg-white
- Padding: px-4 py-3 (standard), px-3 py-2 (compact)
- Font: text-sm font-light
- Focus: focus:outline-none focus:border-neutral-400
- Transition: transition-colors
```

**Number Input** (Cycle/period length)
```
- Width: w-16 (for 2-digit numbers)
- Text align: text-center
- Same styling as text input above
```

**Textarea**
```
- Same as text input
- Resize: resize-none
- Rows: 4 (standard)
```

#### Calendar

**Calendar Grid**
```
- Grid: grid-cols-7 (7 days of week)
- Gap: gap-px (1px gaps)
- Background: bg-neutral-100 (creates grid lines)
```

**Calendar Day Cell**
```
- Background: bg-white
- Padding: p-3
- Text: text-xs font-light
- Current month: text-neutral-900
- Other months: text-neutral-300
- Today: ring-1 ring-neutral-900 ring-inset
- Selected: bg-neutral-50
- Hover: hover:bg-neutral-50
```

**Calendar Day Indicators** (small dots at bottom of cell)
```
- Period day: w-1 h-1 bg-[#A67B5B] rounded-full
- Logged day: w-1 h-1 bg-neutral-400 rounded-full
- Position: absolute bottom-1 left-1/2 transform -translate-x-1/2
```

#### Modals

**Modal Overlay**
```
- Background: bg-black/20 (20% opacity black)
- Position: fixed inset-0
- Z-index: z-50
- Flex: flex items-center justify-center
```

**Modal Container**
```
- Background: bg-white
- Max width: max-w-sm or max-w-md
- Padding: p-6
- Border: border border-neutral-200 (optional, for some modals)
```

**Full-Screen Slide-Over** (Day Detail)
```
- Position: fixed inset-0
- Background: bg-white
- Z-index: z-50
- Overflow: overflow-y-auto
```

### Layout

**Max Width Container**
```
- Standard: max-w-2xl mx-auto
- Narrow: max-w-sm or max-w-md mx-auto
```

**Screen Padding**
```
- Horizontal: px-4
- Vertical: py-8 (main content), py-4 (header)
```

**Header**
```
- Border: border-b border-neutral-100
- Height: Auto (content-based)
- Sticky: Not sticky (scrolls with content)
```

### Animation & Transitions

**Fade In** (Used in onboarding)
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

**Standard Transitions**
```
- All interactive elements: transition-colors
- Duration: Default (150ms)
- Easing: Default ease
```

**Transform Animations**
```
- Chevron rotation (collapsible sections): transition-transform
```

---

## User Flows & Functionality

### 1. Authentication Flow

**Entry Point:** App loads

**Flow:**
1. User lands on **Auth screen**
2. Option to **sign in** or **sign up**
3. Enter email and password
4. Submit form
   - Sign Up: Creates new account via Supabase Auth
   - Sign In: Authenticates existing user
5. On success: Redirect to next flow (Onboarding or Main App)
6. On error: Display error message below form

**UI Components:**
- Email input (required)
- Password input (required)
- Submit button (sign in / sign up)
- Toggle link to switch between sign in and sign up modes
- Error message display

**Technical Details:**
- Uses `supabase.auth.signUp()` and `supabase.auth.signInWithPassword()`
- Session managed by Supabase Auth
- Auth state listener in `App.tsx` handles session changes

---

### 2. Onboarding Flow

**Entry Point:** New user completes authentication

**Flow:**
1. **Screen 1:** Welcome message
   - "track your cycle. understand your body."
   - "A minimal cycle tracker based on the science of your hormones."
   - Button: "continue"

2. **Screen 2:** Education
   - "your cycle has four phases"
   - "Each phase affects your energy, mood, and focus. We'll show you what's happening in your body throughout the month."
   - Button: "continue"

3. **Screen 3:** Data collection
   - "when did your last period start?"
   - Date picker input (max: today)
   - Privacy message: "Your data stays on your device. We never collect, sell, or share your personal information."
   - Button: "get started" (disabled until date selected)

4. Progress indicators (3 dots at bottom, current screen is filled)

5. On completion: Save date and proceed to Setup

**Technical Details:**
- Three-screen carousel with state management
- Date validation (cannot be future date)
- Passes selected date to Setup component

---

### 3. Setup Flow

**Entry Point:** After onboarding

**Flow:**
1. Display welcome message: "welcome" / "let's get started with a few details"
2. Three input fields:
   - **When did your last period start?** (date picker, pre-filled from onboarding if available)
   - **Average cycle length** (number input, default 28, range 21-35 days)
   - **Average period length** (number input, default 5, range 3-7 days)
3. Submit button: "continue"
4. On submit:
   - Create `user_settings` record with cycle/period lengths
   - Create first `cycles` record with period start/end dates
   - Mark user as setup complete
   - Redirect to main app

**Technical Details:**
- Validates number ranges
- Calculates `period_end_date` based on `period_start_date + period_length - 1`
- Uses Supabase upsert for settings, insert for cycle

---

### 4. Main App Flow

**Entry Point:** Setup complete

**Layout:**
- **Header** (fixed at top)
  - Logo: "flo" (left)
  - "+ period" button (right)
  - Hamburger menu icon (right)
- **Calendar** (main content area)
  - Month/year display with navigation arrows
  - 7x6 grid of days
  - Visual indicators for period days and logged days
- **Modals/Overlays** (conditional)
  - Day Detail (full screen)
  - New Period Modal
  - Edit Cycle Modal (deprecated, functionality moved to Settings)
  - Settings (full screen)

---

### 5. Calendar Interaction

**Functionality:**
- View current month by default
- Navigate between months using left/right arrows
- Click any date to open Day Detail view
- Visual indicators:
  - **Beige dot**: Period day (from cycles table)
  - **Gray dot**: Day with logged data
  - **Ring**: Today's date
  - **Gray background**: Selected date

**Visual States:**
- Current month days: Black text
- Other month days: Light gray text (neutral-300)
- Today: Black ring around date
- Selected: Light gray background
- Hover: Light gray background

**Technical Details:**
- Calendar builds 42-day grid (6 weeks)
- Checks `cycles` table for period dates
- Checks `daily_logs` table for logged dates
- Reloads data when modal closes

---

### 6. Day Detail View

**Entry Point:** User clicks a date on calendar

**Layout:**
- **Header section**
  - Date display (e.g., "friday, january 3")
  - Close button (X icon)

- **Phase Information Section** (if cycle data exists)
  - Small gray header: "day X — [phase name]"
  - Subsections (each with label + content):
    - What's happening (biological explanation)
    - Energy
    - Focus
    - How you may feel physically
    - How you may feel emotionally
    - Nutrition support
    - Deeper insights (collapsible, only shown for luteal phase)

- **Daily Logging Section**
  - **Mood** (multi-select buttons)
    - Options: calm, energetic, creative, anxious, irritable, happy, sad, focused
    - Black background when selected, white when unselected

  - **Energy level** (single-select)
    - 5 square buttons numbered 1-5
    - Black background when selected

  - **Symptoms** (multi-select buttons)
    - Options: cramps, headache, bloating, breast tenderness, fatigue, acne, back pain, nausea
    - Black background when selected

  - **Notes** (free text)
    - Textarea with placeholder "how are you feeling today?"

  - **Save button** (full width, black)

**Functionality:**
- Loads existing log for selected date on open
- All inputs update local state
- Save button triggers upsert to `daily_logs` table
- On save: Updates parent state, keeps view open
- Can navigate away without saving (no confirmation)

**Technical Details:**
- Phase info calculated from `lastPeriodStart`, `cycleLength`, `periodLength`
- Uses `getDayOfCycle()`, `getCyclePhase()`, `getPhaseInfo()` from cycleUtils
- Multi-select implemented with array state (adds/removes on toggle)
- Upserts log (creates or updates based on unique constraint: user_id + log_date)

---

### 7. New Period Flow

**Entry Point:** User clicks "+ period" button in header

**Flow:**
1. Modal opens with title "start new period"
2. Date picker input (default: today, max: today)
3. Submit button: "save"
4. On submit:
   - Calculate `period_end_date` using `periodLength`
   - Insert new record into `cycles` table
   - Close modal
   - Reload app data to show new period on calendar

**Technical Details:**
- Uses user's configured `periodLength` from settings
- Sets `cycle_end_date` to null (will be calculated later if needed)
- Validation: Date cannot be in the future

---

### 8. Settings Flow

**Entry Point:** User clicks hamburger menu icon in header

**Layout:** Full-screen view with sections

**Sections:**

1. **cycle**
   - "When did your last period start?" (inline date picker)
   - "Average cycle length" (number input + "days" label)
   - "Average period length" (number input + "days" label)
   - "saving..." indicator when auto-saving

2. **account**
   - "sign out" button/link
   - Signs user out and returns to auth screen

3. **about**
   - Paragraph describing the app
   - "flo is a minimal cycle tracker based on the science of the menstrual cycle and infradian rhythm. Track your cycle to understand how hormones affect your energy, mood, and body throughout the month."

4. **privacy**
   - Paragraph about data privacy
   - "Your data stays on your device. We never collect, sell, or share your personal information. Track your cycle with complete privacy."

5. **app version**
   - "version 1.0"

**Functionality:**
- **Cycle settings auto-save**: When user changes cycle/period length, saves immediately to `user_settings` table
- **Period start date**: Updates the most recent cycle's `period_start_date` and recalculates `period_end_date`
- **Sign out**: Calls `supabase.auth.signOut()`
- **Close**: X button in header returns to main app, reloads data

**Technical Details:**
- Loads settings and most recent cycle on mount
- Uses `useEffect` to auto-save cycle/period length changes
- Separate async handler for period start date changes
- Updates parent state on close to refresh calendar

---

## Data Architecture

### Database Overview

**Platform:** Supabase (PostgreSQL)

**Key Features:**
- Row Level Security (RLS) enabled on all tables
- User-specific data isolation via `auth.uid()`
- Automatic timestamp management via triggers
- Foreign key constraints for data integrity

---

### Table: `cycles`

**Purpose:** Stores each menstrual cycle with start and end dates

**Schema:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | uuid | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique cycle identifier |
| `user_id` | uuid | REFERENCES auth.users(id) ON DELETE CASCADE, NOT NULL | User who owns this cycle |
| `period_start_date` | date | NOT NULL | First day of menstruation |
| `period_end_date` | date | NULLABLE | Last day of menstruation |
| `cycle_end_date` | date | NULLABLE | Last day before next period starts |
| `notes` | text | NULLABLE | Optional cycle notes |
| `created_at` | timestamptz | DEFAULT now(), NOT NULL | Record creation timestamp |
| `updated_at` | timestamptz | DEFAULT now(), NOT NULL | Record update timestamp |

**Indexes:**
- `cycles_user_id_idx` on `user_id`
- `cycles_period_start_date_idx` on `period_start_date`

**RLS Policies:**
- SELECT: `auth.uid() = user_id`
- INSERT: `auth.uid() = user_id`
- UPDATE: `auth.uid() = user_id` (USING and WITH CHECK)
- DELETE: `auth.uid() = user_id`

**Business Logic:**
- `period_end_date` = `period_start_date` + `average_period_length` - 1
- `cycle_end_date` typically null (not currently used in app)
- Most recent cycle (by `period_start_date DESC`) determines current cycle day
- Multiple cycles stored for historical tracking

**Example Record:**
```json
{
  "id": "a1b2c3d4...",
  "user_id": "user123...",
  "period_start_date": "2026-01-01",
  "period_end_date": "2026-01-05",
  "cycle_end_date": null,
  "notes": null,
  "created_at": "2026-01-01T10:00:00Z",
  "updated_at": "2026-01-01T10:00:00Z"
}
```

---

### Table: `daily_logs`

**Purpose:** Tracks daily moods, energy levels, symptoms, and notes

**Schema:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | uuid | PRIMARY KEY, DEFAULT gen_random_uuid() | Unique log identifier |
| `user_id` | uuid | REFERENCES auth.users(id) ON DELETE CASCADE, NOT NULL | User who owns this log |
| `log_date` | date | NOT NULL, UNIQUE (user_id, log_date) | Date of the log entry |
| `mood` | text[] | NULLABLE | Array of mood selections |
| `energy_level` | integer | NULLABLE, CHECK (1-5) | Energy level on 1-5 scale |
| `symptoms` | text[] | NULLABLE | Array of symptom selections |
| `notes` | text | NULLABLE | Personal notes |
| `created_at` | timestamptz | DEFAULT now(), NOT NULL | Record creation timestamp |
| `updated_at` | timestamptz | DEFAULT now(), NOT NULL | Record update timestamp |

**Indexes:**
- `daily_logs_user_id_idx` on `user_id`
- `daily_logs_log_date_idx` on `log_date`

**Unique Constraint:**
- `UNIQUE(user_id, log_date)` - One log per user per day

**RLS Policies:**
- SELECT: `auth.uid() = user_id`
- INSERT: `auth.uid() = user_id`
- UPDATE: `auth.uid() = user_id` (USING and WITH CHECK)
- DELETE: `auth.uid() = user_id`

**Data Validation:**
- `energy_level`: Must be between 1 and 5 (enforced by CHECK constraint)
- `mood`: Array of strings from predefined list (enforced in app, not database)
- `symptoms`: Array of strings from predefined list (enforced in app, not database)

**Mood Options:**
- calm, energetic, creative, anxious, irritable, happy, sad, focused

**Symptom Options:**
- cramps, headache, bloating, breast tenderness, fatigue, acne, back pain, nausea

**Example Record:**
```json
{
  "id": "xyz789...",
  "user_id": "user123...",
  "log_date": "2026-01-03",
  "mood": ["happy", "energetic"],
  "energy_level": 4,
  "symptoms": ["fatigue"],
  "notes": "Feeling good today!",
  "created_at": "2026-01-03T20:00:00Z",
  "updated_at": "2026-01-03T20:15:00Z"
}
```

---

### Table: `user_settings`

**Purpose:** Stores user preferences for cycle tracking

**Schema:**
| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `user_id` | uuid | PRIMARY KEY, REFERENCES auth.users(id) ON DELETE CASCADE | User identifier |
| `average_cycle_length` | integer | DEFAULT 28, NOT NULL | Average cycle length in days |
| `average_period_length` | integer | DEFAULT 5, NOT NULL | Average period length in days |
| `created_at` | timestamptz | DEFAULT now(), NOT NULL | Record creation timestamp |
| `updated_at` | timestamptz | DEFAULT now(), NOT NULL | Record update timestamp |

**RLS Policies:**
- SELECT: `auth.uid() = user_id`
- INSERT: `auth.uid() = user_id`
- UPDATE: `auth.uid() = user_id` (USING and WITH CHECK)
- DELETE: `auth.uid() = user_id`

**Business Logic:**
- One record per user
- Used to calculate cycle phase and predictions
- Typical ranges:
  - Cycle length: 21-35 days
  - Period length: 3-7 days

**Example Record:**
```json
{
  "user_id": "user123...",
  "average_cycle_length": 28,
  "average_period_length": 5,
  "created_at": "2026-01-01T09:00:00Z",
  "updated_at": "2026-01-04T14:30:00Z"
}
```

---

### Database Triggers

**Function:** `update_updated_at_column()`

**Purpose:** Automatically updates `updated_at` timestamp on record updates

**Applied to:**
- `cycles` table
- `daily_logs` table
- `user_settings` table

**Implementation:**
```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

---

### Data Relationships

```
auth.users (Supabase Auth)
    ↓ (one-to-one)
user_settings
    ↓ (one-to-many)
cycles

auth.users (Supabase Auth)
    ↓ (one-to-many)
daily_logs
```

**Key Relationships:**
- Each user has exactly one `user_settings` record
- Each user has many `cycles` records (historical tracking)
- Each user has many `daily_logs` records (one per logged day)
- All user data deleted on user deletion (CASCADE)

---

### Data Migration History

**Migration 1:** `20260104144551_create_period_tracker_tables.sql`
- Created `cycles`, `daily_logs`, `user_settings` tables
- Enabled RLS and created policies
- Created indexes and triggers
- Initial `mood` field was `text` (single selection)

**Migration 2:** `20260104155623_update_mood_to_array.sql`
- Changed `mood` from `text` to `text[]`
- Converted existing single mood values to single-item arrays
- Enabled multiple mood selections per day

---

## Engineering Architecture

### Tech Stack

**Frontend:**
- React 18.3.1 (with TypeScript)
- Vite 5.4.2 (build tool)
- Tailwind CSS 3.4.1 (styling)
- Lucide React 0.344.0 (icons)

**Backend:**
- Supabase 2.57.4 (auth + database)
- PostgreSQL (via Supabase)

**Development:**
- TypeScript 5.5.3
- ESLint 9.9.1
- PostCSS 8.4.35
- Autoprefixer 10.4.18

---

### Project Structure

```
project/
├── src/
│   ├── components/          # React components
│   │   ├── Auth.tsx          # Authentication screen
│   │   ├── Calendar.tsx      # Monthly calendar grid
│   │   ├── DayDetail.tsx     # Day detail view with logging
│   │   ├── EditCycleModal.tsx # Legacy cycle editor (deprecated)
│   │   ├── Header.tsx        # App header
│   │   ├── NewPeriodModal.tsx # New period entry modal
│   │   ├── Onboarding.tsx    # 3-screen onboarding flow
│   │   ├── Settings.tsx      # Settings screen
│   │   └── Setup.tsx         # Initial setup screen
│   ├── lib/                 # Utilities and types
│   │   ├── cycleUtils.ts    # Cycle calculation functions
│   │   ├── supabase.ts      # Supabase client
│   │   └── types.ts         # TypeScript types
│   ├── App.tsx              # Root component
│   ├── main.tsx             # Entry point
│   ├── index.css            # Global styles
│   └── vite-env.d.ts        # Vite type definitions
├── supabase/
│   └── migrations/          # Database migrations
├── public/                  # Static assets
├── .env                     # Environment variables
├── index.html               # HTML entry point
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── tailwind.config.js       # Tailwind config
├── vite.config.ts           # Vite config
└── CYCLE_CONTENT_GUIDE.md   # Content documentation
```

---

### Component Hierarchy

```
App.tsx (root)
├── Auth.tsx (if not authenticated)
├── Onboarding.tsx (if needs setup + first time)
├── Setup.tsx (if needs setup)
├── Settings.tsx (if settings open)
└── Main App
    ├── Header
    │   ├── Logo
    │   ├── New Period Button
    │   └── Hamburger Menu Button
    ├── Calendar
    │   ├── Month Navigation
    │   ├── Day Grid (42 cells)
    │   └── Day Cell (with indicators)
    ├── DayDetail (conditional, full screen)
    │   ├── Phase Info Section
    │   │   └── Collapsible Deeper Insights
    │   └── Daily Log Form
    │       ├── Mood Multi-Select
    │       ├── Energy Level Single-Select
    │       ├── Symptoms Multi-Select
    │       ├── Notes Textarea
    │       └── Save Button
    ├── NewPeriodModal (conditional)
    └── EditCycleModal (conditional, deprecated)
```

---

### State Management

**App-Level State** (in `App.tsx`):
- `user`: Current authenticated user (from Supabase Auth)
- `loading`: Initial auth check loading state
- `needsSetup`: Whether user needs to complete setup
- `showOnboarding`: Whether to show onboarding screens
- `initialPeriodDate`: Date passed from onboarding to setup
- `currentMonth`: Currently displayed calendar month
- `selectedDate`: Date selected for Day Detail view
- `showNewPeriodModal`: Toggle for new period modal
- `showEditCycleModal`: Toggle for edit cycle modal (deprecated)
- `showSettings`: Toggle for settings view
- `lastPeriodStart`: Date of most recent period start
- `cycleLength`: User's average cycle length
- `periodLength`: User's average period length
- `dailyLogs`: Map of log_date → log data
- `allCycles`: Array of all user cycles (for calendar indicators)

**Component-Level State:**
- Each component manages its own form inputs
- Settings component loads and saves its own data
- DayDetail loads/saves logs independently

**Data Loading:**
- `checkSetup()`: Checks if user has completed setup
- `loadUserData()`: Loads settings, cycles, and daily logs
- Called on mount and after data changes

---

### Key Utilities (`cycleUtils.ts`)

**`getDayOfCycle(lastPeriodStart, currentDate, averageCycleLength)`**
- Calculates which day of the cycle the user is on
- Formula: `(days since last period % cycle length) + 1`
- Returns: Number (1-28 typically)

**`getCyclePhase(dayOfCycle, periodLength)`**
- Determines which phase based on day number
- Logic:
  - Days 1-5 (or periodLength): Menstrual
  - Days 6-13: Follicular
  - Days 14-17: Ovulatory
  - Days 18-28: Luteal
- Returns: `'menstrual' | 'follicular' | 'ovulatory' | 'luteal'`

**`getPhaseInfo(phase, dayInPhase)`**
- Returns comprehensive phase information object
- Includes: description, biologicalWhy, energy, focus, physicalFeeling, emotionalFeeling, nutritionSupport, deeperInsights (optional), color
- See Content Framework section for details

**`isPeriodDay(date, lastPeriodStart, periodLength, cycleLength)`**
- Checks if a given date is a period day
- Used for calendar indicators

**`formatDate(date)`**
- Converts Date object to YYYY-MM-DD string
- Used for database storage

**`parseDate(dateString)`**
- Converts YYYY-MM-DD string to Date object
- Adds T00:00:00 to avoid timezone issues

---

### TypeScript Types (`types.ts`)

**`Database`**: Supabase database schema types
- Generated types for `cycles`, `daily_logs`, `user_settings` tables
- Includes Row, Insert, Update types for each table

**`CyclePhase`**: Union type for cycle phases
```typescript
type CyclePhase = 'menstrual' | 'follicular' | 'ovulatory' | 'luteal';
```

**`PhaseInfo`**: Phase information object
```typescript
interface PhaseInfo {
  phase: CyclePhase;
  dayInPhase: number;
  description: string;
  biologicalWhy: string;
  energy: string;
  focus: string;
  physicalFeeling: string;
  emotionalFeeling: string;
  nutritionSupport: string;
  deeperInsights?: string;
  color: string;
}
```

**`DailyLog`**: Daily log data structure
```typescript
interface DailyLog {
  id?: string;
  log_date: string;
  mood?: string[];
  energy_level?: number;
  symptoms?: string[];
  notes?: string;
}
```

---

### Authentication Flow (Technical)

**Setup:**
```typescript
// In App.tsx
useEffect(() => {
  supabase.auth.getSession().then(({ data: { session } }) => {
    setUser(session?.user ?? null);
  });

  const { data: { subscription } } = supabase.auth.onAuthStateChange(
    (_event, session) => {
      setUser(session?.user ?? null);
    }
  );

  return () => subscription.unsubscribe();
}, []);
```

**Sign Up:**
```typescript
const { error } = await supabase.auth.signUp({ email, password });
```

**Sign In:**
```typescript
const { error } = await supabase.auth.signInWithPassword({ email, password });
```

**Sign Out:**
```typescript
await supabase.auth.signOut();
```

**Session Management:**
- Supabase handles session persistence via cookies/localStorage
- Auth state changes trigger component re-renders
- Session automatically refreshed by Supabase client

---

### Data Fetching Patterns

**Loading User Settings:**
```typescript
const { data } = await supabase
  .from('user_settings')
  .select('*')
  .eq('user_id', userId)
  .maybeSingle();
```

**Loading Most Recent Cycle:**
```typescript
const { data } = await supabase
  .from('cycles')
  .select('*')
  .eq('user_id', userId)
  .order('period_start_date', { ascending: false })
  .limit(1);
```

**Loading All Cycles** (for calendar):
```typescript
const { data } = await supabase
  .from('cycles')
  .select('*')
  .eq('user_id', userId)
  .order('period_start_date', { ascending: false });
```

**Loading Daily Logs:**
```typescript
const { data } = await supabase
  .from('daily_logs')
  .select('*')
  .eq('user_id', userId);
```

**Upserting Daily Log:**
```typescript
const { error } = await supabase
  .from('daily_logs')
  .upsert({
    user_id: userId,
    log_date: log.log_date,
    mood: log.mood || null,
    energy_level: log.energy_level || null,
    symptoms: log.symptoms || null,
    notes: log.notes || null
  });
```

---

## Content Framework

### Overview

The app uses the "In the FLO" framework by Alisa Vitti, which divides the menstrual cycle into **4 phases** based on hormonal changes. Each phase is associated with a season metaphor and specific characteristics.

For complete content details, see `CYCLE_CONTENT_GUIDE.md`.

---

### Phase Calculation Logic

```typescript
// Step 1: Calculate day of cycle
const dayOfCycle = (days since last period % average cycle length) + 1;

// Step 2: Determine phase
if (dayOfCycle <= periodLength) {
  phase = 'menstrual';
} else if (dayOfCycle <= 13) {
  phase = 'follicular';
} else if (dayOfCycle <= 17) {
  phase = 'ovulatory';
} else {
  phase = 'luteal';
}
```

**Example:**
- Last period started: January 1
- Today: January 15
- Cycle length: 28 days
- Period length: 5 days

Calculation:
- Days since last period: 14
- Day of cycle: (14 % 28) + 1 = 15
- Phase: Ovulatory (day 15 is between 14-17)

---

### Phase 1: Menstrual (Winter)

**Duration:** Days 1-5 (or user's period length)

**Hormones:** Estrogen and progesterone at lowest levels

**Season Metaphor:** Winter — Rest

**Key Characteristics:**
- Lowest energy
- Time for introspection and reflection
- Enhanced cognitive clarity (both brain hemispheres communicate effectively)
- Physical: Tired, cramps, lower stamina
- Emotional: Sensitive, vulnerable
- Nutrition: Protein-rich foods, healthy fats, iron-rich foods

**Content Fields:**
- description: "WINTER — REST"
- biologicalWhy: "Your estrogen and progesterone are at their lowest, allowing both brain hemispheres to communicate most effectively—ideal for reflection and decision-making."
- energy: "Your energy is at its lowest. This is a time for deep rest and turning inward."
- focus: "Reflection, rest, and gentle self-care. Allow yourself to slow down."
- physicalFeeling: "You may feel tired, experience cramps, or have lower stamina. Your body is shedding and renewing."
- emotionalFeeling: "Introspective and sensitive. You may feel more vulnerable or emotional. This is natural."
- nutritionSupport: "Protein-rich foods, healthy fats, iron-rich foods (leafy greens, red meat, lentils), and mineral-rich seaweed support your body during menstruation."

---

### Phase 2: Follicular (Spring)

**Duration:** Days 6-13 (approximately)

**Hormones:** Estrogen rising

**Season Metaphor:** Spring — Prepare

**Key Characteristics:**
- Rising energy and optimism
- Creativity and mental clarity increase
- Time for new beginnings and planning
- Physical: Lighter, more energized, clearer skin
- Emotional: Curious, open to possibilities
- Nutrition: Lighter meals, raw foods, fermented foods

**Content Fields:**
- description: "SPRING — PREPARE"
- biologicalWhy: "Rising estrogen increases serotonin and dopamine production, naturally boosting mood, creativity, and mental clarity."
- energy: "Your energy begins to rise. Creativity and optimism emerge as you feel renewed."
- focus: "New beginnings, brainstorming, and starting projects. This is your planning phase."
- physicalFeeling: "Lighter and more energized. You may notice clearer skin and increased vitality."
- emotionalFeeling: "Optimistic, curious, and ready for new experiences. You feel open to possibilities."
- nutritionSupport: "Lighter meals, raw foods, fermented foods (kimchi, sauerkraut), and sprouted beans align with your rising energy."

---

### Phase 3: Ovulatory (Summer)

**Duration:** Days 14-17 (approximately)

**Hormones:** Estrogen peaks, LH surge, testosterone rises

**Season Metaphor:** Summer — Open Up

**Key Characteristics:**
- Peak energy and confidence
- Most magnetic and social phase
- Ideal for communication and connection
- Physical: Most attractive, high stamina
- Emotional: Confident, expressive, outgoing
- Nutrition: Fiber-rich vegetables, lighter proteins, antioxidant-rich fruits

**Content Fields:**
- description: "SUMMER — OPEN UP"
- biologicalWhy: "Peak estrogen and a surge in testosterone create maximum confidence and energy. This is your most magnetic phase."
- energy: "Peak energy and confidence. You feel magnetic, articulate, and social."
- focus: "Communication, collaboration, and connection. Perfect for important conversations."
- physicalFeeling: "You may feel your most attractive and vibrant. High stamina and strength."
- emotionalFeeling: "Confident, expressive, and outgoing. You naturally want to connect with others."
- nutritionSupport: "Fiber-rich vegetables, lighter proteins (fish, chicken), and antioxidant-rich fruits support your peak energy phase."

---

### Phase 4: Luteal (Autumn)

**Duration:** Days 18-28 (or until next period)

**Hormones:** Progesterone rises then falls, estrogen drops

**Season Metaphor:** Autumn — Work

**Key Characteristics:**
- Steady, focused energy for completion
- Shift from outward to inward focus
- Energy dips in later days (PMS)
- Physical: Breast tenderness, bloating, cravings
- Emotional: Task-oriented, then sensitive/irritable before period
- Nutrition: Root vegetables, complex carbohydrates, blood sugar-stabilizing meals
- **Deeper Insights**: PMDD information for those with severe symptoms

**Content Fields:**
- description: "AUTUMN — WORK"
- biologicalWhy: "Progesterone rises to promote focus on completion and detail. As it falls before your period, you may feel more sensitive—this is your body's natural rhythm."
- energy: "Steady, focused energy for completion. You may feel more introverted as the phase progresses."
- focus: "Finishing tasks, organizing, and attention to detail. Nesting and tying up loose ends."
- physicalFeeling: "Energy may dip in the later days. You might experience breast tenderness, bloating, or food cravings."
- emotionalFeeling: "Task-oriented at first, then potentially more sensitive or irritable before your period. This is normal."
- nutritionSupport: "Root vegetables, complex carbohydrates, cooked vegetables, and blood sugar-stabilizing meals help manage energy shifts in this phase."
- deeperInsights: "If you experience severe symptoms: Some people notice their symptoms are much more intense during this phase—affecting their ability to work, maintain relationships, or feel like themselves. This might be PMDD (Premenstrual Dysphoric Disorder), which happens when your brain responds more intensely to normal hormone changes. About 5-8% of menstruating people experience this. If your symptoms consistently feel overwhelming, this is a medical condition with effective treatments. Consider talking to a healthcare provider who understands hormone-related conditions."

---

### Content Update Guidelines

When updating phase content:

**Structure Requirements:**
- Each field should be 1-2 sentences maximum
- Use present tense ("you feel," "you may notice")
- Acknowledge range of experiences ("you may," "some experience")
- Keep educational, not prescriptive

**Tone:**
- Calming and informative
- Non-judgmental
- Normalizing (symptoms are natural, not wrong)
- Science-based (reference hormones)

**What to Avoid:**
- Medical jargon
- Absolute statements ("you will")
- Action lists or to-do items
- Emojis or special characters
- More than 2-3 sentences per field

**To Update Content:**
1. Edit `src/lib/cycleUtils.ts`
2. Find the `phaseData` object in `getPhaseInfo()` function
3. Update the relevant phase object
4. Test with `npm run build` to catch any TypeScript errors
5. Verify text length doesn't overflow on mobile screens

---

## Technical Implementation

### Build & Development

**Development Server:**
```bash
npm run dev
```
- Runs on http://localhost:5173 by default
- Hot module replacement enabled

**Build for Production:**
```bash
npm run build
```
- Output: `dist/` directory
- TypeScript compilation + Vite bundling
- CSS processing with PostCSS + Tailwind

**Linting:**
```bash
npm run lint
```

**Type Checking:**
```bash
npm run typecheck
```

---

### Environment Variables

**File:** `.env`

**Required Variables:**
```
VITE_SUPABASE_URL=your-supabase-project-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

**Usage in Code:**
```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

---

### CSS Architecture

**Approach:** Utility-first with Tailwind CSS

**Global Styles** (`src/index.css`):
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom animations */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fadeIn {
  animation: fadeIn 0.3s ease-in;
}
```

**Tailwind Configuration** (`tailwind.config.js`):
```javascript
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Custom colors if needed
      }
    }
  },
  plugins: []
};
```

**Component Styling:**
- All styling done with Tailwind utility classes
- No CSS modules or styled-components
- Conditional classes using template literals

---

### Icons

**Library:** Lucide React

**Usage:**
```typescript
import { Plus, X, ChevronLeft, Menu } from 'lucide-react';

<Plus className="w-4 h-4" strokeWidth={1} />
```

**Icon Style:**
- Thin stroke width (typically `strokeWidth={1}`)
- Small sizes: `w-3 h-3`, `w-4 h-4`
- Medium sizes: `w-5 h-5`

**Available Icons in App:**
- Plus: New period button
- Menu: Hamburger menu
- X: Close buttons
- ChevronLeft, ChevronRight: Month navigation
- ChevronDown: Collapsible sections

---

### Performance Considerations

**Optimizations:**
- Single-page application (no route splitting currently)
- Supabase client connection pooling
- Minimal re-renders via proper state management
- Lazy date calculations (only when needed)

**Data Loading:**
- All user data loaded on app mount
- Reloaded after mutations (period creation, log saves)
- No real-time subscriptions (refreshes on action completion)

**Future Optimization Opportunities:**
- Add React Query for caching
- Implement virtual scrolling for long lists
- Add Supabase real-time subscriptions
- Code splitting by route

---

## Future Enhancements

### High Priority

1. **Cycle Predictions**
   - Predict next period start date based on average cycle length
   - Show prediction on calendar (different indicator)
   - Notification/reminder 2-3 days before predicted start

2. **Pattern Recognition**
   - Identify recurring symptoms on specific cycle days
   - Show insights like "You often feel anxious on day 23"
   - Highlight patterns across multiple cycles

3. **Data Export**
   - Export logs as CSV or JSON
   - Useful for sharing with healthcare providers
   - Backup functionality

4. **Improved Calendar Indicators**
   - More visual distinction between period days, logged days, predicted days
   - Tooltips on hover showing quick info
   - Color coding for energy levels

### Medium Priority

5. **Exercise Recommendations**
   - Phase-specific workout suggestions
   - Intensity guidance based on cycle phase
   - Integration with phase info display

6. **Work/Social Strategy Tips**
   - Best times for important meetings (ovulatory)
   - When to schedule downtime (menstrual)
   - Phase-aligned productivity tips

7. **Customization Options**
   - Alternative color themes (still minimal)
   - Adjust phase duration boundaries
   - Custom mood/symptom options

8. **Historical Cycle View**
   - Timeline of all past cycles
   - Visual graph of cycle length variations
   - Identify irregularities

### Low Priority

9. **Partner Sharing (Optional)**
   - Share calendar view with partner
   - Limited read-only access
   - Privacy-focused implementation

10. **Medication Tracking**
    - Log medications, supplements
    - Link to cycle days
    - Identify correlations

11. **Fertility Awareness**
    - Ovulation tracking (temperature, cervical mucus)
    - Fertility window indicators
    - NOT birth control (disclaimer)

12. **Mobile App**
    - Native iOS/Android app
    - Push notifications
    - Offline functionality

---

### Design Enhancement Ideas

**Visual:**
- Subtle background gradients for different phases (very light, still minimal)
- Micro-animations on button interactions
- Smooth transitions between screens

**UX:**
- Swipe gestures for month navigation on mobile
- Keyboard shortcuts for power users
- Quick log entry from calendar (tap day, quick popup)

**Accessibility:**
- Screen reader optimization
- High contrast mode
- Larger text options

---

### Content Enhancements

**More Granular Phase Info:**
- Day-by-day variations within each phase
- Early vs. late luteal phase differences
- First day of period vs. last day content

**Additional Educational Content:**
- Articles on hormonal health
- Links to research sources
- FAQ section

**Personalization:**
- Adjust content based on user patterns
- "You typically feel..." instead of generic "You may feel..."
- Learn from user's specific symptom patterns

---

## Appendix

### Key Files Reference

**Core Application:**
- `src/App.tsx` - Root component, routing logic
- `src/main.tsx` - App entry point
- `src/index.css` - Global styles

**Components:**
- `src/components/Auth.tsx` - Authentication UI
- `src/components/Onboarding.tsx` - First-time user flow
- `src/components/Setup.tsx` - Initial data collection
- `src/components/Header.tsx` - App header
- `src/components/Calendar.tsx` - Monthly calendar grid
- `src/components/DayDetail.tsx` - Day view with logging
- `src/components/NewPeriodModal.tsx` - New period entry
- `src/components/Settings.tsx` - Settings screen

**Utilities:**
- `src/lib/cycleUtils.ts` - Cycle calculation functions
- `src/lib/supabase.ts` - Supabase client setup
- `src/lib/types.ts` - TypeScript type definitions

**Database:**
- `supabase/migrations/20260104144551_create_period_tracker_tables.sql` - Initial schema
- `supabase/migrations/20260104155623_update_mood_to_array.sql` - Mood array update

**Documentation:**
- `CYCLE_CONTENT_GUIDE.md` - Phase content documentation
- `APP_SPECIFICATION.md` - This file

---

### Glossary

**Infradian Rhythm:** 28-day biological clock in women that affects energy, mood, and metabolism throughout the menstrual cycle.

**Cycle Phase:** One of four divisions of the menstrual cycle (menstrual, follicular, ovulatory, luteal) based on hormonal changes.

**Day of Cycle:** The number (1-28 typically) representing which day of the menstrual cycle the user is on. Day 1 = first day of period.

**RLS (Row Level Security):** PostgreSQL security feature that restricts data access at the row level based on user authentication.

**Upsert:** Database operation that inserts a new record or updates an existing one if it already exists (INSERT + UPDATE).

**PMDD (Premenstrual Dysphoric Disorder):** Medical condition causing severe emotional and physical symptoms in the luteal phase, affecting 5-8% of menstruating people.

---

### Resources

**Research & Content:**
- "In the FLO" by Alisa Vitti
- Hormonal cycle physiology research
- Infradian rhythm studies

**Technical:**
- React Documentation: https://react.dev
- Supabase Documentation: https://supabase.com/docs
- Tailwind CSS Documentation: https://tailwindcss.com/docs
- Lucide Icons: https://lucide.dev

**Design:**
- Minimal web design inspiration
- Cycle tracking app best practices
- Accessibility guidelines (WCAG 2.1)

---

## Version History

**Version 1.0** (January 4, 2026)
- Initial release
- Core features: Authentication, onboarding, setup, calendar, day logging, settings
- Database schema with RLS
- Phase-based educational content
- Minimal design implementation
- Header reorganization: Hamburger menu replaces separate edit/settings buttons
- Settings consolidation: All cycle editing in one "cycle" section

---

*End of specification document*
