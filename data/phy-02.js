window.NEET_BANK = window.NEET_BANK || [];

window.NEET_BANK.push(
  // =========================================================================
  // CLASS 11 PHYSICS — CHAPTER 2: MOTION IN A STRAIGHT LINE (45 QUESTIONS)
  // NMC Active Syllabus | Includes Verified NEET / AIPMT PYQs (2011–2026)
  // =========================================================================

  // --- VERIFIED PREVIOUS YEAR QUESTIONS (PYQs) ---
  {
    id: "P2-01",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: "NEET 2026 (Re-Exam)",
    stem: "Consider a particle moving along a straight line whose position as a function of time is given by s(t) = αt² − βt + γ, where α = 1 m s⁻², β = 6 m s⁻¹, and γ = 5 m. The average speed of the particle (in m s⁻¹) from t = 0 to t = 6 s is:",
    options: [
      "0",
      "12",
      "6",
      "3"
    ],
    answer: 3,
    explanation: "s(t) = t² − 6t + 5, so v(t) = ds/dt = 2t − 6. Velocity reverses sign at t = 3 s. Positions: s(0) = 5 m, s(3) = −4 m, s(6) = 5 m. Total distance = |−4 − 5| + |5 − (−4)| = 9 + 9 = 18 m. Average speed = 18 / 6 = 3 m s⁻¹. (Note: net displacement is 0, giving zero average velocity, not average speed.)"
  },
  {
    id: "P2-02",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2026",
    stem: "When a ruler falls vertically from rest, five different persons catch it with the following reaction times (g = 9.8 m s⁻²):\nA: 0.20 s   B: 0.22 s   C: 0.18 s   D: 0.19 s   E: 0.21 s\nWhat is the correct decreasing order of the distance fallen by the ruler before being caught?",
    options: [
      "B > E > A > C > D",
      "C > D > A > B > E",
      "B > E > A > D > C",
      "C > D > A > E > B"
    ],
    answer: 2,
    explanation: "In free fall from rest, d = ½gt², so distance increases monotonically with reaction time t. Ordering times in decreasing order: 0.22 (B) > 0.21 (E) > 0.20 (A) > 0.19 (D) > 0.18 (C)."
  },
  {
    id: "P2-03",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Hard",
    pyq: "NEET 2025",
    stem: "In some appropriate units, the time (t) and position (x) relation of a moving particle is given by t = x² + x. The acceleration of the particle is:",
    options: [
      "+2 / (x + 1)³",
      "+2 / (2x + 1)",
      "−2 / (x + 2)³",
      "−2 / (2x + 1)³"
    ],
    answer: 3,
    explanation: "Differentiating t = x² + x with respect to x gives dt/dx = 2x + 1, so v = dx/dt = (2x + 1)⁻¹. Then a = v (dv/dx) = (2x + 1)⁻¹ × [−2(2x + 1)⁻²] = −2 / (2x + 1)³."
  },
  {
    id: "P2-04",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: "NEET 2025",
    stem: "Two cities X and Y are connected by a regular bus service with a bus leaving in either direction every T min. A girl driving a scooty at 60 km h⁻¹ from X to Y notices that a bus goes past her every 30 min in the direction of her motion and every 10 min in the opposite direction. The period T and the constant speed of the buses are:",
    options: [
      "10 min, 90 km h⁻¹",
      "15 min, 120 km h⁻¹",
      "9 min, 40 km h⁻¹",
      "25 min, 100 km h⁻¹"
    ],
    answer: 1,
    explanation: "Consecutive buses are separated by distance vT. Same direction: vT / (v − 60) = 30; opposite direction: vT / (v + 60) = 10. Dividing gives (v + 60) / (v − 60) = 3 ⇒ v = 120 km h⁻¹. Substituting back: 120T / 60 = 30 ⇒ T = 15 min."
  },
  {
    id: "P2-05",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2024 (Re-Exam)",
    stem: "A particle is moving along the x-axis with its position (x) varying with time (t) as x = αt⁴ + βt² + γt + δ. The ratio of its initial velocity to its initial acceleration is:",
    options: [
      "2α : δ",
      "γ : 2δ",
      "4α : β",
      "γ : 2β"
    ],
    answer: 3,
    explanation: "v(t) = dx/dt = 4αt³ + 2βt + γ ⇒ initial velocity v(0) = γ. Acceleration a(t) = dv/dt = 12αt² + 2β ⇒ initial acceleration a(0) = 2β. Hence v(0) : a(0) = γ : 2β."
  },
  {
    id: "P2-06",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: "NEET 2024",
    stem: "An object falls freely from rest from a height h above the ground. It travels (5/9)h of the total height in the last 1 s of its fall. The height h is (take g = 10 m s⁻²):",
    options: [
      "5 m",
      "25 m",
      "45 m",
      "58 m"
    ],
    answer: 2,
    explanation: "Let total fall time be n s: h = ½gn² and distance in the nth second is S_n = (g/2)(2n − 1) = (5/9)h. Dividing gives (2n − 1)/n² = 5/9 ⇒ 5n² − 18n + 9 = 0 ⇒ (n − 3)(5n − 3) = 0. Since n ≥ 1, n = 3 s, so h = ½(10)(3²) = 45 m."
  },
  {
    id: "P2-07",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2023",
    stem: "A vehicle travels half the distance with speed v and the remaining distance with speed 2v. Its average speed is:",
    options: [
      "v / 3",
      "2v / 3",
      "4v / 3",
      "3v / 4"
    ],
    answer: 2,
    explanation: "For two equal distances covered at speeds v₁ and v₂, average speed is the harmonic mean: v_avg = 2v₁v₂ / (v₁ + v₂) = 2(v)(2v) / (v + 2v) = 4v / 3."
  },
  {
    id: "P2-08",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2023",
    stem: "A horizontal bridge is built across a river. A student standing on the bridge throws a small ball vertically upwards with a velocity of 4 m s⁻¹. The ball strikes the water surface after 4 s. The height of the bridge above the water surface is (take g = 10 m s⁻²):",
    options: [
      "56 m",
      "60 m",
      "64 m",
      "68 m"
    ],
    answer: 2,
    explanation: "Taking downward as positive: u = −4 m s⁻¹, a = +10 m s⁻², t = 4 s. Displacement h = ut + ½at² = (−4)(4) + ½(10)(16) = −16 + 80 = 64 m."
  },
  {
    id: "P2-09",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: "NEET 2023 (Manipur)",
    stem: "A bullet from a gun is fired on a rectangular wooden block with velocity u. When the bullet travels 24 cm through the block horizontally, its velocity becomes u/2. Assuming uniform retardation, how much further distance will it penetrate inside the block before coming to rest?",
    options: [
      "6 cm",
      "8 cm",
      "12 cm",
      "16 cm"
    ],
    answer: 1,
    explanation: "First stage: (u/2)² = u² − 2a(24) ⇒ 2a(24) = (3/4)u². Remaining stage: 0 = (u/2)² − 2ad ⇒ 2ad = u²/4. Dividing the two equations gives d / 24 = 1/3 ⇒ d = 8 cm."
  },
  {
    id: "P2-10",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2022",
    stem: "The displacement–time graphs of two moving particles A and B make angles of 30° and 45° respectively with the time axis, as shown below. The ratio of their respective velocities (v_A : v_B) is:",
    svg: "<svg viewBox='0 0 280 185' width='280' height='185' xmlns='http://www.w3.org/2000/svg' style='font-family:JetBrains Mono,monospace;font-size:11px;'><line x1='42' y1='155' x2='255' y2='155' stroke='var(--ink)' stroke-width='1.5'/><line x1='42' y1='155' x2='42' y2='18' stroke='var(--ink)' stroke-width='1.5'/><line x1='42' y1='155' x2='152' y2='45' stroke='var(--ink)' stroke-width='2'/><line x1='42' y1='155' x2='212' y2='57' stroke='var(--accent)' stroke-width='2'/><path d='M 98 155 A 56 56 0 0 0 90.5 127' fill='none' stroke='var(--accent)' stroke-width='1.2'/><path d='M 76 155 A 34 34 0 0 0 66 131' fill='none' stroke='var(--ink)' stroke-width='1.2'/><text x='158' y='44' fill='var(--ink)'>B (45°)</text><text x='216' y='59' fill='var(--accent)'>A (30°)</text><text x='104' y='145' fill='var(--accent)' font-size='10'>30°</text><text x='64' y='125' fill='var(--ink)' font-size='10'>45°</text><text x='228' y='173' fill='var(--muted)'>Time (t)</text><text x='10' y='14' fill='var(--muted)'>Displacement (x)</text></svg>",
    options: [
      "√3 : 1",
      "1 : 1",
      "1 : 2",
      "1 : √3"
    ],
    answer: 3,
    explanation: "The slope of a displacement–time graph equals velocity (v = tan θ). Therefore, v_A : v_B = tan 30° : tan 45° = (1/√3) : 1 = 1 : √3."
  },
  {
    id: "P2-11",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2022",
    stem: "The ratio of the distances travelled by a freely falling body from rest in the 1st, 2nd, 3rd, and 4th second is:",
    options: [
      "1 : 4 : 9 : 16",
      "1 : 3 : 5 : 7",
      "1 : 1 : 1 : 1",
      "1 : 2 : 3 : 4"
    ],
    answer: 1,
    explanation: "By Galileo's law of odd numbers, S_n = (g/2)(2n − 1) for u = 0. Substituting n = 1, 2, 3, 4 gives S₁ : S₂ : S₃ : S₄ = 1 : 3 : 5 : 7."
  },
  {
    id: "P2-12",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2021",
    stem: "A small block slides down a smooth inclined plane starting from rest at time t = 0. Let S_n be the distance travelled by the block in the interval t = n − 1 to t = n. Then the ratio S_n / S_(n+1) is:",
    options: [
      "(2n − 1) / (2n)",
      "(2n − 1) / (2n + 1)",
      "(2n + 1) / (2n − 1)",
      "2n / (2n − 1)"
    ],
    answer: 1,
    explanation: "For constant acceleration a from rest, S_n = (a/2)(2n − 1) and S_(n+1) = (a/2)[2(n + 1) − 1] = (a/2)(2n + 1). Hence S_n / S_(n+1) = (2n − 1) / (2n + 1)."
  },
  {
    id: "P2-13",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2020",
    stem: "A ball is thrown vertically downward with a velocity of 20 m s⁻¹ from the top of a tower. It hits the ground after some time with a velocity of 80 m s⁻¹. The height of the tower is (take g = 10 m s⁻²):",
    options: [
      "300 m",
      "360 m",
      "340 m",
      "320 m"
    ],
    answer: 0,
    explanation: "Using v² = u² + 2gh: 80² = 20² + 2(10)h ⇒ 6400 − 400 = 20h ⇒ h = 6000 / 20 = 300 m."
  },
  {
    id: "P2-14",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2017",
    stem: "Preeti reached a metro station and found that the escalator was not working. She walked up the stationary escalator in time t₁. On other days, if she remains stationary on the moving escalator, then the escalator takes her up in time t₂. The time taken by her to walk up on the moving escalator will be:",
    options: [
      "(t₁ + t₂) / 2",
      "t₁t₂ / (t₂ − t₁)",
      "t₁t₂ / (t₂ + t₁)",
      "t₁ − t₂"
    ],
    answer: 2,
    explanation: "Let escalator length be L. Walking speed v₁ = L/t₁; escalator speed v₂ = L/t₂. Combined speed v = v₁ + v₂ = L(1/t₁ + 1/t₂). Time taken t = L / v = t₁t₂ / (t₁ + t₂)."
  },
  {
    id: "P2-15",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: "NEET 2016 (Phase 1)",
    stem: "If the velocity of a particle is v = At + Bt², where A and B are positive constants, then the distance travelled by it between t = 1 s and t = 2 s is:",
    options: [
      "(3/2)A + 4B",
      "3A + 7B",
      "(3/2)A + (7/3)B",
      "A/2 + B/3"
    ],
    answer: 2,
    explanation: "Since v > 0 on [1, 2], distance = ∫₁² (At + Bt²) dt = [At²/2 + Bt³/3]₁² = A(4 − 1)/2 + B(8 − 1)/3 = (3/2)A + (7/3)B."
  },
  {
    id: "P2-16",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2016 (Phase 2)",
    stem: "Two cars P and Q start from a point at the same time in a straight line and their positions are represented by x_P(t) = at + bt² and x_Q(t) = ft − t². At what time do the cars have the same velocity?",
    options: [
      "(a + f) / [2(1 + b)]",
      "(f − a) / [2(1 + b)]",
      "(a − f) / (1 + b)",
      "(a + f) / [2(b − 1)]"
    ],
    answer: 1,
    explanation: "v_P = dx_P/dt = a + 2bt and v_Q = dx_Q/dt = f − 2t. Setting v_P = v_Q gives a + 2bt = f − 2t ⇒ 2t(1 + b) = f − a ⇒ t = (f − a) / [2(1 + b)]."
  },
  {
    id: "P2-17",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Hard",
    pyq: "AIPMT 2015",
    stem: "A particle of unit mass undergoes one-dimensional motion such that its velocity varies according to v(x) = βx⁻²ⁿ, where β and n are constants and x is the position of the particle. The acceleration of the particle as a function of x is given by:",
    options: [
      "−2nβ²x⁻⁴ⁿ⁻¹",
      "−2β²x⁻²ⁿ⁺¹",
      "−2nβ²x⁻⁴ⁿ⁺¹",
      "−2nβ²x⁻²ⁿ⁻¹"
    ],
    answer: 0,
    explanation: "a = v (dv/dx) = (βx⁻²ⁿ) × (−2nβx⁻²ⁿ⁻¹) = −2nβ²x⁻⁴ⁿ⁻¹."
  },
  {
    id: "P2-18",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2013",
    stem: "A stone falls freely under gravity. It covers distances h₁, h₂, and h₃ in the first 5 seconds, the next 5 seconds, and the next 5 seconds respectively. The relation between h₁, h₂, and h₃ is:",
    options: [
      "h₁ = h₂ = h₃",
      "h₁ = 2h₂ = 3h₃",
      "h₁ = h₂/3 = h₃/5",
      "h₂ = 3h₁ and h₃ = 3h₂"
    ],
    answer: 2,
    explanation: "For equal consecutive time intervals starting from rest under uniform acceleration, distances are in the odd ratio 1 : 3 : 5. Thus h₁ : h₂ : h₃ = 1 : 3 : 5, i.e., h₁ = h₂/3 = h₃/5."
  },
  {
    id: "P2-19",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: "AIPMT 2012",
    stem: "The motion of a particle along a straight line is described by the equation x = 8 + 12t − t³, where x is in metres and t in seconds. The retardation of the particle when its velocity becomes zero is:",
    options: [
      "24 m s⁻²",
      "Zero",
      "6 m s⁻²",
      "12 m s⁻²"
    ],
    answer: 3,
    explanation: "v = dx/dt = 12 − 3t². Setting v = 0 gives t² = 4 ⇒ t = 2 s. Acceleration a = dv/dt = −6t. At t = 2 s, a = −12 m s⁻², so the retardation is 12 m s⁻²."
  },
  {
    id: "P2-20",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: "AIPMT 2011",
    stem: "A boy standing at the top of a tower of height 20 m drops a stone. Assuming g = 10 m s⁻², the velocity with which it hits the ground is:",
    options: [
      "10.0 m s⁻¹",
      "20.0 m s⁻¹",
      "40.0 m s⁻¹",
      "5.0 m s⁻¹"
    ],
    answer: 1,
    explanation: "For free fall from rest, v = √(2gh) = √(2 × 10 × 20) = √400 = 20.0 m s⁻¹."
  },

  // --- HIGH-YIELD NCERT & NEET-PATTERN MCQs ---
  {
    id: "P2-21",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "The velocity–time (v–t) graph of a particle moving along a straight line from t = 0 to t = 12 s is shown below (vertices at (0,0), (4,10), (8,10), (10,0), and (12,−10)). The ratio of the total distance travelled to the magnitude of net displacement in 12 s is:",
    svg: "<svg viewBox='0 0 340 190' width='340' height='190' xmlns='http://www.w3.org/2000/svg' style='font-family:JetBrains Mono,monospace;font-size:10px;'><line x1='48' y1='100' x2='325' y2='100' stroke='var(--ink)' stroke-width='1.4'/><line x1='48' y1='175' x2='48' y2='16' stroke='var(--ink)' stroke-width='1.4'/><line x1='136' y1='35' x2='136' y2='100' stroke='var(--line)' stroke-dasharray='3,3'/><line x1='224' y1='35' x2='224' y2='100' stroke='var(--line)' stroke-dasharray='3,3'/><line x1='312' y1='100' x2='312' y2='165' stroke='var(--line)' stroke-dasharray='3,3'/><line x1='48' y1='35' x2='136' y2='35' stroke='var(--line)' stroke-dasharray='3,3'/><line x1='48' y1='165' x2='312' y2='165' stroke='var(--line)' stroke-dasharray='3,3'/><polyline points='48,100 136,35 224,35 268,100 312,165' fill='none' stroke='var(--accent)' stroke-width='2.2'/><text x='18' y='39' fill='var(--ink)'>+10</text><text x='32' y='104' fill='var(--ink)'>0</text><text x='18' y='169' fill='var(--ink)'>−10</text><text x='132' y='115' fill='var(--ink)'>4</text><text x='220' y='115' fill='var(--ink)'>8</text><text x='262' y='115' fill='var(--ink)'>10</text><text x='306' y='92' fill='var(--ink)'>12</text><text x='288' y='184' fill='var(--muted)'>t (s)</text><text x='6' y='14' fill='var(--muted)'>v (m s⁻¹)</text></svg>",
    options: [
      "1 : 1",
      "4 : 3",
      "7 : 6",
      "8 : 7"
    ],
    answer: 1,
    explanation: "Positive area (0 to 10 s, trapezium) = ½ × (10 + 4) × 10 = 70 m. Negative area (10 to 12 s, triangle) = ½ × 2 × 10 = 10 m. Total distance = 70 + 10 = 80 m; net displacement = 70 − 10 = 60 m. Ratio = 80 : 60 = 4 : 3."
  },
  {
    id: "P2-22",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "A ball is thrown vertically upward from the ground with a certain initial speed. It passes through the same height at t = 3 s and t = 7 s from the start. The maximum height achieved by the ball is (take g = 10 m s⁻²):",
    options: [
      "80 m",
      "100 m",
      "125 m",
      "250 m"
    ],
    answer: 2,
    explanation: "By symmetry of vertical motion, total time of flight T = t₁ + t₂ = 3 + 7 = 10 s. Time to reach maximum height is T/2 = 5 s, so u = g(T/2) = 50 m s⁻¹. Maximum height H = u² / (2g) = 2500 / 20 = 125 m."
  },
  {
    id: "P2-23",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "A car accelerates from rest at a constant rate α for some time, after which it decelerates at a constant rate β to come to rest. If the total time elapsed is T, the maximum velocity acquired by the car is:",
    options: [
      "(α + β)T / (αβ)",
      "(αβ)T / (α + β)",
      "(α² + β²)T / (αβ)",
      "(α² − β²)T / (αβ)"
    ],
    answer: 1,
    explanation: "Let v_max be reached in time t₁ = v_max / α, and deceleration take t₂ = v_max / β. Since t₁ + t₂ = T, v_max(1/α + 1/β) = T ⇒ v_max = (αβ / (α + β)) T."
  },
  {
    id: "P2-24",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: null,
    stem: "A car moving with a speed of 36 km h⁻¹ can be stopped by applying brakes over a minimum distance of 10 m. If the same car is moving at 72 km h⁻¹ with the same uniform deceleration, its minimum stopping distance will be:",
    options: [
      "20 m",
      "30 m",
      "40 m",
      "80 m"
    ],
    answer: 2,
    explanation: "Stopping distance d_s = u² / (2a) is proportional to u². Doubling the initial speed from 36 km h⁻¹ to 72 km h⁻¹ quadruples the stopping distance: 4 × 10 m = 40 m."
  },
  {
    id: "P2-25",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "Water drops fall at regular time intervals from a tap located 9 m above the floor. At the instant the 4th drop just leaves the tap, the 1st drop strikes the floor. What is the height of the 2nd drop above the floor at that instant?",
    options: [
      "4 m",
      "5 m",
      "6 m",
      "8 m"
    ],
    answer: 1,
    explanation: "Let the interval between consecutive drops be τ. The 1st drop has fallen for 3τ covering 9 m = ½g(3τ)². The 2nd drop has fallen for 2τ, covering ½g(2τ)² = (4/9) × 9 m = 4 m from the tap. Its height above the floor is 9 − 4 = 5 m."
  },
  {
    id: "P2-26",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "A particle starts from rest at t = 0 and moves along a straight line with acceleration–time (a–t) graph as shown below (a = +4 m s⁻² for 0–3 s, a = 0 for 3–5 s, and a = −2 m s⁻² for 5–9 s). The velocity of the particle at t = 9 s is:",
    svg: "<svg viewBox='0 0 340 190' width='340' height='190' xmlns='http://www.w3.org/2000/svg' style='font-family:JetBrains Mono,monospace;font-size:10px;'><line x1='48' y1='120' x2='320' y2='120' stroke='var(--ink)' stroke-width='1.4'/><line x1='48' y1='175' x2='48' y2='18' stroke='var(--ink)' stroke-width='1.4'/><line x1='48' y1='40' x2='132' y2='40' stroke='var(--accent)' stroke-width='2.4'/><line x1='132' y1='40' x2='132' y2='120' stroke='var(--line)' stroke-dasharray='3,3'/><line x1='132' y1='120' x2='188' y2='120' stroke='var(--accent)' stroke-width='2.4'/><line x1='188' y1='120' x2='188' y2='160' stroke='var(--line)' stroke-dasharray='3,3'/><line x1='188' y1='160' x2='300' y2='160' stroke='var(--accent)' stroke-width='2.4'/><line x1='300' y1='120' x2='300' y2='160' stroke='var(--line)' stroke-dasharray='3,3'/><line x1='48' y1='160' x2='188' y2='160' stroke='var(--line)' stroke-dasharray='3,3'/><text x='22' y='44' fill='var(--ink)'>+4</text><text x='32' y='124' fill='var(--ink)'>0</text><text x='22' y='164' fill='var(--ink)'>−2</text><text x='128' y='136' fill='var(--ink)'>3</text><text x='184' y='112' fill='var(--ink)'>5</text><text x='296' y='112' fill='var(--ink)'>9</text><text x='292' y='184' fill='var(--muted)'>t (s)</text><text x='6' y='14' fill='var(--muted)'>a (m s⁻²)</text></svg>",
    options: [
      "4 m s⁻¹",
      "8 m s⁻¹",
      "12 m s⁻¹",
      "20 m s⁻¹"
    ],
    answer: 0,
    explanation: "Change in velocity equals the signed area under the a–t graph. Starting from v(0) = 0: v(9) = (+4)(3) + (0)(2) + (−2)(4) = 12 + 0 − 8 = 4 m s⁻¹."
  },
  {
    id: "P2-27",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: null,
    stem: "Two trains A and B of lengths 120 m and 180 m respectively are moving on parallel tracks in opposite directions with speeds 20 m s⁻¹ and 10 m s⁻¹. The time taken by the trains to completely cross each other is:",
    options: [
      "6 s",
      "10 s",
      "15 s",
      "30 s"
    ],
    answer: 1,
    explanation: "Total distance to cross = L_A + L_B = 120 + 180 = 300 m. Relative speed in opposite directions = v_A + v_B = 20 + 10 = 30 m s⁻¹. Time = 300 / 30 = 10 s."
  },
  {
    id: "P2-28",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Hard",
    pyq: null,
    stem: "A particle moves along the x-axis with velocity v(t) = (3t² − 6t) m s⁻¹. The total distance travelled by the particle from t = 0 to t = 3 s is:",
    options: [
      "0 m",
      "4 m",
      "8 m",
      "12 m"
    ],
    answer: 2,
    explanation: "v(t) = 3t(t − 2) = 0 at t = 2 s, where the particle reverses direction. Δx(0→2) = [t³ − 3t²]₀² = 8 − 12 = −4 m; Δx(2→3) = [t³ − 3t²]₂³ = 0 − (−4) = +4 m. Net displacement is 0 m, but total distance = |−4| + |+4| = 8 m."
  },
  {
    id: "P2-29",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Easy",
    pyq: null,
    stem: "A body starts from rest and moves with uniform acceleration along a straight line. If it travels a distance x in the first 10 s and a distance y in the next 10 s, then:",
    options: [
      "y = x",
      "y = 2x",
      "y = 3x",
      "y = 4x"
    ],
    answer: 2,
    explanation: "Distance in first 10 s is x = ½a(10)² = 50a. Total distance in 20 s is ½a(20)² = 200a = 4x. Hence distance in the next 10 s is y = 4x − x = 3x."
  },
  {
    id: "P2-30",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "Ball A is dropped from the top of a 100 m tall tower and simultaneously ball B is projected vertically upward from the base of the tower with a velocity of 50 m s⁻¹. The time after which they cross each other and their height above the ground are (take g = 10 m s⁻²):",
    options: [
      "2 s, 20 m",
      "2 s, 80 m",
      "4 s, 20 m",
      "2.5 s, 75 m"
    ],
    answer: 1,
    explanation: "Relative acceleration is zero (both accelerate at g downward). Relative approach speed is 50 m s⁻¹, so meeting time t = 100 / 50 = 2 s. Height above ground y_B = 50(2) − ½(10)(2²) = 100 − 20 = 80 m."
  },

  // --- STATEMENT I & II QUESTIONS ---
  {
    id: "P2-31",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "statement",
    difficulty: "Easy",
    pyq: null,
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: For a moving particle, the magnitude of displacement is always less than or equal to the path length (distance) travelled.",
      "Statement II: Displacement can be zero even when the distance travelled is non-zero."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 0,
    explanation: "Both statements match NCERT: |Δx| ≤ distance (with equality only for unidirectional straight-line motion without reversal), and returning to the starting point yields zero displacement with positive distance."
  },
  {
    id: "P2-32",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "statement",
    difficulty: "Medium",
    pyq: null,
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: Instantaneous speed is always equal to the magnitude of instantaneous velocity.",
      "Statement II: Average speed over a finite time interval is always equal to the magnitude of average velocity over that interval."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 2,
    explanation: "Over an infinitesimal interval dt, |dx| = ds, so instantaneous speed always equals |v| (Statement I is correct). Over a finite interval, average speed ≥ |average velocity| whenever direction changes (Statement II is incorrect)."
  },
  {
    id: "P2-33",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "statement",
    difficulty: "Medium",
    pyq: null,
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: A particle can have zero instantaneous velocity while simultaneously having a non-zero acceleration.",
      "Statement II: A particle moving along a straight line with constant velocity has zero acceleration."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 0,
    explanation: "At the highest point of a vertical throw, v = 0 while a = −g ≠ 0 (Statement I is true). Constant velocity implies dv/dt = 0, so a = 0 (Statement II is true)."
  },
  {
    id: "P2-34",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "statement",
    difficulty: "Medium",
    pyq: null,
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: The standard kinematic equations v = u + at and s = ut + ½at² are valid only when acceleration is constant.",
      "Statement II: The area under the velocity–time curve represents displacement only for uniformly accelerated motion, not for variable acceleration."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 2,
    explanation: "Statement I is true. Statement II is false: because Δx = ∫v dt holds universally by calculus, the signed area under the v–t curve ALWAYS equals displacement, even for non-uniform acceleration."
  },
  {
    id: "P2-35",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "statement",
    difficulty: "Hard",
    pyq: null,
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: Negative acceleration always implies that the speed of an object is decreasing.",
      "Statement II: Whether an acceleration is positive or negative depends on the choice of the positive direction of the coordinate axis."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 3,
    explanation: "NCERT warns explicitly against this misconception: if velocity is negative and acceleration is also negative, the object speeds up in the negative direction (Statement I is false). Statement II is true."
  },
  {
    id: "P2-36",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "statement",
    difficulty: "Easy",
    pyq: null,
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: For a given uniform braking deceleration, the stopping distance of a vehicle is directly proportional to the square of its initial velocity.",
      "Statement II: If the initial speed of a vehicle is tripled, its stopping distance increases by a factor of 6."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 2,
    explanation: "Since d_s = u² / (2a), Statement I is correct. Tripling the speed multiplies d_s by 3² = 9 (not 6), making Statement II incorrect."
  },

  // --- ASSERTION–REASON QUESTIONS ---
  {
    id: "P2-37",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "ar",
    difficulty: "Easy",
    pyq: null,
    stem: "Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).",
    assertion: "Two balls, one dropped from rest and another thrown vertically upward at the same instant, have zero relative acceleration while both are in air (neglecting air resistance).",
    reason: "Both balls experience the same constant downward acceleration g due to gravity.",
    options: [
      "Both (A) and (R) are true and (R) is the correct explanation of (A).",
      "Both (A) and (R) are true but (R) is NOT the correct explanation of (A).",
      "(A) is true but (R) is false.",
      "(A) is false but (R) is true."
    ],
    answer: 0,
    explanation: "Since a_A = −g and a_B = −g, their relative acceleration a_AB = a_A − a_B = (−g) − (−g) = 0. Both statements are true and (R) directly explains (A)."
  },
  {
    id: "P2-38",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "ar",
    difficulty: "Easy",
    pyq: null,
    stem: "Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).",
    assertion: "The position–time (x–t) graph of a physical object in motion cannot be a straight line parallel to the position axis.",
    reason: "A line parallel to the position axis implies infinite velocity, requiring the object to be present at multiple positions at the exact same instant of time.",
    options: [
      "Both (A) and (R) are true and (R) is the correct explanation of (A).",
      "Both (A) and (R) are true but (R) is NOT the correct explanation of (A).",
      "(A) is true but (R) is false.",
      "(A) is false but (R) is true."
    ],
    answer: 0,
    explanation: "A vertical segment on an x–t graph has infinite slope (dx/dt = ∞) and assigns multiple positions to one instant t, which is physically impossible. (R) correctly explains (A)."
  },
  {
    id: "P2-39",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "ar",
    difficulty: "Easy",
    pyq: null,
    stem: "Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).",
    assertion: "The speedometer of an automobile measures the average speed of the vehicle.",
    reason: "Average speed is defined as the total path length travelled divided by the total time interval.",
    options: [
      "Both (A) and (R) are true and (R) is the correct explanation of (A).",
      "Both (A) and (R) are true but (R) is NOT the correct explanation of (A).",
      "(A) is true but (R) is false.",
      "(A) is false but (R) is true."
    ],
    answer: 3,
    explanation: "(A) is false because a speedometer indicates instantaneous speed at a given moment (while the odometer measures total distance). (R) is the true definition of average speed."
  },
  {
    id: "P2-40",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "ar",
    difficulty: "Medium",
    pyq: null,
    stem: "Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).",
    assertion: "In the absence of air resistance, a stone thrown vertically upward takes the same time to ascend to its maximum height as it takes to descend back to the launch point.",
    reason: "Gravitational acceleration g acts uniformly downward throughout both the upward and downward journeys.",
    options: [
      "Both (A) and (R) are true and (R) is the correct explanation of (A).",
      "Both (A) and (R) are true but (R) is NOT the correct explanation of (A).",
      "(A) is true but (R) is false.",
      "(A) is false but (R) is true."
    ],
    answer: 0,
    explanation: "Because acceleration is constant (−g) during both ascent and descent, t_up = u/g and t_down = √(2H/g) = u/g, making ascent and descent times identical."
  },

  // --- MATCH THE FOLLOWING QUESTIONS ---
  {
    id: "P2-41",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "match",
    difficulty: "Easy",
    pyq: null,
    stem: "Match List-I (Graphical Feature) with List-II (Physical Quantity Represented):",
    match: {
      col1Header: "List-I",
      col2Header: "List-II",
      col1: [
        "A. Slope of position–time (x–t) graph",
        "B. Slope of velocity–time (v–t) graph",
        "C. Signed area under velocity–time (v–t) graph",
        "D. Signed area under acceleration–time (a–t) graph"
      ],
      col2: [
        "(i) Change in velocity (Δv)",
        "(ii) Instantaneous acceleration (a)",
        "(iii) Instantaneous velocity (v)",
        "(iv) Displacement (Δx)"
      ]
    },
    options: [
      "A-(iii), B-(ii), C-(iv), D-(i)",
      "A-(ii), B-(iii), C-(iv), D-(i)",
      "A-(iii), B-(ii), C-(i), D-(iv)",
      "A-(iii), B-(iv), C-(ii), D-(i)"
    ],
    answer: 0,
    explanation: "dx/dt = velocity (iii); dv/dt = acceleration (ii); ∫v dt = displacement (iv); ∫a dt = change in velocity (i)."
  },
  {
    id: "P2-42",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "match",
    difficulty: "Easy",
    pyq: null,
    stem: "Match List-I (Shape of Position–Time x–t Graph) with List-II (Nature of 1D Motion):",
    match: {
      col1Header: "List-I",
      col2Header: "List-II",
      col1: [
        "A. Straight line parallel to time axis",
        "B. Straight line with constant positive slope",
        "C. Parabola curving upward (concave up)",
        "D. Parabola curving downward (concave down)"
      ],
      col2: [
        "(i) Uniform motion in +x direction",
        "(ii) Object at rest",
        "(iii) Constant negative acceleration (a < 0)",
        "(iv) Constant positive acceleration (a > 0)"
      ]
    },
    options: [
      "A-(ii), B-(i), C-(iii), D-(iv)",
      "A-(ii), B-(i), C-(iv), D-(iii)",
      "A-(i), B-(ii), C-(iv), D-(iii)",
      "A-(ii), B-(iv), C-(i), D-(iii)"
    ],
    answer: 1,
    explanation: "Horizontal line → rest (ii); straight line with positive slope → uniform positive velocity (i); concave-up parabola (d²x/dt² > 0) → positive acceleration (iv); concave-down parabola → negative acceleration (iii)."
  },
  {
    id: "P2-43",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "match",
    difficulty: "Easy",
    pyq: null,
    stem: "Match List-I (Free-Fall Quantity from Rest) with List-II (Expression):",
    match: {
      col1Header: "List-I",
      col2Header: "List-II",
      col1: [
        "A. Speed after time t",
        "B. Distance fallen in time t",
        "C. Speed after falling height h",
        "D. Distance fallen in the nth second"
      ],
      col2: [
        "(i) √(2gh)",
        "(ii) (g/2)(2n − 1)",
        "(iii) gt",
        "(iv) ½gt²"
      ]
    },
    options: [
      "A-(iii), B-(iv), C-(ii), D-(i)",
      "A-(iv), B-(iii), C-(i), D-(ii)",
      "A-(iii), B-(iv), C-(i), D-(ii)",
      "A-(iii), B-(i), C-(iv), D-(ii)"
    ],
    answer: 2,
    explanation: "For u = 0 and a = g: v = gt (iii); h = ½gt² (iv); v = √(2gh) (i); S_n = (g/2)(2n − 1) (ii)."
  },
  {
    id: "P2-44",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "match",
    difficulty: "Medium",
    pyq: null,
    stem: "Match List-I (Signs of Velocity v and Acceleration a in 1D) with List-II (Motion Behaviour):",
    match: {
      col1Header: "List-I",
      col2Header: "List-II",
      col1: [
        "A. v > 0 and a > 0",
        "B. v > 0 and a < 0",
        "C. v < 0 and a < 0",
        "D. v = 0 and a ≠ 0"
      ],
      col2: [
        "(i) Speeding up in the −x direction",
        "(ii) Momentarily at rest (turning point)",
        "(iii) Speeding up in the +x direction",
        "(iv) Slowing down in the +x direction"
      ]
    },
    options: [
      "A-(iii), B-(iv), C-(i), D-(ii)",
      "A-(iii), B-(i), C-(iv), D-(ii)",
      "A-(iv), B-(iii), C-(i), D-(ii)",
      "A-(iii), B-(iv), C-(ii), D-(i)"
    ],
    answer: 0,
    explanation: "Same sign of v and a means speeding up (A → iii, C → i); opposite signs mean slowing down (B → iv); v = 0 with a ≠ 0 occurs at a turning point (D → ii)."
  },
  {
    id: "P2-45",
    subject: "Physics",
    chapterCode: "P2",
    chapter: "Motion in a Straight Line",
    format: "match",
    difficulty: "Medium",
    pyq: null,
    stem: "Match List-I (1D Relative Motion Case) with List-II (Correct Result):",
    match: {
      col1Header: "List-I",
      col2Header: "List-II",
      col1: [
        "A. Two trains moving in the same direction at speeds v_A and v_B",
        "B. Two trains moving in opposite directions at speeds v_A and v_B",
        "C. Two particles moving with identical constant velocities (v_A = v_B)",
        "D. Stone released gently from a balloon rising at constant speed u"
      ],
      col2: [
        "(i) Parallel straight lines on x–t graph; zero relative velocity",
        "(ii) Relative speed = v_A + v_B",
        "(iii) Stone initially moves upward with velocity u",
        "(iv) Relative speed = |v_A − v_B|"
      ]
    },
    options: [
      "A-(iv), B-(ii), C-(iii), D-(i)",
      "A-(ii), B-(iv), C-(i), D-(iii)",
      "A-(iv), B-(ii), C-(i), D-(iii)",
      "A-(iv), B-(i), C-(ii), D-(iii)"
    ],
    answer: 2,
    explanation: "Same direction → |v_A − v_B| (iv); opposite directions → v_A + v_B (ii); equal velocities → parallel x–t lines with v_AB = 0 (i); stone released from rising balloon inherits upward velocity u (iii)."
  }
);
