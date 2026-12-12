import {
  ChallengePrompt,
  CompletedArtwork,
  DifficultyLevel,
  PaletteSpec,
  SubjectSpec,
  ThemeCategory,
  ToolSpec,
} from '../types';

export const THEMES: { id: ThemeCategory; label: string; subtitle: string }[] = [
  { id: 'Botanical', label: 'Botanical · line art', subtitle: 'Flora & delicate stems' },
  { id: 'Character', label: 'Character · gesture', subtitle: 'Silhouettes & poses' },
  { id: 'Environment', label: 'Environment · mood', subtitle: 'Spaces & architecture' },
  { id: 'Prop', label: 'Prop · artifact', subtitle: 'Crafted objects' },
];

export const DIFFICULTIES: {
  id: DifficultyLevel;
  label: string;
  defaultMinutes: number;
  hint: string;
}[] = [
  { id: 'Easy', label: 'Easy', defaultMinutes: 10, hint: 'Light & forgiving' },
  { id: 'Moderate', label: 'Moderate', defaultMinutes: 10, hint: 'Balanced constraint' },
  { id: 'Hardcore', label: 'Hardcore', defaultMinutes: 25, hint: 'Strict brush rules' },
];

export const SUBJECT_POOL: Record<ThemeCategory, SubjectSpec[]> = {
  Botanical: [
    {
      id: 'bot-0',
      title: 'Draw a blooming stem',
      description: 'One stem, a few leaves, and a bloom. Keep your lines curious and light.',
      theme: 'Botanical',
      difficultyBias: 'Easy',
    },
    {
      id: 'bot-1',
      title: 'Pressed wildflower sprig',
      description: 'Three overlapping petals, slender veins, and gentle spacing across the page.',
      theme: 'Botanical',
      difficultyBias: 'Moderate',
    },
    {
      id: 'bot-2',
      title: 'Split pomegranate & fig branch',
      description: 'Dew-speckled seeds spilling beside curled autumn leaves in crisp linework.',
      theme: 'Botanical',
      difficultyBias: 'Easy',
    },
    {
      id: 'bot-3',
      title: 'Ghost orchid on cedar bark',
      description: 'Translucent petals rising from silver-green roots anchored to textured bark.',
      theme: 'Botanical',
      difficultyBias: 'Hardcore',
    },
    {
      id: 'bot-4',
      title: 'Heirloom poppy seed pods',
      description: 'Sculptural ribbed capsules swaying beside ruffled paper-thin petals.',
      theme: 'Botanical',
      difficultyBias: 'Moderate',
    },
  ],
  Character: [
    {
      id: 'char-1',
      title: 'Desert wind-sail courier',
      description: 'A messenger in a layered travel cloak carrying brass compass goggles.',
      theme: 'Character',
      difficultyBias: 'Moderate',
    },
    {
      id: 'char-2',
      title: 'Lantern-keeper apprentice',
      description: 'A night watchman balancing a pole of glass firefly globes over one shoulder.',
      theme: 'Character',
      difficultyBias: 'Easy',
    },
    {
      id: 'char-3',
      title: 'Clockwork botanist',
      description: 'An archivist with copper spectacles tending a terrarium strapped to their satchel.',
      theme: 'Character',
      difficultyBias: 'Hardcore',
    },
    {
      id: 'char-4',
      title: 'Tea-cart wanderer',
      description: 'A traveler pausing beside a steaming copper kettle with ceramic cups tied to their pack.',
      theme: 'Character',
      difficultyBias: 'Easy',
    },
  ],
  Environment: [
    {
      id: 'env-1',
      title: 'Overgrown glass conservatory',
      description: 'Iron-ribbed skylight panels diffusing morning mist over towering ferns.',
      theme: 'Environment',
      difficultyBias: 'Moderate',
    },
    {
      id: 'env-2',
      title: 'Cliffside tide observatory',
      description: 'A stone walkway curving around a sea stack with brass mirrors aimed seaward.',
      theme: 'Environment',
      difficultyBias: 'Hardcore',
    },
    {
      id: 'env-3',
      title: 'Sunken bell courtyard',
      description: 'Half-submerged cloister arches where koi drift around a bronze bell.',
      theme: 'Environment',
      difficultyBias: 'Easy',
    },
    {
      id: 'env-4',
      title: 'Dune signal tower',
      description: 'Sun-bleached sandstone lookout with fluttering cloth pennants against a ridge.',
      theme: 'Environment',
      difficultyBias: 'Moderate',
    },
  ],
  Prop: [
    {
      id: 'prop-1',
      title: 'Moss-twined brass astrolabe',
      description: 'An engraved celestial dial overgrown with wild lichen and pressed petals.',
      theme: 'Prop',
      difficultyBias: 'Moderate',
    },
    {
      id: 'prop-2',
      title: 'Kintsugi field teapot',
      description: 'A matte stoneware pot mended with gold lacquer seams and braided hemp.',
      theme: 'Prop',
      difficultyBias: 'Easy',
    },
    {
      id: 'prop-3',
      title: 'Cartographer’s folding sextant',
      description: 'Hinged walnut case holding ivory vernier scales and ink vials.',
      theme: 'Prop',
      difficultyBias: 'Hardcore',
    },
    {
      id: 'prop-4',
      title: 'Herbarium pressing frame',
      description: 'Cedar slats bound with linen straps holding freshly gathered meadow blooms.',
      theme: 'Prop',
      difficultyBias: 'Easy',
    },
  ],
};

export const PALETTE_POOL: PaletteSpec[] = [
  {
    id: 'pal-0',
    name: 'Sage & pink',
    mood: 'Soft botanical berry balanced by pale sage, deep teal, and warm cream',
    colors: [
      { hex: '#BA3B6B', name: 'Pink', role: 'Primary' },
      { hex: '#DCECE4', name: 'Sage', role: 'Highlight' },
      { hex: '#226A5C', name: 'Teal', role: 'Shadow' },
      { hex: '#FAF6EE', name: 'Cream', role: 'Accent' },
    ],
  },
  {
    id: 'pal-1',
    name: 'Meadow dusk',
    mood: 'Warm blush petals grounded by evergreen and parchment tones',
    colors: [
      { hex: '#D89AB2', name: 'Blush', role: 'Primary' },
      { hex: '#AEC6B7', name: 'Moss', role: 'Highlight' },
      { hex: '#1D4339', name: 'Pine', role: 'Shadow' },
      { hex: '#F4ECE0', name: 'Linen', role: 'Accent' },
    ],
  },
  {
    id: 'pal-2',
    name: 'Terracotta clay',
    mood: 'Sun-baked clay paired with slate teal and warm bone',
    colors: [
      { hex: '#E07A5F', name: 'Clay', role: 'Primary' },
      { hex: '#F2CC8F', name: 'Ochre', role: 'Highlight' },
      { hex: '#3D405B', name: 'Slate', role: 'Shadow' },
      { hex: '#FAF6EE', name: 'Cream', role: 'Accent' },
    ],
  },
  {
    id: 'pal-3',
    name: 'Kyoto rain',
    mood: 'Vermilion focal spark with misty porcelain and basalt shadows',
    colors: [
      { hex: '#E63946', name: 'Coral', role: 'Primary' },
      { hex: '#A8DADC', name: 'Mist', role: 'Highlight' },
      { hex: '#1D3557', name: 'Indigo', role: 'Shadow' },
      { hex: '#F1FAEE', name: 'Paper', role: 'Accent' },
    ],
  },
];

export const TOOL_POOL: ToolSpec[] = [
  {
    id: 'tool-easy-1',
    name: 'Line art',
    rule: 'Use one clean fineliner or round ink brush with gentle flat color fills.',
    difficulty: 'Easy',
  },
  {
    id: 'tool-mod-1',
    name: 'Single gouache flat',
    rule: 'Paint the whole study with one opaque flat brush—keep edges crisp.',
    difficulty: 'Moderate',
  },
  {
    id: 'tool-mod-2',
    name: 'Two-layer lock',
    rule: 'Strict 2-layer cap: 1 delicate line layer and 1 flat color fill layer.',
    difficulty: 'Moderate',
  },
  {
    id: 'tool-hard-1',
    name: 'Zero undo ink',
    rule: 'Continuous contour linework only with zero undo steps allowed.',
    difficulty: 'Hardcore',
  },
];

export function hexToRgb(hex: string): string {
  const clean = hex.replace('#', '');
  const bigint = parseInt(clean, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgb(${r}, ${g}, ${b})`;
}

function pickRandom<T>(items: T[], excludeId?: string): T {
  const filtered = excludeId ? items.filter((item: any) => item.id !== excludeId) : items;
  const pool = filtered.length > 0 ? filtered : items;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function pickSubject(
  theme: ThemeCategory,
  difficulty: DifficultyLevel,
  excludeId?: string
): SubjectSpec {
  const pool = SUBJECT_POOL[theme];
  const biased = pool.filter((s) => s.difficultyBias === difficulty);
  if (biased.length > 0 && Math.random() < 0.7) {
    return pickRandom(biased, excludeId);
  }
  return pickRandom(pool, excludeId);
}

export function pickPalette(excludeId?: string): PaletteSpec {
  return pickRandom(PALETTE_POOL, excludeId);
}

export function pickTool(difficulty: DifficultyLevel, excludeId?: string): ToolSpec {
  const matching = TOOL_POOL.filter((t) => t.difficulty === difficulty);
  return pickRandom(matching.length > 0 ? matching : TOOL_POOL, excludeId);
}

export function generateChallengePrompt(
  theme: ThemeCategory,
  difficulty: DifficultyLevel
): ChallengePrompt {
  return {
    id: `prompt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    theme,
    difficulty,
    subject: pickSubject(theme, difficulty),
    palette: pickPalette(),
    tool: pickTool(difficulty),
    createdAt: Date.now(),
  };
}

export const THEME_REFERENCES: Record<ThemeCategory, string[]> = {
  Botanical: [
    'https://images.unsplash.com/vector-1740459690599-932692fe2905?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://images.unsplash.com/vector-1744361487771-f713ddee9527?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://images.unsplash.com/vector-1748759594586-fb5ce9e28937?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_vector-1711987298451-08ce9c3be807?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://images.unsplash.com/vector-1776995239468-7e2e7c980b46?q=80&w=1131&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://images.unsplash.com/vector-1748759592902-3efc677507ed?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  ],
  Character: [
    'https://plus.unsplash.com/premium_vector-1737036906659-30e48612f9dd?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://images.unsplash.com/vector-1747240142325-7b5ee15f7511?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_vector-1741095141020-f1732f8fed0f?q=80&w=1546&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_vector-1742593997351-074ec1abe68b?q=80&w=632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_vector-1742831467371-fc28c92ecfd5?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_vector-1741819139198-dfd237303a8b?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  ],
  Environment: [
    'https://plus.unsplash.com/premium_vector-1724292622654-03f1f9b422a4?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_vector-1729515278173-98e1af2f81b5?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_vector-1728723845546-cf30cfa6098d?q=80&w=995&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_vector-1728723845644-94498eb49e83?q=80&w=1054&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_vector-1718893153917-1bf2f5a6bcc9?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_vector-1782248666907-feb6e24532df?q=80&w=1121&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  ],
  Prop: [
    'https://images.unsplash.com/photo-1557180295-76eee20ae8aa?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_photo-1668704252725-52cc74ef3f39?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://plus.unsplash.com/premium_photo-1719454275873-dd9117886af4?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://images.unsplash.com/photo-1760814531987-4dade60826eb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://images.unsplash.com/photo-1429087969512-1e85aab2683d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    'https://images.unsplash.com/photo-1786992442646-67dab6a8d4c4?q=80&w=685&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  ],
};

// Pre-populated sample artworks matching the Figma gallery grid ("Bloom study")
export const SAMPLE_ARTWORKS: CompletedArtwork[] = [
  {
    id: 'sample-1',
    title: 'Bloom study',
    imageUrl: 'botanical-bloom-svg',
    theme: 'Botanical',
    difficulty: 'Easy',
    rating: 4,
    reflection: 'One stem, two sage leaves, and a five-petal blush blossom. Kept the ink line light and unhurried.',
    timeSpentSeconds: 600,
    completedAt: '2026-12-03T19:40:00.000Z',
    prompt: {
      id: 'sample-p1',
      theme: 'Botanical',
      difficulty: 'Easy',
      subject: SUBJECT_POOL.Botanical[0],
      palette: PALETTE_POOL[0],
      tool: TOOL_POOL[0],
      createdAt: 1796300000000,
    },
  },
  {
    id: 'sample-2',
    title: 'Bloom study',
    imageUrl: 'botanical-bloom-svg',
    theme: 'Botanical',
    difficulty: 'Moderate',
    rating: 4,
    reflection: 'Practiced spacing the petals evenly around the teal center ring with minimal strokes.',
    timeSpentSeconds: 600,
    completedAt: '2026-12-04T16:15:00.000Z',
    prompt: {
      id: 'sample-p2',
      theme: 'Botanical',
      difficulty: 'Moderate',
      subject: SUBJECT_POOL.Botanical[1],
      palette: PALETTE_POOL[0],
      tool: TOOL_POOL[1],
      createdAt: 1796380000000,
    },
  },
  {
    id: 'sample-3',
    title: 'Bloom study',
    imageUrl: 'botanical-bloom-svg',
    theme: 'Botanical',
    difficulty: 'Easy',
    rating: 5,
    reflection: 'Loved the calm contrast between the dusty rose petals and muted sage leaves.',
    timeSpentSeconds: 600,
    completedAt: '2026-12-05T08:10:00.000Z',
    prompt: {
      id: 'sample-p3',
      theme: 'Botanical',
      difficulty: 'Easy',
      subject: SUBJECT_POOL.Botanical[0],
      palette: PALETTE_POOL[1],
      tool: TOOL_POOL[0],
      createdAt: 1796460000000,
    },
  },
];
