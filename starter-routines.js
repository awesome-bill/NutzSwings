/* Fairway Notebook: starter routines.
   Loaded into your account the first time you tap "Load starter routines". After that they live in
   your database, and you change them in the app (Edit on any routine). Editing this file only
   changes what a fresh account starts with, and routines you already have with the same name are skipped.

   Objective: strength and running (spring 10K / half marathon). Golf practice is optional.
   Weekly rhythm: 3 lifts + 3 runs, one rest or optional-golf day.
     Mon  Lift A: Lower + pull (heavy day)
     Tue  Run 1: Easy run
     Wed  Lift B: Upper + core
     Thu  Run 2: Quality run (intervals / tempo)
     Fri  Lift C: Single-leg + posterior chain (light)
     Sat  Rest, or optional golf practice
     Sun  Run 3: Long run
   The 16-week run progression lives in each run routine's notes and in the project plan doc.

   Lifts are written for the home gym: rack and bench, barbell and plates (315 lb), trap bar, landmine,
   dumbbells to 90 lb, pull-up bar, dip station. No cable machine.

   Practice drills have a score so you can see them improve:
     score 'made'    → result is how many out of `outOf` (higher is better), `target` is the goal
     score 'strokes' → result is strokes taken (lower is better), `target` is the goal
     score 'none'    → just tick it off */
window.STARTER_ROUTINES = [
  // ---------------- Practice ----------------
  {
    kind: 'practice', sort: 1, day: '', name: 'Short game + putting',
    notes: 'Most strokes saved live inside 100 yards. Full pre-shot routine on every scored ball.',
    items: [
      { name: 'Landing-spot warm-up', area: 'Chipping', minutes: 10, score: 'none',
        how: 'One club (PW or 9-iron). Land balls on a towel at 3 distances before letting them run out.' },
      { name: 'Up-and-down circle', area: 'Chipping', minutes: 20, score: 'made', outOf: 10, target: 6,
        how: '10 balls around the green, all different lies. Chip, then putt out. Count up-and-downs.' },
      { name: 'Wedge ladder 30 / 50 / 70 yd', area: 'Wedges', minutes: 15, score: 'made', outOf: 9, target: 5,
        how: '3 balls to each distance. Count balls finishing inside 10 feet.' },
      { name: 'Bunker: out and close', area: 'Bunker', minutes: 10, score: 'made', outOf: 10, target: 6,
        how: 'Draw a line in the sand and enter just behind it. Count shots that finish on the green inside 10 feet.' },
      { name: '3-6-9 ft ladder', area: 'Putting', minutes: 20, score: 'made', outOf: 15, target: 11,
        how: '5 balls each from 3, 6 and 9 feet on a slight break. Count makes.' },
    ],
  },
  {
    kind: 'practice', sort: 2, day: '', name: 'Driver + putting',
    notes: 'Goal is more fairways at the same speed. Pick a real target on every swing.',
    items: [
      { name: 'Warm-up: wedge to 7-iron', area: 'Irons', minutes: 15, score: 'none',
        how: 'Half swings building to full. 3–4 balls per club.' },
      { name: 'Start-line gate', area: 'Driver & woods', minutes: 10, score: 'made', outOf: 10, target: 7,
        how: 'Two alignment sticks about 10 feet ahead, a little wider than the ball. Count drives that start through the gate.' },
      { name: 'Fairway finder', area: 'Driver & woods', minutes: 20, score: 'made', outOf: 14, target: 9,
        how: 'Pick two targets about 30 yards apart as a fairway. 14 drives, full routine each. Count fairways.' },
      { name: 'Call your shape', area: 'Driver & woods', minutes: 10, score: 'made', outOf: 10, target: 6,
        how: 'Call fade or draw before each swing, 5 of each. Count the ones that curve the way you called.' },
      { name: 'Lag ladder 20 / 30 / 40 ft', area: 'Putting', minutes: 15, score: 'made', outOf: 9, target: 7,
        how: '3 balls from each distance. Count putts finishing within 3 feet.' },
      { name: '4-foot finisher', area: 'Putting', minutes: 10, score: 'made', outOf: 10, target: 9,
        how: '10 putts from 4 feet around the hole. Count makes.' },
    ],
  },
  {
    kind: 'practice', sort: 3, day: '', name: 'Scoring games',
    notes: 'Pressure practice. One ball, no do-overs. Play a round instead if you can.',
    items: [
      { name: 'Warm-up: chips and putts', area: 'Chipping', minutes: 10, score: 'none',
        how: 'Easy chips and a few lag putts to get feel.' },
      { name: 'Par-18 short game course', area: 'Chipping', minutes: 25, score: 'strokes', outOf: null, target: 20,
        how: '9 spots around the green (chips, pitches, one bunker). Hole out from each. Par is 2 per spot, 18 total.' },
      { name: 'Clock drill 3 ft', area: 'Putting', minutes: 10, score: 'made', outOf: 12, target: 12,
        how: '12 balls around the hole at 3 feet like a clock face. Count makes; goal is all 12.' },
      { name: 'Pressure 7 (driver)', area: 'Driver & woods', minutes: 10, score: 'made', outOf: 7, target: 5,
        how: '7 drives at a 30-yard fairway, each to a different target line. Count fairways.' },
      { name: 'Random wedges 40–100 yd', area: 'Wedges', minutes: 10, score: 'made', outOf: 10, target: 5,
        how: 'Change the distance every ball. Count balls finishing inside 15 feet.' },
      { name: 'Lag and finish', area: 'Putting', minutes: 10, score: 'made', outOf: 10, target: 9,
        how: '10 putts from 25–35 feet, holing out each. Count two-putts or better.' },
    ],
  },

  // ---------------- Workouts ----------------
  {
    kind: 'workout', sort: 1, day: 'Mon', name: 'Lift A: Lower + pull', focus: 'Strength',
    notes: 'Heavy day. Stop every set with 1–2 reps in reserve. Add a little weight when all sets feel solid. Trap bar tops out at 315 lb; after that slow the lowering or add a pause. Down weeks (run weeks 4, 8, 12) and taper: 2 sets each.',
    items: [
      { name: '90/90 hip switch', sets: 2, reps: '8', load: 'Warm-up' },
      { name: 'Open books', sets: 2, reps: '8/side', load: 'Warm-up' },
      { name: 'Trap bar deadlift', sets: 3, reps: '5', load: '' },
      { name: 'Rear-foot elevated split squat (dumbbells)', sets: 3, reps: '8/side', load: '' },
      { name: 'Pull-ups', sets: 3, reps: '6–8', load: 'Bodyweight' },
      { name: 'Single-arm dumbbell row (bench)', sets: 3, reps: '10/side', load: '' },
      { name: 'Single-leg calf raise', sets: 3, reps: '12/side', load: '' },
      { name: 'Farmer carry', sets: 3, reps: '30 s', load: '' },
    ],
  },
  {
    kind: 'workout', sort: 2, day: 'Wed', name: 'Lift B: Upper + core', focus: 'Strength',
    notes: 'No heavy leg work, so Thursday’s quality run is fresh. 1–2 reps in reserve. Dips are optional. Down weeks and taper: 2 sets each.',
    items: [
      { name: 'Thread the needle', sets: 2, reps: '6/side', load: 'Warm-up' },
      { name: 'Barbell bench press (in rack)', sets: 3, reps: '6', load: '' },
      { name: 'Barbell overhead press (in rack)', sets: 3, reps: '6', load: '' },
      { name: 'Chest-supported dumbbell row (incline bench)', sets: 3, reps: '10', load: '' },
      { name: 'Dips (optional)', sets: 3, reps: '8', load: 'Bodyweight' },
      { name: 'Chest-supported rear-delt fly (incline bench)', sets: 2, reps: '12', load: '' },
      { name: 'Landmine rotation', sets: 3, reps: '8/side', load: '' },
      { name: 'Side plank', sets: 3, reps: '30 s/side', load: '' },
    ],
  },
  {
    kind: 'workout', sort: 3, day: 'Fri', name: 'Lift C: Single-leg + posterior chain', focus: 'Strength',
    notes: 'Keep this one light (about 40 min) so Sunday’s long run is fresh. Stop well short of failure. Skip it in race week.',
    items: [
      { name: 'Deep squat hold', sets: 2, reps: '30 s', load: 'Warm-up' },
      { name: 'Romanian deadlift', sets: 3, reps: '8', load: '' },
      { name: 'Reverse lunge (dumbbells)', sets: 3, reps: '8/side', load: '' },
      { name: 'Barbell hip thrust (bench)', sets: 3, reps: '8', load: '' },
      { name: 'Single-leg calf raise', sets: 2, reps: '15/side', load: '' },
      { name: 'Dead bug', sets: 2, reps: '8/side', load: '' },
      { name: 'Hanging knee raise', sets: 2, reps: '10', load: '' },
    ],
  },
  {
    kind: 'workout', sort: 4, day: 'Tue', name: 'Run 1: Easy', focus: 'Conditioning',
    notes: 'Conversational pace, full sentences. Minutes by week (starts Dec 7): 1) 20; 2) 20; 3) 25; 4) 20; 5) 25; 6) 30; 7) 30; 8) 25; 9) 30; 10) 30; 11) 35; 12) 30; 13) 35; 14) 35; 15) 30; 16) 20.',
    items: [
      { name: 'Easy run (minutes)', sets: 1, reps: '20 min', load: 'Easy pace' },
    ],
  },
  {
    kind: 'workout', sort: 5, day: 'Thu', name: 'Run 2: Quality', focus: 'Conditioning',
    notes: 'Warm up 8–10 min easy, do the work, cool down 5–10 min easy. Interval effort about 5K; tempo about 10K to half-marathon effort. By week: 1) 15 min easy + 4 × 20 s strides; 2) 6 × 1 min / 1 min jog; 3) 6 × 1.5 min / 1.5 min jog; 4) 4 × 1 min / 1 min jog; 5) 5 × 2 min / 2 min jog; 6) 4 × 3 min / 2 min jog; 7) 10 min tempo; 8) 5 × 2 min / 2 min jog; 9) 15 min tempo; 10) 5 × 3 min / 2 min jog; 11) 20 min tempo; 12) 6 × 2 min / 2 min jog; 13) 2 × 10 min tempo / 2 min jog; 14) 4 × 5 min at 10K effort / 2 min jog; 15) 4 × 2 min / 2 min jog; 16) 15 min easy + 4 strides. If legs are heavy, run easy instead.',
    items: [
      { name: 'Easy warm-up run', sets: 1, reps: '8–10 min', load: 'Easy pace' },
      { name: 'Quality work (see weeks in notes)', sets: 6, reps: '1 min', load: '5K effort, jog recovery' },
      { name: 'Easy cool-down run', sets: 1, reps: '5–10 min', load: 'Easy pace' },
    ],
  },
  {
    kind: 'workout', sort: 6, day: 'Sun', name: 'Run 3: Long', focus: 'Conditioning',
    notes: 'Easy pace the whole way, even when it feels too slow. Minutes by week (starts Dec 7): 1) 25; 2) 30; 3) 35; 4) 30; 5) 40; 6) 45; 7) 50; 8) 40; 9) 55; 10) 60; 11) 70; 12) 55; 13) 70; 14) 80 (90 for a half marathon if it feels good); 15) 55; 16) race. Add no more than about 10 min a week.',
    items: [
      { name: 'Long run (minutes)', sets: 1, reps: '25 min', load: 'Easy pace' },
    ],
  },
];
