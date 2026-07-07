import { Project, Skill, Testimonial, ProcessStep, BlogArticle } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'aetherial',
    title: 'AETHERIAL',
    subtitle: 'Interactive 3D Art Gallery',
    description: 'A web-based virtual gallery utilizing custom WebGL shaders, responsive gravity particles, and immersive spatial audio.',
    fullDescription: 'Aetherial is a digital exhibition space that pushes the boundaries of standard museum experiences. Designed as a fully interactive WebGL-driven 3D museum, it lets users wander through a responsive spatial installation. Each digital artifact dynamically morphs based on the cursor’s viewport velocity, creating a personal connection between viewer and digital art.',
    role: 'Lead Interactive Developer & Technical Artist',
    timeline: '3 Months (Q1 2026)',
    technologies: ['Three.js', 'React Three Fiber', 'GSAP', 'GLSL Shaders', 'Web Audio API'],
    stats: [
      { label: 'WebGL Performance', value: '60 FPS' },
      { label: 'Interactive Objects', value: '45+' },
      { label: 'Average User Session', value: '4.8m' }
    ],
    challenge: 'Rendering high-fidelity 3D meshes while keeping initial load times under 2 seconds on mobile devices. Standard mesh files caused heavy lag during dynamic camera sweeps and complex lighting calculations.',
    solution: 'Implemented procedural geometry using GLSL vertex shaders, offloading vertex distortion calculations entirely to the GPU. Created custom level-of-detail (LOD) triggers and compressed texture maps using WebP with fallback placeholder gradients.',
    results: 'Achieved an average loading speed of 1.2s globally. The project was featured on Awwwards as Developer Site of the Day, securing over 120,000 unique interactions in its initial launch week.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'chronos',
    title: 'CHRONOS',
    subtitle: 'Premium Watch Showcase',
    description: 'An editorial brand experience with buttery-smooth horizontal scrolling, pinning animations, and liquid glass distortion transitions.',
    fullDescription: 'Chronos is an experiential e-commerce concept designed for a high-end swiss horology brand. Moving away from standard grid layouts, Chronos leverages horizontal spatial scrolling, deep parallax depths, and full-screen mask reveals to walk the user through the mechanical complexity of high-end automatic watches.',
    role: 'Creative Front-end Developer',
    timeline: '2 Months (Winter 2025)',
    technologies: ['React', 'GSAP', 'ScrollTrigger', 'Lenis Scroll', 'Tailwind CSS'],
    stats: [
      { label: 'Conversion Lift', value: '+38%' },
      { label: 'Animation Easing', value: 'Power4' },
      { label: 'Page Transitions', value: '<400ms' }
    ],
    challenge: 'Aligning vertical browser scrolling perfectly with horizontal sliders without causing jitter, snapping delays, or interfering with Lenis’s smooth momentum physics.',
    solution: 'Created a container pin logic using GSAP ScrollTrigger, mapping vertical scroll progress to horizontal xPercent translation. Synchronized the viewport refresh rate using requestAnimationFrame loops and stabilized rendering boundaries with hardware-accelerated CSS layers.',
    results: 'Delivered a fluid horizontal tour that felt fully cohesive. The design received praise for its intuitive touch navigation and zero layout shifting.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'nova',
    title: 'NOVA OS',
    subtitle: 'Immersive SaaS Interface',
    description: 'A dark, glassmorphic productivity dashboard featuring customized bento layouts, fluid workspace widgets, and spring-based interactions.',
    fullDescription: 'Nova OS redesigns the standard task workspace into an organic interactive dashboard. It utilizes spring physics to animate panel resizing, gesture-based folder organizations, and real-time audio cues that respond to completed milestones.',
    role: 'Interactive Designer & Developer',
    timeline: '4 Months (Q4 2025)',
    technologies: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'Radix Primitives'],
    stats: [
      { label: 'Task Throughput', value: '1.8x' },
      { label: 'Active Users', value: '45,000+' },
      { label: 'UI Satisfaction', value: '98.4%' }
    ],
    challenge: 'Maintaining micro-interaction responsiveness when thousands of live reactive tasks and charts render concurrently. CSS transitions proved sluggish under multi-state active updates.',
    solution: 'Optimized state propagation using React hooks, ensuring that widget resizes and spring physics were handled in isolated DOM nodes. Used CSS hardware acceleration triggers (`will-change`) for dynamic cards.',
    results: 'Achieved instantaneous layout adaptation under extreme multitasking loads. Highlighted in multiple design communities for its polished micro-interactions and tactile visual feedback.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80&hue=180',
    gallery: [
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'helix',
    title: 'HELIX',
    subtitle: 'Spatial Audio Synthesizer',
    description: 'An interactive canvas-based sound-wave synthesizer responding dynamically to user touches, gestures, and cursor harmonics.',
    fullDescription: 'Helix merges audio synthesis with abstract visual art. By interacting with a responsive canvas wireframe, users synthesize custom sine, triangle, and sawtooth waves that render into colorful interactive ribbons. Perfect for ambient composers looking for an experimental canvas.',
    role: 'Creative Audio Programmer',
    timeline: '1.5 Months (Summer 2025)',
    technologies: ['HTML5 Canvas', 'Web Audio API', 'GSAP', 'TypeScript', 'Symphonic Node'],
    stats: [
      { label: 'Audio Latency', value: '<5ms' },
      { label: 'Visual Nodes', value: '1,200+' },
      { label: 'Presets Loaded', value: '12' }
    ],
    challenge: 'Generating low-latency interactive audio notes and animating hundreds of visual particles in sync with pitch variations without dropping rendering frames below 55 FPS.',
    solution: 'Configured AudioContext node scheduling outside of the React life cycle to minimize CPU garbage collection. Rendered all particles on a unified HTML5 Canvas with custom matrix math transforms rather than single DOM elements.',
    results: 'Created a zero-latency tactile audio instrument. Adopted by music universities as an introductory experimental tool for physical wave acoustics.',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80'
    ]
  }
];

export const SKILLS: Skill[] = [
  { name: 'React / Next.js', iconName: 'ReactIcon', category: 'frontend', color: '#61DAFB' },
  { name: 'TypeScript', iconName: 'CodeIcon', category: 'frontend', color: '#3178C6' },
  { name: 'JavaScript ES6+', iconName: 'CpuIcon', category: 'frontend', color: '#F7DF1E' },
  { name: 'GSAP / ScrollTrigger', iconName: 'SparklesIcon', category: 'creative', color: '#7C5CFC' },
  { name: 'Three.js / WebGL', iconName: 'LayersIcon', category: 'creative', color: '#00D1FF' },
  { name: 'Tailwind CSS', iconName: 'PaintbrushIcon', category: 'frontend', color: '#38BDF8' },
  { name: 'HTML5 & CSS3', iconName: 'MonitorIcon', category: 'frontend', color: '#E34F26' },
  { name: 'Framer Motion', iconName: 'ActivityIcon', category: 'creative', color: '#FF007A' },
  { name: 'Shopify / Webflow', iconName: 'ExternalLinkIcon', category: 'tools', color: '#95BF47' },
  { name: 'WordPress / Headless', iconName: 'GlobeIcon', category: 'tools', color: '#21759B' },
  { name: 'Git & Terminal', iconName: 'TerminalIcon', category: 'tools', color: '#F05032' },
  { name: 'Vite / Bundlers', iconName: 'ZapIcon', category: 'tools', color: '#646CFF' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Christian Van de Velde',
    company: 'Studio Aether',
    rating: 5,
    content: 'Working with this developer was a masterclass in frontend execution. He takes static designs and turns them into fluid, organic experiences. His grasp of motion, timing, and physics is unmatched.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 't2',
    name: 'Eleanor Sterling',
    company: 'Chronos Horology',
    rating: 5,
    content: 'An absolute craftsperson. He completed the horizontal narrative scroll for our automatic watch collection flawlessly. His focus on performance, accessibility, and microscopic details saved us weeks of revision.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80'
  },
  {
    id: 't3',
    name: 'Kenji Takahashi',
    company: 'Symphony Tech',
    rating: 5,
    content: 'The custom synthesizer canvas he built is a true masterpiece of engineering. Achieving sub-5ms latencies while rendering 1,200 particle nodes was a hurdle we thought impossible. He solved it in days.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'p1',
    number: '01',
    title: 'Research & Mood',
    description: 'Deconstructing the project core and researching creative motion languages.',
    details: 'Every project begins with conceptual alignment. I analyze your target audience, research visual trends, and curate an interactive moodboard. This establishes the structural motion physics (momentum, stiffness, friction) and the typographical rhythm.'
  },
  {
    id: 'p2',
    number: '02',
    title: 'Wireframing & Flow',
    description: 'Planning content distribution, spatial scroll paths, and layout grid anchors.',
    details: 'I map out the spatial scrolling hierarchy. Rather than sketching simple grids, I design how views connect: where pinning occurs, which areas transition horizontally, and how viewport-triggered reveals direct attention.'
  },
  {
    id: 'p3',
    number: '03',
    title: 'Premium Motion Design',
    description: 'Designing high-fidelity typography, glowing states, and custom transitions.',
    details: 'Here, the visual identity takes shape. I construct the visual style using a luxurious Dark UI, choosing expressive display typography and configuring premium components like glass cards, magnetic anchors, and fluid hover indicators.'
  },
  {
    id: 'p4',
    number: '04',
    title: 'Buttery-Smooth Dev',
    description: 'Writing high-performance React code, integrating custom shaders, and GSAP.',
    details: 'The core development phase. I translate designs into modular, clean TypeScript. I configure smooth scrolling engine mechanics with Lenis and program expressive timelines using GSAP ScrollTrigger to coordinate animations perfectly.'
  },
  {
    id: 'p5',
    number: '05',
    title: 'Precision Optimization',
    description: 'Tuning frame-rendering, hardware acceleration, and optimizing asset sizes.',
    details: 'I inspect render performance to guarantee a locked 60 FPS. This includes debugging paint flashes, offloading heavy calculations to the GPU via custom shaders, lazy-loading heavy media, and ensuring responsive touch interactions.'
  },
  {
    id: 'p6',
    number: '06',
    title: 'Polished Launch',
    description: 'Final auditing, cross-device testing, deploying, and confetti celebrations.',
    details: 'Before launching, I run compatibility checks across multiple display ratios, test keyboard focus states for accessibility, and optimize SEO headers. We deploy securely and celebrate with a burst of interactive confetti.'
  }
];

export const BLOG_PREVIEWS: BlogArticle[] = [
  {
    id: 'b1',
    title: 'Mastering GSAP ScrollTrigger in Modern React Environments',
    category: 'Creative Engineering',
    readTime: '6 Min Read',
    date: 'June 24, 2026',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'b2',
    title: 'Designing with Motion: Crafting Fluid Kinetic Typography',
    category: 'Motion Design',
    readTime: '8 Min Read',
    date: 'May 12, 2026',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'b3',
    title: 'Behind the Scenes: Locking 60 FPS in WebGL & Shader Pipelines',
    category: 'Optimization',
    readTime: '5 Min Read',
    date: 'April 03, 2026',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80'
  }
];
