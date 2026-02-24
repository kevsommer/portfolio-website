export interface Project {
  slug: string
  title: string
  description: string
  tags: string[]
  img?: string
  github?: string
  live?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    slug: 'strava-heatmap',
    title: 'Strava Heatmap Animation',
    description:
      'A web app that lets Strava users create custom chronological animations of their activities — inspired by a viral Reddit post mapping 5 years of cycling.',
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
    tags: ['Python', 'Pygame'],
    img: '/assets/arcade-game-screenshot.png',
    github: 'https://github.com/kevsommer/ukiyo-mash',
    featured: false,
  },
]
