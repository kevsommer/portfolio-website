export interface ProjectSection {
  heading?: string
  body: string
}

export interface Project {
  slug: string
  title: string
  description: string
  longDescription: ProjectSection[]
  tags: string[]
  img?: string
  github?: string
  live?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    slug: 'dubstation',
    title: 'Dubstation',
    description:
      'Endless dub techno written in Strudel and played live in the browser, with DJ-style crossfades between tracks and generative visuals.',
    longDescription: [
      {
        body: 'Dubstation is a browser radio for dub techno. There are no audio files of finished songs: every track is Strudel code that gets synthesised live, and you can read the code next to the player or open it in strudel.cc.',
      },
      {
        heading: 'Generating tracks',
        body: 'A seeded generator writes complete tracks, choosing key, tempo, chord progression, synths, echo timing, drums, bass and atmosphere. Together with a handful of hand-written songs it fills a stockpile of 100 tracks, and new ones can be generated on demand.',
      },
      {
        heading: 'Crossfades and visuals',
        body: 'All songs run on a single Strudel scheduler as decks. A crossfade is two decks overlapping with equal-power volume curves while the tempo glides between them. Animated geometric patterns, a note view and an equaliser follow the music.',
      },
    ],
    tags: ['Nuxt', 'Vue', 'Strudel', 'Web Audio'],
    img: '/assets/dubstation-screenshot.jpg',
    live: 'https://dubstation.kevinsommer.com',
    featured: true,
  },
  {
    slug: 'database-tutorial',
    title: 'Database Tutorial, Visualised',
    description:
      'An interactive walkthrough of building a SQLite clone in C. Each step runs the real code as WebAssembly and shows what happens inside the database.',
    longDescription: [
      {
        body: 'Based on Let\'s Build a Simple Database by Connor Stack. Each part\'s C code is compiled to WebAssembly and runs in a terminal in your browser, so you can try every stage of the database as you read about it.',
      },
      {
        heading: 'Looking inside',
        body: 'While you type, the page shows the database\'s pages, the page cache and the live B-tree. Click a node to see its header fields and a colour-coded hex dump.',
      },
      {
        heading: 'Beyond the tutorial',
        body: 'Five extra parts continue where the original ends: a parser, WHERE clauses with a small query planner, multiple tables, column types and joins.',
      },
    ],
    tags: ['Vue', 'TypeScript', 'C', 'WebAssembly'],
    img: '/assets/db-tutorial-screenshot.jpg',
    live: 'https://database-tutorial.kevinsommer.com',
    featured: true,
  },
  {
    slug: 'zest',
    title: 'Zest',
    description:
      'An offline-first workout tracker PWA with weekly streaks, goals, celebrations and collectable pixel-art creatures.',
    longDescription: [
      {
        body: 'Zest is a small, cheerful workout tracker. You log or plan workouts, keep a weekly streak going and unlock pixel-art creatures by showing up.',
      },
      {
        heading: 'Offline first',
        body: 'The app is installable and works without a connection, storing data in IndexedDB. An optional account backs it up and syncs it across devices: changes are queued in an outbox and conflicts are resolved per record.',
      },
    ],
    tags: ['React', 'TypeScript', 'FastAPI', 'SQLite', 'PWA'],
    img: '/assets/zest-screenshot.jpg',
    live: 'https://zest.kevinsommer.com',
    featured: true,
  },
  {
    slug: 'runkit',
    title: 'RunKit',
    description:
      'A mobile-first PWA that tells runners what to wear, based on the forecast during their run, and explains why.',
    longDescription: [
      {
        body: 'RunKit answers one question: I\'m going for a run, what should I wear? It looks at the forecast for the time you are actually out, not just the current temperature.',
      },
      {
        heading: 'Recommendation',
        body: 'Run type, duration, wind, rain and your personal temperature preference all feed into the outfit, and the app explains the reasoning. Weather data comes from Open-Meteo, so no account or API key is needed.',
      },
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'PWA'],
    img: '/assets/runkit-screenshot.jpg',
    github: 'https://github.com/kevsommer/runkit',
    live: 'https://runkit-nu.vercel.app',
    featured: true,
  },
  {
    slug: 'kiebitz',
    title: 'Kiebitz',
    description:
      'My bird photo library in German and English, browsable by gallery, timeline, species and map.',
    longDescription: [
      {
        body: 'Kiebitz (German for lapwing) is where I collect my bird photos. You can browse them as a gallery, along a timeline, by species or on a map, and search by species or place in German and English.',
      },
      {
        heading: 'Architecture',
        body: 'The gallery is a static Vue PWA. Photos and a catalogue file are served from Cloudflare R2 through a Worker, so viewing keeps working even when the backend is down. A Hono API with SQLite handles uploads behind a passkey login and generates the image sizes with sharp.',
      },
    ],
    tags: ['Vue', 'TypeScript', 'Hono', 'SQLite', 'Cloudflare'],
    img: '/assets/kiebitz-screenshot.jpg',
    live: 'https://kiebitz.kevinsommer.com',
    featured: true,
  },
  {
    slug: 'runplanner',
    title: 'RunPlanner',
    description:
      'A web app that manages running plans and tracks progress. Users can create custom plans, log runs, and visualize their training history. Built with Vue and a Go Gin backend.',
    longDescription: [
      {
        body: 'RunPlanner is a web app designed to help runners manage their training plans and track their progress. It allows users to create custom running plans, log their runs, and visualize their training history. The app also features an AI-powered plan generator that creates personalized running plans based on user goals and preferences.',
      },
    ],
    tags: ['Vue', 'Go', 'Gin'],
    img: '/assets/runplanner-screenshot.png',
    github: 'https://github.com/kevsommer/runplanner',
    live: 'https://run.kevinsommer.com',
    featured: true,
  },
  {
    slug: 'strava-heatmap',
    title: 'Strava Heatmap Animation',
    description:
      'A web app that lets Strava users create custom chronological animations of their activities — inspired by a viral Reddit post mapping 5 years of cycling.',
    longDescription: [
      {
        body: 'This app is inspired by a Reddit post from a London-based cyclist who mapped all of his bike rides over the course of 5 years and displayed them chronologically in a video. As a passionate runner and avid Strava user, I had the idea of building a web app that lets any Strava user do the same — without needing technical tools like QGIS.',
      },
      {
        heading: 'Strava API',
        body: 'Strava provides a public API that integrates seamlessly into any project. Using OAuth2, users authenticate and the app fetches all their activities with the corresponding GPS polylines.',
      },
      {
        heading: 'From GIF generator to Leaflet',
        body: 'My first approach was a GIF generator using matplotlib and cartopy. It required a box selection on a map to define lat/lon bounds, then rendered polylines server-side. It technically worked but performance was terrible — 30 seconds for 200+ runs, single-user only, and the server crashed frequently. Switching to Leaflet solved everything. The polylines are drawn sequentially in the browser, performance is near-instant, and the server is only needed for authentication. The map camera follows activities outside the current view automatically, and each activity shows its title, date, and distance.',
      },
    ],
    tags: ['React', 'FastAPI', 'Strava API', 'Leaflet'],
    img: '/assets/strava-heatmap-screenshot.png',
    github: 'https://github.com/kevsommer/strava-procedural-heatmap',
    live: 'https://heatmap.kevinsommer.com',
    featured: true,
  },
  {
    slug: 'nova-festival',
    title: 'Nova Festival Website',
    description:
      'An immersive 3D festival website built with Nuxt, Three.js and TresJs — featuring an interactive model of the festival grounds users can explore.',
    longDescription: [
      {
        body: 'The Nova Festival Website creates an immersive online experience for a small private festival. It uses Nuxt, Three.js, and TresJs to bring the festival grounds to life in an interactive 3D model.',
      },
      {
        heading: 'Interactive 3D model',
        body: 'The website showcases a detailed 3D model of the festival grounds, letting users explore different areas and get a feel for the atmosphere before they arrive. Users can interact with stages, food stalls, and art installations to get additional information.',
      },
      {
        heading: 'Tech stack',
        body: 'Nuxt handles server-side rendering and routing. TresJs, a high-level library built on top of Three.js, provides cleaner abstractions for building and managing complex 3D scenes within a Vue component tree.',
      },
    ],
    tags: ['Nuxt', 'Three.js', 'TresJs', 'Vue'],
    img: '/assets/nova-website-screenshot.png',
    github: 'https://github.com/kevsommer/nova-website',
    live: 'https://nova-festival.de',
    featured: true,
  },
  {
    slug: 'ukiyo-mash',
    title: 'Ukiyo Mash',
    description:
      'An ELO-ranking app for Japanese woodblock print artworks. Users vote head-to-head between prints sourced from the Metropolitan Museum of Art API.',
    longDescription: [
      {
        body: 'The idea stems from The Social Network, where Mark builds an ELO ranking website. During my bachelor thesis I had used the Metropolitan Museum of Art Collection API several times — it provides an interface to hundreds of thousands of artworks — so combining the two felt natural.',
      },
      {
        heading: 'Voting',
        body: 'Users are shown two ukiyo-e prints side by side with their image and meta information. A link to the Met website lets users read more about each artwork. After a vote, the server applies the ELO formula to update both artworks\' scores in the SQLite database.',
      },
      {
        heading: 'Ranking',
        body: 'A separate ranking page lets users browse all available artworks, compare their ELO scores, and look them up on the Metropolitan Museum website.',
      },
    ],
    tags: ['React', 'FastAPI', 'SQLite'],
    img: '/assets/ukiyo/example_ukiyo.jpg',
    github: 'https://github.com/kevsommer/ukiyo-mash',
    live: 'https://ukiyo.kevinsommer.com',
    featured: true,
  },
  {
    slug: 'arcade-game',
    title: 'Arcade Space Shooter',
    description:
      'A pixel art space shoot-em-up built with Pygame. Navigate a spaceship through enemies and asteroids, collect power-ups, and set high scores.',
    longDescription: [
      {
        body: 'A pixel art space shooter inspired by the Lost Viking mini-game from StarCraft II. The player controls a futuristic spaceship navigating through a cosmic battlefield filled with asteroids and enemy spacecraft. Several spaceship sprites were designed from scratch in Aseprite.',
      },
      {
        heading: 'Power-up mechanism',
        body: 'When the player collects a power-up, the spaceship gains temporary enhancements — increased firepower, additional lives, or a shield for protection. These can be used strategically to push through harder enemy waves.',
      },
      {
        heading: 'Guided missile mechanism',
        body: 'The brown enemy ship is especially challenging: it fires guided missiles that track the player\'s position. The current implementation adjusts direction based on the player\'s location each frame. More sophisticated path-prediction algorithms could make these enemies significantly harder.',
      },
    ],
    tags: ['Python', 'Pygame'],
    img: '/assets/arcade-game-screenshot.png',
    github: 'https://github.com/kevsommer/arcade-space-shooter',
    featured: false,
  },
]
