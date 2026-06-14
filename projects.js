/* =====================================================================
   projects.js — single source of truth for Roshan's portfolio.
   Add a project here and it appears in the home index AND gets a full
   case-study page automatically (case-study.html?p=slug).
   Copy is written honestly: student work, mentored where it was, with
   process and learning given priority over outcome claims.
   ===================================================================== */
window.PROJECTS = [
  {
    slug: "gendered-spaces",
    title: "Gendered Spaces at Home",
    subtitle: "Feminine & masculine traits in domestic interiors",
    category: "Research & Design Thinking",
    origin: "Academic · Srishti Manipal",
    year: "2025",
    kind: "case",
    cover: "assets/gendered-cover.jpg",
    intro: "A research project unpacking how homes quietly encode gender — and how that is shifting today.",
    role: "Research, writing & visual design",
    timeframe: "Studio project, 2025",
    tools: ["Research", "Synthesis", "Editorial layout"],
    overview:
      "Gendered Spaces at Home is a research-led studio project. I looked at how domestic interiors — the rooms we treat as neutral — actually carry ideas about gender, and how those ideas have changed from the 17th century to the open-plan, “mixed-reality” homes of today.",
    challenge:
      "Space feels neutral, so the bias inside it is easy to miss. My challenge was to take a broad, slightly abstract idea — that homes reflect social roles — and make it concrete and readable, without flattening it into a stereotype. I wanted the argument to hold up and still feel visual.",
    process:
      "I started by reading about how rooms became specialised over time — how 17th–19th century homes split into male and female zones (study and smoking room vs. kitchen and bedroom). I gathered examples, grouped them into eras, and pulled out a single line for each that captured the shift. Then I built the deck so each idea got its own bold spread.",
    steps: [
      { img: "assets/gendered-2.jpg", label: "Framing the historical context" },
      { img: "assets/gendered-3.jpg", label: "Era-by-era spatial analysis" },
      { img: "assets/gendered-4.jpg", label: "Pulling out one idea per spread" }
    ],
    exploration:
      "I treated the layout itself as part of the argument — heavy condensed type, a single hot accent, lots of black — so the spreads feel assertive rather than academic. I tested how much text each slide could carry before the point got lost, and kept cutting back to the essential sentence.",
    gallery: [
      { src: "assets/gendered-cover.jpg", w: "wide" },
      { src: "assets/gendered-2.jpg" },
      { src: "assets/gendered-3.jpg" },
      { src: "assets/gendered-4.jpg" },
      { src: "assets/gendered-5.jpg" },
      { src: "assets/gendered-6.jpg" }
    ],
    outcome:
      "The final piece is a tight visual essay that moves from “space reflected social roles and hierarchy” to a present where separation still exists but is reframed around privacy, comfort and lifestyle — “gender still exists, but in new forms.” It reads in a couple of minutes and leaves you with a clear takeaway.",
    outcomeImages: [
      { src: "assets/gendered-5.jpg", w: "wide" },
      { src: "assets/gendered-6.jpg", w: "wide" }
    ],
    learnings: [
      "An argument is stronger when the layout carries it — typography and pacing did as much work as the words.",
      "Cutting text down to one sentence per idea was harder, and more valuable, than writing more.",
      "Research is design: the thinking and structuring was the real design work here, before any styling."
    ]
  },

  {
    slug: "street-cafe",
    title: "Street Café",
    subtitle: "Learning 3D modelling in Maya by following a tutorial",
    category: "3D Modelling",
    origin: "Academic · Srishti Manipal",
    year: "2025",
    kind: "case",
    cover: "assets/cafe-cover.jpg",
    intro: "My first 3D model — a food cart I built by following a YouTube tutorial, as a class assignment to learn Maya.",
    role: "3D modelling & texturing — learning exercise",
    timeframe: "Coursework, 2025",
    tools: ["Autodesk Maya", "Polygon modelling", "Texturing"],
    note: "This was a class assignment to learn 3D software — I built it by following a YouTube tutorial, so the design isn’t my own. I’m including it honestly as a skills-building exercise that taught me the Maya workflow.",
    overview:
      "Street Café is the first object I made in 3D. It was a class assignment to learn modelling, and I built it by following a YouTube tutorial step by step — an auto-rickshaw food cart with a cab, serving counter, awning, signage and a little seating set. The design credit goes to the tutorial; the goal for me was learning the tool.",
    challenge:
      "I was completely new to Maya, so the real challenge was keeping up with the tutorial while actually understanding what each step did — navigating the interface, keeping geometry clean, and not just blindly copying clicks. Translating ‘what the video does’ into ‘why it does it’ was the hard part.",
    process:
      "I followed the tutorial in stages: blocking the major volumes, refining the mesh panel by panel, then checking the form with a grey-clay render before adding materials, the “Street Café” signage, the awning and props. Where I got lost I paused, re-watched, and rebuilt sections until they matched.",
    steps: [
      { img: "assets/cafe-wire.jpg", label: "Blocking volumes / wireframe" },
      { img: "assets/cafe-grey.jpg", label: "Grey-clay render to check form" },
      { img: "assets/cafe-cover.jpg", label: "Materials, signage & props" }
    ],
    exploration:
      "Following along closely, I focused on the parts I found hardest — getting clean topology on the curved cab, and keeping proportions consistent as I added the counter, awning and the ice-cream cone on top. The value for me was in repeating tricky steps until they made sense.",
    gallery: [
      { src: "assets/cafe-wire.jpg" },
      { src: "assets/cafe-grey.jpg" },
      { src: "assets/cafe-grey2.jpg" },
      { src: "assets/cafe-detail.jpg" },
      { src: "assets/cafe-cover.jpg", w: "wide" }
    ],
    outcome:
      "A complete, textured food cart, finished by following the tutorial end to end. It isn’t my own design, but it gave me a real feel for the full 3D workflow — and the confidence to model something of my own next.",
    outcomeImages: [
      { src: "assets/cafe-cover.jpg", w: "wide" }
    ],
    learnings: [
      "Following a tutorial closely is its own skill — I learned far more by understanding each step than by rushing to the result.",
      "Checking the silhouette in a plain grey render before texturing made the whole process clearer.",
      "Now that I know the full arc of a 3D piece, the next one can be my own design."
    ]
  },

  {
    slug: "vinchi-posters",
    title: "Event Posters",
    subtitle: "Sample campaign work from my graphic design internship",
    category: "Graphic Design",
    origin: "Internship · The Vinchi Productions",
    year: "2024",
    kind: "case",
    cover: "assets/poster-1.jpg",
    intro: "Practice poster briefs made during my pre-college internship, with mentorship from the team at every step.",
    role: "Layout, type & image compositing — guided by mentors",
    timeframe: "Graphic design internship, 2024",
    tools: ["Photoshop", "Layout", "Typography"],
    note: "These were sample / training briefs I made to learn, with guidance from the team at The Vinchi Productions. As far as I know they were not used commercially — I'm including them honestly as learning work.",
    overview:
      "Before joining Srishti Manipal, I did a graphic design internship at The Vinchi Productions. These event posters were practice briefs — I worked through them step by step with mentors, learning how a polished promotional layout actually comes together.",
    challenge:
      "I had to fit a lot into one frame — a headline, a date, a photo, an offer, contact details — and still keep a clear hierarchy so the eye knew where to look first. Balancing decorative type with legibility was the part I kept getting feedback on.",
    process:
      "My mentors walked me through reference posters, then I rebuilt the structure myself: set the photo and mood, place the big script/headline lock-up, then layer event details in descending order of importance. I iterated on spacing and contrast until the hierarchy read at a glance.",
    steps: [
      { img: "assets/poster-1.jpg", label: "“Ladies Night” — bold-headline layout" },
      { img: "assets/poster-2.jpg", label: "“Live Music” — photo-led composition" }
    ],
    exploration:
      "Across the two posters I explored two different moods — a high-contrast, decorative “night” energy and a warmer, photo-led editorial feel — while keeping a consistent way of handling the headline, supporting text and contact strip.",
    gallery: [
      { src: "assets/poster-1.jpg" },
      { src: "assets/poster-2.jpg" }
    ],
    outcome:
      "Two finished sample posters with clear hierarchy and a confident headline treatment. More than the artefacts, the internship taught me how to take design feedback and revise — which is the habit I carried into college.",
    outcomeImages: [
      { src: "assets/poster-2.jpg" }
    ],
    learnings: [
      "Hierarchy is everything in a poster — decide what someone reads first, second, third, then design to that.",
      "Working with mentors taught me to treat feedback as material, not judgement.",
      "Decorative type only works when the underlying structure is calm and ordered."
    ]
  },

  {
    slug: "clay-form",
    title: "Clay: Exploring Form",
    subtitle: "A form study inspired by the Death Cap mushroom",
    category: "Material & Form Study",
    origin: "Coursework · Srishti Manipal",
    year: "2025",
    kind: "case",
    cover: "assets/clay-cover.jpg",
    intro: "Translating the organic form and surface of a mushroom into clay — a hands-on study in shape, texture and patience.",
    role: "Hands-on making & documentation",
    timeframe: "Contextual enquiry, 2025",
    tools: ["Clay", "Hand-building", "Surface texture"],
    overview:
      "For this contextual-enquiry brief I explored natural form through clay. I was drawn to the Death Cap mushroom (Amanita phalloides) — its calm, dome-shaped cap that hides something dangerous — and tried to capture that contrast between beauty and warning as a tactile object.",
    challenge:
      "Clay does what it wants. The challenge was translating a soft, organic silhouette into a stable form while building a believable surface texture across a curved cap — and keeping the whole thing balanced enough to stand.",
    process:
      "Working with a partner, I kneaded and rolled the clay, flattened it evenly, then marked out patterns before letting it firm up. I built the cap and stem as separate forms — a hollow cone and cylinder — and joined them, then pressed the pitted, organic texture into the cap by hand.",
    steps: [
      { img: "assets/clay-2.jpg", label: "Rolling, flattening & marking patterns" },
      { img: "assets/clay-3.jpg", label: "Building cap & stem forms" },
      { img: "assets/clay-cover.jpg", label: "Hand-pressing surface texture" }
    ],
    exploration:
      "I tested different ways of marking the surface — lighter impressions felt flat, so I committed to a denser, deeper pitted texture that catches light and makes the cap feel alive. The imperfections ended up being the part I liked most.",
    gallery: [
      { src: "assets/clay-2.jpg" },
      { src: "assets/clay-3.jpg", w: "wide" },
      { src: "assets/clay-cover.jpg" }
    ],
    outcome:
      "A finished clay mushroom with a richly textured cap and a soft, tapering stem — an object that reads as organic and grounded, exactly the feeling I started with.",
    outcomeImages: [
      { src: "assets/clay-cover.jpg" }
    ],
    learnings: [
      "Clay taught me patience — every stage, from shaping to refining, needed focus and a slow hand.",
      "Imperfections add character; a slightly uneven surface felt more alive than a clean one.",
      "Observing a natural form closely before making changed how carefully I look at everyday things."
    ]
  },

  {
    slug: "sketchbook",
    title: "Sketchbook & Observation",
    subtitle: "Drawing, perspective & live sketching",
    category: "Foundation Drawing",
    origin: "Pre-college + Foundation",
    year: "2023–25",
    kind: "gallery",
    cover: "assets/art-anime.jpg",
    intro: "The drawing habit that started it all — character studies, perspective, public-space observation and live mixed-media sketching.",
    role: "Observational & expressive drawing",
    timeframe: "2023 – 2025",
    tools: ["Pencil", "Ink", "Mixed media"],
    overview:
      "Long before any software, I was drawing. This is a curated selection from my sketchbooks — detailed character studies, one-point perspective interiors, observational sketches of public spaces, and looser live, mixed-media pages. It is the foundation everything else is built on.",
    gallery: [
      { src: "assets/art-anime.jpg" },
      { src: "assets/art-keyhole.jpg" },
      { src: "assets/art-classroom.jpg", w: "wide" },
      { src: "assets/sketch-atrium.jpg" },
      { src: "assets/sketch-street.jpg" },
      { src: "assets/sketch-streetcolor.jpg" },
      { src: "assets/livesketch-1.jpg" },
      { src: "assets/livesketch-2.jpg" },
      { src: "assets/art-maze.jpg", w: "wide" },
      { src: "assets/art-anime2.jpg" }
    ],
    learnings: [
      "Daily drawing built the observation habit I now bring to every project.",
      "Perspective and live sketching taught me to see space and proportion quickly.",
      "Expressive, messy pages are where I take the most risks — and learn the most."
    ]
  }
];

/* ---------- shared helpers ---------- */
window.PortfolioData = {
  bySlug(slug){ return window.PROJECTS.find(p => p.slug === slug); },
  nextOf(slug){
    const i = window.PROJECTS.findIndex(p => p.slug === slug);
    return window.PROJECTS[(i + 1) % window.PROJECTS.length];
  },
  prevOf(slug){
    const i = window.PROJECTS.findIndex(p => p.slug === slug);
    return window.PROJECTS[(i - 1 + window.PROJECTS.length) % window.PROJECTS.length];
  }
};
