import { useState, useEffect, useCallback } from "react";

const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400&family=JetBrains+Mono:wght@400;500&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    body{font-family:'Crimson Pro',serif;}
    ::-webkit-scrollbar{width:6px;}
    ::-webkit-scrollbar-track{background:#080d1a;}
    ::-webkit-scrollbar-thumb{background:#c9973a55;border-radius:3px;}
    ::-webkit-scrollbar-thumb:hover{background:#c9973a;}
    @keyframes fadeIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
    @keyframes slideIn{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
    @keyframes checkPop{0%{transform:scale(0)}70%{transform:scale(1.2)}100%{transform:scale(1)}}
    @keyframes wrongShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
    @keyframes glow{0%,100%{box-shadow:0 0 8px #c9973a44}50%{box-shadow:0 0 22px #c9973a99}}
    .fade-in{animation:fadeIn .45s ease forwards;}
    .slide-in{animation:slideIn .35s ease forwards;}
    .correct-anim{animation:checkPop .4s ease forwards;}
    .wrong-anim{animation:wrongShake .4s ease forwards;}
    .pulse{animation:pulse 2s infinite;}
    .glow{animation:glow 2.5s infinite;}
  `}</style>
);

const C = {
  bg:"#080d1a", bgCard:"#0e1628", bgHover:"#141d35", bgDeep:"#060b14",
  border:"#1e2d50", borderGold:"#c9973a44",
  navy:"#0d1b2a", blue:"#1b4f8a", midBlue:"#2e6db4",
  gold:"#c9973a", goldLight:"#e8b85a", goldDim:"#c9973a55",
  cream:"#f0ebe0", white:"#ffffff",
  grey:"#8899aa", greyDark:"#445566",
  success:"#2ecc71", error:"#e74c3c", warning:"#f39c12", info:"#3498db",
};

const GRADE_COLORS = ["#2E6DB4","#1a7a4a","#7B3FA0","#c0392b","#d68910","#1565C0","#37474f","#6a1b9a"];

// ─── ELABORATE CURRICULUM ────────────────────────────────────────────────────

const CURRICULUM = [
{
  grade:1, title:"Foundation",
  subtitle:"Reading, Rhythm & Basic Notation",
  lessons:[
  {
    id:"g1l1", title:"Note Values & Rests", icon:"♩",
    content:[
      {type:"intro", text:"Music is organised sound in time. Before you can read or sing a single piece, you need to understand how long each note lasts. Note values are the foundation of rhythm — and rhythm is what makes music move. Even the most beautiful melody is meaningless without a clear rhythmic framework."},
      {type:"section", title:"The Note Value Hierarchy"},
      {type:"body", text:"Note values are built on a simple mathematical system: each note is worth exactly half the value of the note above it. Starting from the longest note (semibreve), every subsequent note is half its duration. This gives us a neat, logical tree:"},
      {type:"hierarchy", items:[
        {label:"Semibreve (Whole Note)", value:"4 beats", sub:"The longest common note value"},
        {label:"Minim (Half Note)", value:"2 beats", sub:"Half of a semibreve — 2 per semibreve"},
        {label:"Crotchet (Quarter Note)", value:"1 beat", sub:"Half of a minim — 4 per semibreve"},
        {label:"Quaver (Eighth Note)", value:"½ beat", sub:"Half of a crotchet — 8 per semibreve"},
        {label:"Semiquaver (Sixteenth Note)", value:"¼ beat", sub:"Half of a quaver — 16 per semibreve"},
        {label:"Demisemiquaver (32nd Note)", value:"⅛ beat", sub:"Half of a semiquaver — 32 per semibreve"},
      ]},
      {type:"table", headers:["UK Name","US Name","Beats (4/4)","Visual Look","Rest Symbol Look"],
        rows:[
          ["Semibreve","Whole Note","4","Open oval, no stem","Thick rectangle hanging below 3rd line"],
          ["Minim","Half Note","2","Open oval + stem","Hat shape sitting on 3rd line"],
          ["Crotchet","Quarter Note","1","Filled oval + stem","Reversed 'c' with a tail"],
          ["Quaver","Eighth Note","½","Filled oval + stem + 1 flag","Single-flag zigzag"],
          ["Semiquaver","Sixteenth Note","¼","Filled oval + stem + 2 flags","Double-flag zigzag"],
          ["Demisemiquaver","Thirty-second Note","⅛","Filled oval + stem + 3 flags","Triple-flag zigzag"],
      ]},
      {type:"rule", title:"The Dot Rule — A Critical Concept", text:"A dot placed immediately after a note (or rest) increases its value by exactly half. This is not optional decoration — it fundamentally changes the rhythm.\n\n• Dotted semibreve = 4 + 2 = 6 beats\n• Dotted minim = 2 + 1 = 3 beats ← very common in 3/4 waltzes\n• Dotted crotchet = 1 + ½ = 1½ beats ← creates the characteristic lilt of 6/8\n• Dotted quaver = ½ + ¼ = ¾ beat ← used for snappy rhythmic figures\n\nA DOUBLE DOT adds half of the dot's value too:\nDouble-dotted minim = 2 + 1 + ½ = 3½ beats"},
      {type:"rule", title:"Ties vs. Dots", text:"A TIE is a curved line connecting two notes of the SAME PITCH. The notes are played/sung as one continuous sound equal to their combined value. It is NOT the same as a dot — a tie is used when the combined value crosses a bar line, or when a dotted note is not convenient to write.\n\nExample: A minim tied to a crotchet = 3 beats, just like a dotted minim. But the tie lets you write this rhythm across a bar line."},
      {type:"didyouknow", text:"The word 'crotchet' comes from the French 'crochet' meaning 'little hook' — referring to the stem of the note. 'Minim' comes from the Latin 'minima' (smallest), because in medieval notation it WAS the shortest note. Our notation has evolved enormously!"},
      {type:"vocal", text:"As a singer, note values directly control how long you sustain a vowel sound. A semibreve on 'love' means you hold that open vowel for a full 4 beats — requiring excellent breath management. Short notes (quavers, semiquavers) demand crisp consonants and precise rhythmic placement. Practise by clapping rhythms before adding pitch: this trains your internal metronome independently of pitch production."},
      {type:"exercise", title:"Rhythm Exercise", text:"Clap these rhythms and count aloud:\n1. ♩ ♩ ♩ ♩ (four crotchets) — say: 1 2 3 4\n2. ♩ ♩ 𝅗𝅥 (two crotchets + minim) — say: 1 2 3–4\n3. ♪♪ ♪♪ ♩ ♩ (four quavers + two crotchets) — say: 1-and 2-and 3 4\n4. 𝅝 𝅝 𝅝 𝅝 𝅝 𝅝 𝅝 𝅝 (eight quavers) — say: 1-e-and-a 2-e-and-a"},
    ],
    quiz:[
      {q:"How many crotchets (quarter notes) equal one semibreve (whole note)?",opts:["2","3","4","8"],ans:2},
      {q:"What does a dot after a note do to its value?",opts:["Doubles it","Halves it","Adds half its value","Adds one beat"],ans:2},
      {q:"A dotted minim lasts for how many beats in 4/4?",opts:["2","2½","3","3½"],ans:2},
      {q:"How many quavers (eighth notes) fit into one minim (half note)?",opts:["2","3","4","8"],ans:2},
      {q:"A TIE connects two notes of:",opts:["Different pitches to be slurred","The same pitch — held as one","Different lengths — the longer is held","Any pitch — they are played separately"],ans:1},
      {q:"A demisemiquaver (32nd note) is worth how many beats in 4/4?",opts:["¼","⅛","½","1/16"],ans:1},
      {q:"Which note value has TWO flags on its stem?",opts:["Quaver","Semiquaver","Demisemiquaver","Minim"],ans:1},
      {q:"A double-dotted crotchet equals how many beats?",opts:["1½","1¾","2","2¼"],ans:1},
    ]
  },
  {
    id:"g1l2", title:"Time Signatures", icon:"𝄴",
    content:[
      {type:"intro", text:"Time signatures are the mathematical heartbeat of music. They appear at the very start of a piece (and again whenever the metre changes) and tell you two crucial things: how many beats are in each bar, and what type of note gets one beat. Misreading a time signature is one of the most common mistakes in music — getting it right is fundamental."},
      {type:"section", title:"Reading the Time Signature"},
      {type:"body", text:"A time signature looks like a fraction but it is NOT one. It is two separate pieces of information stacked vertically:\n\n• TOP NUMBER = how many beats in each bar\n• BOTTOM NUMBER = the type of note that counts as one beat (4 = crotchet, 2 = minim, 8 = quaver)\n\nSo 3/4 means: 3 beats per bar, each beat is a crotchet. And 6/8 means: 6 beats per bar, each beat is a quaver."},
      {type:"table", headers:["Time Sig.","Beats/Bar","Beat Note","Beat Type","Character","Vocal/Musical Feel"],
        rows:[
          ["2/4","2","Crotchet","Simple duple","March-like, military","Soldiers marching; strong-weak pattern"],
          ["3/4","3","Crotchet","Simple triple","Waltz, lyrical","Spinning waltz; STRONG-weak-weak"],
          ["4/4","4","Crotchet","Simple quadruple","Most common","Hymns, pop; STRONG-weak-MED-weak"],
          ["2/2 (cut C)","2","Minim","Simple duple","Fast, broad","March at half speed; counted in 2"],
          ["3/2","3","Minim","Simple triple","Stately, Renaissance","Slow triple; used in Renaissance choral music"],
          ["3/8","3","Quaver","Simple triple","Quick, light","Faster waltz feel; delicate"],
      ]},
      {type:"rule", title:"Common Time (C) and Cut Time (𝄵)", text:"COMMON TIME (C) is simply a shorthand symbol for 4/4. You will see it constantly in choral music, hymns, and standard pop/classical repertoire.\n\nCUT TIME (𝄵) — also called alla breve — is shorthand for 2/2. The music is still written with crotchets and quavers, but you COUNT in 2, with each minim getting one beat. This makes fast music feel lighter and easier to conduct. In Baroque and Renaissance sacred music, cut time is extremely common."},
      {type:"didyouknow", text:"The word 'bar' (UK) or 'measure' (US) refers to the space between two bar lines. The bar line itself is just the vertical line dividing the music. A double bar line marks the end of a section; a final bar line (thin-thick) marks the very end of the piece."},
      {type:"rule", title:"Stress Patterns in Different Metres", text:"Every time signature has a natural stress pattern that gives the music its feel:\n\n2/4: STRONG – weak\n3/4: STRONG – weak – weak\n4/4: STRONG – weak – medium – weak\n3/8: STRONG – weak – weak (but faster)\n\nAs a vocalist, your breath and emphasis should always align with these natural stresses — unless you deliberately create syncopation by accenting against the beat."},
      {type:"vocal", text:"Before singing any piece, tap the pulse on your knee for at least one full bar before you begin. This physical grounding of the pulse in your body — not just your mind — dramatically improves rhythmic accuracy. Conductors give a 'free bar' (preparatory beat) before an ensemble begins for exactly this reason. Notice how a 3/4 waltz makes you want to sway; a 4/4 march makes you want to step. Your body should always feel the metre, not just count it."},
      {type:"exercise", title:"Metre Recognition", text:"Listen to or hum these well-known melodies and identify their time signatures:\n• 'Happy Birthday' → 3/4 (waltz feel, 3 beats per bar)\n• 'We Will Rock You' → 4/4 (4 strong beats)\n• 'The Can-Can' → 2/4 (march-like, 2 beats per bar)\n• 'My Favourite Things' (Sound of Music) → 3/4\n• 'Yesterday' (Beatles) → 4/4 (with 3/4 bars — mixed metre!)"},
    ],
    quiz:[
      {q:"What does the TOP number in a time signature tell you?",opts:["The type of note that gets one beat","The number of beats per bar","The tempo of the piece","The dynamic level"],ans:1},
      {q:"In the time signature 3/4, what does the '4' on the bottom mean?",opts:["There are 4 sections","The crotchet (quarter note) gets one beat","Play 4 times as fast","4 notes per bar"],ans:1},
      {q:"The symbol 'C' in music notation stands for:",opts:["3/4 time","2/2 time","4/4 time","6/8 time"],ans:2},
      {q:"Cut time (𝄵) means you count in:",opts:["4, with crotchet beat","2, with minim beat","3, with crotchet beat","6, with quaver beat"],ans:1},
      {q:"In 4/4 time, which beat receives the STRONGEST natural stress?",opts:["Beat 2","Beat 3","Beat 4","Beat 1"],ans:3},
      {q:"How many crotchet beats are in ONE bar of 3/4?",opts:["2","3","4","6"],ans:1},
      {q:"A bar in 2/4 time contains which of the following?",opts:["4 crotchets","1 semibreve","2 crotchets","3 minims"],ans:2},
      {q:"The stress pattern STRONG–weak–weak belongs to which time signature?",opts:["2/4","4/4","3/4","6/8"],ans:2},
    ]
  },
  {
    id:"g1l3", title:"The Treble Clef & Note Names", icon:"𝄞",
    content:[
      {type:"intro", text:"The treble clef is the most widely used clef in Western music. It is essential for vocalists — sopranos, mezzo-sopranos, altos, and tenors all read primarily in the treble clef. Understanding it deeply, not just as a memorised list but as a logical system, will make you a confident sight-reader."},
      {type:"section", title:"What is a Clef?"},
      {type:"body", text:"A clef (from the French word for 'key') is placed at the beginning of every line of music to establish the pitch of the lines and spaces on the staff. Without a clef, the five lines of the staff are meaningless — you would not know what pitch any line represents. The treble clef is also called the G clef because its spiral wraps around the SECOND LINE of the staff, fixing that line as G4 (the G above middle C)."},
      {type:"table", headers:["Position on Staff","Note Names (bottom→top)","Mnemonic","Pitch Range"],
        rows:[
          ["5 Lines (bottom to top)","E  –  G  –  B  –  D  –  F","Every Good Boy Deserves Fruit","E4 to F5"],
          ["4 Spaces (bottom to top)","F  –  A  –  C  –  E","FACE (spells a word)","F4 to E5"],
          ["1st ledger line below","Middle C","C4 — centre of the piano keyboard","C4"],
          ["Space below staff","B","Below the bottom line","B3"],
          ["1st ledger line above","A","Just above the top line","A5"],
          ["2nd ledger line above","C","Two above the top line","C6"],
      ]},
      {type:"rule", title:"Middle C — The Universal Reference", text:"Middle C (C4) is the single most important reference pitch in all of Western music. On the piano keyboard it sits exactly in the middle. In notation:\n• It is on the FIRST LEDGER LINE BELOW the treble clef\n• It is on the FIRST LEDGER LINE ABOVE the bass clef\n• It is on the MIDDLE LINE of the alto clef (viola)\n\nFor singers, C4 is roughly the centre of the human vocal range and serves as the 'bridge' between voices. Soprano C5 (high C) is an octave above Middle C; Bass C3 is an octave below."},
      {type:"rule", title:"Ledger Lines", text:"Ledger lines are short extra lines added above or below the staff when notes fall outside the five-line range. They follow the same pattern as the staff lines — alternating lines and spaces:\n\nAbove the treble clef: A5 (space), B5 (line), C6 (ledger), D6 (space), E6 (ledger)...\nBelow the treble clef: D4 (space), C4 (ledger), B3 (space), A3 (ledger)...\n\nCount carefully — ledger lines are the most commonly misread feature of notation."},
      {type:"didyouknow", text:"The treble clef symbol evolved from the letter G in medieval manuscripts. Scribes would write a decorative G on the staff to mark the G line, and over centuries this letter became increasingly stylised until it became the flowing clef symbol we recognise today. Look closely — you can still see the G shape!"},
      {type:"vocal", text:"Soprano vocal range typically runs from C4 (middle C) to G5 or even C6 for coloratura sopranos. Mezzo-sopranos sing roughly A3–F5, and altos G3–D5. This means all female voices live primarily within the treble clef. Tenors read treble clef written an octave above their sounding pitch (their music sounds an octave lower than written). Understanding your range within the clef helps you identify at a glance whether a passage lies in your comfortable middle register or challenges your extremes."},
      {type:"exercise", title:"Note Reading Drill", text:"Name these notes quickly (no counting one-by-one!):\n1. Top line of treble clef → F5\n2. Bottom line → E4\n3. Third space → C5\n4. Second line → G4\n5. First ledger line below → C4 (Middle C)\n6. Fourth line → D5\n7. Second space → A4\n8. First space → F4\n\nAim to name each in under 2 seconds. If you hesitate, use your mnemonic then practise that note specifically."},
    ],
    quiz:[
      {q:"The treble clef is also known as the:",opts:["F clef","C clef","G clef","B clef"],ans:2},
      {q:"Which LINE of the staff does the treble clef wrap around?",opts:["1st line (E)","2nd line (G)","3rd line (B)","4th line (D)"],ans:1},
      {q:"The SPACE notes of the treble clef from bottom to top spell:",opts:["EGBDF","FACE","GBDFA","ACEG"],ans:1},
      {q:"Where exactly does Middle C (C4) appear in the treble clef?",opts:["In the first space","On the first line","On the first ledger line below the staff","In the space below the staff"],ans:2},
      {q:"What is the note on the FOURTH LINE of the treble clef?",opts:["C","B","D","E"],ans:2},
      {q:"Which mnemonic helps remember the LINE notes of the treble clef?",opts:["All Cows Eat Grass","FACE","Every Good Boy Deserves Fruit","Good Boys Deserve Fine Apples"],ans:2},
      {q:"Middle C is the same absolute pitch on both the treble and bass clef: TRUE or FALSE?",opts:["True — it is C4 (same pitch) in both clefs","False — they are different notes"],ans:0},
      {q:"The first ledger line ABOVE the treble clef staff is:",opts:["G5","A5","B5","C6"],ans:1},
    ]
  },
  {
    id:"g1l4", title:"Major Scales & Key Signatures", icon:"🎼",
    content:[
      {type:"intro", text:"A scale is an ordered sequence of notes following a specific pattern of intervals. The major scale is the most fundamental scale in Western tonal music — almost every piece you sing or hear is based on its principles. Understanding major scales is the gateway to understanding keys, chords, and harmony."},
      {type:"section", title:"The Major Scale Pattern"},
      {type:"body", text:"Every major scale follows an identical pattern of whole tones (T = 2 semitones) and semitones (S = 1 semitone). This pattern is the DNA of major scales — it never changes regardless of the starting note:\n\nT – T – S – T – T – T – S\n\nThis creates 8 notes (the 8th being the same letter as the 1st, one octave higher). The 'home' note — the first note — is called the TONIC. Everything in the piece gravitates back towards it."},
      {type:"table", headers:["Scale","Key Signature","Accidentals","Scale Notes","Solfège"],
        rows:[
          ["C major","None (no sharps/flats)","—","C D E F G A B C","Do Re Mi Fa Sol La Ti Do"],
          ["G major","1 sharp","F#","G A B C D E F# G","Do Re Mi Fa Sol La Ti Do"],
          ["D major","2 sharps","F#, C#","D E F# G A B C# D","Do Re Mi Fa Sol La Ti Do"],
          ["A major","3 sharps","F#, C#, G#","A B C# D E F# G# A","Do Re Mi Fa Sol La Ti Do"],
          ["F major","1 flat","Bb","F G A Bb C D E F","Do Re Mi Fa Sol La Ti Do"],
          ["Bb major","2 flats","Bb, Eb","Bb C D Eb F G A Bb","Do Re Mi Fa Sol La Ti Do"],
      ]},
      {type:"rule", title:"Why Key Signatures Exist", text:"Rather than writing a sharp or flat before every individual note that needs altering, we place ALL the necessary sharps or flats at the beginning of each line in the KEY SIGNATURE. This applies to every occurrence of those notes throughout the piece (unless cancelled by an accidental or natural sign).\n\nOrder of sharps added: F C G D A E B\n(Remember: 'Father Charles Goes Down And Ends Battle')\n\nOrder of flats added: B E A D G C F\n(Remember: 'Battle Ends And Down Goes Charles Father' — the reverse!)"},
      {type:"rule", title:"Naming the Scale Degrees", text:"Each note in a scale has a technical name based on its position (degree):\n\n1st = Tonic (home note)\n2nd = Supertonic\n3rd = Mediant (middle)\n4th = Subdominant\n5th = Dominant (second most important)\n6th = Submediant\n7th = Leading Tone (pulls strongly back to tonic)\n8th = Octave / Tonic (home again)\n\nThe 5th (dominant) and 7th (leading tone) are especially important harmonically."},
      {type:"didyouknow", text:"The solfège system (Do Re Mi Fa Sol La Ti Do) was invented by the medieval monk Guido d'Arezzo around 1000 AD. He derived the syllables from the first syllables of each line in the Latin hymn 'Ut queant laxis' — Ut Re Mi Fa Sol La. 'Ut' was later changed to 'Do' (easier to sing) and 'Ti' was added for the 7th degree."},
      {type:"vocal", text:"Singing scales is the most universal vocal warm-up. Every professional singer runs through major scales daily to warm the voice, practise intonation, and extend range. When you sing a scale in solfège, you're training your ear to hear the relationship between each note and the tonic — this is the foundation of sight-reading. Notice how 'Ti' (the 7th degree) always wants to resolve up to 'Do' — this tension and resolution is the engine of tonal music."},
      {type:"exercise", title:"Scale Building Practice", text:"Build these scales from scratch using the T-T-S-T-T-T-S pattern:\n1. Start on E — what are all the notes? (E F# G# A B C# D# E)\n2. Start on F — what needs to be flattened? (Bb)\n3. Start on Bb — what two notes need flattening? (Bb, Eb)\n\nVerify each by checking that the pattern of tones and semitones is correct. Remember: semitones occur at steps 3→4 and 7→8."},
    ],
    quiz:[
      {q:"What is the pattern of tones (T) and semitones (S) in a major scale?",opts:["T S T T T S T","T T S T T T S","S T T T S T T","T T S T T S T"],ans:1},
      {q:"How many sharps are in the key of A major?",opts:["1","2","3","4"],ans:2},
      {q:"Which note is sharpened FIRST when adding sharps to key signatures?",opts:["C#","G#","F#","D#"],ans:2},
      {q:"G major has which sharp in its key signature?",opts:["C#","G#","D#","F#"],ans:3},
      {q:"The 7th degree of a major scale is called the:",opts:["Dominant","Subdominant","Leading Tone","Mediant"],ans:2},
      {q:"F major has which flat in its key signature?",opts:["Eb","Ab","Bb","Db"],ans:2},
      {q:"A major scale built on C requires how many accidentals?",opts:["0","1","2","7"],ans:0},
      {q:"Between which scale degrees does a semitone naturally occur in a major scale?",opts:["2–3 and 6–7","3–4 and 7–8","4–5 and 7–8","1–2 and 5–6"],ans:1},
    ]
  },
  {
    id:"g1l5", title:"Dynamics, Tempo & Musical Terms", icon:"𝆏",
    content:[
      {type:"intro", text:"Notes on a page tell you WHAT to play and for HOW LONG. But music requires so much more — how LOUD, how FAST, with what CHARACTER, and with what STYLE. Dynamics, tempo markings, and Italian performance directions are the vocabulary that transforms written notes into expressive music. For a vocalist, these markings are not optional suggestions — they are instructions from the composer about the emotional content of the music."},
      {type:"section", title:"Dynamic Markings"},
      {type:"table", headers:["Symbol","Italian Term","Meaning","Vocal Consideration"],
        rows:[
          ["ppp","Pianississimo","Extremely soft (barely audible)","Requires excellent breath control; risky for intonation"],
          ["pp","Pianissimo","Very soft","Supported, not breathy — use full breath pressure"],
          ["p","Piano","Soft","Warm, gentle tone; still resonant"],
          ["mp","Mezzo-piano","Moderately soft","Comfortable, speaking-voice level"],
          ["mf","Mezzo-forte","Moderately loud","Full, engaged tone; most natural singing voice"],
          ["f","Forte","Loud","Open, projected sound; watch for tension"],
          ["ff","Fortissimo","Very loud","Full power; never force or shout"],
          ["fff","Fortississimo","Extremely loud","Reserved for climactic moments only"],
          ["sfz or sfp","Sforzando / Sforzato","Suddenly forced/accented","Single note strongly accented then normal dynamic"],
          ["fz","Forzato","Forced accent","Similar to sfz; sudden emphasis"],
      ]},
      {type:"rule", title:"Dynamic Gradations — Crescendo & Diminuendo", text:"CRESCENDO (cresc. or <) means gradually getting louder. The hairpin symbol < opens outward as the sound expands.\n\nDIMINUENDO / DECRESCENDO (dim. or >) means gradually getting softer. The hairpin > closes inward.\n\nSubito piano (sub. p) means SUDDENLY soft — an abrupt drop in volume, often for dramatic effect. Subito forte (sub. f) = suddenly loud.\n\nMorendo means 'dying away' — both softer AND slower simultaneously, as if the music is fading into silence."},
      {type:"section", title:"Tempo Markings"},
      {type:"table", headers:["Italian Term","Meaning","Approx. BPM","Vocal Style"],
        rows:[
          ["Largo","Very slow, broad, stately","40–60","Deeply expressive; long phrases"],
          ["Grave","Slow and solemn, heavy","35–50","Funeral-like; very heavy affect"],
          ["Lento","Slow","52–68","Flowing slowness; lyrical"],
          ["Adagio","Slow, at ease, comfortable","66–76","The classic 'slow movement' tempo"],
          ["Andante","Walking pace, flowing","76–108","Natural, unhurried; song-like"],
          ["Andantino","Slightly faster than Andante","80–112","Light, walking; slightly quicker"],
          ["Moderato","Moderate speed","108–120","Neither fast nor slow; balanced"],
          ["Allegretto","Fairly fast, lighter than allegro","112–120","Lighter and less driven than allegro"],
          ["Allegro","Fast and lively","120–168","Energetic, bright, driven"],
          ["Vivace","Lively and fast","156–176","Sparkling, animated, joyful"],
          ["Presto","Very fast","168–200","Virtuosic speed"],
          ["Prestissimo","Extremely fast (as fast as possible)","200+","Maximum speed; rarely used"],
      ]},
      {type:"rule", title:"Tempo Modification Terms", text:"RITARDANDO (rit.) = gradually slowing down\nRALLENTANDO (rall.) = gradually broadening/slowing (slightly more leisurely than rit.)\nACCELERANDO (accel.) = gradually speeding up\nRITENUTO (riten.) = immediately slower (sudden hold-back, not gradual)\nA TEMPO = return to the original tempo after a modification\nRUBATO = flexible time — the performer 'steals' time from some notes and gives it to others for expressive effect. Very common in Romantic music and art song."},
      {type:"table", headers:["Term","Meaning"],
        rows:[
          ["Cantabile","In a singing, lyrical style"],
          ["Dolce","Sweetly, gently"],
          ["Espressivo","With expression"],
          ["Grazioso","Gracefully"],
          ["Maestoso","Majestic, stately"],
          ["Scherzando","Playfully, jokingly"],
          ["Sostenuto","Sustained"],
          ["Tranquillo","Calmly, peacefully"],
          ["Legato","Smooth and connected"],
          ["Staccato","Short and detached (dots above/below notes)"],
          ["Marcato (^)","Marked, stressed — accent each note"],
          ["Tenuto (—)","Hold the note for its full value; slight emphasis"],
      ]},
      {type:"vocal", text:"Dynamics are not just volume — they reflect emotional content. A pp passage is often intimate, vulnerable, or distant. An ff passage might be triumphant, furious, or awe-inspiring. When you see a dynamic marking, ask: 'What emotion is the composer expressing here?' Then shape your breath, tone colour, and resonance accordingly. The greatest mistake a singer makes is treating dynamics as purely mechanical volume control rather than as windows into the soul of the music."},
    ],
    quiz:[
      {q:"What does 'forte' (f) mean?",opts:["Soft","Moderately loud","Loud","Very loud"],ans:2},
      {q:"The symbol < (hairpin opening to the right) means:",opts:["Diminuendo — get softer","Crescendo — get louder","Staccato — short notes","Sforzando — sudden accent"],ans:1},
      {q:"What does 'Andante' mean?",opts:["Very slow and broad","Walking pace","Fast and lively","Moderate speed"],ans:1},
      {q:"'A tempo' means:",opts:["Faster than before","Slower than before","Return to the original tempo","Play freely"],ans:2},
      {q:"Which dynamic marking means 'SUDDENLY soft'?",opts:["pp","Morendo","Subito piano","Diminuendo"],ans:2},
      {q:"'Cantabile' instructs the performer to play:",opts:["Very loudly","In a singing, lyrical style","With detached notes","Playfully"],ans:1},
      {q:"Ritardando (rit.) means:",opts:["Gradually getting faster","Suddenly stopping","Gradually getting slower","Play in strict time"],ans:2},
      {q:"Which Italian term means 'dying away' (both softer AND slower)?",opts:["Diminuendo","Rallentando","Morendo","Decrescendo"],ans:2},
    ]
  },
]},

{
  grade:2, title:"Building Blocks",
  subtitle:"Bass Clef, Dotted Notes & Intervals",
  lessons:[
  {
    id:"g2l1", title:"The Bass Clef", icon:"𝄢",
    content:[
      {type:"intro", text:"The bass clef is the second most important clef in Western music. Also called the F clef, it is used for lower-pitched instruments — piano left hand, cello, bass guitar, bassoon, and the lower vocal ranges: bass, baritone, and sometimes contralto. Understanding it is essential for reading piano accompaniment parts, analysing full scores, and for singers who perform music with bass-clef written vocal lines."},
      {type:"rule", title:"Identifying the Bass Clef", text:"The bass clef symbol looks like a backwards 'C' with two dots. The symbol is an evolved letter 'F', and it places F (specifically F3 — the F below middle C) on the FOURTH LINE of the staff. The two dots sit on either side of this fourth line.\n\nTo recognise: the two dots of the bass clef 'straddle' the F line — one dot above, one below."},
      {type:"table", headers:["Position on Staff","Note Names (bottom→top)","Mnemonic","Approx. Pitch Range"],
        rows:[
          ["5 Lines (bottom to top)","G  –  B  –  D  –  F  –  A","Good Boys Deserve Fine Apples","G2 to A3"],
          ["4 Spaces (bottom to top)","A  –  C  –  E  –  G","All Cows Eat Grass","A2 to G3"],
          ["1st ledger line above staff","Middle C (C4)","The same C4 as treble clef","C4"],
          ["Space above top line","B","B3","B3"],
          ["1st ledger line below","F","F2","F2"],
          ["2nd ledger line below","D","D2","D2"],
      ]},
      {type:"rule", title:"The Grand Staff & Middle C", text:"When treble and bass clefs are combined (as in piano music), they form the GRAND STAFF — two five-line staves connected by a brace at the left side.\n\nMiddle C sits exactly in between:\n• 1st ledger line BELOW the treble clef\n• 1st ledger line ABOVE the bass clef\n\nThis makes Middle C the 'bridge note' — the same pitch seen from two perspectives. Every time you see Middle C, you can identify it instantly because it has that one short ledger line through it."},
      {type:"didyouknow", text:"The bass clef is used for bass voices in choral music, but historically many bass voice parts were written in the BARITONE CLEF (a C-clef on the 5th line) or even the TENOR CLEF (C-clef on the 4th line). Today the standard bass clef is universal for these voices. Tenors still sometimes encounter the tenor clef in orchestral and choral music, especially older editions."},
      {type:"vocal", text:"Bass and baritone singers read the bass clef exclusively. Contraltos with very low ranges may encounter it occasionally. All choral singers benefit from basic bass clef literacy — reading the full SATB score (which uses both clefs) gives you a far richer understanding of your harmonic context. When you see the chord written beneath your part, you can instantly understand whether you're singing the root, the third, or the fifth of the chord — invaluable for tuning."},
      {type:"table", headers:["Vocal Range","Approximate Range","Primary Clef","Notes"],
        rows:[
          ["Soprano","C4 – G5 (C6 for coloratura)","Treble","Above middle C; all treble"],
          ["Mezzo-soprano","A3 – F5","Treble","Some notes below middle C"],
          ["Contralto / Alto","G3 – D5","Treble","Occasionally bass clef in older scores"],
          ["Tenor","C3 – G4 (A4)","Treble (sounds 8vb)","Written in treble, sounds an octave lower"],
          ["Baritone","A2 – F4","Bass","Primarily bass clef"],
          ["Bass","E2 – C4","Bass","Low notes well below middle C"],
      ]},
      {type:"exercise", title:"Bass Clef Reading Drill", text:"Name these notes in the bass clef:\n1. Bottom line → G2\n2. Top line → A3\n3. Second space → C3\n4. Fourth line → F3 (the F that the clef marks!)\n5. First ledger line above → C4 (Middle C)\n6. Third line → D3\n7. First space → A2\n8. Top space → G3"},
    ],
    quiz:[
      {q:"The bass clef is also called the:",opts:["C clef","G clef","F clef","B clef"],ans:2},
      {q:"Which LINE of the bass clef staff does the symbol mark as F?",opts:["1st","2nd","3rd","4th"],ans:3},
      {q:"The LINE notes of the bass clef from bottom to top are:",opts:["A C E G B","F A C E G","G B D F A","E G B D F"],ans:2},
      {q:"Where does Middle C appear in the bass clef?",opts:["Bottom line","Top space","1st ledger line above the staff","1st ledger line below the staff"],ans:2},
      {q:"The SPACE notes of the bass clef from bottom to top are:",opts:["A C E G","G B D F","F A C E","B D F A"],ans:0},
      {q:"When treble and bass clef are combined for piano, this is called the:",opts:["Double staff","Full score","Grand staff","Piano staff"],ans:2},
      {q:"A tenor voice is typically written in treble clef but sounds:",opts:["At the written pitch","An octave higher than written","An octave lower than written","A 5th lower than written"],ans:2},
      {q:"The note on the 4th line of the bass clef is significant because:",opts:["It is always played loudly","It is the note the clef symbol marks — F3","It marks the transition to bass voice","It is always a sharp"],ans:1},
    ]
  },
  {
    id:"g2l2", title:"Intervals — Understanding Distance", icon:"↕",
    content:[
      {type:"intro", text:"An interval is the distance in pitch between two notes. It is one of the most important concepts in all of music theory — intervals build melodies, chords, and harmonies. For a singer, the ability to hear, identify, and produce intervals accurately is the foundation of sight-reading and ear training. Every melody you sing is a sequence of intervals."},
      {type:"rule", title:"How to Count Intervals", text:"Count intervals by including BOTH the starting note and the ending note, counting every note name (line and space) between them. NEVER start counting from zero.\n\nExample: C to G\nC(1) → D(2) → E(3) → F(4) → G(5) = a FIFTH\n\nExample: D to A\nD(1) → E(2) → F(3) → G(4) → A(5) = also a FIFTH\n\nThe NUMBER tells you the generic interval size. The QUALITY (major, minor, perfect, augmented, diminished) adds more precision."},
      {type:"table", headers:["Interval","Generic Name","Half Steps","From C","Quality","'Ear Training' Song"],
        rows:[
          ["Unison","1st","0","C–C","Perfect","Same note repeated"],
          ["2nd","Second","1–2","C–D","Major (2 st) / Minor (1 st)","Happy Birthday (1st two notes)"],
          ["3rd","Third","3–4","C–E","Major (4 st) / Minor (3 st)","Oh When The Saints (1–3)"],
          ["4th","Fourth","5","C–F","Perfect","Here Comes The Bride"],
          ["5th","Fifth","7","C–G","Perfect","Star Wars Main Theme"],
          ["6th","Sixth","8–9","C–A","Major (9 st) / Minor (8 st)","My Bonnie Lies Over The Ocean"],
          ["7th","Seventh","10–11","C–B","Major (11 st) / Minor (10 st)","Take On Me (intro)"],
          ["Octave","8th","12","C–C'","Perfect","Somewhere Over The Rainbow (1st two notes)"],
      ]},
      {type:"rule", title:"Interval Quality Rules", text:"The quality of an interval depends on the exact number of semitones:\n\n• PERFECT intervals: unison (0), 4th (5), 5th (7), octave (12)\n  → These don't have major/minor; they are 'perfect' unless altered.\n  → Widened by a semitone = AUGMENTED\n  → Narrowed by a semitone = DIMINISHED\n\n• MAJOR/MINOR intervals: 2nds, 3rds, 6ths, 7ths\n  → Narrowed from major = MINOR\n  → Widened from major = AUGMENTED\n  → Narrowed from minor = DIMINISHED\n\nFull quality spectrum:\nDiminished → Minor → Major → Augmented (for 2nd, 3rd, 6th, 7th)\nDiminished → Perfect → Augmented (for unison, 4th, 5th, octave)"},
      {type:"rule", title:"Melodic vs Harmonic Intervals", text:"MELODIC intervals are played/sung one after another (horizontal — in time). They are the intervals between consecutive notes in a melody.\n\nHARMONIC intervals are played/sung simultaneously (vertical — at the same moment). They form chords and harmony when combined.\n\nWhen analysing a melody, you look at melodic intervals. When analysing chords or counterpoint, you look at harmonic intervals."},
      {type:"didyouknow", text:"The tritone — the interval of an augmented 4th or diminished 5th (6 semitones, exactly halfway through the octave) — was historically called 'diabolus in musica' (the devil in music). Medieval theorists considered it so dissonant and unstable that it was forbidden in sacred music. Today it's central to jazz, blues, and rock — and it gives the dominant 7th chord its tension!"},
      {type:"vocal", text:"Interval training is the single most important skill for developing your sight-reading ability. Associate each interval with a melody you already know by heart — your brain will recall the sound before your intellect processes the notation. Practise singing all 8 intervals both ascending AND descending from any given starting pitch. Also practise identifying intervals in isolation — your teacher or an app can play random intervals for you to identify by ear. This is called 'interval dictation' and it is fundamental to aural training."},
    ],
    quiz:[
      {q:"What is the interval from C up to G?",opts:["4th","5th","6th","3rd"],ans:1},
      {q:"How should you count an interval?",opts:["Count only the notes between them","Start from 0 for the bottom note","Include both notes in the count","Count only lines, not spaces"],ans:2},
      {q:"A perfect 4th above D is:",opts:["G","A","F#","G#"],ans:0},
      {q:"How many semitones make up a perfect 5th?",opts:["5","6","7","8"],ans:2},
      {q:"The interval C to E is a:",opts:["Major 2nd","Minor 3rd","Major 3rd","Perfect 3rd"],ans:2},
      {q:"What is a HARMONIC interval?",opts:["Two notes played one after another","Two notes sounded simultaneously","An interval in the bass clef","An interval spanning more than an octave"],ans:1},
      {q:"The 'diabolus in musica' (devil in music) refers to which interval?",opts:["Major 7th","Perfect 4th","Tritone (augmented 4th / diminished 5th)","Minor 2nd"],ans:2},
      {q:"An interval that is larger than a perfect interval by one semitone is called:",opts:["Diminished","Minor","Augmented","Compound"],ans:2},
    ]
  },
  {
    id:"g2l3", title:"Accidentals & Chromatic Notes", icon:"♯",
    content:[
      {type:"intro", text:"Accidentals are symbols that temporarily raise or lower the pitch of a note by a semitone or tone. They appear immediately before the note they modify and are crucial for writing music in keys, for modulation, and for expressive chromatic passages. Understanding accidentals is essential for reading any music beyond the simplest beginner pieces."},
      {type:"table", headers:["Symbol","Name","Effect","Duration in Score"],
        rows:[
          ["♯ (#)","Sharp","Raises pitch by 1 semitone (half step)","Lasts for the rest of the bar"],
          ["♭ (b)","Flat","Lowers pitch by 1 semitone (half step)","Lasts for the rest of the bar"],
          ["♮","Natural","Cancels a previous sharp or flat — returns to 'white-key' pitch","Lasts for the rest of the bar"],
          ["𝄪 (x)","Double sharp","Raises pitch by 2 semitones (whole tone)","Lasts for the rest of the bar"],
          ["𝄫 (bb)","Double flat","Lowers pitch by 2 semitones (whole tone)","Lasts for the rest of the bar"],
      ]},
      {type:"rule", title:"Duration and Scope of Accidentals", text:"An accidental applies to:\n1. The specific note it modifies\n2. ALL subsequent notes of that SAME PITCH (same line or space) in the SAME BAR\n3. Notes in TIED groups that cross the bar line\n\nIt does NOT apply to:\n• Notes in the next bar (a new accidental must be written again)\n• The same letter name in a different octave (a C# on the 3rd space does NOT automatically affect C on another line or space)\n\nPractical tip: composers often add 'courtesy accidentals' (in brackets) as reminders in the next bar, especially after ties."},
      {type:"rule", title:"Enharmonic Equivalents", text:"Enharmonic notes sound IDENTICAL but are written differently. The choice between spellings depends on the harmonic context (the key and function of the note):\n\nF# = Gb | C# = Db | G# = Ab | D# = Eb | A# = Bb\nB# = C | E# = F | Cb = B | Fb = E\n\nFor example, in G major you use F# (because G major has F#). If you instead wrote Gb, you would be implying a context where that note function differently — it would look wrong in G major even though it sounds identical.\n\nRule: always spell notes according to the key you are in."},
      {type:"didyouknow", text:"The piano keyboard has 12 notes per octave — 7 white keys and 5 black keys. The black keys have two names each (e.g. F#/Gb), but on a standard piano they produce exactly the same sound. This is called 'equal temperament' — a tuning system adopted in the Baroque era. Before equal temperament, F# and Gb were actually DIFFERENT pitches on keyboard instruments!"},
      {type:"vocal", text:"For singers, accidentals are tuning challenges that require immediate mental preparation. When you see a sharp, think 'reach UP slightly'. When you see a flat, think 'settle DOWN slightly'. The critical skill is seeing the accidental BEFORE you sing the note — look ahead! The most common sight-reading error is singing a note and THEN noticing the accidental. Train your eyes to scan one note ahead of where you are singing at all times."},
      {type:"exercise", title:"Enharmonic Spelling Practice", text:"Name the enharmonic equivalent of each note:\n1. F# = ? (Gb)\n2. Bb = ? (A#)\n3. Eb = ? (D#)\n4. Ab = ? (G#)\n5. B = ? (Cb)\n6. E = ? (Fb)\n7. C = ? (B#)\n\nThen: which spelling would you use in D major? (F# and C# — the sharps in D major's key signature)"},
    ],
    quiz:[
      {q:"A sharp (#) raises a note by:",opts:["A whole tone","Two semitones","One semitone","Half a tone (quarter tone)"],ans:2},
      {q:"F# is the enharmonic equivalent of:",opts:["E#","G#","Gb","Fb"],ans:2},
      {q:"An accidental placed on a note affects:",opts:["Only that one note","All notes in the piece with that name","All notes of that pitch in the same bar","Only notes in the same octave throughout the piece"],ans:2},
      {q:"A double sharp raises a note by:",opts:["One semitone","Two semitones (a whole tone)","Three semitones","A quarter tone"],ans:1},
      {q:"What does a natural sign (♮) do?",opts:["Raises the note by a semitone","Lowers the note by a semitone","Cancels a previous sharp or flat","Holds the note for extra beats"],ans:2},
      {q:"In G major, should you write F# or Gb?",opts:["Gb — it sounds the same","F# — it matches the key's sharps","Either — they are identical","Gb — flats sound better in major keys"],ans:1},
      {q:"A 'courtesy accidental' in brackets serves what purpose?",opts:["It always overrides the key signature","It is a reminder to performers, especially after a tie","It doubles the pitch","It applies only to that single note, not the rest of the bar"],ans:1},
      {q:"How many semitones are in a whole tone?",opts:["1","2","3","4"],ans:1},
    ]
  },
]},

{
  grade:3, title:"Growing Harmony",
  subtitle:"Minor Scales, Triads & Compound Time",
  lessons:[
  {
    id:"g3l1", title:"Minor Scales — All Three Forms", icon:"♭",
    content:[
      {type:"intro", text:"Minor scales are one of the defining features of Western tonal music. While major scales have a single fixed form, minor scales exist in THREE forms — natural, harmonic, and melodic — each with distinct characteristics and specific historical reasons for existing. As a vocalist, these three forms will shape the emotional colour of virtually everything you perform."},
      {type:"rule", title:"The Relative Minor Relationship", text:"Every major key has a RELATIVE MINOR that uses exactly the same notes (same key signature) but with a different tonal centre. The relative minor begins on the 6th degree of the major scale.\n\nTo find the relative minor of any major key: go DOWN a minor 3rd (3 semitones) from the tonic, or UP a major 6th.\n\nExamples:\n• C major → A minor (A is the 6th of C major)\n• G major → E minor (E is the 6th of G major)\n• F major → D minor (D is the 6th of F major)\n• Bb major → G minor (G is the 6th of Bb major)"},
      {type:"table", headers:["Major Key","Key Sig.","Relative Minor","Minor Key Signature"],
        rows:[
          ["C major","None","A minor","None"],
          ["G major","F#","E minor","F#"],
          ["D major","F#, C#","B minor","F#, C#"],
          ["A major","F#, C#, G#","F# minor","F#, C#, G#"],
          ["F major","Bb","D minor","Bb"],
          ["Bb major","Bb, Eb","G minor","Bb, Eb"],
          ["Eb major","Bb, Eb, Ab","C minor","Bb, Eb, Ab"],
      ]},
      {type:"rule", title:"Form 1: Natural Minor Scale", text:"The natural minor scale uses ONLY the notes of its key signature — no additional alterations. It is the 'pure' relative minor, identical to the Aeolian mode.\n\nPattern: T – S – T – T – S – T – T\n(Whole, Half, Whole, Whole, Half, Whole, Whole)\n\nA natural minor: A  B  C  D  E  F  G  A\n\nSound character: Dark, modal, ancient, melancholic. Used extensively in folk music, medieval/Renaissance music, and Baroque music. The 7th degree (G in A minor) does NOT lead strongly to the tonic — there is no leading tone tension."},
      {type:"rule", title:"Form 2: Harmonic Minor Scale", text:"The harmonic minor raises the 7th degree by a semitone, creating a LEADING TONE that pulls powerfully back to the tonic. This is used for harmonisation because it gives us a major dominant chord (V major) instead of the minor dominant (v minor) found in natural minor.\n\nPattern: T – S – T – T – S – Aug2 – S\n(The Aug2 = Augmented 2nd = 3 semitones — a distinctive, 'exotic' interval)\n\nA harmonic minor: A  B  C  D  E  F  G#  A\n\nSound character: Dramatic, tense, slightly 'Eastern' or 'exotic' due to the augmented 2nd between F and G#. Dominant in Baroque and Classical harmony."},
      {type:"rule", title:"Form 3: Melodic Minor Scale", text:"The melodic minor was devised specifically to AVOID the awkward augmented 2nd interval of the harmonic minor while ascending, whilst retaining the leading-tone pull at the top.\n\nASCENDING: Raises both 6th AND 7th degrees\nDESCENDING: Reverts to natural minor (both raised degrees are lowered again)\n\nA melodic minor ascending: A  B  C  D  E  F#  G#  A\nA melodic minor descending: A  G  F  E  D  C  B  A\n\nSound character: Smooth, lyrical, singable ascending. Natural, folk-like descending. The asymmetry (different ascending and descending) is unique to this scale."},
      {type:"vocal", text:"The melodic minor was literally designed for singers — the clue is in the name. When you ascend towards the tonic, you want smooth stepwise motion (hence the raised 6th removes the aug. 2nd). When you descend from the tonic, there's less need for the leading-tone pull, so the natural minor's character returns. This is why Bach, Handel, and Mozart wrote vocal lines in melodic minor — it fits the voice's natural tendency toward smooth, stepwise motion.\n\nPractise all three forms of A, D, and E minor in solfège. Notice how the emotional quality shifts with each form."},
      {type:"table", headers:["Form","Ascending","Descending","Main Use"],
        rows:[
          ["Natural minor","T S T T S T T","Same as ascending","Folk, modal, ancient flavour"],
          ["Harmonic minor","T S T T S Aug2 S","Same as ascending","Harmonisation, dominant V chord, Baroque/Classical"],
          ["Melodic minor","T S T T T T S","T T S T T S T (= natural)","Vocal lines, smooth melodic writing"],
      ]},
    ],
    quiz:[
      {q:"What is the relative minor of C major?",opts:["C minor","F minor","A minor","E minor"],ans:2},
      {q:"Which form of minor scale raises ONLY the 7th degree?",opts:["Natural minor","Harmonic minor","Melodic minor","Chromatic minor"],ans:1},
      {q:"The melodic minor scale ascending raises which scale degrees?",opts:["3rd and 7th","6th only","7th only","6th and 7th"],ans:3},
      {q:"What unusual interval appears in the harmonic minor scale?",opts:["Perfect 4th","Augmented 2nd","Diminished 7th","Minor 3rd"],ans:1},
      {q:"How does the melodic minor descend?",opts:["Same as ascending (both 6th and 7th raised)","Like the harmonic minor","Like the natural minor (both raised notes lowered)","Like the major scale"],ans:2},
      {q:"A natural minor scale starting on D contains which flat?",opts:["Gb","Bb","Ab","Cb"],ans:1},
      {q:"WHY was the melodic minor scale developed?",opts:["To create the dominant chord","To avoid the augmented 2nd in ascending vocal lines","To make the scale easier to transpose","To match the major scale pattern"],ans:1},
      {q:"The natural minor scale is identical to which mode?",opts:["Dorian","Phrygian","Mixolydian","Aeolian"],ans:3},
    ]
  },
  {
    id:"g3l2", title:"Triads — Building Blocks of Harmony", icon:"🎵",
    content:[
      {type:"intro", text:"A triad is a chord of three notes built by stacking intervals of a third on top of each other. Triads are the fundamental unit of tonal harmony — virtually every chord in tonal music can be analysed as a triad (or an extension of one). As a choir singer, you are always singing one note of a triad; understanding which note you sing, and why it matters, transforms your choral musicianship."},
      {type:"rule", title:"Anatomy of a Triad", text:"Every triad has three structural elements:\n\n1. ROOT — the 'name note'; the bottom note in root position\n2. THIRD — a 3rd above the root (determines major or minor quality)\n3. FIFTH — a 5th above the root (determines augmented, perfect, or diminished)\n\nThe combination of third quality + fifth quality gives us the four triad types."},
      {type:"table", headers:["Triad Type","Lower 3rd","Upper 3rd","5th Quality","Semitone Stack","Example (root C)","Emotional Sound"],
        rows:[
          ["Major","Major 3rd (4 st)","Minor 3rd (3 st)","Perfect 5th (7 st)","4 + 3","C – E – G","Bright, stable, happy, resolved"],
          ["Minor","Minor 3rd (3 st)","Major 3rd (4 st)","Perfect 5th (7 st)","3 + 4","C – Eb – G","Dark, stable, melancholic, noble"],
          ["Augmented","Major 3rd (4 st)","Major 3rd (4 st)","Aug. 5th (8 st)","4 + 4","C – E – G#","Tense, mysterious, unresolved, floating"],
          ["Diminished","Minor 3rd (3 st)","Minor 3rd (3 st)","Dim. 5th (6 st)","3 + 3","C – Eb – Gb","Very tense, unstable, dramatic, threatening"],
      ]},
      {type:"rule", title:"Triads Built on the Major Scale", text:"Every note of a major scale can serve as the root of a triad built using only notes from that scale (called diatonic triads):\n\nIn C major:\nI:   C – E – G   → Major\nii:  D – F – A   → Minor\niii: E – G – B   → Minor\nIV:  F – A – C   → Major\nV:   G – B – D   → Major\nvi:  A – C – E   → Minor\nvii°:B – D – F   → Diminished\n\nPattern for major keys: Major–Minor–Minor–Major–Major–Minor–Diminished"},
      {type:"rule", title:"Triads in Root Position & Inversions", text:"A triad is in ROOT POSITION when the root is the lowest (bass) note.\n\nFIRST INVERSION: the 3rd is in the bass. The triad C–E–G becomes E–G–C with E at the bottom. This sounds lighter and less final than root position.\n\nSECOND INVERSION: the 5th is in the bass. C–E–G becomes G–C–E with G at the bottom. This sounds unstable — the 4th above the bass creates tension that wants to resolve."},
      {type:"didyouknow", text:"The word 'chord' comes from the Latin 'chorda' meaning 'string'. Originally it referred to strings of a lute or harp being plucked together. 'Harmony' comes from the Greek 'harmonia', meaning 'fitting together' or 'joint agreement'. The ancient Greeks theorised harmony extensively, though their concept was more about the mathematical ratios between string lengths than the chords we know today."},
      {type:"vocal", text:"In a choir, if you're singing an alto part in an E major chord, you might be singing G# (the 3rd). That 3rd is what makes the chord major — if you sing G natural instead, the chord becomes minor. Your single note has a huge impact on the harmonic colour. This is why choral conductors obsess over intonation in the inner voices — the quality of the chord depends entirely on how accurately the 3rd is tuned. Tune your note in relation to the chord, not just in isolation."},
    ],
    quiz:[
      {q:"A major triad is built with which semitone stack (lower 3rd + upper 3rd)?",opts:["3 + 3","3 + 4","4 + 3","4 + 4"],ans:2},
      {q:"The chord C – Eb – G is a:",opts:["C major","C minor","C augmented","C diminished"],ans:1},
      {q:"Which triad has an AUGMENTED 5th?",opts:["Major","Minor","Augmented","Diminished"],ans:2},
      {q:"In C major, what quality is the chord built on the 7th degree (B–D–F)?",opts:["Major","Minor","Augmented","Diminished"],ans:3},
      {q:"The pattern of triad qualities in a major scale is:",opts:["Maj–Maj–Min–Maj–Min–Min–Dim","Maj–Min–Min–Maj–Maj–Min–Dim","Min–Maj–Maj–Min–Maj–Maj–Dim","Maj–Min–Maj–Min–Maj–Min–Dim"],ans:1},
      {q:"In a first inversion triad, which note is in the bass?",opts:["Root","3rd","5th","7th"],ans:1},
      {q:"An augmented triad has a 5th that is:",opts:["Diminished (6 semitones)","Perfect (7 semitones)","Augmented (8 semitones)","Major (9 semitones)"],ans:2},
      {q:"Why is the 3rd of a chord so important for a choir singer to tune accurately?",opts:["It is the loudest note","It determines whether the chord sounds major or minor","It is always the melody note","It supports the bass line"],ans:1},
    ]
  },
  {
    id:"g3l3", title:"Compound Time — 6/8, 9/8 & 12/8", icon:"𝄾",
    content:[
      {type:"intro", text:"Compound time is one of the most important (and most misunderstood) concepts in basic theory. In compound time, each main beat divides naturally into THREE equal parts rather than two. This creates the distinctive lilting, flowing, or rocking quality that distinguishes a jig from a march, or a barcarolle from a waltz."},
      {type:"rule", title:"Simple vs Compound Time — The Core Distinction", text:"SIMPLE TIME: each beat divides into 2 equal parts\n• 2/4, 3/4, 4/4, 2/2, 3/2 etc.\n• Beat note: crotchet (in /4), minim (in /2), quaver (in /8)\n• Subdivision: each beat = 2 quavers (in /4)\n\nCOMPOUND TIME: each beat divides into 3 equal parts\n• 6/8, 9/8, 12/8, 6/4, 9/4 etc.\n• Beat note: DOTTED crotchet (in compound /8)\n• Subdivision: each beat = 3 quavers\n\nThe BOTTOM NUMBER of a compound time signature tells you the individual note subdivision, NOT the beat. This is why 6/8 has 2 dotted-crotchet beats (not 6 quaver beats) — the 6 quavers are grouped 3+3."},
      {type:"table", headers:["Time Sig.","Main Beats","Beat Note","Quavers per Beat","Quavers per Bar","Feel / Character"],
        rows:[
          ["6/8","2 (compound duple)","Dotted crotchet","3","6","Jig, tarantella, lullaby — lilting"],
          ["9/8","3 (compound triple)","Dotted crotchet","3","9","Flowing, rocking, pastoral — gentle"],
          ["12/8","4 (compound quadruple)","Dotted crotchet","3","12","Broad, expansive, slow blues, gospel"],
          ["6/4","2 (compound duple)","Dotted minim","3 crotchets","12 crotchets","Stately, broad — half-time feel"],
      ]},
      {type:"rule", title:"6/8 vs 3/4 — The Classic Confusion", text:"Both 6/8 and 3/4 contain 6 quavers per bar. But they feel ENTIRELY different:\n\n3/4: THREE beats (STRONG–weak–weak) each of one crotchet\nGroup as: 1–2–3 / 1–2–3\nFeel: waltz, spinning, three-pulse\n\n6/8: TWO beats (STRONG–weak–weak–STRONG–weak–weak) each of a dotted crotchet\nGroup as: 1–and–a–2–and–a\nFeel: jig, bouncing, two-pulse\n\nTest: tap your foot. If you tap 3 times per bar = 3/4. If you tap 2 times per bar = 6/8.\n\nBeethoven's 'Moonlight Sonata' is 4/4, NOT 6/8 — though the quaver triplets create a similar feel. Chopin's 'Fantaisie-Impromptu' alternates 4/4 against 6/8 groupings for cross-rhythmic effect."},
      {type:"didyouknow", text:"Many lullabies are written in compound time — the three-subdivision rocking feel mimics the natural rhythm of cradling a baby. 'Hush Little Baby', 'Rock-a-bye Baby', 'All the Pretty Horses', and Brahms' Lullaby all use this gently swaying compound metre."},
      {type:"vocal", text:"In 6/8, feel TWO large beats in your body — not six quaver pulses. Conductors beat 6/8 in TWO (or sometimes in six for slow passages). When singing a 6/8 melody, your breath and phrase shape should follow the two large beats, not the six small quaver pulses. Notice how 'Oh My Darling Clementine' bounces in two despite being in 6/8 — your body naturally gravitates to the two main beats."},
      {type:"exercise", title:"Rhythm Comparison Exercise", text:"Practise these two rhythms in the SAME tempo and notice the difference:\n\n3/4: | ♩ ♪♪ ♩ | (strong–light–light–strong)\nCount: 1  2 and  3\n\n6/8: | ♪♪♪ ♪♪♪ | (STRONG–light–light–STRONG–light–light)\nCount: 1-and-a   2-and-a\n\nThen try clapping 'The Irish Washerwoman' (6/8 jig) vs. a simple 3/4 waltz pattern. The difference will become immediately clear."},
    ],
    quiz:[
      {q:"In compound time, each main beat divides into:",opts:["2 equal parts","3 equal parts","4 equal parts","6 equal parts"],ans:1},
      {q:"In 6/8 time, the main beat note is a:",opts:["Crotchet","Minim","Dotted crotchet","Dotted minim"],ans:2},
      {q:"How many MAIN BEATS are in one bar of 6/8?",opts:["6","3","2","4"],ans:2},
      {q:"6/8 and 3/4 both contain 6 quavers per bar — what makes them different?",opts:["They are identical in feel","6/8 has 2 main beats; 3/4 has 3 main beats","3/4 is faster","6/8 uses minim beats"],ans:1},
      {q:"9/8 is classified as:",opts:["Compound duple","Simple triple","Compound triple","Simple quadruple"],ans:2},
      {q:"12/8 has how many main dotted-crotchet beats per bar?",opts:["3","4","6","12"],ans:1},
      {q:"The BOTTOM number in 6/8 tells you:",opts:["How many beats in the bar","That the beat is a dotted quaver","That the quaver is the subdivision unit","The tempo marking"],ans:2},
      {q:"Which of these famous pieces is in 6/8 time?",opts:["Beethoven Moonlight Sonata (1st mvt)","Chopin's Minute Waltz","Bach's Minuet in G","Many Irish jigs and tarantellas"],ans:3},
    ]
  },
]},

{
  grade:4, title:"Expanding Tonality",
  subtitle:"Keys, Inversions & Dominant 7th",
  lessons:[
  {
    id:"g4l1", title:"Key Signatures — Up to 4 Sharps & Flats", icon:"🔑",
    content:[
      {type:"intro", text:"By Grade 4, you are extending your knowledge of key signatures to four sharps and four flats — covering a total of 9 major keys and their relative minors. The Circle of Fifths is the map that makes this logical and visual. Mastering key signatures is not merely about memorisation — it is about understanding the deep structure of tonal music."},
      {type:"rule", title:"The Circle of Fifths", text:"Arrange the 12 major keys in a circle, moving clockwise by a perfect 5th (7 semitones) each step. Each step clockwise adds ONE sharp. Each step anti-clockwise (a perfect 4th) adds ONE flat.\n\nClockwise (sharp keys): C → G → D → A → E → B → F# → C#\nAnticlockwise (flat keys): C → F → Bb → Eb → Ab → Db → Gb → Cb\n\nAt the bottom of the circle, B major (5 sharps) meets Cb major (7 flats) — they are enharmonically equivalent. Similarly F# (6#) = Gb (6b), and C# (7#) = Db (5b)."},
      {type:"table", headers:["Key","Sig.","Notes Affected (in order)","Rel. Minor","Minor Key Sig."],
        rows:[
          ["C major","0","—","A minor","0"],
          ["G major","1#","F#","E minor","1#"],
          ["D major","2#","F# C#","B minor","2#"],
          ["A major","3#","F# C# G#","F# minor","3#"],
          ["E major","4#","F# C# G# D#","C# minor","4#"],
          ["F major","1b","Bb","D minor","1b"],
          ["Bb major","2b","Bb Eb","G minor","2b"],
          ["Eb major","3b","Bb Eb Ab","C minor","3b"],
          ["Ab major","4b","Bb Eb Ab Db","F minor","4b"],
      ]},
      {type:"rule", title:"Order of Sharps and Flats — The Essential Sequences", text:"SHARPS always appear in this order: F – C – G – D – A – E – B\nMnemonic: 'Father Charles Goes Down And Ends Battle'\n\nFLATS always appear in this order: B – E – A – D – G – C – F\nMnemonic: 'Battle Ends And Down Goes Charles Father'\n\nNotice: the flat order is the EXACT REVERSE of the sharp order.\n\nThey also appear in specific positions on the staff — not randomly. In the treble clef, the first sharp (F#) is always on the top line (5th line = F). The first flat (Bb) is always on the 3rd line."},
      {type:"rule", title:"Identifying a Key from Its Signature", text:"SHARPS: The LAST sharp added is the 7th degree (leading tone). The tonic is ONE SEMITONE above it.\n→ Last sharp = F# → tonic = G → G major\n→ Last sharp = C# → tonic = D → D major\n→ Last sharp = G# → tonic = A → A major\n→ Last sharp = D# → tonic = E → E major\n\nFLATS: The SECOND-TO-LAST flat IS the tonic.\n→ One flat (Bb only) → F major (memorise this one)\n→ Two flats (Bb, Eb) → 2nd-to-last = Bb → Bb major\n→ Three flats (Bb, Eb, Ab) → 2nd-to-last = Eb → Eb major\n→ Four flats (Bb, Eb, Ab, Db) → 2nd-to-last = Ab → Ab major"},
      {type:"vocal", text:"Identifying the key at a glance is the first thing any experienced sight-reader does. Before you sing a single note, look at the key signature, confirm the key, and mentally 'tune' your ear to that tonal centre. Sing the tonic and dominant (Do and Sol) internally — this primes your pitch memory. If you're in Eb major, know that your scale uses three flats and practise the scale silently in your head before starting."},
    ],
    quiz:[
      {q:"How many sharps are in E major?",opts:["2","3","4","5"],ans:2},
      {q:"In the order of sharps, which sharp is added FOURTH?",opts:["C#","G#","A#","D#"],ans:3},
      {q:"What is the relative minor of Ab major?",opts:["F minor","C minor","Bb minor","Eb minor"],ans:0},
      {q:"How do you identify the tonic from a sharp key signature?",opts:["The tonic IS the last sharp","The tonic is a semitone BELOW the last sharp","The tonic is a semitone ABOVE the last sharp","The tonic is a tone above the last sharp"],ans:2},
      {q:"In a flat key signature (with more than one flat), the tonic is found by:",opts:["Looking at the last flat","Looking at the second-to-last flat","Counting all the flats","Looking at the first flat"],ans:1},
      {q:"What is the order of flats?",opts:["F C G D A E B","B E A D G C F","E A B D G C F","B E A D F G C"],ans:1},
      {q:"Eb major has how many flats, and which are they?",opts:["2 flats: Bb, Eb","3 flats: Bb, Eb, Ab","3 flats: Bb, Db, Gb","4 flats: Bb, Eb, Ab, Db"],ans:1},
      {q:"Which major key is the enharmonic equivalent of B major (5 sharps)?",opts:["Db major","Cb major","F major","Ab major"],ans:1},
    ]
  },
  {
    id:"g4l2", title:"Chord Inversions & Figured Bass Basics", icon:"🔄",
    content:[
      {type:"intro", text:"A chord's sound changes dramatically depending on which note appears in the bass. Root position is stable and grounded; first inversion is lighter and mobile; second inversion is unstable and creates tension. Understanding inversions is essential for harmonic analysis and for writing smooth bass lines."},
      {type:"rule", title:"The Three Positions of a Triad", text:"Every triad can appear in three positions:\n\nROOT POSITION (a): Root is the lowest note.\nInterval from bass: 3rd and 5th\nFigured bass symbol: 5/3 (or nothing)\nSound: Stable, grounded, definitive\n\nFIRST INVERSION (b): 3rd is the lowest note.\nInterval from bass: 3rd and 6th\nFigured bass symbol: 6 (shorthand for 6/3)\nSound: Light, mobile, less conclusive\n\nSECOND INVERSION (c): 5th is the lowest note.\nInterval from bass: 4th and 6th\nFigured bass symbol: 6/4\nSound: Unstable — the 4th demands resolution"},
      {type:"table", headers:["Position","Suffix","Bass Note","Figured Bass","Example: C major","Sound Quality"],
        rows:[
          ["Root position","(a)","Root (C)","5/3 or —","C – E – G","Stable, conclusive, grounded"],
          ["First inversion","(b)","3rd (E)","6","E – G – C","Light, mobile, passing"],
          ["Second inversion","(c)","5th (G)","6/4","G – C – E","Unstable, tense, needs resolution"],
      ]},
      {type:"rule", title:"The Cadential 6/4", text:"The most important second inversion chord is the CADENTIAL 6/4 (or tonic 6/4). It occurs on a strong beat immediately before a perfect cadence:\n\nI 6/4 → V → I\n\nIn C major: G–C–E (tonic chord, 2nd inversion) → G–B–D (dominant) → C–E–G (tonic)\n\nThe 6/4 chord looks like chord I but functions like chord V because it sits over the dominant bass note (G). The C and E above the G are suspensions (non-chord tones) that resolve DOWN to B and D — the 3rd and 5th of V. It creates a moment of heightened tension just before the final resolution."},
      {type:"rule", title:"Identifying Inversions Quickly", text:"When you see a chord, ask: 'What is the LOWEST note?'\n\n1. If the lowest note is the ROOT → Root position\n2. If the lowest note is the 3rd → First inversion\n3. If the lowest note is the 5th → Second inversion\n\nTo find the root when a chord is inverted: rearrange the notes until they stack in 3rds (root → 3rd → 5th). The bottom note of this arrangement is the root.\n\nExample: Notes are E–G–C.\nRearranged in 3rds: C–E–G → root is C → C major chord with E in the bass → First inversion."},
      {type:"vocal", text:"In SATB choral writing, first inversion chords are used to create smoother bass lines. Instead of the bass voice jumping from root to root (C to F to G etc.), first inversions allow stepwise motion in the bass part — much easier to sing and more elegant. When you notice the bass singer moving by steps rather than leaps, there's a good chance first inversion chords are being used."},
    ],
    quiz:[
      {q:"In a first inversion triad, which note is in the bass?",opts:["Root","3rd","5th","7th"],ans:1},
      {q:"The figured bass symbol '6/4' indicates which position?",opts:["Root position","First inversion","Second inversion","Third inversion"],ans:2},
      {q:"Rearranging E–G–C into stacked 3rds gives C–E–G. What chord is E–G–C?",opts:["G major, first inversion","C major, first inversion","E minor, root position","C major, second inversion"],ans:1},
      {q:"The cadential 6/4 chord (I 6/4) resolves to:",opts:["Chord IV","Chord II","Chord V","Chord VI"],ans:2},
      {q:"Second inversion chords are described as 'unstable' because:",opts:["They contain the wrong notes","The interval of a 4th above the bass wants to resolve","They are too quiet","The root is missing"],ans:1},
      {q:"In a C major chord in SECOND inversion, which note is in the bass?",opts:["C","E","G","B"],ans:2},
      {q:"Root position chords are labelled with which suffix in Roman numeral analysis?",opts:["(a)","(b)","(c)","(d)"],ans:0},
      {q:"Which inversion creates the lightest, most mobile sound?",opts:["Root position","First inversion","Second inversion","All sound the same"],ans:1},
    ]
  },
  {
    id:"g4l3", title:"The Dominant 7th Chord", icon:"7",
    content:[
      {type:"intro", text:"The dominant 7th chord (V7) is one of the most significant chords in all of tonal music. It creates a powerful tension that nearly always resolves to the tonic chord (I), driving the music forward with irresistible harmonic momentum. Understanding how it is built, how it resolves, and why it sounds so compelling is fundamental to harmony at all levels."},
      {type:"rule", title:"Building the Dominant 7th", text:"The dominant 7th is built on the 5th degree (dominant) of the scale. It consists of:\n• A MAJOR triad on the dominant\n• PLUS a minor 7th above the root\n\nThis gives 4 notes: root, major 3rd, perfect 5th, minor 7th.\nInterval from root: 1 – M3 – P5 – m7 (4 + 3 + 3 semitones)\n\nIn C major: Dominant = G\nG7 = G – B – D – F\n(G to B = M3, B to D = m3, D to F = m3)"},
      {type:"table", headers:["Key","Dominant (V)","Dominant 7th Notes","Tension Notes","Resolves to"],
        rows:[
          ["C major","G","G – B – D – F","B (leading tone↑C), F (7th↓E)","C major (I)"],
          ["G major","D","D – F# – A – C","F# (leading tone↑G), C (7th↓B)","G major (I)"],
          ["D major","A","A – C# – E – G","C# (leading tone↑D), G (7th↓F#)","D major (I)"],
          ["F major","C","C – E – G – Bb","E (leading tone↑F), Bb (7th↓A)","F major (I)"],
          ["A major","E","E – G# – B – D","G# (leading tone↑A), D (7th↓C#)","A major (I)"],
          ["Bb major","F","F – A – C – Eb","A (leading tone↑Bb), Eb (7th↓D)","Bb major (I)"],
      ]},
      {type:"rule", title:"Tendency Tones — Why V7 Must Resolve", text:"The dominant 7th contains TWO unstable 'tendency tones' that are strongly pulled toward resolution:\n\n1. THE LEADING TONE (3rd of V7, e.g. B in G7): This is the 7th degree of the home scale. It creates tremendous upward pull toward the tonic (B → C in C major). It should RISE by a semitone.\n\n2. THE 7th (7th of V7, e.g. F in G7): This creates downward pull toward the 3rd of the tonic chord (F → E in C major). It should FALL by a step.\n\nThese two opposing forces — one pulling up, one pulling down — create the sensation of tension seeking resolution that drives tonal music forward."},
      {type:"rule", title:"V7 in All Four Inversions", text:"The dominant 7th has FOUR possible positions (root + 3 inversions):\n\nRoot position V7: root in bass — figured bass: 7\nFirst inversion V6/5: 3rd in bass — figured bass: 6/5 (or 65)\nSecond inversion V4/3: 5th in bass — figured bass: 4/3 (or 43)\nThird inversion V4/2: 7th in bass — figured bass: 4/2 (or 42)\n\nThe third inversion (7th in bass) is particularly striking — the 7th in the bass then resolves DOWN by step to the 3rd of the following tonic chord."},
      {type:"vocal", text:"Singers feel the pull of the leading tone and dominant 7th intuitively. If you're singing the leading tone (B in a G7 chord), you will feel a physical urge to resolve upward to C. This is not just musical convention — it is the physics of acoustic resonance and trained expectation. The mark of a great choral singer is leaning into that tendency and letting the resolution feel inevitable, inevitable. Never clip the resolution — give it its full value."},
    ],
    quiz:[
      {q:"What four intervals (from root) make up a dominant 7th chord?",opts:["Root, M2, P5, M7","Root, M3, P5, m7","Root, m3, P5, M7","Root, M3, A5, m7"],ans:1},
      {q:"In G major, the dominant 7th chord (D7) contains which four notes?",opts:["D F A C","D F# A C","D F# A C#","D G A C"],ans:1},
      {q:"The 'leading tone' in a dominant 7th chord is its:",opts:["Root","3rd","5th","7th"],ans:1},
      {q:"The 7th of the dominant 7th chord resolves:",opts:["Up by a semitone","Down by a step","Up by a leap","It does not need to resolve"],ans:1},
      {q:"How many inversions does a 7th chord have (including root position)?",opts:["2","3","4","5"],ans:2},
      {q:"The dominant 7th built on G in C major is called:",opts:["C7","G7","D7","F7"],ans:1},
      {q:"Which figured bass symbol indicates a dominant 7th in root position?",opts:["6","6/4","7","6/5"],ans:2},
      {q:"Why does V7 create such a strong pull toward resolution?",opts:["Because it is the loudest chord","Because its leading tone and 7th are tendency tones pulling in opposite directions","Because it always follows chord IV","Because it only has 4 notes"],ans:1},
    ]
  },
]},

{
  grade:5, title:"Core Harmony",
  subtitle:"Cadences, All Keys & Analysis",
  lessons:[
  {
    id:"g5l1", title:"The Four Main Cadences", icon:"🎶",
    content:[
      {type:"intro", text:"A cadence is the harmonic equivalent of punctuation. Just as sentences use periods, commas, and question marks, musical phrases use cadences to signal rest, continuation, surprise, or conclusion. The four principal cadences are among the most tested concepts in all music theory examinations — and among the most useful analytical tools in real musical life."},
      {type:"rule", title:"What Makes a Cadence?", text:"A cadence is formed by the last TWO CHORDS at the end of a musical phrase. The choice of those final two chords, and the relationship between them, determines the cadence type. Always identify the Roman numerals of both chords before labelling the cadence.\n\nThe four main cadences are:\n1. Perfect (Authentic)\n2. Imperfect (Half)\n3. Plagal\n4. Interrupted (Deceptive)"},
      {type:"table", headers:["Cadence Name","Chord Progression","Feel / Effect","Musical Analogy","Typical Context"],
        rows:[
          ["Perfect (Authentic)","V → I","Complete, final, restful","Full stop (period)","Ends phrases, movements, pieces"],
          ["Imperfect (Half)","Any chord → V","Incomplete, questioning","Question mark","Middle of phrases; 'asking'"],
          ["Plagal","IV → I","Gentle, warm, 'Amen'","Soft full stop","Hymn endings, gospel, devotional"],
          ["Interrupted (Deceptive)","V → VI","Surprise! Expected I, gets VI","Exclamation mark","Creates forward momentum, avoids closure"],
      ]},
      {type:"rule", title:"Perfect Cadence — Deep Understanding", text:"The perfect (authentic) cadence V → I is the most conclusive harmonic gesture in tonal music. For MAXIMUM effect (a 'perfect' perfect cadence):\n• Both chords should be in root position\n• The soprano should move 2 → 1 or 7 → 8 (i.e., end on the tonic note in the top voice)\n• The bass moves from the dominant (5th degree) DOWN a 5th or UP a 4th to the tonic\n\nA HALF-CLOSE or IMPERFECT AUTHENTIC CADENCE has the same chords but with inversions — slightly less conclusive.\n\nIn MINOR keys: V → i (major dominant to minor tonic). The major dominant (V) uses the raised 7th from harmonic minor."},
      {type:"rule", title:"Imperfect Cadence — The Musical Question", text:"The imperfect cadence ends on V — the dominant chord. Because the dominant is inherently unstable (it always wants to resolve to I), ending a phrase on V creates a feeling of incompleteness — a musical 'question' that demands an 'answer' in a subsequent phrase.\n\nCommon forms:\n• I → V (most common)\n• II → V (the phrase rises through the supertonic)\n• IV → V (subdominant to dominant — common in anthems and hymns)\n• VI → V (submediant to dominant)\n\nThe imperfect cadence is crucial for antecedent-consequent phrase pairs (question–answer structure) that form the backbone of Classical period melodies."},
      {type:"rule", title:"Plagal Cadence — The Amen Cadence", text:"IV → I. The subdominant chord (IV) resolves to the tonic (I). Softer and less decisive than the perfect cadence, it has been used at the end of hymns and sacred music for centuries — which is why it's called the 'Amen cadence.'\n\nThe plagal cadence is also common in:\n• Gospel and blues music (IV → I is fundamental to the 12-bar blues)\n• Folk music and shanties\n• Rock music (especially modal, minor-inflected IV–I movements)\n• After a perfect cadence for a 'double ending' effect"},
      {type:"rule", title:"Interrupted Cadence — The Musical Surprise", text:"V → VI. The ear is set up to expect I after V (a perfect cadence), but instead receives VI — the submediant. In C major: G major → A minor. This is called 'deceptive' because it deceives the ear's expectation.\n\nThe effect: the music avoids closure and keeps moving forward. Composers use it to:\n• Extend a phrase that was about to end\n• Create a sudden emotional shift (V → VI in minor, e.g. G → Ab in C minor, is especially dramatic)\n• Build to a bigger climax later\n• Set a moment of heightened expression"},
      {type:"vocal", text:"Understanding cadences transforms your phrasing as a singer. A phrase ending in a perfect cadence = final, take a breath, that thought is complete. A phrase ending in an imperfect cadence = keep the energy up, don't let the voice 'fall' — you're only half-done. An interrupted cadence = something unexpected just happened; respond with surprise or increased intensity. Cadences are the breathing map of a piece."},
    ],
    quiz:[
      {q:"V → I is which type of cadence?",opts:["Plagal","Imperfect","Interrupted","Perfect"],ans:3},
      {q:"The plagal cadence uses which chord progression?",opts:["V → I","I → V","IV → I","V → VI"],ans:2},
      {q:"An interrupted (deceptive) cadence ends on which chord?",opts:["I","IV","V","VI"],ans:3},
      {q:"Which cadence feels like a musical 'question'?",opts:["Perfect","Plagal","Imperfect","Interrupted"],ans:2},
      {q:"For the 'perfect' form of the perfect cadence, both chords should be in:",opts:["First inversion","Second inversion","Root position","Any position — it doesn't matter"],ans:2},
      {q:"The plagal cadence is also known as the 'Amen cadence' because:",opts:["It was invented by St. Amen","It is used at the end of hymns and sacred music","It only occurs in minor keys","It was named after the German composer Amen"],ans:1},
      {q:"In C major, an interrupted cadence moves from G major to:",opts:["C major","F major","A minor","E minor"],ans:2},
      {q:"The imperfect cadence is essential for which phrase structure?",opts:["Rondo form","Sonata exposition","Antecedent–consequent (question–answer) pairs","Fugue exposition"],ans:2},
    ]
  },
  {
    id:"g5l2", title:"Roman Numeral Analysis & All Key Signatures", icon:"I",
    content:[
      {type:"intro", text:"Roman numeral analysis is the universal language of tonal harmony. It allows you to describe chord progressions independently of key — the same analysis works in C major and Db major because the relationships between the chords are what matter, not the specific pitches. Mastering this system, combined with knowing all 15 key signatures, makes you fluent in tonal music."},
      {type:"table", headers:["Numeral","Degree Name","Quality (Major key)","Quality (Minor key, harmonic)","Function"],
        rows:[
          ["I","Tonic","Major","Minor","Home; point of rest"],
          ["II (ii)","Supertonic","Minor","Diminished","Pre-dominant; leads to V"],
          ["III (iii)","Mediant","Minor","Major (raised 7th)","Weak; link between I and IV"],
          ["IV","Subdominant","Major","Minor","Pre-dominant; stable contrast to I"],
          ["V","Dominant","Major","Major (raised 7th)","Tension; pulls to I"],
          ["VI (vi)","Submediant","Minor","Major","Relative minor/major; versatile"],
          ["VII (vii°)","Leading Tone","Diminished","Diminished","Unstable; leads to I"],
      ]},
      {type:"rule", title:"All 15 Major Key Signatures", text:"Including enharmonic equivalents, there are technically 17 possible major keys, but only 15 are commonly used (C# and Db are enharmonic; B and Cb are enharmonic; F# and Gb are enharmonic).\n\nSharp keys: C(0) G(1#) D(2#) A(3#) E(4#) B(5#) F#(6#) C#(7#)\nFlat keys: C(0) F(1b) Bb(2b) Eb(3b) Ab(4b) Db(5b) Gb(6b) Cb(7b)\n\nEnharmonic pairs:\nB major (5#) = Cb major (7b)\nF# major (6#) = Gb major (6b)\nC# major (7#) = Db major (5b)"},
      {type:"table", headers:["Key","Sig","Rel. Min","Key","Sig","Rel. Min"],
        rows:[
          ["C","0#/b","Am","F","1b","Dm"],
          ["G","1#","Em","Bb","2b","Gm"],
          ["D","2#","Bm","Eb","3b","Cm"],
          ["A","3#","F#m","Ab","4b","Fm"],
          ["E","4#","C#m","Db","5b","Bbm"],
          ["B","5#","G#m","Gb","6b","Ebm"],
          ["F#","6#","D#m","Cb","7b","Abm"],
          ["C#","7#","A#m","—","—","—"],
      ]},
      {type:"rule", title:"Identifying Keys and Writing Analyses", text:"To analyse a chord progression:\n1. Identify the key from the key signature (and any accidentals)\n2. Number each chord using Roman numerals\n3. Indicate quality: UPPER CASE = major, lower case = minor, ° = diminished\n4. Add inversion suffixes: (a) root, (b) first inv., (c) second inv.\n5. Identify any 7th chords (add 7 superscript)\n\nExample in C major:\nC major → A minor → F major → G7 → C major\nAnalysis: I – vi – IV – V7 – I\nThis is one of the most common chord progressions in pop, soul, and classical music!"},
      {type:"vocal", text:"When a conductor says 'we're in Eb major', you now know exactly what that means: 3 flats (Bb, Eb, Ab), relative minor is C minor, the tonic is Eb, the dominant is Bb. This mental map activates instantly once you've internalised key signatures. Transposing a part? You just shift the tonal centre and apply the new key signature. The relationships (I–IV–V) remain identical."},
    ],
    quiz:[
      {q:"In a MAJOR key, which chord is naturally DIMINISHED?",opts:["Chord II","Chord IV","Chord VI","Chord VII"],ans:3},
      {q:"In C major, what is chord IV?",opts:["F major","G major","A minor","D minor"],ans:0},
      {q:"Lower-case Roman numerals (ii, iii, vi) represent:",opts:["Dominant chords","Major chords","Minor chords","Diminished chords"],ans:2},
      {q:"How many sharps does B major have?",opts:["4","5","6","7"],ans:1},
      {q:"The enharmonic equivalent of Gb major is:",opts:["Ab major","F# major","Db major","Bb major"],ans:1},
      {q:"In G major, chord V7 is:",opts:["G7","C7","D7","A7"],ans:2},
      {q:"In the Roman numeral system, I–IV–V–I in G major refers to which chords?",opts:["G–C–D–G","G–D–A–G","D–G–A–D","C–F–G–C"],ans:0},
      {q:"Db major has how many flats?",opts:["4","5","6","7"],ans:1},
    ]
  },
  {
    id:"g5l3", title:"Transposing Instruments", icon:"🎺",
    content:[
      {type:"intro", text:"Transposing instruments are those that sound a different pitch from the one written. This is one of the most confusing aspects of orchestral music for beginners, but it has a clear historical logic: many instruments were originally built in different lengths and keys, and players kept the same fingerings when switching between sizes. Understanding transposition is essential for reading orchestral scores and for vocalists who collaborate with ensembles."},
      {type:"rule", title:"Why Instruments Transpose", text:"When we say a clarinet is 'in Bb', it means: when the player fingers and reads a written C, the instrument produces a sounding Bb. The instrument is 'in Bb' because its open/fundamental note is Bb.\n\nThis means:\n• The player reads C — hears Bb\n• The player reads D — hears C\n• The player reads G — hears F\n\nTo write for a Bb instrument in concert pitch C major:\n• The written part must be in D major (one tone higher)\n• All written notes are a major 2nd higher than they will sound\n• The key signature must also be transposed up a major 2nd"},
      {type:"table", headers:["Instrument","Designation","Written C sounds as","Written key for concert C major","Interval of transposition"],
        rows:[
          ["Clarinet in Bb","Bb instrument","Bb (sounds a M2 lower)","D major","Up a major 2nd"],
          ["Trumpet in Bb","Bb instrument","Bb (sounds a M2 lower)","D major","Up a major 2nd"],
          ["Soprano Sax (Bb)","Bb instrument","Bb","D major","Up a major 2nd"],
          ["French Horn in F","F instrument","F (sounds a P5 lower)","G major","Up a perfect 5th"],
          ["Cor anglais (F)","F instrument","F (sounds a P5 lower)","G major","Up a perfect 5th"],
          ["Alto Sax (Eb)","Eb instrument","Eb (sounds a M6 lower)","A major","Up a major 6th"],
          ["Baritone Sax (Eb)","Eb instrument","Eb (sounds M6+oct lower)","A major","Up a M6 + octave"],
          ["Bass Clarinet (Bb)","Bb instrument","Bb (sounds M9 lower)","D major","Up a major 9th (M2+oct)"],
          ["Piccolo","C instrument","C (octave higher)","Same","Up an octave (written 8vb)"],
          ["Double bass","C instrument","C (octave lower)","Same","Down an octave"],
          ["Tenor voice","C instrument","Sounds octave lower","Same (treble, 8vb clef)","Down an octave"],
      ]},
      {type:"rule", title:"Converting Between Concert Pitch and Transposed Pitch", text:"TO WRITE A TRANSPOSED PART from concert pitch:\nAdd the transposition interval to the concert pitch note.\nE.g., Concert pitch D major → Bb clarinet part: transpose UP a major 2nd → E major\n\nTO FIND CONCERT PITCH from a transposed part:\nSubtract the transposition interval.\nE.g., Bb clarinet in E major sounds: DOWN a major 2nd → D major\n\nFrench Horn in G major (written) sounds: DOWN a perfect 5th → C major\nAlto Sax in A major (written) sounds: DOWN a major 6th → C major\n\nMemory trick: 'What the player READS minus the interval = what the audience HEARS'"},
      {type:"didyouknow", text:"The French Horn was originally a hunting horn — a simple coiled brass tube with no valves. Different 'crooks' (curved tubing sections) were inserted to change the key. Players developed extraordinary skill at 'hand-stopping' — inserting their hand into the bell to alter pitches. Valves were not added until the 1820s. The tradition of writing horn parts in F persists from this era of natural (valveless) horns."},
      {type:"vocal", text:"Singers are 'in C' — non-transposing. When you perform with a clarinet or horn, they are automatically reading different notes from you to produce the same sounds. If a Bb clarinet sight-reads your C major melody, they will read the notes as D major. Understanding this means you can check their part for errors: their written notes should be a major 2nd above your written notes for the same melody."},
    ],
    quiz:[
      {q:"A Bb clarinet plays a written C. What pitch sounds?",opts:["C","Bb","D","A"],ans:1},
      {q:"To write a part for Bb clarinet in concert key C major, the part must be written in:",opts:["C major","Bb major","D major","G major"],ans:2},
      {q:"A French Horn in F plays a written G. What pitch sounds?",opts:["G","F","C","D"],ans:2},
      {q:"Which instrument sounds a MAJOR 6TH lower than written?",opts:["Bb Clarinet","French Horn","Alto Saxophone","Cor anglais"],ans:2},
      {q:"A flute is a C instrument. When it plays a written D, what pitch sounds?",opts:["C","Bb","Eb","D (at concert pitch)"],ans:3},
      {q:"An alto saxophone is in which key?",opts:["Bb","F","Eb","C"],ans:2},
      {q:"If a Bb clarinet plays a written E major scale, what key sounds?",opts:["F# major","D major","Eb major","G major"],ans:1},
      {q:"Why do transposing instruments exist historically?",opts:["To confuse musicians","Players kept the same fingerings when instrument size/key changed","To create more interesting notation","Transposition was invented for orchestral scores"],ans:1},
    ]
  },
]},

{
  grade:6, title:"Advanced Harmony",
  subtitle:"SATB Writing, Figured Bass & Analysis",
  lessons:[
  {
    id:"g6l1", title:"SATB Four-Part Writing", icon:"👥",
    content:[
      {type:"intro", text:"Four-part writing in SATB (Soprano, Alto, Tenor, Bass) style is the foundation of Western choral and harmonic tradition. From Bach chorales to contemporary choral music, the rules of SATB voice-leading ensure that each voice moves smoothly, harmonies are complete, and the overall texture is balanced. For vocalists, understanding these rules transforms you from a note-reader to a genuine harmonic thinker."},
      {type:"table", headers:["Voice","Abbr.","Range","Clef","Primary Harmonic Role"],
        rows:[
          ["Soprano","S","C4 – G5 (up to C6)","Treble","Melody; highest voice; often carries tune"],
          ["Alto","A","G3 – C5 (D5)","Treble","Inner voice; harmonic filler; lower female"],
          ["Tenor","T","C3 – G4 (A4)","Treble (8vb) or Bass","Inner voice; often interesting counterpoint"],
          ["Bass","B","E2 – C4 (D4)","Bass","Chord position; harmonic foundation; root/bass movements"],
      ]},
      {type:"rule", title:"Voice Spacing and Crossing", text:"CLOSE SPACING: Soprano, Alto, and Tenor are within an octave of each other. Used for full, warm tone.\n\nOPEN SPACING: Gaps between upper voices are larger (up to an octave). More transparent, airy sound.\n\nVOICE CROSSING: When a lower voice goes ABOVE a higher voice (e.g., alto above soprano), or a higher voice goes below a lower one. This must be AVOIDED — it creates confusion for the ear.\n\nVOICE OVERLAP: When a lower voice moves to a pitch HIGHER than the previous note of the voice above it, or vice versa. Also generally avoided."},
      {type:"rule", title:"The Core Voice-Leading Rules", text:"These are the fundamental rules of SATB writing — violating them produces characteristic errors:\n\n1. NO PARALLEL 5THS: Two voices moving to a 5th in the same direction, maintaining a 5th throughout. Creates a hollow, medieval sound and blurs voice independence.\n\n2. NO PARALLEL OCTAVES: Same principle — two voices moving in parallel to maintain an octave. Makes them sound like one voice.\n\n3. NO HIDDEN (DIRECT) 5THS OR OCTAVES: In the OUTER voices (soprano + bass), both moving in the same direction to a 5th or octave by a leap. Allowed with steps.\n\n4. LEADING TONE RESOLVES UP: The 7th degree (leading tone) must rise by a semitone to the tonic in V→I progressions.\n\n5. 7TH OF V7 RESOLVES DOWN: The 7th (e.g., F in G7) must fall by a step (F→E in C major).\n\n6. AVOID AUGMENTED INTERVALS in individual voice lines (especially A2, A4).\n\n7. PREFER CONTRARY AND OBLIQUE MOTION over parallel and similar motion."},
      {type:"rule", title:"Doubling Rules", text:"When writing 4-part harmony with a 3-note triad, one note must be doubled. Rules:\n\nROOT POSITION: Usually double the ROOT. In weak positions, the 5th may be doubled.\nFIRST INVERSION: Avoid doubling the bass (3rd of chord). Prefer root or 5th.\nSECOND INVERSION: Double the BASS (which is the 5th of the chord).\nDIMINISHED TRIADS: Avoid doubling the 5th (tritone). Prefer root.\nDOMINANT 7TH: All four notes present; do NOT double any note (it has 4 different notes).\n\nGeneral principle: Never double tendency tones (leading tone, 7ths) because they must resolve to a specific note — doubling them creates parallel motion in the resolution."},
      {type:"vocal", text:"When you sing in a choir, you are one voice in an SATB texture. Every rule above directly affects your part. When the director says 'altos, that leap is too large' or 'tenors, you need to lead into that note more smoothly' — they are applying voice-leading principles in real time. Understanding the theoretical basis makes you a responsive, intelligent ensemble singer who anticipates corrections rather than needing them."},
    ],
    quiz:[
      {q:"Voice CROSSING in SATB writing means:",opts:["Two voices sing the same note","A lower voice goes above a higher voice","Moving from treble to bass clef","The soprano takes the bass part"],ans:1},
      {q:"Parallel 5ths are forbidden because:",opts:["They are too loud","They blur voice independence and create a hollow medieval sound","They are too difficult to sing","They only work in minor keys"],ans:1},
      {q:"In root-position SATB writing, which note should usually be doubled?",opts:["The 3rd (it determines quality)","The 5th (it's the strongest)","The root","The 7th"],ans:2},
      {q:"The leading tone in SATB must resolve:",opts:["Down by a step","Up by a semitone to the tonic","In any direction","It doesn't need to resolve"],ans:1},
      {q:"In first inversion chords, doubling which note is typically AVOIDED?",opts:["The root","The 5th","The bass (which is the 3rd)","The octave"],ans:2},
      {q:"Hidden (direct) 5ths and octaves are specifically forbidden between:",opts:["Alto and tenor","Any two inner voices","The outer voices (soprano and bass) moving by leap","Any voice pair"],ans:2},
      {q:"If all 4 notes of a dominant 7th chord are present in SATB, how many notes are doubled?",opts:["1 note is doubled (4-note chord = 5 notes total)","None — each voice has a different note","2 notes are doubled","The root is always doubled"],ans:1},
      {q:"CONTRARY MOTION between two voices means:",opts:["Both move in the same direction","Both stay on the same note","One moves up while the other moves down","Both move by the same interval"],ans:2},
    ]
  },
  {
    id:"g6l2", title:"Figured Bass & Harmonic Analysis", icon:"𝄣",
    content:[
      {type:"intro", text:"Figured bass (basso continuo) was the standard harmonic notation system of the Baroque era (roughly 1600–1750). A keyboard player (harpsichordist, organist) or lutenist would improvise full harmonies above a written bass line, guided by numbers (figures) indicating the intervals to play. Understanding figured bass is essential for Baroque music analysis and for the SATB harmonic analysis used throughout theory examinations."},
      {type:"rule", title:"Reading Figured Bass Numbers", text:"Figures represent intervals ABOVE the bass note, counted from the bass:\n\n• Nothing written (or 5/3): Root-position triad — 3rd and 5th above bass\n• 6 (shorthand for 6/3): First inversion — 3rd and 6th above bass  \n• 6/4: Second inversion — 4th and 6th above bass\n• 7 (shorthand for 7/5/3): Root-position 7th chord\n• 6/5: First inversion 7th chord\n• 4/3: Second inversion 7th chord\n• 4/2 (or 2): Third inversion 7th chord (7th in bass)\n\nAccidentals beside a figure: ♯ raises that interval; ♭ lowers it; ♮ cancels. A lone accidental (♯, ♭, ♮) with no number refers to the 3rd above the bass."},
      {type:"table", headers:["Figures","Chord Position","Bass Note is","Example (Bass = C)","Modern Name"],
        rows:[
          ["5/3 or —","Root position","Root","C – E – G","C major (root pos.)"],
          ["6","First inversion","3rd","C – E – A (A minor 1st inv.)","Am(b)"],
          ["6/4","Second inversion","5th","C – F – A (F major 2nd inv.)","F(c)"],
          ["7","Root pos. 7th","Root","C – E – G – Bb (C7 root pos.)","C7(a)"],
          ["6/5","1st inv. 7th","3rd","C – E – G – A (Am7 1st inv.)","Am7(b)"],
          ["4/3","2nd inv. 7th","5th","C – Eb – G – A","Am7(c)"],
          ["4/2 or 2","3rd inv. 7th","7th","C is the 7th; root is above","Am7(d)"],
      ]},
      {type:"rule", title:"Non-Chord Tones (Non-Harmonic Tones)", text:"Not every note in a melody belongs to the underlying chord. Non-chord tones create melodic interest and tension:\n\nPASSING NOTE (P or PN): Stepwise movement between two chord tones; usually unaccented. 'Passes through' a dissonance.\n\nAUXILIARY / NEIGHBOUR NOTE (Aux): Steps away from a chord tone and immediately returns. Upper aux moves up; lower aux moves down.\n\nSUSPENSION (S): A chord tone held over (suspended) from the previous chord, creating a dissonance that MUST resolve downward by step. Named by the intervals it forms above the bass: 9–8, 7–6, 4–3, 2–3.\n\nAPPOGGIATURA: Accented non-chord tone approached by leap, resolving by step. Very expressive.\n\nANTICIPATION: A chord tone sounded early, before the harmony changes to it.\n\nPEDAL POINT: A sustained note (usually in the bass) while harmonies change above it."},
      {type:"vocal", text:"In Baroque cantatas, motets, and oratorios, the vocal line is full of non-chord tones — suspensions, passing notes, and appoggiature. When you sing a suspension, you are creating a momentary dissonance against the harmony, which then resolves. That moment of tension-and-release is where much of the expressiveness lies. Handel, Bach, and Purcell were masters of suspensions in vocal writing — listen for them and let the resolution feel like a sigh of relief."},
    ],
    quiz:[
      {q:"In figured bass, the symbol '6/4' indicates:",opts:["Root position","First inversion","Second inversion","Third inversion of a 7th chord"],ans:2},
      {q:"An unfigured bass note (no numbers) in Baroque music indicates:",opts:["No chord","A 7th chord","A root-position triad","A second-inversion chord"],ans:2},
      {q:"The figure '6/5' represents:",opts:["Root-position 7th chord","Second inversion triad","First inversion 7th chord","Third inversion 7th chord"],ans:2},
      {q:"A SUSPENSION is a non-chord tone that:",opts:["Is approached by leap","Steps away and returns","Is held from the previous chord and resolves downward","Is played before the chord change"],ans:2},
      {q:"A PASSING NOTE is characterised by:",opts:["Leaping to an unstable note","Stepwise movement between two chord tones","Being held from the previous beat","Resolving upward by step"],ans:1},
      {q:"The figured bass symbol '4/2' or '2' indicates which chord position?",opts:["Root position","First inversion","Second inversion","Third inversion (7th in bass)"],ans:3},
      {q:"An APPOGGIATURA differs from a suspension because it is:",opts:["Always soft","Approached by leap (not prepared)","Only used in minor keys","Never resolved"],ans:1},
      {q:"A PEDAL POINT is typically found in which voice?",opts:["Soprano","Alto","Tenor","Bass (usually, though soprano pedals exist)"],ans:3},
    ]
  },
]},

{
  grade:7, title:"Counterpoint & Form",
  subtitle:"Fugue, Modulation & Musical Structure",
  lessons:[
  {
    id:"g7l1", title:"Musical Forms & Structures", icon:"📐",
    content:[
      {type:"intro", text:"Musical form is the architecture of a composition — the large-scale plan that determines how sections relate to each other, where tension builds, where it releases, and how the whole piece makes emotional sense. Understanding form is like reading a map before a journey: it tells you where you are, where you're going, and what to expect around the corner."},
      {type:"table", headers:["Form","Structure","Key Features","Common Examples"],
        rows:[
          ["Binary (AB)","Two sections (A, B), each often repeated","A ends in dominant/relative major; B returns to tonic","Baroque dances: sarabande, gigue, allemande"],
          ["Ternary (ABA)","Three sections: A, contrasting B, return of A","B usually in related key; A may be varied on return","Minuet & Trio, da capo aria, most slow movements"],
          ["Rondo","ABACA or ABACABA","Refrain A alternates with contrasting episodes","Mozart/Beethoven finales, many concerto last movements"],
          ["Sonata Form","Expo – Dev – Recap","2 subjects, development, recapitulation; 1st mvt form","Symphonies, sonatas, string quartets"],
          ["Theme & Variations","A A' A'' A'''","Theme stated, then varied multiple times","Beethoven 'Diabelli', Britten 'Young Person's Guide'"],
          ["Strophic","AAAA...","Same music for every verse","Hymns, folk songs, simple lieder"],
          ["Through-composed","ABCD...","New music for each section/verse","Many Schubert lieder, operatic scenas"],
          ["Fugue","Exposition + episodes + entries","Subject enters in all voices; polyphonic","Bach's 48 Preludes & Fugues, WTC"],
          ["Da Capo Aria","ABA'","A, contrasting B, then repeat A with ornaments","Baroque opera: Handel, Vivaldi, Purcell arias"],
          ["Verse-Chorus","ABABAB...","Alternating verse and chorus","Pop music, most contemporary songs"],
      ]},
      {type:"rule", title:"Sonata Form — The Most Complex", text:"Sonata form (also called first-movement form or sonata-allegro form) is the most sophisticated single-movement structure in the Classical canon:\n\nEXPOSITION:\n• FIRST SUBJECT (P theme): In the tonic key; main character theme\n• TRANSITION (Bridge): Modulates to new key\n• SECOND SUBJECT (S theme): In the dominant (major) or relative major (minor); contrasting character\n• CODETTA: Closes the exposition; often perfect cadence in dominant key\n[Often repeated]\n\nDEVELOPMENT:\n• Fragments of themes from exposition are manipulated\n• Modulations through many keys\n• Motivic fragmentation, augmentation, combination\n• Builds tension toward the RETRANSITION (usually on dominant pedal)\n\nRECAPITULATION:\n• Both subjects return — now BOTH in the tonic key\n• Resolves the tonal tension created by the exposition\n• Often followed by a CODA"},
      {type:"rule", title:"Da Capo Aria — Essential for Vocalists", text:"The da capo aria is the dominant vocal form of the Baroque period (1600–1750). Structure:\n\nSECTION A: Full aria in the home key. Complete in itself.\nSECTION B: Contrasting material — usually different key (relative major/minor), different mood, often simpler texture.\nDA CAPO: Return to Section A from the beginning ('da capo' = 'from the head').\nFINE: End at the marked point.\n\nCRITICAL PERFORMANCE CONVENTION: When Section A is repeated, the singer is expected to ADD IMPROVISED ORNAMENTS — trills, passing notes, cadenzas, dynamic variations. The printed notes are a skeleton; ornamentation is the flesh. This tradition applies to Baroque works by Handel, Vivaldi, Purcell, and early Mozart.\n\nModern early music specialists like Emma Kirkby, Andreas Scholl, and Joyce DiDonato are celebrated for their idiomatic ornamentation of da capo arias."},
      {type:"didyouknow", text:"The 'exposition' in sonata form is so named because the themes are 'exposed' (introduced) for the first time. The 'development' 'develops' those themes. The 'recapitulation' brings them back ('re-captures' them). These Latin-based terms were not actually used by Mozart or Beethoven — they were invented by 19th-century theorists analysing the music retrospectively!"},
      {type:"vocal", text:"Knowing the form of what you're singing is not academic — it's interpretive gold. In a da capo aria, the B section offers emotional contrast: if A is triumphant, B might be pleading. The return of A is not a mere repetition — it is a return enriched by experience, and your ornamentation tells the audience you've grown through B. In a strophic song, each verse has the same music but different text — your challenge is to make the same melody feel fresh with different emotional content each time."},
    ],
    quiz:[
      {q:"What does 'da capo' mean?",opts:["To the end","From the sign","From the beginning","Repeat once"],ans:2},
      {q:"In sonata form, the second subject is typically presented in which key during the EXPOSITION?",opts:["Tonic","Subdominant","Dominant (or relative major in minor keys)","Submediant"],ans:2},
      {q:"Strophic form means:",opts:["Always three sections","The same music is used for each verse","New music for every section","A and B alternate throughout"],ans:1},
      {q:"The DEVELOPMENT section of sonata form is characterised by:",opts:["Introduction of new themes","Both subjects in the tonic","Motivic manipulation and modulation through many keys","A return to the opening theme"],ans:2},
      {q:"In a da capo aria, what is expected of the singer during the repeat of Section A?",opts:["Sing it exactly as written","Sing more loudly","Add improvised ornaments to the melody","Skip to the end"],ans:2},
      {q:"Rondo form is typically described as:",opts:["ABA","ABCDE","ABACA or ABACABA","AABB"],ans:2},
      {q:"Theme and Variations form involves:",opts:["The theme played once then replaced","A theme stated and then repeated in modified/varied forms","A theme in one key then another","Two contrasting themes alternating"],ans:1},
      {q:"Through-composed form (durchkomponiert) means:",opts:["All verses use the same music","The music continuously changes throughout with no repeated sections","It must be played quickly","It is written for through bass (continuo)"],ans:1},
    ]
  },
  {
    id:"g7l2", title:"Modulation — Moving Between Keys", icon:"🔀",
    content:[
      {type:"intro", text:"Modulation is the process of moving from one key to another within a single composition. It is one of the most powerful expressive tools in a composer's arsenal — a well-placed modulation can create relief, surprise, drama, or a sense of journey. All extended tonal music modulates; understanding how and why is essential for both analysis and composition."},
      {type:"rule", title:"Why Composers Modulate", text:"Modulation serves several musical purposes:\n\n1. TONAL CONTRAST: Moving to a new key gives the music a fresh tonal 'colour'\n2. STRUCTURAL FUNCTION: The move to the dominant in a sonata exposition is a structural necessity\n3. EMOTIONAL EXPRESSION: Moving to the relative minor darkens the mood; moving to the major brightens it\n4. VARIETY AND MOMENTUM: Long passages in a single key can feel static; modulation creates forward drive\n5. RETURN AND RESOLUTION: Coming back to the home key after modulation creates satisfaction"},
      {type:"table", headers:["Modulation Type","Description","Example (from C major)","Effect"],
        rows:[
          ["To Dominant (V)","Most common; add raised 7th of new key","C major → G major (F# appears)","Brightening; forward motion; standard in sonata form"],
          ["To Subdominant (IV)","Darker, more grounded; add flatted 7th","C major → F major (Bb appears)","Settling; warmth; relaxation"],
          ["To Relative Minor","Same key sig; shift tonal centre to vi","C major → A minor","Emotional darkening; melancholy"],
          ["To Relative Major","From minor; shift to III of minor","A minor → C major","Brightening; resolution"],
          ["To Parallel Minor/Major","Same tonic; modal shift","C major → C minor","Sudden mood shift; Romantic device"],
          ["Pivot Chord","A chord common to both keys, reinterpreted","Am = vi in C major = ii in G major","Smooth, seamless; ears barely notice"],
          ["Chromatic","Abrupt chromatic alteration signals new key","C major → Db major (semitone)","Dramatic; jarring; effective for shock"],
          ["Enharmonic","Respelling a chord to reach a distant key","G7 respelt as Ab7 (German +6)","Remote key change; Romantic era"],
      ]},
      {type:"rule", title:"The Pivot Chord Modulation — The Smoothest Technique", text:"A pivot chord (also called a common chord) belongs to BOTH the old key and the new key. The chord sounds like it is in the first key, then on its second occurrence it is reinterpreted as functioning in the new key.\n\nExample: C major modulating to G major\n• The chord Am (vi in C major) is the SAME CHORD as ii in G major\n• At the point of the Am chord, the harmony pivots: 'this Am was vi in C, but from now on it's ii in G'\n• The next chord confirms G major with a perfect cadence: D (V) → G (I) in G major\n\nPivot chords make modulation feel inevitable and natural — the listener barely notices the key has changed until the new tonic is confirmed."},
      {type:"rule", title:"Confirming the New Key — The Cadence", text:"A modulation is not just 'using a note from another key' — it requires establishing the new key with a CADENCE (usually a perfect cadence: V → I in the new key).\n\nSteps for analysing a modulation:\n1. Notice new accidentals appearing\n2. Identify which key those accidentals suggest\n3. Find the pivot chord (last chord that fits both keys)\n4. Confirm the new key with its cadence (V7 → I)\n5. State: 'The music modulates from [old key] to [new key] via a pivot chord [chord name = Roman numeral in old key = Roman numeral in new key]'"},
      {type:"vocal", text:"Modulations are moments when the singer must mentally 're-tune' their tonal centre. When music modulates from C major to G major, your inner ear's 'Do' must shift to G. Professional sight-readers do this automatically. Beginners often stay in the original key mentally and go sharp or flat as a result.\n\nPractice: when you hear a modulation, immediately sing the new tonic (the new 'Do') in your head. This 're-anchoring' is the key skill. In choral rehearsals, if the choir goes flat on a modulation, it's usually because singers haven't mentally moved to the new key."},
    ],
    quiz:[
      {q:"The smoothest type of modulation uses:",opts:["A chromatic alteration","An enharmonic respelling","A pivot chord common to both keys","A sudden jump to the new key"],ans:2},
      {q:"C major modulating to A minor is called:",opts:["Dominant modulation","Parallel modulation","Relative modulation","Chromatic modulation"],ans:2},
      {q:"A pivot chord is defined as:",opts:["A chord played on the beat before the new key","A chord that belongs to both the old and new key simultaneously","A diminished chord only","The first chord in the new key"],ans:1},
      {q:"To confirm a modulation, what must appear in the new key?",opts:["A key signature change","A double bar line","A cadence (usually perfect) in the new key","A new theme"],ans:2},
      {q:"C major modulating to C minor is called a _____ modulation:",opts:["Relative","Dominant","Parallel","Enharmonic"],ans:2},
      {q:"When C major modulates to G major, which new accidental appears?",opts:["Bb","Eb","F#","C#"],ans:2},
      {q:"Enharmonic modulation involves:",opts:["Moving to a key a semitone away","Respelling a chord to reach a distant key","Using only diatonic chords","Staying in the same key"],ans:1},
      {q:"In a sonata form EXPOSITION, the second subject's modulation to the dominant serves what purpose?",opts:["To make the piece longer","To provide structural tonal contrast and tension requiring resolution in the recapitulation","To introduce a new instrument","To mark the middle of the piece"],ans:1},
    ]
  },
]},

{
  grade:8, title:"Mastery",
  subtitle:"Chromatic Harmony, Modes & Style Analysis",
  lessons:[
  {
    id:"g8l1", title:"Modes & Extended Scales", icon:"🌙",
    content:[
      {type:"intro", text:"The seven modes of the major scale represent the full palette of diatonic tonality. Each mode is a rotation of the major scale starting from a different degree, but each has a completely distinct character, emotional quality, and historical usage. Beyond modes, the 20th century introduced pentatonic, whole-tone, octatonic, and other scales that expanded the harmonic language of Western music enormously."},
      {type:"rule", title:"Understanding Modes — The Essential Principle", text:"All seven modes use the SAME set of notes as a major scale but treat a DIFFERENT note as 'home' (the tonic). This shift of tonal centre completely changes the modal colour.\n\nFor C major scale notes (C D E F G A B):\n• Starting on C = Ionian (= C major)\n• Starting on D = Dorian (D E F G A B C D)\n• Starting on E = Phrygian (E F G A B C D E)\n• Starting on F = Lydian (F G A B C D E F)\n• Starting on G = Mixolydian (G A B C D E F G)\n• Starting on A = Aeolian (A B C D E F G A = A natural minor)\n• Starting on B = Locrian (B C D E F G A B)"},
      {type:"table", headers:["Mode","Degree","Alterations vs Major","Semitone Pattern","Character","Famous Examples"],
        rows:[
          ["Ionian","1st","None (= major)","T T S T T T S","Bright, stable, resolved","C major — Western 'default'"],
          ["Dorian","2nd","♭3, ♭7","T S T T T S T","Minor with raised 6th; soulful","Scarborough Fair; Miles Davis 'So What'"],
          ["Phrygian","3rd","♭2, ♭3, ♭6, ♭7","S T T T S T T","Dark, Spanish, flamenco","Flamenco; metal; Ravel Bolero bass"],
          ["Lydian","4th","♯4","T T T S T T S","Dreamy, floating, magical","John Williams film scores; Simpsons theme"],
          ["Mixolydian","5th","♭7","T T S T T S T","Major with bluesy 7th","Rock, blues, folk, Celtic"],
          ["Aeolian","6th","♭3, ♭6, ♭7","T S T T S T T","Dark, melancholic (= natural minor)","Most minor-key classical music"],
          ["Locrian","7th","♭2, ♭3, ♭5, ♭6, ♭7","S T T S T T T","Extremely dark, unstable, has no tonic triad","Rare; avant-garde; half-diminished"],
      ]},
      {type:"rule", title:"Non-Diatonic Scales", text:"Beyond the 7 modes, composers and improvisers use many other scales:\n\nPENTATONIC (Major): 5-note scale — C D E G A. Omits the 'tension' semitones. Used in folk, blues, pop, Asian music.\n\nPENTATONIC (Minor): A C D E G. The basis of blues guitar and much rock music.\n\nWHOLE TONE: 6 notes, all whole tones apart — C D E F# G# Bb C. Debussy used this extensively. No leading tone; creates ambiguous, floating quality.\n\nOCTATONIC / DIMINISHED: Alternating T-S pattern — 8 notes. C D Eb F F# G# A B C. Used by Bartók, Stravinsky, jazz. Symmetrical structure.\n\nCHROMATIC: All 12 semitones — C C# D D# E F F# G G# A A# B C. Full gamut of Western pitches."},
      {type:"vocal", text:"Gregorian chant (700–1500 AD) used the church modes exclusively: Dorian, Phrygian, Lydian, Mixolydian, and their plagal variants. When you sing plainchant, you are hearing these modes in their original context. Contemporary worship music, folk, Celtic song, and art song all use modes. Recognising a Dorian melody (minor-ish with a bright 6th) or a Mixolydian melody (major-ish with a flatted 7th) — as in many Ed Sheeran songs! — makes you a more sophisticated musical analyst and performer."},
    ],
    quiz:[
      {q:"Dorian mode differs from natural minor (Aeolian) by having a:",opts:["Raised 2nd","Raised 6th","Raised 3rd","Raised 7th"],ans:1},
      {q:"Which mode is identical to the natural minor scale?",opts:["Dorian","Phrygian","Aeolian","Locrian"],ans:2},
      {q:"Lydian mode has which distinctive feature?",opts:["Flattened 7th","Flattened 2nd","Raised 4th (#4)","Flattened 3rd"],ans:2},
      {q:"Mixolydian sounds like a major scale but with:",opts:["A flat 3rd","A flat 6th","A flat 7th","A raised 4th"],ans:2},
      {q:"The whole-tone scale contains how many notes per octave?",opts:["5","6","7","8"],ans:1},
      {q:"Phrygian mode is characterised by a:",opts:["Raised 4th","Flat 2nd — a distinctive semitone step from 1 to 2","Flat 7th only","Major 3rd"],ans:1},
      {q:"All seven modes use the same notes as a major scale, but each starts on a different:",opts:["Interval","Degree (tonal centre)","Instrument","Dynamic level"],ans:1},
      {q:"Gregorian chant primarily used which set of scales?",opts:["Major and minor scales","The church modes (Dorian, Phrygian, Lydian, Mixolydian)","The whole-tone scale","The pentatonic scale"],ans:1},
    ]
  },
  {
    id:"g8l2", title:"Chromatic Harmony — Advanced Chords", icon:"♦",
    content:[
      {type:"intro", text:"Chromatic harmony extends beyond the diatonic chords of a key by using notes outside the scale. These chords create heightened tension, expressive colour, and the ability to move to distant keys. They are the hallmark of the Romantic style (Schubert, Chopin, Wagner, Brahms) but appear in all periods of Western music from the Baroque onward."},
      {type:"rule", title:"The Neapolitan Chord (bII or N)", text:"The Neapolitan is a MAJOR triad built on the FLATTENED 2nd degree of the scale. It nearly always appears in FIRST INVERSION (called the Neapolitan 6th, or N6).\n\nIn C major/minor: the Neapolitan = Db major (Db – F – Ab)\nIn first inversion: F – Ab – Db (F in the bass)\n\nRoman numeral: bII6 or N6\n\nFUNCTION: Pre-dominant — it typically moves to V or to I6/4 → V.\nSounds intensely dark and tragic, especially in minor keys.\n\nCommon examples: Schubert 'Der Erlkönig', Beethoven 'Moonlight Sonata' 1st movement, Chopin's Funeral March."},
      {type:"rule", title:"Augmented 6th Chords", text:"Augmented 6th chords all contain the interval of an augmented 6th (Ab to F# in C major = 10 semitones). This interval ALWAYS expands outward to a perfect octave on G (the dominant). There are three types:\n\nITALIAN (It+6): Ab – C – F# (3 notes; root doubled)\nFRENCH (Fr+6): Ab – C – D – F# (4 notes; adds the 2nd)\nGERMAN (Gr+6): Ab – C – Eb – F# (4 notes; adds the ♭3; sounds like a dominant 7th)\n\nAll resolve: F# rises to G; Ab falls to G. The chord resolves to V (the chord on G).\n\nIn Roman numerals: written as It+6, Fr+6, Gr+6 (or It6, Fr6, Gr6)\n\nThe German +6 often needs an intermediate I6/4 chord before V to avoid parallel 5ths."},
      {type:"table", headers:["Chord","Notes in A minor","Resolution Target","Emotional Colour","Typical Context"],
        rows:[
          ["Neapolitan 6th (N6 / bII6)","F – Bb – D (Bb major, 1st inv.)","→ V (E major)","Tragic, dark, intense","Minor key climaxes; pre-dominant"],
          ["Italian Aug. 6th (It+6)","F – A – D# (enharmonic: Eb=D#)","→ V","Sharp, brilliant approach to V","Beethoven, Schubert cadences"],
          ["French Aug. 6th (Fr+6)","F – A – B – D#","→ V","Richer, slightly jazz-influenced","French Romantic music; Brahms"],
          ["German Aug. 6th (Gr+6)","F – A – C – D#","→ I6/4 → V","Richest, most ambiguous (=V7 respelt)","All Romantic composers"],
          ["Fully dim. 7th (o7)","G# – B – D – F","Ambiguous (resolves multiple ways)","Maximum tension","Dramatic moments; opera storms"],
          ["Half-dim. 7th (ø7)","G# – B – D – F#","→ i (via V)","Yearning, unresolved longing","Tristan chord; Romantic lieder"],
      ]},
      {type:"rule", title:"Modal Mixture (Chromatic Borrowing)", text:"Modal mixture (or chromatic borrowing) means using chords from the PARALLEL minor in a major context, or vice versa. This adds chromatic colour without fully modulating.\n\nIn C major, commonly borrowed chords from C minor include:\n• iv (F minor) — a darkened IV; very expressive\n• bVI (Ab major) — the chromatic mediant; magical colour shift\n• bVII (Bb major) — used in rock and pop extensively\n• ii° (D diminished) — replaces diatonic ii minor\n\nThe bVI chord (chromatic mediant) is particularly striking — its root is a major/minor 3rd from the tonic with no shared diatonic notes. Schubert is the master of chromatic mediant relationships."},
      {type:"vocal", text:"Romantic art songs (Lieder) — Schubert's 'Die schöne Müllerin', Schumann's 'Dichterliebe', Brahms' 'Four Serious Songs' — are saturated with these chords. As a singer, you will physically feel the harmonic tension of an augmented 6th chord or a Neapolitan 6th building beneath your voice. The Neapolitan chord is particularly devastating in minor keys — it has a quality of tragic inevitability. Listen to the Neapolitan in Schubert's 'Der Tod und das Mädchen' (Death and the Maiden) and you will hear exactly what it does emotionally."},
    ],
    quiz:[
      {q:"The Neapolitan chord is a major triad built on the:",opts:["Tonic","Raised 2nd","Flattened 2nd","Dominant"],ans:2},
      {q:"The Neapolitan chord almost always appears in which inversion?",opts:["Root position","First inversion (N6)","Second inversion","Third inversion"],ans:1},
      {q:"All three augmented 6th chords share which characteristic?",opts:["They all contain a tritone","They all contain an augmented 6th interval that expands to an octave on the dominant","They all move directly to tonic","They are all built on the 4th degree"],ans:1},
      {q:"The German augmented 6th (Gr+6) sounds identical to which more common chord?",opts:["A major triad","A minor 7th chord","A dominant 7th chord (V7)","A diminished 7th chord"],ans:2},
      {q:"Modal mixture in C major involves borrowing chords from:",opts:["G major","F major","C minor","A minor"],ans:2},
      {q:"The bVI chord in C major (chromatic mediant) is:",opts:["F major","Ab major","Bb major","Gb major"],ans:1},
      {q:"A fully diminished 7th chord divides the octave into four equal intervals of:",opts:["Major 2nds","Minor 3rds","Perfect 4ths","Tritones"],ans:1},
      {q:"The French augmented 6th (Fr+6) differs from the Italian (It+6) by including:",opts:["A flat 3rd","A major 2nd above the root","A perfect 5th","A minor 7th"],ans:1},
    ]
  },
  {
    id:"g8l3", title:"Historical Styles & Score Reading", icon:"🎭",
    content:[
      {type:"intro", text:"A truly complete musician can place any piece of music in its historical context — recognising stylistic features, understanding the composer's artistic priorities, and reading the full orchestral or vocal score. At Grade 8 level, this analytical breadth is as important as your technical harmonic knowledge."},
      {type:"table", headers:["Period","Dates","Key Features","Vocal Style & Forms","Key Composers"],
        rows:[
          ["Medieval","500–1400","Monophony, organum, modes, no bar lines","Gregorian chant, troubadour song, organum","Hildegard, Pérotin, Machaut"],
          ["Renaissance","1400–1600","Polyphony, word-painting, modal, a cappella","Mass, motet, madrigal, chanson","Palestrina, Lassus, Byrd, Tallis, Monteverdi (early)"],
          ["Baroque","1600–1750","Continuo, ornate melody, major/minor, terraced dynamics","Opera, oratorio, cantata, da capo aria, recitative","Bach, Handel, Vivaldi, Purcell, Monteverdi"],
          ["Classical","1750–1820","Homophony, regular phrases, sonata form, restrained","Opera seria/buffa, symphony, string quartet","Haydn, Mozart, Beethoven (early)"],
          ["Romantic","1820–1900","Chromaticism, large forces, programme music, extended forms","Lieder, opera (verismo/grand), song cycle","Schubert, Schumann, Brahms, Wagner, Verdi, Puccini, Mahler"],
          ["20th/21st C","1900–present","Atonality, serialism, neo-classicism, minimalism, jazz fusion","Extended techniques, sprechgesang, musical theatre","Debussy, Stravinsky, Britten, Shostakovich, Messiaen, Glass"],
      ]},
      {type:"rule", title:"Orchestral Score Reading — Layout", text:"In a full orchestral score, instruments are grouped by family from top to bottom:\n\n1. WOODWIND: Piccolo, Flutes, Oboes, Cor Anglais, Clarinets (Bb, A, Eb, Bass), Bassoons, Contrabassoon\n2. BRASS: Horns (1/2, 3/4), Trumpets, Trombones (Tenor 1/2, Bass), Tuba\n3. PERCUSSION: Timpani first, then other percussion (alphabetical or by pitch: xylophone, glockenspiel, etc.)\n4. KEYBOARD/HARP: Harp, Piano, Celesta, Organ\n5. VOICES: Soprano, Mezzo, Alto, Tenor, Baritone, Bass (with soloists above chorus)\n6. STRINGS: 1st Violins, 2nd Violins, Violas, Cellos, Double Basses\n\nStrings are ALWAYS at the bottom of the score. Voices appear above the strings in orchestral-vocal scores (cantata, oratorio, opera)."},
      {type:"rule", title:"Stylistic Analysis — What to Look For", text:"When analysing a score extract's style and period:\n\nMELODY: Conjunct (stepwise) or disjunct (leaping)? Ornamented? Modal or tonal? Range?\nRHYTHM: Regular or irregular? Dance patterns? Dotted rhythms (Baroque)? Cross-rhythms (20th C)?\nHARMONY: Diatonic or chromatic? Dissonance level? Recognisable cadences? Extended chords?\nTEXTURE: Monophonic, homophonic, polyphonic, or heterophonic? Number of parts?\nDYNAMICS: Terraced (Baroque) or graduated (Classical+)? Wide range or narrow?\nFORM: Clear phrase structure? Binary, ternary, strophic, through-composed?\nINSTRUMENTATION: Baroque continuo? Classical strings-dominated? Romantic full orchestra?\nPERFORMANCE MARKS: Many expression marks (Romantic) or few (Baroque/Renaissance)?"},
      {type:"vocal", text:"Score-reading literacy is the mark of a professional musician. For a singer, reading the full orchestral score while performing means you can:\n• Anticipate your cue from the orchestra before the conductor gives it\n• Understand your harmonic context at all times\n• Recognise when the orchestra has an important countermelody (and relate to it)\n• Spot errors in rehearsal\n\nLeonard Bernstein famously said that a conductor should know the score so well they could conduct it from memory. While vocalists don't need this level of score internalisation, being able to follow a full orchestral score during a rehearsal is a fundamental professional skill."},
    ],
    quiz:[
      {q:"In a full orchestral score, which instrument family appears at the BOTTOM?",opts:["Brass","Woodwind","Strings","Percussion"],ans:2},
      {q:"Terraced dynamics (sudden changes between loud and soft with no gradations) are characteristic of which period?",opts:["Romantic","Classical","Baroque","20th Century"],ans:2},
      {q:"The da capo aria, basso continuo, and ornamented melody are hallmarks of which period?",opts:["Renaissance","Classical","Baroque","Romantic"],ans:2},
      {q:"Sprechgesang is an extended vocal technique meaning:",opts:["Singing very high","Speech-song (between speaking and singing)","Whispered singing","Fast ornamental passages"],ans:1},
      {q:"Word-painting (text-painting) — where music imitates the meaning of words — is particularly associated with:",opts:["Baroque music","Renaissance polyphony (especially madrigals)","20th century atonalism","Classical homophony"],ans:1},
      {q:"In an orchestral score, where do the VOICES appear relative to the strings?",opts:["Above the strings","Below the strings","Interleaved with the strings","On a separate page"],ans:0},
      {q:"The Lied (pl. Lieder) — art song for voice and piano — reached its peak with which composer?",opts:["Bach","Handel","Schubert","Debussy"],ans:2},
      {q:"Minimalism — characterised by repetitive patterns and gradual change — is associated with which period?",opts:["Renaissance","Baroque","Classical","20th/21st Century"],ans:3},
    ]
  },
]},
];

// ─── Storage ─────────────────────────────────────────────────────────────────
async function loadProgress() {
  try { const r = await window.storage.get("tcl_v2_progress"); return r ? JSON.parse(r.value) : {}; }
  catch { return {}; }
}
async function saveProgress(p) {
  try { await window.storage.set("tcl_v2_progress", JSON.stringify(p)); } catch {}
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────
function ProgressBar({ value, max, color = C.gold, height = 7 }) {
  const pct = max === 0 ? 0 : Math.round((value / max) * 100);
  return (
    <div style={{ background: C.border, borderRadius: 99, height, overflow: "hidden" }}>
      <div style={{ width: `${pct}%`, height: "100%", borderRadius: 99,
        background: `linear-gradient(90deg, ${color}, ${color}cc)`, transition: "width .7s ease" }} />
    </div>
  );
}

function Badge({ text, color = C.gold }) {
  return (
    <span style={{ background: color + "22", color, border: `1px solid ${color}44`,
      borderRadius: 4, padding: "2px 9px", fontSize: 11,
      fontFamily: "'JetBrains Mono',monospace", fontWeight: 500, letterSpacing: 1 }}>
      {text}
    </span>
  );
}

// ─── Content Renderer ─────────────────────────────────────────────────────────
function LessonContent({ lesson }) {
  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {lesson.content.map((block, i) => {
        if (block.type === "intro") return (
          <p key={i} style={{ color: C.cream, fontSize: 17, lineHeight: 1.8,
            fontFamily: "'Crimson Pro',serif", borderLeft: `4px solid ${C.gold}`,
            paddingLeft: 18, marginBottom: 4 }}>
            {block.text}
          </p>
        );

        if (block.type === "section") return (
          <h3 key={i} style={{ color: C.goldLight, fontFamily: "'Playfair Display',serif",
            fontSize: 18, fontWeight: 700, borderBottom: `1px solid ${C.borderGold}`,
            paddingBottom: 6, marginTop: 8 }}>
            {block.title}
          </h3>
        );

        if (block.type === "body") return (
          <p key={i} style={{ color: C.cream, fontSize: 15.5, lineHeight: 1.75,
            fontFamily: "'Crimson Pro',serif", whiteSpace: "pre-line" }}>
            {block.text}
          </p>
        );

        if (block.type === "rule") return (
          <div key={i} style={{ background: "linear-gradient(135deg,#131f38,#0f1a30)",
            border: `1.5px solid ${C.borderGold}`, borderRadius: 12, padding: "18px 22px" }}>
            <div style={{ color: C.gold, fontFamily: "'Playfair Display',serif",
              fontWeight: 700, fontSize: 14, marginBottom: 10, letterSpacing: 0.5,
              display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 18 }}>📖</span> {block.title}
            </div>
            <p style={{ color: C.cream, fontSize: 15, lineHeight: 1.75,
              fontFamily: "'Crimson Pro',serif", whiteSpace: "pre-line" }}>
              {block.text}
            </p>
          </div>
        );

        if (block.type === "vocal") return (
          <div key={i} style={{ background: "#0a1e30", border: `1.5px solid #1b4f8a88`,
            borderRadius: 12, padding: "16px 20px" }}>
            <div style={{ color: "#5ba3e0", fontFamily: "'Playfair Display',serif",
              fontWeight: 700, fontSize: 13, marginBottom: 8, letterSpacing: 0.5 }}>
              🎤 VOCAL APPLICATION
            </div>
            <p style={{ color: "#c5dff5", fontSize: 15.5, lineHeight: 1.75,
              fontFamily: "'Crimson Pro',serif" }}>
              {block.text}
            </p>
          </div>
        );

        if (block.type === "didyouknow") return (
          <div key={i} style={{ background: "#17110a", border: `1.5px solid ${C.goldDim}`,
            borderRadius: 12, padding: "14px 18px" }}>
            <div style={{ color: C.gold, fontFamily: "'Playfair Display',serif",
              fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
              💡 DID YOU KNOW?
            </div>
            <p style={{ color: "#e8d9b5", fontSize: 15, lineHeight: 1.7,
              fontFamily: "'Crimson Pro',serif", fontStyle: "italic" }}>
              {block.text}
            </p>
          </div>
        );

        if (block.type === "exercise") return (
          <div key={i} style={{ background: "#0d1c10", border: `1.5px solid #2e7d4488`,
            borderRadius: 12, padding: "16px 20px" }}>
            <div style={{ color: "#4caf50", fontFamily: "'Playfair Display',serif",
              fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
              ✏️ {block.title}
            </div>
            <p style={{ color: "#b8debb", fontSize: 15, lineHeight: 1.75,
              fontFamily: "'JetBrains Mono',monospace", fontSize: 13, whiteSpace: "pre-line" }}>
              {block.text}
            </p>
          </div>
        );

        if (block.type === "hierarchy") return (
          <div key={i} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {block.items.map((item, j) => (
              <div key={j} style={{ display: "flex", alignItems: "center", gap: 12,
                paddingLeft: j * 16, padding: "8px 14px",
                background: j % 2 === 0 ? C.bgCard : C.bgHover,
                borderLeft: `3px solid ${C.gold}${Math.round(255 * (1 - j * 0.12)).toString(16).padStart(2,"0")}`,
                borderRadius: 6 }}>
                <div style={{ fontFamily: "'JetBrains Mono',monospace", color: C.goldLight,
                  fontSize: 13, minWidth: 90 }}>{item.value}</div>
                <div>
                  <div style={{ color: C.cream, fontSize: 14, fontWeight: 600 }}>{item.label}</div>
                  {item.sub && <div style={{ color: C.grey, fontSize: 12 }}>{item.sub}</div>}
                </div>
              </div>
            ))}
          </div>
        );

        if (block.type === "table") return (
          <div key={i} style={{ overflowX: "auto", borderRadius: 10, border: `1px solid ${C.border}` }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
              <thead>
                <tr>
                  {block.headers.map((h, j) => (
                    <th key={j} style={{ background: C.blue, color: C.white,
                      padding: "10px 14px", textAlign: "left",
                      fontFamily: "'Playfair Display',serif", fontWeight: 600, fontSize: 13,
                      borderRight: j < block.headers.length - 1 ? `1px solid #2a5a9a` : "none" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, ri) => (
                  <tr key={ri} style={{ background: ri % 2 === 0 ? C.bgCard : C.bgHover }}>
                    {row.map((cell, ci) => (
                      <td key={ci} style={{ padding: "9px 14px",
                        color: ci === 0 ? C.goldLight : C.cream,
                        fontWeight: ci === 0 ? 600 : 400,
                        fontFamily: ci === 0 ? "'JetBrains Mono',monospace" : "'Crimson Pro',serif",
                        fontSize: ci === 0 ? 12.5 : 13.5,
                        borderBottom: `1px solid ${C.border}`,
                        borderRight: ci < row.length - 1 ? `1px solid ${C.border}` : "none",
                        whiteSpace: ci === 0 ? "nowrap" : "normal" }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        return null;
      })}
    </div>
  );
}

// ─── Quiz ─────────────────────────────────────────────────────────────────────
function Quiz({ quiz, onComplete }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const q = quiz[current];

  const handleSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = idx === q.ans;
    setTimeout(() => {
      const newAnswers = [...answers, { correct }];
      if (current + 1 < quiz.length) {
        setTimeout(() => {
          setCurrent(c => c + 1);
          setSelected(null);
          setAnimKey(k => k + 1);
        }, 1000);
      } else {
        setAnswers(newAnswers);
        setShowResult(true);
        return;
      }
      setAnswers(newAnswers);
    }, 900);
  };

  const allAnswers = [...answers, selected !== null ? { correct: selected === q.ans } : null].filter(Boolean);
  const score = allAnswers.filter(a => a.correct).length;

  const reset = () => { setCurrent(0); setSelected(null); setAnswers([]); setShowResult(false); setAnimKey(k => k + 1); };

  if (showResult) {
    const pct = Math.round((score / quiz.length) * 100);
    const passed = pct >= 75;
    const stars = pct === 100 ? 3 : pct >= 85 ? 2 : pct >= 75 ? 1 : 0;
    return (
      <div className="fade-in" style={{ textAlign: "center", padding: "36px 0" }}>
        <div style={{ fontSize: 64, marginBottom: 12 }}>
          {pct === 100 ? "🏆" : pct >= 75 ? "⭐" : "📚"}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 16 }}>
          {[0, 1, 2].map(s => (
            <span key={s} style={{ fontSize: 28, opacity: s < stars ? 1 : 0.25 }}>★</span>
          ))}
        </div>
        <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 30, fontWeight: 700,
          color: passed ? C.gold : C.grey, marginBottom: 6 }}>
          {score} / {quiz.length}
        </div>
        <div style={{ color: passed ? C.success : C.warning, fontSize: 18, marginBottom: 8 }}>
          {pct}% — {pct === 100 ? "Perfect! Outstanding!" : pct >= 90 ? "Excellent!" : pct >= 75 ? "Well done — passed!" : "Not quite — review and try again."}
        </div>

        {/* Review wrong answers */}
        {!passed && (
          <div style={{ textAlign: "left", margin: "20px 0", background: C.bgCard,
            borderRadius: 10, padding: 16, border: `1px solid ${C.border}` }}>
            <div style={{ color: C.error, fontWeight: 700, marginBottom: 10, fontSize: 14 }}>
              Review incorrect answers:
            </div>
            {allAnswers.map((a, i) => !a.correct && (
              <div key={i} style={{ marginBottom: 8, paddingLeft: 12,
                borderLeft: `2px solid ${C.error}` }}>
                <div style={{ color: C.cream, fontSize: 13 }}>Q{i + 1}: {quiz[i].q}</div>
                <div style={{ color: C.success, fontSize: 12, marginTop: 3 }}>
                  ✓ {quiz[i].opts[quiz[i].ans]}
                </div>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 16 }}>
          <button onClick={reset}
            style={{ background: C.bgHover, color: C.cream, border: `1px solid ${C.border}`,
              borderRadius: 8, padding: "11px 22px", cursor: "pointer",
              fontFamily: "'Crimson Pro',serif", fontSize: 16 }}>
            Retry Quiz
          </button>
          <button onClick={() => onComplete(score, quiz.length)}
            style={{ background: passed ? C.gold : C.greyDark,
              color: passed ? "#000" : C.cream, border: "none", borderRadius: 8,
              padding: "11px 24px", cursor: "pointer",
              fontFamily: "'Crimson Pro',serif", fontSize: 16, fontWeight: 700 }}>
            {passed ? "Continue →" : "Continue Anyway →"}
          </button>
        </div>
      </div>
    );
  }

  const progress = ((current) / quiz.length) * 100;

  return (
    <div key={animKey} className="fade-in">
      {/* Progress */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <Badge text={`Q ${current + 1}/${quiz.length}`} />
        <div style={{ flex: 1 }}><ProgressBar value={current} max={quiz.length} /></div>
        <span style={{ color: C.grey, fontSize: 13, fontFamily: "'JetBrains Mono',monospace" }}>
          {Math.round(progress)}%
        </span>
      </div>

      {/* Running score */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        {answers.map((a, i) => (
          <span key={i} style={{ width: 20, height: 20, borderRadius: "50%",
            background: a.correct ? C.success : C.error,
            display: "inline-block", fontSize: 11, lineHeight: "20px",
            textAlign: "center", color: "#fff" }}>
            {a.correct ? "✓" : "✗"}
          </span>
        ))}
        {Array(quiz.length - answers.length).fill(0).map((_, i) => (
          <span key={i + answers.length} style={{ width: 20, height: 20, borderRadius: "50%",
            background: C.border, display: "inline-block" }} />
        ))}
      </div>

      {/* Question */}
      <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, color: C.cream,
        lineHeight: 1.6, marginBottom: 24, padding: "16px 20px",
        background: C.bgHover, borderRadius: 10, border: `1px solid ${C.border}` }}>
        {q.q}
      </div>

      {/* Options */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {q.opts.map((opt, i) => {
          let bg = C.bgCard, border = C.border, color = C.cream, icon = null;
          if (selected !== null) {
            if (i === q.ans) { bg = "#0d2e18"; border = C.success; color = C.success; icon = "✓"; }
            else if (i === selected && selected !== q.ans) { bg = "#2e0d0d"; border = C.error; color = C.error; icon = "✗"; }
          }
          return (
            <button key={i} onClick={() => handleSelect(i)} disabled={selected !== null}
              style={{ background: bg, border: `1.5px solid ${border}`, borderRadius: 10,
                padding: "13px 18px", color, textAlign: "left",
                cursor: selected !== null ? "default" : "pointer",
                fontFamily: "'Crimson Pro',serif", fontSize: 16, lineHeight: 1.5,
                transition: "all 0.2s", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 26, height: 26, borderRadius: "50%",
                background: C.bgHover, border: `1px solid ${C.border}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontFamily: "'JetBrains Mono',monospace",
                color: C.gold, flexShrink: 0 }}>
                {["A","B","C","D"][i]}
              </span>
              <span style={{ flex: 1 }}>{opt}</span>
              {icon && <span style={{ marginLeft: "auto", fontWeight: 700, fontSize: 18 }}>{icon}</span>}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="fade-in" style={{ marginTop: 16, padding: "12px 16px",
          background: selected === q.ans ? "#0d2e18" : "#1a0a0a",
          border: `1px solid ${selected === q.ans ? C.success : C.error}44`,
          borderRadius: 8, color: C.cream, fontSize: 14,
          fontFamily: "'Crimson Pro',serif" }}>
          {selected === q.ans
            ? "✓ Correct! Moving to next question…"
            : `✗ The correct answer was: "${q.opts[q.ans]}"`}
        </div>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [progress, setProgress] = useState({});
  const [activeGrade, setActiveGrade] = useState(0);
  const [activeLesson, setActiveLesson] = useState(null);
  const [phase, setPhase] = useState("lesson");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { loadProgress().then(p => { setProgress(p); setLoaded(true); }); }, []);

  const updateProgress = useCallback(async (lessonId, score, total) => {
    const p = { ...progress, [lessonId]: { score, total, done: score / total >= 0.75 } };
    setProgress(p);
    await saveProgress(p);
  }, [progress]);

  const totalLessons = CURRICULUM.reduce((s, g) => s + g.lessons.length, 0);
  const doneLessons = Object.values(progress).filter(v => v.done).length;
  const grade = CURRICULUM[activeGrade];
  const lesson = activeLesson !== null ? grade.lessons[activeLesson] : null;

  const goNext = () => {
    if (activeLesson < grade.lessons.length - 1) { setActiveLesson(l => l + 1); setPhase("lesson"); }
    else if (activeGrade < CURRICULUM.length - 1) { setActiveGrade(g => g + 1); setActiveLesson(0); setPhase("lesson"); }
    else setActiveLesson(null);
  };

  if (!loaded) return (
    <div style={{ background: C.bg, minHeight: "100vh", display: "flex",
      alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
      <div className="pulse" style={{ color: C.gold, fontFamily: "'Playfair Display',serif", fontSize: 24 }}>
        Trinity College London
      </div>
      <div style={{ color: C.grey, fontSize: 14 }}>Loading your progress…</div>
    </div>
  );

  return (
    <>
      <FontLoader />
      <div style={{ background: C.bg, minHeight: "100vh", display: "flex",
        flexDirection: "column", color: C.cream }}>

        {/* Header */}
        <header style={{ background: `linear-gradient(90deg,${C.navy},#111b2e)`,
          borderBottom: `1px solid ${C.borderGold}`, padding: "0 24px",
          height: 62, display: "flex", alignItems: "center", justifyContent: "space-between",
          flexShrink: 0, boxShadow: "0 2px 24px #00000077" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button onClick={() => setSidebarOpen(s => !s)}
              style={{ background: "none", border: "none", color: C.gold,
                cursor: "pointer", fontSize: 22 }}>☰</button>
            <div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700,
                color: C.gold, fontSize: 17 }}>Trinity College London</div>
              <div style={{ color: C.grey, fontSize: 11, letterSpacing: 2 }}>
                MUSIC THEORY · GRADES 1–8 · GENERAL & VOCAL
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: C.cream, fontSize: 12 }}>
                {doneLessons} of {totalLessons} lessons complete
              </div>
              <div style={{ width: 150, marginTop: 5 }}>
                <ProgressBar value={doneLessons} max={totalLessons} />
              </div>
            </div>
            <Badge text={`${Math.round((doneLessons / totalLessons) * 100)}%`} />
          </div>
        </header>

        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

          {/* Sidebar */}
          {sidebarOpen && (
            <aside style={{ width: 268, background: "#080e1c",
              borderRight: `1px solid ${C.border}`, overflowY: "auto", flexShrink: 0 }}>
              {CURRICULUM.map((g, gi) => {
                const done = g.lessons.filter(l => progress[l.id]?.done).length;
                const col = GRADE_COLORS[gi];
                const isActive = gi === activeGrade;
                return (
                  <div key={gi}>
                    <button onClick={() => { setActiveGrade(gi); setActiveLesson(null); }}
                      style={{ width: "100%", background: isActive ? `${col}1a` : "transparent",
                        border: "none", borderLeft: `3px solid ${isActive ? col : "transparent"}`,
                        padding: "13px 16px", cursor: "pointer", textAlign: "left" }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <div>
                          <div style={{ color: isActive ? col : C.grey,
                            fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 12,
                            letterSpacing: 1 }}>
                            GRADE {g.grade}
                          </div>
                          <div style={{ color: isActive ? C.cream : C.greyDark, fontSize: 13, marginTop: 2 }}>
                            {g.title}
                          </div>
                        </div>
                        <span style={{ color: C.grey, fontSize: 11, alignSelf: "flex-end" }}>
                          {done}/{g.lessons.length}
                        </span>
                      </div>
                      <div style={{ marginTop: 7 }}>
                        <ProgressBar value={done} max={g.lessons.length} color={col} height={5} />
                      </div>
                    </button>
                    {isActive && g.lessons.map((l, li) => {
                      const isDone = progress[l.id]?.done;
                      const isAL = li === activeLesson;
                      return (
                        <button key={li} onClick={() => { setActiveLesson(li); setPhase("lesson"); }}
                          style={{ width: "100%", background: isAL ? `${col}14` : "transparent",
                            border: "none", borderLeft: `3px solid ${isAL ? col : "transparent"}`,
                            padding: "9px 16px 9px 28px", cursor: "pointer", textAlign: "left",
                            display: "flex", alignItems: "center", gap: 9 }}>
                          <span style={{ fontSize: 15 }}>{l.icon}</span>
                          <span style={{ color: isAL ? C.cream : C.greyDark,
                            fontSize: 13, fontFamily: "'Crimson Pro',serif", flex: 1 }}>
                            {l.title}
                          </span>
                          {isDone && <span style={{ color: C.success, fontSize: 13 }}>✓</span>}
                          {progress[l.id] && !isDone && (
                            <span style={{ color: C.warning, fontSize: 11 }}>
                              {progress[l.id].score}/{progress[l.id].total}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </aside>
          )}

          {/* Main */}
          <main style={{ flex: 1, overflowY: "auto", padding: "28px 36px" }}>

            {/* Grade overview */}
            {activeLesson === null && (
              <div className="fade-in">
                <div style={{ background: `linear-gradient(135deg,${GRADE_COLORS[activeGrade]}22,${GRADE_COLORS[activeGrade]}08)`,
                  border: `1px solid ${GRADE_COLORS[activeGrade]}44`, borderRadius: 16,
                  padding: "28px 32px", marginBottom: 28 }}>
                  <div style={{ color: GRADE_COLORS[activeGrade], fontFamily: "'JetBrains Mono',monospace",
                    fontSize: 11, letterSpacing: 3, marginBottom: 6 }}>GRADE {grade.grade}</div>
                  <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: 32,
                    fontWeight: 700, color: C.cream, marginBottom: 6 }}>{grade.title}</h1>
                  <p style={{ color: C.grey, fontSize: 17, fontStyle: "italic",
                    fontFamily: "'Crimson Pro',serif" }}>{grade.subtitle}</p>
                  <div style={{ marginTop: 16, display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <Badge text={`${grade.lessons.length} LESSONS`} color={GRADE_COLORS[activeGrade]} />
                    <Badge text={`${grade.lessons.reduce((s, l) => s + l.quiz.length, 0)} QUIZ QUESTIONS`} color={C.grey} />
                    <Badge text={`${grade.lessons.filter(l => progress[l.id]?.done).length} COMPLETE`} color={C.success} />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 14 }}>
                  {grade.lessons.map((l, li) => {
                    const done = progress[l.id]?.done;
                    const sc = progress[l.id];
                    const pct = sc ? Math.round((sc.score / sc.total) * 100) : 0;
                    return (
                      <button key={li} onClick={() => { setActiveLesson(li); setPhase("lesson"); }}
                        style={{ background: done ? `${GRADE_COLORS[activeGrade]}14` : C.bgCard,
                          border: `1.5px solid ${done ? GRADE_COLORS[activeGrade] + "66" : C.border}`,
                          borderRadius: 12, padding: 20, cursor: "pointer", textAlign: "left",
                          transition: "all 0.2s" }}>
                        <div style={{ fontSize: 30, marginBottom: 10 }}>{l.icon}</div>
                        <div style={{ fontFamily: "'Playfair Display',serif", color: C.cream,
                          fontSize: 15, fontWeight: 600, marginBottom: 4 }}>{l.title}</div>
                        <div style={{ color: C.grey, fontSize: 12, marginBottom: 10 }}>
                          {l.quiz.length} questions · {l.content.filter(b => b.type === "table").length} tables
                        </div>
                        {sc && <ProgressBar value={sc.score} max={sc.total} color={done ? C.success : C.warning} height={4} />}
                        {sc && <div style={{ color: done ? C.success : C.warning, fontSize: 11, marginTop: 5 }}>
                          {sc.score}/{sc.total} ({pct}%) {done ? "✓ PASSED" : ""}
                        </div>}
                        {!sc && <div style={{ color: GRADE_COLORS[activeGrade], fontSize: 12, marginTop: 6 }}>
                          → Start lesson
                        </div>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Lesson view */}
            {activeLesson !== null && lesson && (
              <div className="fade-in" style={{ maxWidth: 820 }}>

                {/* Back + header */}
                <button onClick={() => setActiveLesson(null)}
                  style={{ background: "none", border: "none", color: C.grey, cursor: "pointer",
                    fontSize: 13, marginBottom: 14, padding: 0,
                    fontFamily: "'Crimson Pro',serif" }}>
                  ← Back to Grade {grade.grade}
                </button>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 14,
                  marginBottom: 22, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 38 }}>{lesson.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: C.grey, fontSize: 11, letterSpacing: 2,
                      fontFamily: "'JetBrains Mono',monospace", marginBottom: 4 }}>
                      GRADE {grade.grade} · LESSON {activeLesson + 1} OF {grade.lessons.length}
                    </div>
                    <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 26,
                      fontWeight: 700, color: C.cream, lineHeight: 1.25 }}>{lesson.title}</h2>
                  </div>
                  {progress[lesson.id]?.done && <Badge text="✓ PASSED" color={C.success} />}
                </div>

                {/* Tabs */}
                <div style={{ display: "flex", gap: 4, marginBottom: 24,
                  background: C.bgCard, borderRadius: 10, padding: 4,
                  border: `1px solid ${C.border}` }}>
                  {[
                    { key: "lesson", label: "📖  Study Lesson" },
                    { key: "quiz",   label: `✏️  Quiz (${lesson.quiz.length} questions)` },
                  ].map(t => (
                    <button key={t.key} onClick={() => setPhase(t.key)}
                      style={{ flex: 1, padding: "10px 8px", border: "none", borderRadius: 7,
                        cursor: "pointer",
                        background: phase === t.key
                          ? `linear-gradient(135deg,${GRADE_COLORS[activeGrade]},${GRADE_COLORS[activeGrade]}99)`
                          : "transparent",
                        color: phase === t.key ? C.white : C.grey,
                        fontFamily: "'Playfair Display',serif", fontWeight: 600, fontSize: 14,
                        transition: "all 0.2s" }}>
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Content card */}
                <div style={{ background: C.bgCard, border: `1px solid ${C.border}`,
                  borderRadius: 14, padding: "30px 32px" }}>
                  {phase === "lesson" && (
                    <>
                      <LessonContent lesson={lesson} />
                      <div style={{ marginTop: 32, display: "flex", justifyContent: "space-between",
                        alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                        <div style={{ color: C.grey, fontSize: 13 }}>
                          Ready? Test your knowledge →
                        </div>
                        <button onClick={() => setPhase("quiz")}
                          style={{ background: GRADE_COLORS[activeGrade], color: "#fff",
                            border: "none", borderRadius: 8, padding: "12px 26px",
                            cursor: "pointer", fontFamily: "'Crimson Pro',serif",
                            fontSize: 16, fontWeight: 700 }}>
                          Take the Quiz ({lesson.quiz.length} questions) →
                        </button>
                      </div>
                    </>
                  )}
                  {phase === "quiz" && (
                    <Quiz quiz={lesson.quiz} onComplete={async (score, total) => {
                      await updateProgress(lesson.id, score, total);
                      goNext();
                    }} />
                  )}
                </div>

                {/* Navigation */}
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 18, gap: 10 }}>
                  <button onClick={() => { if (activeLesson > 0) { setActiveLesson(l => l - 1); setPhase("lesson"); } }}
                    disabled={activeLesson === 0}
                    style={{ background: C.bgCard, color: C.cream, border: `1px solid ${C.border}`,
                      borderRadius: 8, padding: "11px 22px", cursor: activeLesson === 0 ? "not-allowed" : "pointer",
                      opacity: activeLesson === 0 ? 0.3 : 1,
                      fontFamily: "'Crimson Pro',serif", fontSize: 15 }}>
                    ← Previous Lesson
                  </button>
                  <button onClick={goNext}
                    style={{ background: GRADE_COLORS[activeGrade], color: "#fff", border: "none",
                      borderRadius: 8, padding: "11px 26px", cursor: "pointer",
                      fontFamily: "'Crimson Pro',serif", fontSize: 15, fontWeight: 700 }}>
                    Next Lesson →
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
}
