/* ==========================================================================
   ENGLISH LEARNING - LESSONS & GRAMMAR MATRIX DATA
   ========================================================================== */

const LESSONS_DATA = [
  {
    day: 1,
    title: "Day 1: Present Simple Tense & Basic Framing",
    
    // STEP 1: LECTURE ACCORDION MODULES
    accordionModules: [
      {
        title: "1. What is Present Simple Tense?",
        content: `
          <p>The <strong>Present Simple Tense</strong> is used to describe habits, daily routines, scientific facts, or general truths.</p>
          <div class="formula-card">
            Formula: Subject + Base Verb (+ s/es for He/She/It) + Object
          </div>
        `
      },
      {
        title: "2. Rules for Third-Person Singular (He / She / It)",
        content: `
          <p>When the subject is <strong>He, She, or It</strong>, add <em>-s</em> or <em>-es</em> to the main verb.</p>
          <ul>
            <li><strong>I / You / We / They:</strong> <em>"They read books every day."</em></li>
            <li><strong>He / She / It:</strong> <em>"He reads books daily."</em></li>
          </ul>
        `
      },
      {
        title: "3. Common Structural Mistakes",
        content: `
          <p>Avoid missing the singular article <em>'a'</em> or <em>'an'</em> when referring to single countable nouns (e.g., say <em>"She is a student"</em>, not <em>"She is student"</em>).</p>
        `
      }
    ],

    // STEP 2: WORD ORDER (FRESH SENTENCE FOR PRACTICE)
    wordOrder: {
      targetSentence: "They play football in the evening",
      scrambledWords: ["in", "They", "football", "evening", "play", "the"]
    },

    // STEP 3: VOICE TARGET
    voiceTarget: "He reads books daily.",

    // STEP 4: CORRECT SPELLING CHALLENGE (5 QUESTIONS)
    spellingQuestions: [
      {
        id: "s1",
        promptWord: "Find the correct spelling for 'Grammar':",
        options: ["Grammer", "Grammar", "Grammerr", "Graamar"],
        correct: 1
      },
      {
        id: "s2",
        promptWord: "Find the correct spelling for 'Receive':",
        options: ["Recieve", "Receeve", "Receive", "Recive"],
        correct: 2
      },
      {
        id: "s3",
        promptWord: "Find the correct spelling for 'Separate':",
        options: ["Seperate", "Separate", "Seperait", "Seprat"],
        correct: 1
      },
      {
        id: "s4",
        promptWord: "Find the correct spelling for 'Definitely':",
        options: ["Definitely", "Definatly", "Definitly", "Definately"],
        correct: 0
      },
      {
        id: "s5",
        promptWord: "Find the correct spelling for 'Necessary':",
        options: ["Neccessary", "Necesary", "Necessary", "Nessasary"],
        correct: 2
      }
    ],

    // STEP 5: INTERACTIVE QUIZ
    quiz: [
      {
        id: "q1",
        question: "Select the grammatically correct sentence:",
        options: [
          "She read books every morning.",
          "She reads books every morning.",
          "She reading books every morning.",
          "She is read books every morning."
        ],
        correct: 1
      },
      {
        id: "q2",
        question: "Which sentence correctly uses the negative present simple form?",
        options: [
          "He do not like coffee.",
          "He does not likes coffee.",
          "He does not like coffee.",
          "He not like coffee."
        ],
        correct: 2
      },
      {
        id: "q3",
        question: "Choose the correct article placement:",
        options: [
          "He is an honest researcher.",
          "He is a honest researcher.",
          "He honest researcher is.",
          "He is honest researcher."
        ],
        correct: 0
      },
      {
        id: "q4",
        question: "Complete the sentence: 'Water ___ at 100 degrees Celsius.'",
        options: ["boil", "boils", "boiling", "is boil"],
        correct: 1
      }
    ],

    // EXTRA 5 MARKS CONCEPTUAL TEST
    conceptualTest: [
      {
        q: "Why do we add '-es' to 'watch' (watches) instead of just '-s'?",
        options: [
          "Because 'watch' ends with a 'ch' sound requiring an extra syllable.",
          "Because it is a past tense word.",
          "Because 'watch' is a noun only.",
          "There is no rule, it is random."
        ],
        correct: 0
      },
      {
        q: "In 'The sun rises in the east', what type of truth does the present simple show?",
        options: [
          "A temporary action happening right now.",
          "A universal / scientific general fact.",
          "A future planned arrangement.",
          "A past completed action."
        ],
        correct: 1
      },
      {
        q: "Identify the incorrect usage in daily routines:",
        options: [
          "I wake up at 7 AM.",
          "He washes his car on Sundays.",
          "She go to school every day.",
          "We eat lunch together."
        ],
        correct: 2
      },
      {
        q: "What is the auxiliary verb used for forming questions in Present Simple for 'You'?",
        options: ["Does", "Do", "Is", "Are"],
        correct: 1
      },
      {
        q: "Which option represents habit and frequency?",
        options: [
          "I am drinking water right now.",
          "I usually drink tea in the morning.",
          "I drank milk yesterday.",
          "I will drink juice tomorrow."
        ],
        correct: 1
      }
    ]
  }
];

/* ==========================================================================
   DASHBOARD ACCORDION GRAMMAR RULES (EXPANDABLE LIKE LEARN TAB)
   ========================================================================== */
const DASHBOARD_GRAMMAR_MODULES = [
  {
    title: "1. Verbs & Tenses Rules Matrix",
    content: `
      <p>Verbs show actions or states. Tenses show when those actions happen.</p>
      <table class="rules-table margin-top-12">
        <thead>
          <tr>
            <th>Tense Type</th>
            <th>Formula</th>
            <th>Example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Present Simple</strong></td>
            <td>Sub + Verb(s/es) + Obj</td>
            <td>She writes letters.</td>
          </tr>
          <tr>
            <td><strong>Past Simple</strong></td>
            <td>Sub + Verb(v2) + Obj</td>
            <td>She wrote a letter.</td>
          </tr>
          <tr>
            <td><strong>Future Simple</strong></td>
            <td>Sub + Will + Verb(v1) + Obj</td>
            <td>She will write a letter.</td>
          </tr>
        </tbody>
      </table>
    `
  },
  {
    title: "2. Nouns, Pronouns & Adjectives",
    content: `
      <ul>
        <li><strong>Nouns (Naming words):</strong> Apple, City, Intelligence.</li>
        <li><strong>Pronouns (Replaces Nouns):</strong> He, She, It, They, We, I, You.</li>
        <li><strong>Adjectives (Describes Nouns):</strong> Beautiful girl, Fast car, Brilliant mind.</li>
      </ul>
    `
  },
  {
    title: "3. Auxiliary & Modal Verbs (Can, Could, Should, Must)",
    content: `
      <p>Modals modify the main verb to indicate ability, advice, or obligation:</p>
      <ul>
        <li><strong>Can / Could:</strong> Shows ability (e.g., <em>"I can speak English."</em>)</li>
        <li><strong>Should:</strong> Gives advice (e.g., <em>"You should practice daily."</em>)</li>
        <li><strong>Must:</strong> Shows strict requirement (e.g., <em>"We must follow safety rules."</em>)</li>
      </ul>
    `
  }
];