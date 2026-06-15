/* =====================================================================
   projects.js: single source of truth for Roshan's portfolio.
   Add a project here and it appears in the home index AND gets a full
   case-study page automatically (case-study.html?p=slug).
   Copy is written plainly and honestly: student work, mentored where it
   was, with process and learning given priority over outcome claims.
   ===================================================================== */
window.PROJECTS = [
  {
    slug: "gendered-spaces",
    title: "Gendered Spaces at Home",
    subtitle: "Feminine and masculine traits in domestic interiors",
    category: "Research & Design Thinking",
    origin: "Academic · Srishti Manipal",
    year: "2025",
    kind: "case",
    cover: "assets/gendered-cover.jpg",
    coverW: 1300, coverH: 731,
    intro: "A research project about how our homes quietly carry ideas of gender, and how that has been changing.",
    role: "Research, writing & visual design",
    timeframe: "Studio project, 2025",
    tools: ["Research", "Synthesis", "Editorial layout"],
    overview:
      "Gendered Spaces at Home is a research project from my studio work. I looked at how the rooms in a house, which we usually treat as neutral, actually carry ideas about gender, and how that has shifted from the 17th century to the open-plan homes we live in now.",
    challenge:
      "Space feels neutral, so the bias inside it is easy to miss. The hard part was taking a fairly abstract idea, that homes reflect social roles, and making it clear and readable without turning it into a stereotype. I wanted the argument to hold up while still being visual.",
    process:
      "I started by reading about how rooms became specialised over time, like the way 17th to 19th century homes split into male and female areas: the study and smoking room against the kitchen and bedroom. I gathered examples, grouped them by era, and tried to write one line for each that summed up the change. Then I laid out the deck so every idea got its own bold spread.",
    steps: [
      { img: "assets/gendered-2.jpg", label: "Framing the historical context" },
      { img: "assets/gendered-3.jpg", label: "Era-by-era spatial analysis" },
      { img: "assets/gendered-4.jpg", label: "Pulling out one idea per spread" }
    ],
    exploration:
      "I treated the layout as part of the argument. Heavy condensed type, one bright accent and a lot of black, so the spreads feel confident rather than academic. I kept testing how much text a slide could hold before the point got lost, then cut it back to the key sentence.",
    gallery: [
      { src: "assets/gendered-cover.jpg", w: "wide" },
      { src: "assets/gendered-2.jpg" },
      { src: "assets/gendered-3.jpg" },
      { src: "assets/gendered-4.jpg" },
      { src: "assets/gendered-5.jpg" },
      { src: "assets/gendered-6.jpg" }
    ],
    outcome:
      "The final piece is a short visual essay. It moves from “space reflected social roles and hierarchy” to a present where that separation still exists but is now framed around privacy, comfort and lifestyle. The point I land on is that gender still shapes our homes, just in newer forms. It reads in a couple of minutes and leaves you with one clear takeaway.",
    outcomeImages: [
      { src: "assets/gendered-5.jpg", w: "wide" },
      { src: "assets/gendered-6.jpg", w: "wide" }
    ],
    learnings: [
      "The layout ended up carrying the argument as much as the words did. Typography and pacing mattered more than I expected.",
      "Cutting each idea down to one sentence was harder than writing more, and it made the work better.",
      "A lot of the real design happened in the thinking and structuring, before any styling."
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
    coverW: 1240, coverH: 697,
    intro: "My first 3D model, a food cart I built by following a YouTube tutorial for a class assignment to learn Maya.",
    role: "3D modelling & texturing (learning exercise)",
    timeframe: "Coursework, 2025",
    tools: ["Autodesk Maya", "Polygon modelling", "Texturing"],
    note: "This was a class assignment to learn 3D software. I built it by following a YouTube tutorial, so the design isn’t my own. I’m including it honestly as a skills exercise that taught me how Maya works.",
    overview:
      "Street Café is the first thing I ever made in 3D. It was a class assignment to learn modelling, and I built it by following a YouTube tutorial step by step. It’s an auto-rickshaw food cart with a cab, a serving counter, an awning, signage and a small seating set. The design credit goes to the tutorial. For me the goal was learning the tool.",
    challenge:
      "I was completely new to Maya, so the real challenge was keeping up with the tutorial while actually understanding each step: learning the interface, keeping the geometry clean, and not just copying clicks without thinking. Going from “what the video does” to “why it does it” was the hard part.",
    process:
      "I worked through the tutorial in stages. First blocking out the big shapes, then refining the mesh piece by piece, then checking the form with a grey-clay render before adding materials, the “Street Café” signage, the awning and the props. When I got lost I paused, rewatched, and rebuilt sections until they matched.",
    steps: [
      { img: "assets/cafe-wire.jpg", label: "Blocking volumes / wireframe" },
      { img: "assets/cafe-grey.jpg", label: "Grey-clay render to check form" },
      { img: "assets/cafe-cover.jpg", label: "Materials, signage & props" }
    ],
    exploration:
      "I paid most attention to the parts I found hardest: getting clean topology on the curved cab, and keeping the proportions right as I added the counter, awning and the ice-cream cone on top. The useful part was repeating the tricky steps until they made sense.",
    gallery: [
      { src: "assets/cafe-wire.jpg" },
      { src: "assets/cafe-grey.jpg" },
      { src: "assets/cafe-grey2.jpg" },
      { src: "assets/cafe-detail.jpg" },
      { src: "assets/cafe-cover.jpg", w: "wide" }
    ],
    outcome:
      "A complete, textured food cart, finished by following the tutorial from start to end. It isn’t my own design, but it gave me a real feel for the whole 3D workflow, and the confidence to model something of my own next.",
    outcomeImages: [
      { src: "assets/cafe-cover.jpg", w: "wide" }
    ],
    learnings: [
      "Following a tutorial properly is its own skill. I got a lot more from it once I slowed down and understood each step instead of rushing to the end.",
      "Checking the silhouette in a plain grey render before texturing made the whole process clearer.",
      "Now that I’ve seen how a 3D piece comes together start to finish, the next one can be my own design."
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
    coverW: 853, coverH: 1280,
    intro: "Practice poster briefs I made during my pre-college internship, with the team mentoring me at each step.",
    role: "Layout, type & image compositing (guided by mentors)",
    timeframe: "Graphic design internship, 2024",
    tools: ["Photoshop", "Layout", "Typography"],
    note: "These were sample and training briefs I made to learn, with guidance from the team at The Vinchi Productions. As far as I know they weren’t used commercially. I’m including them honestly as learning work.",
    overview:
      "Before joining Srishti Manipal I did a graphic design internship at The Vinchi Productions. These event posters were practice briefs. I worked through them step by step with mentors and learned how a clean promotional layout actually comes together.",
    challenge:
      "I had to fit a lot into one frame: a headline, a date, a photo, an offer and contact details, and still keep a clear order so your eye knew where to look first. Balancing decorative type with legibility was the part I kept getting feedback on.",
    process:
      "My mentors walked me through some reference posters, then I rebuilt the structure myself. Set the photo and the mood, place the big script and headline together, then layer in the event details from most to least important. I kept adjusting spacing and contrast until the order read at a glance.",
    steps: [
      { img: "assets/poster-1.jpg", label: "“Ladies Night”, a bold headline layout" },
      { img: "assets/poster-2.jpg", label: "“Live Music”, a photo-led composition" }
    ],
    exploration:
      "Across the two posters I tried two different moods: a high-contrast, decorative “night” feel and a warmer, photo-led editorial one, while keeping the same way of handling the headline, supporting text and contact strip.",
    gallery: [
      { src: "assets/poster-1.jpg" },
      { src: "assets/poster-2.jpg" }
    ],
    outcome:
      "Two finished sample posters with a clear order and a confident headline treatment. More than the posters themselves, the internship taught me how to take feedback and revise, which is a habit I brought into college.",
    outcomeImages: [
      { src: "assets/poster-2.jpg" }
    ],
    learnings: [
      "Hierarchy is most of the work in a poster. Decide what someone should read first, second and third, then design around that.",
      "Working with mentors taught me to treat feedback as something to use, not take personally.",
      "Decorative type only works when the structure underneath it is calm and ordered."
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
    coverW: 1100, coverH: 1955,
    intro: "Turning the organic shape and surface of a mushroom into clay. A hands-on study in form, texture and patience.",
    role: "Hands-on making & documentation",
    timeframe: "Contextual enquiry, 2025",
    tools: ["Clay", "Hand-building", "Surface texture"],
    overview:
      "For this contextual enquiry brief I explored natural form through clay. I was drawn to the Death Cap mushroom (Amanita phalloides), with its calm, dome-shaped cap that hides how dangerous it is, and I tried to capture that contrast between beauty and warning as a physical object.",
    challenge:
      "Clay does what it wants. The challenge was turning a soft, organic shape into something stable, building a believable texture across a curved cap, and keeping the whole thing balanced enough to stand on its own.",
    process:
      "I kneaded and rolled the clay, flattened it evenly, then marked out the patterns before letting it firm up. I built the cap and stem as separate forms, a hollow cone and a cylinder, joined them together, and then pressed the pitted, organic texture into the cap by hand.",
    steps: [
      { img: "assets/clay-2.jpg", label: "Rolling, flattening & marking patterns" },
      { img: "assets/clay-3.jpg", label: "Building cap & stem forms" },
      { img: "assets/clay-cover.jpg", label: "Hand-pressing surface texture" }
    ],
    exploration:
      "I tried different ways of marking the surface. Lighter impressions felt flat, so I went with a denser, deeper pitted texture that catches the light and makes the cap feel alive. The imperfections ended up being my favourite part.",
    gallery: [
      { src: "assets/clay-2.jpg" },
      { src: "assets/clay-3.jpg", w: "wide" },
      { src: "assets/clay-cover.jpg" }
    ],
    outcome:
      "A finished clay mushroom with a richly textured cap and a soft, tapering stem. It came out feeling organic and grounded, which was the feeling I started with.",
    outcomeImages: [
      { src: "assets/clay-cover.jpg" }
    ],
    learnings: [
      "Clay taught me patience. Every stage, from shaping to refining, needed a slow and careful hand.",
      "The imperfections gave it character. A slightly uneven surface looked more alive than a clean one.",
      "Studying a natural form closely before making it changed how carefully I look at everyday things."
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
    coverW: 1100, coverH: 1122,
    intro: "The drawing habit that started everything: character studies, perspective, sketching public spaces, and looser live, mixed-media work.",
    role: "Observational & expressive drawing",
    timeframe: "2023 – 2025",
    tools: ["Pencil", "Ink", "Mixed media"],
    overview:
      "Long before any software, I was drawing. This is a small selection from my sketchbooks: detailed character studies, one-point perspective interiors, observational sketches of public spaces, and looser live, mixed-media pages. It’s the foundation everything else is built on.",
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
      "The messy, expressive pages are where I take the most risks, and where I learn the most."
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
