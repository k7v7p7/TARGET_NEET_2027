window.NEET_BANK = window.NEET_BANK || [];

window.NEET_BANK.push(
  // =========================================================================
  // CLASS 11 CHEMISTRY — CHAPTER 2: STRUCTURE OF ATOM (45 QUESTIONS)
  // NMC Active Syllabus | Includes Verified NEET / AIPMT PYQs (2011–2025)
  // =========================================================================

  // --- VERIFIED PREVIOUS YEAR QUESTIONS (PYQs) ---
  {
    id: "C2-01",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Medium",
    pyq: "NEET 2025",
    stem: "The ratio of the wavelengths of the light absorbed by a Hydrogen atom when it undergoes n = 2 → n = 3 and n = 4 → n = 6 transitions, respectively, is:",
    options: [
      "1 / 9",
      "1 / 4",
      "1 / 36",
      "1 / 16"
    ],
    answer: 1,
    explanation: "By the Rydberg formula, 1/λ ∝ (1/n₁² − 1/n₂²). For 2 → 3: 1/λ₁ ∝ (1/4 − 1/9) = 5/36. For 4 → 6: 1/λ₂ ∝ (1/16 − 1/36) = 5/144. Therefore λ₁ / λ₂ = (5/144) / (5/36) = 1 / 4."
  },
  {
    id: "C2-02",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2024",
    stem: "The energy of an electron in the ground state (n = 1) for He⁺ ion is −x J. Then the energy of an electron in the n = 2 state for Be³⁺ ion (in J) is:",
    options: [
      "−4x",
      "−(4/9)x",
      "−x",
      "−(1/9)x"
    ],
    answer: 2,
    explanation: "For hydrogen-like species, E_n ∝ −Z² / n². For He⁺ (Z = 2, n = 1), Z²/n² = 4/1 = 4. For Be³⁺ (Z = 4, n = 2), Z²/n² = 16/4 = 4. Since the ratio is identical, the energy is −x J."
  },
  {
    id: "C2-03",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "match",
    difficulty: "Easy",
    pyq: "NEET 2024",
    stem: "Match List-I (Quantum Number) with List-II (Information provided):",
    match: {
      col1Header: "List-I",
      col2Header: "List-II",
      col1: [
        "A. m_l",
        "B. m_s",
        "C. l",
        "D. n"
      ],
      col2: [
        "(i) Shape of orbital",
        "(ii) Size of orbital",
        "(iii) Orientation of orbital",
        "(iv) Orientation of spin of electron"
      ]
    },
    options: [
      "A-(iii), B-(iv), C-(i), D-(ii)",
      "A-(iii), B-(iv), C-(ii), D-(i)",
      "A-(ii), B-(i), C-(iv), D-(iii)",
      "A-(i), B-(iii), C-(ii), D-(iv)"
    ],
    answer: 0,
    explanation: "Magnetic quantum number m_l gives spatial orientation of the orbital (iii); spin quantum number m_s gives electron spin orientation (iv); azimuthal quantum number l defines orbital shape (i); principal quantum number n determines size and main energy shell (ii)."
  },
  {
    id: "C2-04",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Medium",
    pyq: "NEET 2024 (Re-Exam)",
    stem: "The quantum numbers of four electrons in a multi-electron atom are given below:\n(I) n = 4, l = 2, m_l = −2, s = −1/2\n(II) n = 3, l = 2, m_l = +1, s = +1/2\n(III) n = 4, l = 1, m_l = 0, s = +1/2\n(IV) n = 3, l = 1, m_l = −1, s = +1/2\nThe correct decreasing order of their energies is:",
    options: [
      "(I) > (III) > (II) > (IV)",
      "(III) > (I) > (II) > (IV)",
      "(I) > (II) > (III) > (IV)",
      "(IV) > (II) > (III) > (I)"
    ],
    answer: 0,
    explanation: "Apply the (n + l) rule: (I) 4d → 6; (II) 3d → 5; (III) 4p → 5; (IV) 3p → 4. For the tie at n + l = 5, higher n has higher energy (4p > 3d). Thus (I) > (III) > (II) > (IV)."
  },
  {
    id: "C2-05",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2023",
    stem: "The relation between n_m (the number of permissible values of magnetic quantum number m_l) for a given value of azimuthal quantum number (l) is:",
    options: [
      "l = (n_m − 1) / 2",
      "l = 2n_m + 1",
      "n_m = 2l² + 1",
      "n_m = l + 2"
    ],
    answer: 0,
    explanation: "For a given azimuthal quantum number l, m_l takes (2l + 1) values from −l to +l. Thus n_m = 2l + 1, which rearranges to l = (n_m − 1) / 2."
  },
  {
    id: "C2-06",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "statement",
    difficulty: "Medium",
    pyq: "NEET 2023 (Manipur)",
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: The value of wave function (ψ) depends upon the coordinates of the electron in the atom.",
      "Statement II: The probability of finding an electron at a point within an atom is proportional to the orbital wave function (ψ)."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 2,
    explanation: "Statement I is true: ψ is a mathematical function of the electron's coordinates. Statement II is false: the probability density of finding an electron is proportional to |ψ|² (the square of the wave function), not ψ itself."
  },
  {
    id: "C2-07",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2022",
    stem: "If the radius of the second Bohr orbit of the He⁺ ion is 105.8 pm, what is the radius of the third Bohr orbit of the Li²⁺ ion?",
    options: [
      "1.587 pm",
      "15.87 pm",
      "158.7 pm",
      "158.7 Å"
    ],
    answer: 2,
    explanation: "Bohr radius r_n = 52.9 × (n² / Z) pm. For Li²⁺ (Z = 3, n = 3): r₃ = 52.9 × (9 / 3) = 52.9 × 3 = 158.7 pm."
  },
  {
    id: "C2-08",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2021",
    stem: "A particular station of All India Radio, New Delhi, broadcasts on a frequency of 1,368 kHz. The wavelength of the electromagnetic radiation emitted by the transmitter is (speed of light c = 3.0 × 10⁸ m s⁻¹):",
    options: [
      "21.92 cm",
      "219.3 m",
      "219.2 m",
      "2192 m"
    ],
    answer: 1,
    explanation: "λ = c / ν = (3.0 × 10⁸ m s⁻¹) / (1.368 × 10⁶ s⁻¹) = 219.3 m. This is a direct NCERT solved example (Example 2.3)."
  },
  {
    id: "C2-09",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2021",
    stem: "From the following pairs of ions, which one is NOT an isoelectronic pair?",
    options: [
      "O²⁻, F⁻",
      "Na⁺, Mg²⁺",
      "Mn²⁺, Fe³⁺",
      "Fe²⁺, Mn²⁺"
    ],
    answer: 3,
    explanation: "Electron counts: O²⁻ (10) & F⁻ (10); Na⁺ (10) & Mg²⁺ (10); Mn²⁺ (23) & Fe³⁺ (23). However, Fe²⁺ has 24 electrons while Mn²⁺ has 23 electrons, so they are not isoelectronic."
  },
  {
    id: "C2-10",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2020",
    stem: "The number of protons, neutrons, and electrons in a neutral atom of ¹⁷⁵₇₁Lu, respectively, are:",
    options: [
      "104, 71, and 71",
      "71, 71, and 104",
      "175, 104, and 71",
      "71, 104, and 71"
    ],
    answer: 3,
    explanation: "Atomic number Z = 71 gives 71 protons and 71 electrons (neutral atom). Number of neutrons = A − Z = 175 − 71 = 104."
  },
  {
    id: "C2-11",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2019",
    stem: "4d, 5p, 5f, and 6p orbitals are arranged in the order of decreasing energy. The correct option is:",
    options: [
      "5f > 6p > 5p > 4d",
      "6p > 5f > 5p > 4d",
      "6p > 5f > 4d > 5p",
      "5f > 6p > 4d > 5p"
    ],
    answer: 0,
    explanation: "(n + l) values: 5f = 5 + 3 = 8; 6p = 6 + 1 = 7; 5p = 5 + 1 = 6 (n = 5); 4d = 4 + 2 = 6 (n = 4). Since 5p has larger n than 4d at the same (n + l), the decreasing order is 5f > 6p > 5p > 4d."
  },
  {
    id: "C2-12",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2019",
    stem: "Which of the following series of transitions in the emission spectrum of the hydrogen atom falls in the visible region?",
    options: [
      "Lyman series",
      "Balmer series",
      "Paschen series",
      "Brackett series"
    ],
    answer: 1,
    explanation: "In the hydrogen spectrum, Lyman lies in UV, Balmer (n₁ = 2) lies in the visible region, and Paschen, Brackett, and Pfund series lie in the infrared region."
  },
  {
    id: "C2-13",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2019 (Odisha)",
    stem: "The orbital angular momentum of an electron in a p-orbital is:",
    options: [
      "Zero",
      "h / (2π)",
      "√2 · h / (2π)",
      "√6 · h / (2π)"
    ],
    answer: 2,
    explanation: "Orbital angular momentum L = √[l(l + 1)] · (h / 2π). For a p-orbital, l = 1, so L = √(1 × 2) · (h / 2π) = √2 · h / (2π) = h / (√2 π)."
  },
  {
    id: "C2-14",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Medium",
    pyq: "NEET 2018",
    stem: "Which one of the following statements is INCORRECT?",
    options: [
      "Total orbital angular momentum of an electron in an 's' orbital is equal to zero.",
      "An orbital is designated by three quantum numbers while an electron in an atom is designated by four quantum numbers.",
      "The value of m_l for the d_z² orbital is zero.",
      "In the ground state of a nitrogen atom (2p³), two 2p electrons have parallel spins and the third has an opposite spin."
    ],
    answer: 3,
    explanation: "By Hund's rule of maximum multiplicity, all three 2p electrons of ground-state nitrogen occupy separate degenerate orbitals with parallel spins (↑ ↑ ↑), not opposite spins."
  },
  {
    id: "C2-15",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2016 (Phase 2)",
    stem: "How many electrons can fit in the orbital for which n = 3 and l = 1?",
    options: [
      "2",
      "6",
      "10",
      "14"
    ],
    answer: 0,
    explanation: "Notice the singular word 'orbital': any single atomic orbital (even within the 3p subshell, which has 3 orbitals holding 6 electrons total) can accommodate a maximum of 2 electrons with opposite spins (Pauli exclusion principle)."
  },
  {
    id: "C2-16",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "AIPMT 2015",
    stem: "What is the maximum number of electrons that can be associated with the following set of quantum numbers: n = 3, l = 1, and m_l = −1?",
    options: [
      "2",
      "6",
      "4",
      "10"
    ],
    answer: 0,
    explanation: "Specifying n = 3, l = 1, and m_l = −1 uniquely identifies one single 3p orbital, which can hold at most 2 electrons (with m_s = +1/2 and −1/2)."
  },
  {
    id: "C2-17",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "AIPMT 2015 (Re-Exam)",
    stem: "Which is the correct order of increasing energy of the listed orbitals in the atom of titanium (Atomic number Z = 22)?",
    options: [
      "3s < 3p < 3d < 4s",
      "3s < 3p < 4s < 3d",
      "3s < 4s < 3p < 3d",
      "4s < 3s < 3p < 3d"
    ],
    answer: 1,
    explanation: "By the (n + l) rule for multi-electron atoms: 3s (3) < 3p (4) < 4s (4, n = 4) < 3d (5). Therefore the increasing energy order is 3s < 3p < 4s < 3d."
  },
  {
    id: "C2-18",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "AIPMT 2014",
    stem: "Calculate the energy in joules corresponding to light of wavelength 45 nm (Planck's constant h = 6.63 × 10⁻³⁴ J s, speed of light c = 3 × 10⁸ m s⁻¹):",
    options: [
      "6.67 × 10¹⁵ J",
      "6.67 × 10¹¹ J",
      "4.42 × 10⁻¹⁵ J",
      "4.42 × 10⁻¹⁸ J"
    ],
    answer: 3,
    explanation: "E = hc / λ = (6.63 × 10⁻³⁴ × 3 × 10⁸) / (45 × 10⁻⁹) = (19.89 × 10⁻²⁶) / (45 × 10⁻⁹) = 4.42 × 10⁻¹⁸ J."
  },
  {
    id: "C2-19",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "NEET 2013",
    stem: "The value of Planck's constant is 6.63 × 10⁻³⁴ J s and the speed of light is 3 × 10¹⁷ nm s⁻¹. Which value is closest to the wavelength (in nanometres) of a quantum of light with frequency 6 × 10¹⁵ s⁻¹?",
    options: [
      "50",
      "75",
      "10",
      "25"
    ],
    answer: 0,
    explanation: "λ = c / ν = (3 × 10¹⁷ nm s⁻¹) / (6 × 10¹⁵ s⁻¹) = 0.5 × 10² = 50 nm."
  },
  {
    id: "C2-20",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: "AIPMT 2011",
    stem: "The energies E₁ and E₂ of two radiations are 25 eV and 50 eV respectively. The relation between their wavelengths λ₁ and λ₂ will be:",
    options: [
      "λ₁ = λ₂",
      "λ₁ = 2λ₂",
      "λ₁ = 4λ₂",
      "λ₁ = (1/2)λ₂"
    ],
    answer: 1,
    explanation: "Since E = hc / λ, energy is inversely proportional to wavelength: λ₁ / λ₂ = E₂ / E₁ = 50 / 25 = 2 ⇒ λ₁ = 2λ₂."
  },

  // --- HIGH-YIELD NCERT & NEET-PATTERN MCQs ---
  {
    id: "C2-21",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "The threshold frequency ν₀ for a metal is 5.0 × 10¹⁴ s⁻¹. The kinetic energy of an electron emitted when radiation of frequency ν = 1.0 × 10¹⁵ s⁻¹ strikes the metal surface is (h = 6.626 × 10⁻³⁴ J s):",
    options: [
      "3.31 × 10⁻¹⁹ J",
      "6.63 × 10⁻¹⁹ J",
      "1.66 × 10⁻¹⁹ J",
      "9.94 × 10⁻¹⁹ J"
    ],
    answer: 0,
    explanation: "By Einstein's photoelectric equation, KE = h(ν − ν₀) = 6.626 × 10⁻³⁴ × (1.0 × 10¹⁵ − 5.0 × 10¹⁴) = 6.626 × 10⁻³⁴ × 5.0 × 10¹⁴ = 3.313 × 10⁻¹⁹ J."
  },
  {
    id: "C2-22",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "A 100 watt bulb emits monochromatic light of wavelength 400 nm. Calculate the number of photons emitted per second by the bulb (h = 6.626 × 10⁻³⁴ J s, c = 3 × 10⁸ m s⁻¹):",
    options: [
      "2.01 × 10¹⁸ s⁻¹",
      "2.01 × 10²⁰ s⁻¹",
      "4.97 × 10¹⁹ s⁻¹",
      "6.02 × 10²⁰ s⁻¹"
    ],
    answer: 1,
    explanation: "Energy of one photon E = hc / λ = (6.626 × 10⁻³⁴ × 3 × 10⁸) / (400 × 10⁻⁹) = 4.97 × 10⁻¹⁹ J. Photons per second = Power / E = 100 / (4.97 × 10⁻¹⁹) = 2.012 × 10²⁰ s⁻¹ (NCERT Example 2.8)."
  },
  {
    id: "C2-23",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: null,
    stem: "The de Broglie wavelength of a 0.1 kg ball moving with a velocity of 10 m s⁻¹ is (h = 6.626 × 10⁻³⁴ J s):",
    options: [
      "6.626 × 10⁻³³ m",
      "6.626 × 10⁻³⁴ m",
      "6.626 × 10⁻³⁵ m",
      "6.626 × 10⁻³⁶ m"
    ],
    answer: 1,
    explanation: "λ = h / (mv) = (6.626 × 10⁻³⁴) / (0.1 × 10) = 6.626 × 10⁻³⁴ m. Because this wavelength is negligibly small, macroscopic objects show no observable wave properties (NCERT Example 2.12)."
  },
  {
    id: "C2-24",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "If a₀ represents the Bohr radius of the hydrogen atom, the de Broglie wavelength (λ) of an electron revolving in the 3rd Bohr orbit of the hydrogen atom is:",
    options: [
      "2πa₀",
      "3πa₀",
      "6πa₀",
      "9πa₀"
    ],
    answer: 2,
    explanation: "For a standing electron wave in the nth Bohr orbit, 2πr_n = nλ. Since r_n = n²a₀ for hydrogen, λ = 2π(n²a₀)/n = 2πna₀. For n = 3, λ = 6πa₀."
  },
  {
    id: "C2-25",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Hard",
    pyq: null,
    stem: "If the uncertainty in position (Δx) and the uncertainty in momentum (Δp) of a particle of mass m are equal, then the minimum uncertainty in its velocity (Δv) is:",
    options: [
      "(1 / 2m) √(h / π)",
      "(1 / m) √(h / π)",
      "√(h / (2πm))",
      "√(h / (4πm))"
    ],
    answer: 0,
    explanation: "From Δx · Δp = h / (4π) and Δx = Δp, we get (Δp)² = h / (4π) ⇒ m Δv = (1/2)√(h / π) ⇒ Δv = (1 / 2m) √(h / π)."
  },
  {
    id: "C2-26",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: null,
    stem: "What is the maximum number of spectral emission lines obtained when electrons in a sample of hydrogen atoms return from the n = 5 state to the ground state (n = 1)?",
    options: [
      "4",
      "6",
      "10",
      "15"
    ],
    answer: 2,
    explanation: "Maximum number of emission lines from level n to ground state n = 1 is n(n − 1) / 2 = 5 × 4 / 2 = 10."
  },
  {
    id: "C2-27",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "The ionization energy of a hydrogen atom in its ground state is 2.18 × 10⁻¹⁸ J atom⁻¹. The energy required for the process He⁺(g) → He²⁺(g) + e⁻ from the ground state of He⁺ is:",
    options: [
      "2.18 × 10⁻¹⁸ J atom⁻¹",
      "4.36 × 10⁻¹⁸ J atom⁻¹",
      "8.72 × 10⁻¹⁸ J atom⁻¹",
      "1.96 × 10⁻¹⁷ J atom⁻¹"
    ],
    answer: 2,
    explanation: "Ionization energy from ground state of a hydrogen-like ion is IE = 2.18 × 10⁻¹⁸ × Z² J atom⁻¹. For He⁺ (Z = 2), IE = 2.18 × 10⁻¹⁸ × 4 = 8.72 × 10⁻¹⁸ J atom⁻¹."
  },
  {
    id: "C2-28",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "The schematic plot of the orbital wave function ψ(r) against distance r from the nucleus shown below represents which atomic orbital?",
    svg: "<svg viewBox='0 0 320 185' width='320' height='185' xmlns='http://www.w3.org/2000/svg' style='font-family:JetBrains Mono,monospace;font-size:10px;'><line x1='45' y1='115' x2='305' y2='115' stroke='var(--ink)' stroke-width='1.4'/><line x1='45' y1='170' x2='45' y2='16' stroke='var(--ink)' stroke-width='1.4'/><path d='M 45 26 C 68 38, 86 95, 110 115 C 138 138, 168 148, 210 132 C 245 120, 275 117, 300 116' fill='none' stroke='var(--accent)' stroke-width='2.3'/><circle cx='110' cy='115' r='3.5' fill='var(--ink)'/><text x='114' y='105' fill='var(--ink)' font-size='9.5'>Node</text><text x='276' y='132' fill='var(--muted)'>r (nm)</text><text x='10' y='18' fill='var(--muted)'>ψ(r)</text><text x='30' y='119' fill='var(--ink)'>0</text></svg>",
    options: [
      "1s orbital",
      "2s orbital",
      "2p orbital",
      "3s orbital"
    ],
    answer: 1,
    explanation: "An s-orbital has a non-zero maximum amplitude at the nucleus (r = 0), unlike p or d orbitals which start at ψ(0) = 0. Crossing the r-axis exactly once indicates 1 radial node: n − l − 1 = 1 with l = 0 gives n = 2, i.e., the 2s orbital."
  },
  {
    id: "C2-29",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: null,
    stem: "The number of radial nodes and angular nodes present in a 4d orbital are, respectively:",
    options: [
      "2 and 1",
      "1 and 2",
      "2 and 2",
      "3 and 2"
    ],
    answer: 1,
    explanation: "For a 4d orbital, n = 4 and l = 2. Radial (spherical) nodes = n − l − 1 = 4 − 2 − 1 = 1. Angular (planar/conical) nodes = l = 2. Total nodes = n − 1 = 3."
  },
  {
    id: "C2-30",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: null,
    stem: "Which of the following species has the maximum number of unpaired electrons in its ground state? (Atomic numbers: Cr = 24, Mn = 25, Fe = 26, Ni = 28)",
    options: [
      "Cr",
      "Fe³⁺",
      "Cr³⁺",
      "Ni²⁺"
    ],
    answer: 0,
    explanation: "Ground-state valence configurations: Cr = [Ar] 3d⁵ 4s¹ (6 unpaired e⁻); Fe³⁺ = [Ar] 3d⁵ (5 unpaired e⁻); Cr³⁺ = [Ar] 3d³ (3 unpaired e⁻); Ni²⁺ = [Ar] 3d⁸ (2 unpaired e⁻). Cr has the maximum (6)."
  },
  {
    id: "C2-31",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Easy",
    pyq: null,
    stem: "Which of the following sets of quantum numbers (n, l, m_l, m_s) is NOT permissible for an electron in an atom?",
    options: [
      "n = 3, l = 2, m_l = −2, m_s = +1/2",
      "n = 4, l = 0, m_l = 0, m_s = −1/2",
      "n = 3, l = 3, m_l = −3, m_s = +1/2",
      "n = 2, l = 1, m_l = +1, m_s = −1/2"
    ],
    answer: 2,
    explanation: "For any principal quantum number n, l can only take integer values from 0 to (n − 1). Hence n = 3, l = 3 is impossible (no 3f subshell exists)."
  },
  {
    id: "C2-32",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "mcq",
    difficulty: "Medium",
    pyq: null,
    stem: "The ratio of the velocity of an electron in the 2nd Bohr orbit of He⁺ ion to the velocity of an electron in the 1st Bohr orbit of the H atom is:",
    options: [
      "1 : 2",
      "1 : 1",
      "2 : 1",
      "4 : 1"
    ],
    answer: 1,
    explanation: "In Bohr's model, orbital velocity v_n ∝ Z / n. For He⁺ (Z = 2, n = 2), Z/n = 2/2 = 1. For H (Z = 1, n = 1), Z/n = 1/1 = 1. Hence their ratio is 1 : 1."
  },

  // --- STATEMENT I & II QUESTIONS ---
  {
    id: "C2-33",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "statement",
    difficulty: "Medium",
    pyq: null,
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: In a hydrogen atom, the 3s, 3p, and 3d orbitals are degenerate (have identical energy).",
      "Statement II: In a multi-electron atom, the energy of an orbital depends only on the principal quantum number n."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 2,
    explanation: "In a single-electron atom (H), energy depends solely on n, making 3s = 3p = 3d degenerate (Statement I is true). In multi-electron atoms, shielding makes orbital energy depend on both n and l (Statement II is false)."
  },
  {
    id: "C2-34",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "statement",
    difficulty: "Medium",
    pyq: null,
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: For a given metal in the photoelectric effect, the kinetic energy of ejected photoelectrons increases with the intensity of incident light of fixed frequency (ν > ν₀).",
      "Statement II: The number of photoelectrons ejected per second is proportional to the intensity (brightness) of incident light (for ν > ν₀)."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 3,
    explanation: "Maximum kinetic energy depends only on the frequency of incident light, not its intensity (Statement I is false). Intensity controls the photon flux and hence the number of emitted photoelectrons (Statement II is true)."
  },
  {
    id: "C2-35",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "statement",
    difficulty: "Medium",
    pyq: null,
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: The energy of the 2s orbital decreases with increasing atomic number: E₂s(H) > E₂s(Li) > E₂s(Na) > E₂s(K).",
      "Statement II: Within the same principal shell of a multi-electron atom, s-electrons experience greater shielding from inner electrons than p- or d-electrons."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 2,
    explanation: "Statement I is an exact NCERT trend (higher nuclear charge pulls the 2s orbital closer and lowers its energy). Statement II is false: s-orbitals penetrate closer to the nucleus and are shielded LESS than p- or d-orbitals."
  },
  {
    id: "C2-36",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "statement",
    difficulty: "Easy",
    pyq: null,
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: Bohr's atomic model successfully explained the Zeeman effect (splitting of spectral lines in a magnetic field) and the Stark effect (splitting in an electric field).",
      "Statement II: Bohr's model fails to account for the spectra of multi-electron atoms and violates Heisenberg's uncertainty principle."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 3,
    explanation: "Statement I is false: inability to explain the Zeeman effect, Stark effect, and fine doublet structure is a major limitation of Bohr's model. Statement II accurately states two core limitations."
  },
  {
    id: "C2-37",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "statement",
    difficulty: "Hard",
    pyq: null,
    stem: "Read Statement I and Statement II carefully and choose the correct option:",
    statements: [
      "Statement I: All five 3d orbitals (d_xy, d_yz, d_xz, d_x²−y², d_z²) have identical shapes and identical energies in an isolated atom.",
      "Statement II: The d_z² orbital has zero nodal planes, whereas each of the other four d orbitals possesses two nodal planes."
    ],
    options: [
      "Both Statement I and Statement II are correct.",
      "Both Statement I and Statement II are incorrect.",
      "Statement I is correct but Statement II is incorrect.",
      "Statement I is incorrect but Statement II is correct."
    ],
    answer: 3,
    explanation: "Statement I is false: although all five 3d orbitals are degenerate (equal energy), d_z² has a distinct doughnut-and-dumbbell shape different from the cloverleaf shape of the other four. Statement II is true (d_z² has two nodal cones, zero nodal planes)."
  },

  // --- ASSERTION–REASON QUESTIONS ---
  {
    id: "C2-38",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "ar",
    difficulty: "Easy",
    pyq: null,
    stem: "Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).",
    assertion: "The ground-state electronic configuration of chromium (Z = 24) is [Ar] 3d⁵ 4s¹ rather than [Ar] 3d⁴ 4s².",
    reason: "Exactly half-filled subshells gain extra stability due to symmetrical distribution of electrons and higher exchange energy.",
    options: [
      "Both (A) and (R) are true and (R) is the correct explanation of (A).",
      "Both (A) and (R) are true but (R) is NOT the correct explanation of (A).",
      "(A) is true but (R) is false.",
      "(A) is false but (R) is true."
    ],
    answer: 0,
    explanation: "Both statements match NCERT directly: the small energy gap between 3d and 4s allows shifting one electron to achieve a symmetrical 3d⁵ configuration with maximum exchange energy (10 exchanges vs 6)."
  },
  {
    id: "C2-39",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "ar",
    difficulty: "Easy",
    pyq: null,
    stem: "Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).",
    assertion: "Heisenberg's uncertainty principle rules out the existence of definite paths or trajectories of electrons in an atom.",
    reason: "It is impossible to determine simultaneously the exact position and exact momentum of a microscopic particle like an electron.",
    options: [
      "Both (A) and (R) are true and (R) is the correct explanation of (A).",
      "Both (A) and (R) are true but (R) is NOT the correct explanation of (A).",
      "(A) is true but (R) is false.",
      "(A) is false but (R) is true."
    ],
    answer: 0,
    explanation: "Defining a classical trajectory requires knowing exact position and velocity simultaneously at every instant. Because Δx · Δp ≥ h/(4π) forbids this for electrons, Bohr's well-defined orbits are replaced by probability regions (orbitals)."
  },
  {
    id: "C2-40",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "ar",
    difficulty: "Medium",
    pyq: null,
    stem: "Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).",
    assertion: "Isotopes of an element show essentially identical chemical behaviour.",
    reason: "Isotopes have the same mass number (A) but different atomic numbers (Z).",
    options: [
      "Both (A) and (R) are true and (R) is the correct explanation of (A).",
      "Both (A) and (R) are true but (R) is NOT the correct explanation of (A).",
      "(A) is true but (R) is false.",
      "(A) is false but (R) is true."
    ],
    answer: 2,
    explanation: "(A) is true because chemical properties are governed by the number of electrons (atomic number Z). (R) is false: isotopes have the SAME atomic number (Z) and DIFFERENT mass numbers (A); the reversed definition describes isobars."
  },
  {
    id: "C2-41",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "ar",
    difficulty: "Hard",
    pyq: null,
    stem: "Given below are two statements: one is labelled as Assertion (A) and the other as Reason (R).",
    assertion: "In the boundary surface diagram of a 2p_x orbital, the '+' and '−' signs placed on the two lobes represent positive and negative electric charges respectively.",
    reason: "The wave function ψ of a p-orbital changes mathematical sign across its nodal plane passing through the nucleus.",
    options: [
      "Both (A) and (R) are true and (R) is the correct explanation of (A).",
      "Both (A) and (R) are true but (R) is NOT the correct explanation of (A).",
      "(A) is true but (R) is false.",
      "(A) is false but (R) is true."
    ],
    answer: 3,
    explanation: "NCERT warns that the '+' and '−' signs in boundary surface diagrams indicate the mathematical phase (sign) of the wave function ψ, NOT electric charge (so (A) is false and (R) is true)."
  },

  // --- MATCH THE FOLLOWING QUESTIONS ---
  {
    id: "C2-42",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "match",
    difficulty: "Easy",
    pyq: null,
    stem: "Match List-I (Hydrogen Spectral Series) with List-II (Lower Energy Level n₁ and Spectral Region):",
    match: {
      col1Header: "List-I",
      col2Header: "List-II",
      col1: [
        "A. Lyman series",
        "B. Balmer series",
        "C. Paschen series",
        "D. Brackett series"
      ],
      col2: [
        "(i) n₁ = 2, Visible",
        "(ii) n₁ = 3, Infrared",
        "(iii) n₁ = 1, Ultraviolet",
        "(iv) n₁ = 4, Infrared"
      ]
    },
    options: [
      "A-(iii), B-(i), C-(ii), D-(iv)",
      "A-(iii), B-(ii), C-(i), D-(iv)",
      "A-(i), B-(iii), C-(ii), D-(iv)",
      "A-(iii), B-(i), C-(iv), D-(ii)"
    ],
    answer: 0,
    explanation: "From NCERT Table 2.3: Lyman → n₁ = 1 (UV, iii); Balmer → n₁ = 2 (Visible, i); Paschen → n₁ = 3 (IR, ii); Brackett → n₁ = 4 (IR, iv)."
  },
  {
    id: "C2-43",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "match",
    difficulty: "Easy",
    pyq: null,
    stem: "Match List-I (Discovery / Principle) with List-II (Scientist):",
    match: {
      col1Header: "List-I",
      col2Header: "List-II",
      col1: [
        "A. Charge of the electron (oil drop experiment)",
        "B. Discovery of the neutron",
        "C. Wave nature of matter (λ = h / mv)",
        "D. Exclusion principle (no two electrons share all 4 quantum numbers)"
      ],
      col2: [
        "(i) James Chadwick",
        "(ii) Louis de Broglie",
        "(iii) R.A. Millikan",
        "(iv) Wolfgang Pauli"
      ]
    },
    options: [
      "A-(iii), B-(i), C-(iv), D-(ii)",
      "A-(i), B-(iii), C-(ii), D-(iv)",
      "A-(iii), B-(i), C-(ii), D-(iv)",
      "A-(iii), B-(ii), C-(i), D-(iv)"
    ],
    answer: 2,
    explanation: "Oil drop experiment → R.A. Millikan (iii); Neutron discovery (1932) → James Chadwick (i); Matter waves → de Broglie (ii); Exclusion principle → Wolfgang Pauli (iv)."
  },
  {
    id: "C2-44",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "match",
    difficulty: "Medium",
    pyq: null,
    stem: "Match List-I (Atomic Orbital) with List-II (Number of Radial Nodes and Angular Nodes):",
    match: {
      col1Header: "List-I",
      col2Header: "List-II",
      col1: [
        "A. 3s",
        "B. 3p",
        "C. 3d",
        "D. 4p"
      ],
      col2: [
        "(i) Radial = 0, Angular = 2",
        "(ii) Radial = 2, Angular = 1",
        "(iii) Radial = 2, Angular = 0",
        "(iv) Radial = 1, Angular = 1"
      ]
    },
    options: [
      "A-(iii), B-(iv), C-(i), D-(ii)",
      "A-(iii), B-(i), C-(iv), D-(ii)",
      "A-(iv), B-(iii), C-(i), D-(ii)",
      "A-(iii), B-(iv), C-(ii), D-(i)"
    ],
    answer: 0,
    explanation: "Using Radial = n − l − 1 and Angular = l: 3s → (2, 0) (iii); 3p → (1, 1) (iv); 3d → (0, 2) (i); 4p → (2, 1) (ii)."
  },
  {
    id: "C2-45",
    subject: "Chemistry",
    chapterCode: "C2",
    chapter: "Structure of Atom",
    format: "match",
    difficulty: "Medium",
    pyq: null,
    stem: "Match List-I (Subshell / Formula) with List-II (Maximum Electron Capacity or Orbital Count):",
    match: {
      col1Header: "List-I",
      col2Header: "List-II",
      col1: [
        "A. Number of orbitals in principal shell n",
        "B. Maximum electrons in principal shell n",
        "C. Number of orbitals in subshell with azimuthal number l",
        "D. Maximum electrons in subshell with azimuthal number l"
      ],
      col2: [
        "(i) 2(2l + 1)",
        "(ii) n²",
        "(iii) 2l + 1",
        "(iv) 2n²"
      ]
    },
    options: [
      "A-(ii), B-(iv), C-(i), D-(iii)",
      "A-(iv), B-(ii), C-(iii), D-(i)",
      "A-(ii), B-(iv), C-(iii), D-(i)",
      "A-(ii), B-(iii), C-(iv), D-(i)"
    ],
    answer: 2,
    explanation: "Principal shell n contains n² orbitals (ii) and holds 2n² electrons (iv). Subshell l contains (2l + 1) orbitals (iii) and holds 2(2l + 1) electrons (i)."
  }
);
