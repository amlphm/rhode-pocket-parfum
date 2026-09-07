export interface Scent {
  id: 'skin' | 'sunset' | 'salt';
  name: string;
  family: string;
  tagline: string;
  description: string;
  signatureNote: string;
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  color: string;
  accentColor: string;
  price: number;
  refillPrice: number;
}

export interface CaseColorway {
  id: string;
  name: string;
  label: string;
  hex: string;
  textDark?: boolean;
}

export interface PhoneOption {
  id: string;
  name: string;
}

export interface CartItem {
  id: string;
  scentId: 'skin' | 'sunset' | 'salt';
  scentName: string;
  caseColorName: string;
  caseColorHex: string;
  phoneModel: string;
  price: number;
  quantity: number;
  type: 'set' | 'refill';
}

export const SCENTS: Scent[] = [
  {
    id: 'skin',
    name: 'skin',
    family: 'musk / skin scent',
    tagline: 'intimate, quiet, familiar.',
    description: 'A delicate second-skin scent that melts into your natural warmth. Sheer orris root and clean ambroxan wrapped in airy white cedar.',
    signatureNote: 'warm ambroxan & orris',
    notes: {
      top: 'sheer bergamot, fresh white ozone',
      heart: 'orris root, powdered violet leaf',
      base: 'warm ambroxan, cedarwood, skin musk',
    },
    color: '#D8D1C7',
    accentColor: '#968E83',
    price: 58,
    refillPrice: 32,
  },
  {
    id: 'sunset',
    name: 'sunset',
    family: 'warm solar amber',
    tagline: 'golden hour on bare skin.',
    description: 'The lingering warmth of a late afternoon sun. Sunlit neroli blossoms opening into rich solar amber and subtle toasted vanilla bean.',
    signatureNote: 'solar amber & neroli',
    notes: {
      top: 'sunlit orange blossom, sweet mandarin',
      heart: 'golden neroli petals, warm resin',
      base: 'solar amber, bourbon vanilla, sandalwood',
    },
    color: '#8F4736',
    accentColor: '#B86552',
    price: 58,
    refillPrice: 32,
  },
  {
    id: 'salt',
    name: 'salt',
    family: 'clean marine / mineral',
    tagline: 'crisp coastal air and driftwood.',
    description: 'Clean, effortless, and breezy. Fine sea salt crystals suspended in mineral water, crisp bergamot rind, and sun-bleached coastal driftwood.',
    signatureNote: 'mineral sea salt & driftwood',
    notes: {
      top: 'mineral sea salt, crisp bergamot',
      heart: 'wild coastal sage, sea breeze',
      base: 'sun-bleached driftwood, sheer vetiver',
    },
    color: '#B8C4D9',
    accentColor: '#7A8FA8',
    price: 58,
    refillPrice: 32,
  },
];

export const CASE_COLORWAYS: CaseColorway[] = [
  {
    id: 'rhode-gray',
    name: 'rhode gray',
    label: 'signature pebble taupe',
    hex: '#D7D1C7',
    textDark: true,
  },
  {
    id: 'dusty-lavender',
    name: 'dusty lavender',
    label: 'slate cloud blue',
    hex: '#B8C4D9',
    textDark: true,
  },
  {
    id: 'terracotta',
    name: 'terracotta',
    label: 'warm baked earth',
    hex: '#8F4736',
    textDark: false,
  },
  {
    id: 'soft-mauve',
    name: 'soft mauve',
    label: 'muted plum rose',
    hex: '#C3B2BA',
    textDark: true,
  },
  {
    id: 'oat',
    name: 'oat',
    label: 'clean warm cream',
    hex: '#ECE6DC',
    textDark: true,
  },
];

export const PHONE_OPTIONS: PhoneOption[] = [
  { id: '16-pro-max', name: 'iPhone 16 Pro Max' },
  { id: '16-pro', name: 'iPhone 16 Pro' },
  { id: '16', name: 'iPhone 16' },
  { id: '15-pro-max', name: 'iPhone 15 Pro Max' },
  { id: '15-pro', name: 'iPhone 15 Pro' },
  { id: '15', name: 'iPhone 15' },
];
