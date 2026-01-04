# Cycle Content Guide

This document outlines the hormonal cycle content structure, the data shown for each phase, and instructions for updating content without breaking the application.

## Overview

The application divides the menstrual cycle into **4 distinct phases** based on the "In the FLO" framework by Alisa Vitti:

1. **Menstrual Phase** (Winter) - Days 1-5 (or user's period length)
2. **Follicular Phase** (Spring) - Days 6-13
3. **Ovulatory Phase** (Summer) - Days 14-17
4. **Luteal Phase** (Autumn) - Days 18-28 (or until next period)

---

## Technical Implementation

### How Phase is Calculated

The system uses the following logic (found in `src/lib/cycleUtils.ts`):

```typescript
// Calculate which day of the cycle the user is on
dayOfCycle = (days since last period start % average cycle length) + 1

// Determine phase based on day number
if (dayOfCycle <= periodLength) → MENSTRUAL
else if (dayOfCycle <= 13) → FOLLICULAR
else if (dayOfCycle <= 17) → OVULATORY
else → LUTEAL
```

### Data Structure

Each phase has the following properties (defined in `src/lib/cycleUtils.ts` in the `getPhaseInfo()` function):

```typescript
{
  phase: 'menstrual' | 'follicular' | 'ovulatory' | 'luteal',
  dayInPhase: number,
  description: string,         // Phase name and season metaphor
  biologicalWhy: string,       // Hormonal explanation for what's happening
  energy: string,              // Energy level description
  focus: string,               // What to focus on during this phase
  physicalFeeling: string,     // Physical sensations and symptoms
  emotionalFeeling: string,    // Emotional state and mood
  nutritionSupport: string,    // Dietary recommendations for this phase
  deeperInsights?: string,     // Optional: Additional important information (e.g., PMDD for luteal)
  color: string                // UI color (currently not used in display)
}
```

---

## Current Content By Phase

### 1. MENSTRUAL PHASE (Winter)
**Duration:** Days 1-5 (or custom period length)
**Hormones:** Estrogen and progesterone at lowest levels

**Current Content:**

- **description:** `"WINTER — REST"`
- **biologicalWhy:** `"Your estrogen and progesterone are at their lowest, allowing both brain hemispheres to communicate most effectively—ideal for reflection and decision-making."`
- **energy:** `"Your energy is at its lowest. This is a time for deep rest and turning inward."`
- **focus:** `"Reflection, rest, and gentle self-care. Allow yourself to slow down."`
- **physicalFeeling:** `"You may feel tired, experience cramps, or have lower stamina. Your body is shedding and renewing."`
- **emotionalFeeling:** `"Introspective and sensitive. You may feel more vulnerable or emotional. This is natural."`
- **nutritionSupport:** `"Protein-rich foods, healthy fats, iron-rich foods (leafy greens, red meat, lentils), and mineral-rich seaweed support your body during menstruation."`

**Why This Content:**
- Acknowledges low energy as normal, not something to fight
- Emphasizes rest and reflection (aligned with winter metaphor)
- Validates physical discomfort without dramatizing it
- Normalizes emotional sensitivity during menstruation
- Explains the hormonal basis for enhanced cognitive clarity
- Provides nutritional guidance to support the body during menstruation

---

### 2. FOLLICULAR PHASE (Spring)
**Duration:** Days 6-13 (approximately)
**Hormones:** Estrogen rising

**Current Content:**

- **description:** `"SPRING — PREPARE"`
- **biologicalWhy:** `"Rising estrogen increases serotonin and dopamine production, naturally boosting mood, creativity, and mental clarity."`
- **energy:** `"Your energy begins to rise. Creativity and optimism emerge as you feel renewed."`
- **focus:** `"New beginnings, brainstorming, and starting projects. This is your planning phase."`
- **physicalFeeling:** `"Lighter and more energized. You may notice clearer skin and increased vitality."`
- **emotionalFeeling:** `"Optimistic, curious, and ready for new experiences. You feel open to possibilities."`
- **nutritionSupport:** `"Lighter meals, raw foods, fermented foods (kimchi, sauerkraut), and sprouted beans align with your rising energy."`

**Why This Content:**
- Captures the "fresh start" feeling after menstruation
- Emphasizes creativity and planning (not full execution yet)
- Mentions positive physical changes (clearer skin) due to rising estrogen
- Focuses on openness and curiosity rather than intense drive
- Explains the neurochemical basis for improved mood
- Suggests lighter, probiotic-rich foods that complement rising energy

---

### 3. OVULATORY PHASE (Summer)
**Duration:** Days 14-17 (approximately)
**Hormones:** Estrogen peaks, LH surge, testosterone rises

**Current Content:**

- **description:** `"SUMMER — OPEN UP"`
- **biologicalWhy:** `"Peak estrogen and a surge in testosterone create maximum confidence and energy. This is your most magnetic phase."`
- **energy:** `"Peak energy and confidence. You feel magnetic, articulate, and social."`
- **focus:** `"Communication, collaboration, and connection. Perfect for important conversations."`
- **physicalFeeling:** `"You may feel your most attractive and vibrant. High stamina and strength."`
- **emotionalFeeling:** `"Confident, expressive, and outgoing. You naturally want to connect with others."`
- **nutritionSupport:** `"Fiber-rich vegetables, lighter proteins (fish, chicken), and antioxidant-rich fruits support your peak energy phase."`

**Why This Content:**
- Highlights peak energy and confidence (hormones at maximum)
- Emphasizes social connection and communication (best time for networking, dates, presentations)
- Acknowledges feeling attractive (evolutionarily aligned with fertility peak)
- Short phase = intense but brief window
- Explains the hormonal cocktail creating peak performance
- Recommends lighter, easily digestible foods for sustained energy

---

### 4. LUTEAL PHASE (Autumn)
**Duration:** Days 18-28 (until next period)
**Hormones:** Progesterone rises then falls, estrogen drops

**Current Content:**

- **description:** `"AUTUMN — WORK"`
- **biologicalWhy:** `"Progesterone rises to promote focus on completion and detail. As it falls before your period, you may feel more sensitive—this is your body's natural rhythm."`
- **energy:** `"Steady, focused energy for completion. You may feel more introverted as the phase progresses."`
- **focus:** `"Finishing tasks, organizing, and attention to detail. Nesting and tying up loose ends."`
- **physicalFeeling:** `"Energy may dip in the later days. You might experience breast tenderness, bloating, or food cravings."`
- **emotionalFeeling:** `"Task-oriented at first, then potentially more sensitive or irritable before your period. This is normal."`
- **nutritionSupport:** `"Root vegetables, complex carbohydrates, cooked vegetables, and blood sugar-stabilizing meals help manage energy shifts in this phase."`
- **deeperInsights:** `"If you experience severe symptoms: Some people notice their symptoms are much more intense during this phase—affecting their ability to work, maintain relationships, or feel like themselves. This might be PMDD (Premenstrual Dysphoric Disorder), which happens when your brain responds more intensely to normal hormone changes. About 5-8% of menstruating people experience this. If your symptoms consistently feel overwhelming, this is a medical condition with effective treatments. Consider talking to a healthcare provider who understands hormone-related conditions."`

**Why This Content:**
- Acknowledges the shift from outward (ovulatory) to inward energy
- Emphasizes completion rather than starting new things
- Validates PMS symptoms without stigma ("this is normal")
- Splits the phase into early (productive) and late (pre-menstrual) experiences
- Uses "nesting" metaphor from autumn/harvest season
- Explains progesterone's role in focus and sensitivity
- Provides blood sugar-stabilizing food recommendations to manage energy dips
- Includes important PMDD information for those with severe symptoms

---

## Instructions for Content Updates

### For Claude (or Content Updaters)

When providing updated content for cycle phases, please follow this exact format to ensure compatibility:

#### Response Format

```json
{
  "phase": "menstrual" | "follicular" | "ovulatory" | "luteal",
  "description": "SEASON — ACTION (e.g., WINTER — REST)",
  "biologicalWhy": "One to two sentences explaining the hormonal basis for what's happening",
  "energy": "One to two sentences describing energy levels and patterns",
  "focus": "One to two sentences about what to focus on or prioritize",
  "physicalFeeling": "One to two sentences about physical sensations, symptoms, or body changes",
  "emotionalFeeling": "One to two sentences about emotional state, mood, or mental experience",
  "nutritionSupport": "One to two sentences with dietary recommendations for this phase",
  "deeperInsights": "Optional: 3-4 sentences with important additional information (only use when critical, e.g., PMDD warning)"
}
```

#### Content Guidelines

**DO:**
- Keep each field to 1-2 sentences maximum (mobile-friendly)
- Use present tense ("you feel," "you may notice")
- Be specific but not prescriptive
- Normalize symptoms without dramatizing them
- Use calming, informative language
- Reference the season metaphor in the description
- Acknowledge the range of experiences ("you may," "some experience")

**DON'T:**
- Use more than 2-3 sentences per field (keeps UI clean)
- Make absolute statements ("you will," "everyone experiences")
- Use medical jargon or overly clinical language
- Include action items or to-do lists (this is educational, not prescriptive)
- Add emojis or special characters
- Break from the JSON structure above

#### Example Update Request

"Please update the follicular phase content with more detail about brain chemistry changes."

**Good Response:**
```json
{
  "phase": "follicular",
  "description": "SPRING — PREPARE",
  "biologicalWhy": "Rising estrogen increases serotonin and dopamine production, naturally boosting mood, creativity, and mental clarity.",
  "energy": "Your energy rises steadily as estrogen climbs. This is your most optimistic time of the month.",
  "focus": "New beginnings, creative brainstorming, and learning new skills. Your brain is primed for absorbing information.",
  "physicalFeeling": "You feel lighter and more energized each day. Estrogen brings clearer skin, increased vitality, and improved physical stamina.",
  "emotionalFeeling": "Optimistic and curious with enhanced mental clarity. Rising estrogen supports verbal fluency and positive mood.",
  "nutritionSupport": "Lighter meals, raw foods, fermented foods (kimchi, sauerkraut), and sprouted beans align with your rising energy."
}
```

**Bad Response:**
```
During the follicular phase you should:
- Exercise 4-5 times per week
- Eat lots of protein
- Start new projects
[This is prescriptive, too long, and breaks the data structure]
```

---

## File Locations for Updates

### To Update Phase Content

**File:** `src/lib/cycleUtils.ts`
**Function:** `getPhaseInfo()`
**Location:** Lines ~30-68

```typescript
const phaseData: Record<CyclePhase, Omit<PhaseInfo, 'phase' | 'dayInPhase'>> = {
  menstrual: {
    description: 'WINTER — REST',
    biologicalWhy: '...',
    energy: '...',
    focus: '...',
    physicalFeeling: '...',
    emotionalFeeling: '...',
    nutritionSupport: '...',
    color: '#1a1a1a'
  },
  // ... other phases
}
```

### To Update Phase Duration Calculations

**File:** `src/lib/cycleUtils.ts`
**Function:** `getCyclePhase()`
**Location:** Lines ~20-28

Current logic:
```typescript
if (dayOfCycle <= periodLength) → menstrual
else if (dayOfCycle <= 13) → follicular
else if (dayOfCycle <= 17) → ovulatory
else → luteal
```

---

## UI Display Context

Understanding where this content appears helps with tone and length:

### Day Detail View (Mobile Slide-Over)
- User clicks a calendar date
- Full-screen overlay appears (white background)
- Shows date at top
- Phase info displayed in clean sections:
  - Small gray header: "day X — SEASON — ACTION"
  - Sections for: what's happening, energy, focus, physical feeling, emotional feeling, nutrition support
  - Optional collapsible "deeper insights" section (only shown when present)
- Below phase info: Daily logging form with:
  - Multiple mood selections (users can select multiple moods)
  - Energy level (1-5 scale)
  - Multiple symptom selections (users can select multiple symptoms)
  - Notes field
- Users can scroll but prefer concise content
- Minimal design = content should be substantial but brief

### Design Aesthetic
- Black, white, neutral tones
- Thin fonts and minimal UI
- Very light use of beige
- No bold colors or heavy styling
- Content should feel sophisticated, calm, educational

---

## Research Sources

Content is based on:
- **"In the FLO" by Alisa Vitti** - Primary framework for 4-phase cycle syncing
- **Hormonal cycle physiology** - Estrogen, progesterone, LH, FSH patterns
- **Infradian rhythm research** - 28-day biological clock in women

Key principles:
1. Each phase has distinct hormonal profile
2. Hormones affect brain chemistry (dopamine, serotonin, GABA)
3. Energy, mood, and physical feelings shift predictably
4. Understanding = empowerment (not just tracking symptoms)

---

## Testing Content Changes

After updating content:

1. Check text length doesn't overflow mobile screens
2. Ensure tone is consistent across all 4 phases
3. Verify JSON structure is maintained
4. Confirm no special characters break rendering
5. Test that content makes sense for both early/late days in longer phases (luteal especially)

---

## Daily Logging Features

Users can log the following for each day:

### Mood (Multiple Selection)
Users can select multiple moods simultaneously:
- calm
- energetic
- creative
- anxious
- irritable
- happy
- sad
- focused

**Technical:** Stored as `text[]` in database

### Symptoms (Multiple Selection)
Users can select multiple symptoms simultaneously:
- cramps
- headache
- bloating
- breast tenderness
- fatigue
- acne
- back pain
- nausea

**Technical:** Stored as `text[]` in database

### Energy Level (Single Selection)
Users select one energy level on a 1-5 scale:
- 1 = lowest energy
- 5 = highest energy

**Technical:** Stored as `integer` with CHECK constraint (1-5)

### Notes (Free Text)
Open text field for personal notes and observations.

**Technical:** Stored as `text`

---

## Future Enhancement Ideas

Consider adding in future updates:
- Day-by-day variations within each phase (e.g., Day 1 vs Day 5 of menstrual)
- Exercise recommendations per phase
- Work/social strategy tips per phase
- Hormonal level graphs or visualizations
- Customization based on cycle irregularities
- Pattern recognition across cycles (e.g., "You often feel anxious on Day 23")
- Export data functionality

**Note:** Any enhancements should maintain the current minimal, sophisticated design aesthetic.

---

## Questions or Issues?

If content updates cause technical issues:
1. Check that the JSON structure in `cycleUtils.ts` is valid
2. Verify no quotes or special characters are breaking string literals
3. Ensure field names match exactly: `description`, `energy`, `focus`, `physicalFeeling`, `emotionalFeeling`
4. Test with `npm run build` to catch TypeScript errors

For content guidance questions:
- Reference the "In the FLO" book for phase-specific insights
- Keep educational tone (not medical advice)
- Prioritize user empowerment and normalization of experiences
