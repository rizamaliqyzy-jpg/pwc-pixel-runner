/* characters.js — named hero roster.
   Each character has a "template" string that picks a body silhouette,
   plus colors for skin/hair/top/bottom/accessory. The sprite renderer
   in sprite.js reads these traits to draw the right pixel art.
*/

const PRESET_CHARACTERS = [
  {
    id: 'akbayan',
    name: 'AKBAYAN',
    tag: 'CURLY & SHORT',
    template: 'akbayan',     // round-ish body, short, curly hair, skirt
    skin:    '#f4c89a',
    hair:    '#3a1f0e',
    top:     '#ffd23f',
    bottom:  '#7c2d8a',      // skirt
    shoes:   '#2d1b1b',
    accent:  '#ff3864'
  },
  {
    id: 'leyla',
    name: 'LEYLA',
    tag: 'WAVY & TALL',
    template: 'leyla',       // tall, wavy hair, jeans
    skin:    '#e8c39e',
    hair:    '#1a0d0d',
    top:     '#e8a4c8',
    bottom:  '#2a4d8c',      // jeans
    shoes:   '#1a1a1a',
    accent:  '#ffffff'
  },
  {
    id: 'balkis',
    name: 'BALKIS',
    tag: 'VAPE QUEEN',
    template: 'balkis',      // long, skinny, sunglasses, vape, jeans
    skin:    '#d9a87a',
    hair:    '#0a0a0a',
    top:     '#1c1c1c',
    bottom:  '#2a4d8c',
    shoes:   '#0a0a0a',
    accent:  '#ff3864'       // vape glow
  },
  {
    id: 'amal',
    name: 'AMAL',
    tag: 'IN A DRESS',
    template: 'amal',        // plump, dress
    skin:    '#e8b48a',
    hair:    '#2a1410',
    top:     '#c2185b',      // dress (top half)
    bottom:  '#c2185b',      // same dress
    shoes:   '#2d1b1b',
    accent:  '#ffd23f'
  },
  {
    id: 'donya',
    name: 'DONYA',
    tag: 'SHADES ON',
    template: 'donya',       // shortish, straight hair, sunglasses, shorts+tshirt
    skin:    '#f0c094',
    hair:    '#1a0d0a',
    top:     '#7cff6b',      // t-shirt
    bottom:  '#e8e8e8',      // shorts
    shoes:   '#ffffff',
    accent:  '#0a0a0a'       // sunglasses
  },
  {
    id: 'marzhan',
    name: 'MARZHAN',
    tag: 'JEANS & TOP',
    template: 'marzhan',     // short, wavy hair, jeans, top
    skin:    '#f0c89e',
    hair:    '#3a1a0a',
    top:     '#ff3864',      // top
    bottom:  '#2a4d8c',      // jeans
    shoes:   '#ffffff',
    accent:  '#ffd23f'
  },
  {
    id: 'ruslan',
    name: 'RUSLAN',
    tag: 'STRONG GUY',
    template: 'ruslan',      // mid height, muscular, t-shirt + trousers
    skin:    '#e0a878',
    hair:    '#2a1410',
    top:     '#dc2626',      // t-shirt
    bottom:  '#3a3a3a',      // trousers
    shoes:   '#1a1a1a',
    accent:  '#ffffff'
  },
  {
    id: 'vaha',
    name: 'VAHA',
    tag: 'BUZZCUT TANK',
    template: 'vaha',        // shortish, bulked, buzzcut
    skin:    '#c89070',
    hair:    '#3a2a1a',      // very short hair color
    top:     '#1c1c1c',
    bottom:  '#3a3a3a',
    shoes:   '#0a0a0a',
    accent:  '#ff3864'
  },
  {
    id: 'tima',
    name: 'TIMA',
    tag: 'SHARP SUIT',
    template: 'tima',        // shortish, suit, facial hair
    skin:    '#d9a878',
    hair:    '#1a0d0a',
    top:     '#1c1c2a',      // suit jacket
    bottom:  '#1c1c2a',
    shoes:   '#0a0a0a',
    accent:  '#ffd23f'       // tie
  },
  {
    id: 'aldi',
    name: 'ALDI',
    tag: 'TALL & BUILT',
    template: 'aldi',        // tall, bulked, shirt + trousers
    skin:    '#e0a878',
    hair:    '#1a0d0a',
    top:     '#67a4d4',      // dress shirt
    bottom:  '#2a2a2a',      // trousers
    shoes:   '#1a1a1a',
    accent:  '#ffffff'
  }
];

/* color palettes for the creator */
const PALETTE = {
  skin:   ['#f4d5b4', '#f0c094', '#e8b48a', '#d9a87a', '#c89070', '#a87050', '#8a5840', '#5a3825'],
  hair:   ['#0a0a0a', '#1a0d0a', '#2a1410', '#3a1f0e', '#6b3410', '#a85820', '#dca860', '#f0e0a0', '#cc4030', '#7c2d8a', '#1a4d8c'],
  top:    ['#ff3864', '#dc2626', '#ffd23f', '#7cff6b', '#22d3ee', '#3b82f6', '#a78bfa', '#ec4899', '#ffffff', '#1c1c1c', '#67a4d4', '#c2185b', '#e8a4c8'],
  bottom: ['#2a4d8c', '#1c1c2a', '#3a3a3a', '#2a2a2a', '#0a0a0a', '#7c2d8a', '#c2185b', '#3d2817', '#e8e8e8', '#ffffff'],
  shoes:  ['#0a0a0a', '#1a1a1a', '#2d1b1b', '#ffffff', '#dc2626', '#ffd23f', '#67a4d4'],
  accent: ['#ff3864', '#ffd23f', '#00f0ff', '#7cff6b', '#ffffff', '#0a0a0a', '#ec4899']
};

/* templates user can pick in the creator (silhouettes) */
const CREATOR_TEMPLATES = [
  { id: 'classic',  label: 'CLASSIC' },
  { id: 'tall',     label: 'TALL' },
  { id: 'curly',    label: 'CURLY' },
  { id: 'wavy',     label: 'WAVY' },
  { id: 'plump',    label: 'PLUMP' },
  { id: 'muscular', label: 'STRONG' },
  { id: 'buzzcut',  label: 'BUZZCUT' },
  { id: 'suit',     label: 'SUIT' }
];
