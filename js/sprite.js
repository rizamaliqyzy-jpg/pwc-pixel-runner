/* sprite.js — pixel-art renderer for the named heroes.
   Sprites are drawn from ASCII grids. Each character template provides
   four poses: idle, run1, run2, duck.

   Grid legend:
     . = empty
     S = skin
     H = hair
     T = top (shirt/dress upper)
     B = bottom (skirt/jeans/trousers/dress lower)
     F = footwear (shoes)
     A = accent (tie / vape glow / sunglasses lens / etc.)
     E = eye color (default near-black, drawn as a dark dot)
     K = black outline / hard shadow
     W = white highlight
     M = mouth / dark detail (lips, facial hair)
*/

const SPRITE_W = 16;   // sprite width in logical pixels
const SPRITE_H = 22;   // taller grid so we can fit hair + full body

/* ============================================================
   TEMPLATES — each is { idle, run1, run2, duck } : string[][]
   ============================================================ */
const TEMPLATES = {

  /* ---------- AKBAYAN: short, round-ish, curly hair, skirt ---------- */
  akbayan: {
    idle: [
      "................",
      "................",
      "..H.HH.HH.HH....",   // curl tufts on top
      "..HHHHHHHHHH....",
      ".HHHHHHHHHHHH...",
      ".HHKKKKKKKKHH...",
      "..HKSSSSSSKHH...",
      "..HKSESSESKH....",
      "..HKSSSSSSKH....",
      "..HKKSMMSKKH....",
      "...KSSSSSSK.....",
      "....KSKKSK......",
      "...KTTTTTTK.....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "..KBBBBBBBBK....",
      ".KBBBBBBBBBBK...",
      ".KBBBBBBBBBBK...",
      "..KBBBBBBBBK....",
      "...KK....KK.....",
      "...KFF..KFFK....",
      "...KKK..KKK....."
    ],
    run1: [
      "................",
      "................",
      "..H.HH.HH.HH....",
      "..HHHHHHHHHH....",
      ".HHHHHHHHHHHH...",
      ".HHKKKKKKKKHH...",
      "..HKSSSSSSKHH...",
      "..HKSESSESKH....",
      "..HKSSSSSSKH....",
      "..HKKSMMSKKH....",
      "...KSSSSSSK.....",
      "....KSKKSK......",
      "...KTTTTTTK.....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "..KBBBBBBBBK....",
      ".KBBBBBBBBBBK...",
      ".KBBBBBBBBBBK...",
      "..KBBBBBBBBK....",
      "...KFK..KFK.....",
      "..KFK....KFK....",
      ".KKK......KKK..."
    ],
    run2: [
      "................",
      "................",
      "..H.HH.HH.HH....",
      "..HHHHHHHHHH....",
      ".HHHHHHHHHHHH...",
      ".HHKKKKKKKKHH...",
      "..HKSSSSSSKHH...",
      "..HKSESSESKH....",
      "..HKSSSSSSKH....",
      "..HKKSMMSKKH....",
      "...KSSSSSSK.....",
      "....KSKKSK......",
      "...KTTTTTTK.....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "..KBBBBBBBBK....",
      ".KBBBBBBBBBBK...",
      ".KBBBBBBBBBBK...",
      "..KBBBBBBBBK....",
      "...KFKKFK.......",
      "..KFK..KFK......",
      ".KKK....KKK....."
    ],
    duck: [
      "................",
      "................",
      "................",
      "................",
      "................",
      "................",
      "..H.HH.HH.HH....",
      "..HHHHHHHHHH....",
      ".HHHKKKKKKHHH...",
      ".HKSESSSSESH....",
      ".HKSSMMMSSKH....",
      ".KTTTTTTTTTK....",
      "KTTTTTATTTTTK...",
      "KBBBBBBBBBBBK...",
      "KBBBBBBBBBBBK...",
      ".KBBBBBBBBBK....",
      "..KKK....KKK....",
      "..KFF....KFF....",
      "..KKK....KKK....",
      "................",
      "................",
      "................"
    ]
  },

  /* ---------- LEYLA: tall, wavy hair, jeans ---------- */
  leyla: {
    idle: [
      "....HHHHHH......",
      "...HHHHHHHH.....",
      "..HHHKKKKHHH....",
      "..HKSSSSSSKHH...",
      "..HSSESSESSHH...",
      "..HSSSSSSSSHH...",
      "..HKSSMMSSKHH...",
      "..HHKSSSSSKHH...",
      "...HKKSSKKHH....",
      "...KTTTTTTK.....",
      "..KTTTTTTTTK....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKKBK.....",
      "...KBK..KBK.....",
      "...KFF..KFF.....",
      "...KKK..KKK....."
    ],
    run1: [
      "....HHHHHH......",
      "...HHHHHHHH.....",
      "..HHHKKKKHHH....",
      "..HKSSSSSSKHH...",
      "..HSSESSESSHH...",
      "..HSSSSSSSSHH...",
      "..HKSSMMSSKHH...",
      "..HHKSSSSSKHH...",
      "...HKKSSKKHH....",
      "...KTTTTTTK.....",
      "..KTTTTTTTTK....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      "..KBK....KBK....",
      ".KFK......KFK...",
      "KKK........KKK.."
    ],
    run2: [
      "....HHHHHH......",
      "...HHHHHHHH.....",
      "..HHHKKKKHHH....",
      "..HKSSSSSSKHH...",
      "..HSSESSESSHH...",
      "..HSSSSSSSSHH...",
      "..HKSSMMSSKHH...",
      "..HHKSSSSSKHH...",
      "...HKKSSKKHH....",
      "...KTTTTTTK.....",
      "..KTTTTTTTTK....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      ".KBK......KBK...",
      "KFK........KFK..",
      "KK..........KK.."
    ],
    duck: [
      "................",
      "................",
      "................",
      "................",
      "...HHHHHHHHH....",
      "..HHHKKKKKHHH...",
      "..HKSSESSEKHH...",
      "..HKSSMMSSKHH...",
      ".HHHKSSSSSKHH...",
      ".KTTTTTTTTTK....",
      "KTTTTATTTTTTK...",
      "KKTTTTTTTTTKK...",
      ".KBBBBBBBBBBK...",
      ".KBBBBBBBBBBK...",
      ".KKK......KKK...",
      "..KFF......KFF..",
      "..KKK......KKK..",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },

  /* ---------- BALKIS: long, skinny, sunglasses, vape, jeans ---------- */
  balkis: {
    idle: [
      "................",
      "...HHHHHHHHH....",
      "..HHHHHHHHHHH...",
      "..HHKKKKKKKHH...",
      "..HKSSSSSSSKH...",
      "..HKSSSSSSSKH...",
      "..HKGGKGGKKKH...",   // sunglasses with bridge
      "..HKGGKGGKKKH...",
      "..HKSSSSSSSKH...",
      "...KSSSMMSSK....",
      "....KSSSSSK.....",
      "....KKSSKK..AA..",   // vape held up
      "....KTTTTK.AAAK.",
      "...KTTTTTTK.AAK.",
      "...KTTTTTTK..K..",
      "...KKTTTTKK.....",
      "....KBBBBK......",
      "....KBBBBK......",
      "....KBBBBK......",
      "....KBKKBK......",
      "....KFK.KFK.....",
      "....KKK.KKK....."
    ],
    run1: [
      "................",
      "...HHHHHHHHH....",
      "..HHHHHHHHHHH...",
      "..HHKKKKKKKHH...",
      "..HKSSSSSSSKH...",
      "..HKSSSSSSSKH...",
      "..HKGGKGGKKKH...",
      "..HKGGKGGKKKH...",
      "..HKSSSSSSSKH...",
      "...KSSSMMSSK....",
      "....KSSSSSK.....",
      "....KKSSKK..AA..",
      "....KTTTTK.AAAK.",
      "...KTTTTTTK.AAK.",
      "...KTTTTTTK..K..",
      "...KKTTTTKK.....",
      "....KBBBBK......",
      "....KBBBBK......",
      "....KBBBBK......",
      "....KBKKBK......",
      "...KFK...KFK....",
      "..KKK.....KKK..."
    ],
    run2: [
      "................",
      "...HHHHHHHHH....",
      "..HHHHHHHHHHH...",
      "..HHKKKKKKKHH...",
      "..HKSSSSSSSKH...",
      "..HKSSSSSSSKH...",
      "..HKGGKGGKKKH...",
      "..HKGGKGGKKKH...",
      "..HKSSSSSSSKH...",
      "...KSSSMMSSK....",
      "....KSSSSSK.....",
      "....KKSSKK..AA..",
      "....KTTTTK.AAAK.",
      "...KTTTTTTK.AAK.",
      "...KTTTTTTK..K..",
      "...KKTTTTKK.....",
      "....KBBBBK......",
      "....KBBBBK......",
      "....KBBBBK......",
      "....KBKKBK......",
      "..KFK.....KFK...",
      ".KKK.......KKK.."
    ],
    duck: [
      "................",
      "................",
      "................",
      "................",
      "..HHHHHHHHHHH...",
      "..HHKKKKKKKHH...",
      "..HKGGKGGKKKH...",
      "..HKGGKGGKKKH...",
      "..HKSSSMMSSKH...",
      "..KTTTTTTTTK..AA",
      "..KTTTTTTTTK.AAK",
      "..KKTTTTTTKK..AK",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KKK..KKK.....",
      "...KFF..KFF.....",
      "...KKK..KKK.....",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },

  /* ---------- AMAL: plump, dress ---------- */
  amal: {
    idle: [
      "................",
      "................",
      "...HHHHHHHH.....",
      "..HHHHHHHHHH....",
      "..HKSSSSSSSKH...",
      "..HSSESSESSSH...",
      "..HSSSSSSSSSH...",
      "..HKSSMMSSSKH...",
      "...KSSSSSSSK....",
      "....KSKKSKK.....",
      "...KTTTTTTTK....",
      "..KTTTTTTTTTK...",
      "..KTTTTATTTTK...",
      "..KTTTTTTTTTK...",
      "..KBBBBBBBBBK...",
      ".KBBBBBBBBBBBK..",
      ".KBBBBBBBBBBBK..",
      "..KBBBBBBBBBK...",
      "..KBBBBBBBBBK...",
      "...KKK....KKK...",
      "...KFF....KFF...",
      "...KKK....KKK..."
    ],
    run1: [
      "................",
      "................",
      "...HHHHHHHH.....",
      "..HHHHHHHHHH....",
      "..HKSSSSSSSKH...",
      "..HSSESSESSSH...",
      "..HSSSSSSSSSH...",
      "..HKSSMMSSSKH...",
      "...KSSSSSSSK....",
      "....KSKKSKK.....",
      "...KTTTTTTTK....",
      "..KTTTTTTTTTK...",
      "..KTTTTATTTTK...",
      "..KTTTTTTTTTK...",
      "..KBBBBBBBBBK...",
      ".KBBBBBBBBBBBK..",
      ".KBBBBBBBBBBBK..",
      "..KBBBBBBBBBK...",
      "..KBBBBBBBBBK...",
      "...KFKK..KKFK...",
      "..KFK......KFK..",
      ".KKK........KKK."
    ],
    run2: [
      "................",
      "................",
      "...HHHHHHHH.....",
      "..HHHHHHHHHH....",
      "..HKSSSSSSSKH...",
      "..HSSESSESSSH...",
      "..HSSSSSSSSSH...",
      "..HKSSMMSSSKH...",
      "...KSSSSSSSK....",
      "....KSKKSKK.....",
      "...KTTTTTTTK....",
      "..KTTTTTTTTTK...",
      "..KTTTTATTTTK...",
      "..KTTTTTTTTTK...",
      "..KBBBBBBBBBK...",
      ".KBBBBBBBBBBBK..",
      ".KBBBBBBBBBBBK..",
      "..KBBBBBBBBBK...",
      "..KBBBBBBBBBK...",
      "...KKK..KKKK....",
      "..KFK......KFK..",
      ".KKK........KKK."
    ],
    duck: [
      "................",
      "................",
      "................",
      "................",
      "...HHHHHHHHH....",
      "..HHHHHHHHHHH...",
      "..HKSSESSESSH...",
      "..HKSSMMSSSKH...",
      ".KTTTTTTTTTTK...",
      "KTTTTTATTTTTTK..",
      "KBBBBBBBBBBBBK..",
      "KBBBBBBBBBBBBK..",
      "KBBBBBBBBBBBBK..",
      ".KBBBBBBBBBBK...",
      "..KKK......KKK..",
      "..KFF......KFF..",
      "..KKK......KKK..",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },

  /* ---------- DONYA: shortish, straight hair, sunglasses, shorts+tshirt ---------- */
  donya: {
    idle: [
      "................",
      "................",
      "................",
      "..HHHHHHHHHH....",
      "..HHHHHHHHHH....",
      "..HKSSSSSSSKH...",
      "..HKGGKGGKGKH...",   // sunglasses (G = lens)
      "..HKGGKGGKGKH...",
      "...KSSSSSSSK....",
      "....KSSMMSK.....",
      "....KSKKSK......",
      "...KTTTTTTK.....",
      "..KTTTTTTTTK....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "...KKTTTTKK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKKBK.....",
      "...KSK..KSK.....",
      "...KFF..KFF.....",
      "...KKK..KKK....."
    ],
    run1: [
      "................",
      "................",
      "................",
      "..HHHHHHHHHH....",
      "..HHHHHHHHHH....",
      "..HKSSSSSSSKH...",
      "..HKGGKGGKGKH...",
      "..HKGGKGGKGKH...",
      "...KSSSSSSSK....",
      "....KSSMMSK.....",
      "....KSKKSK......",
      "...KTTTTTTK.....",
      "..KTTTTTTTTK....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "...KKTTTTKK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      "..KSK....KSK....",
      ".KFK......KFK...",
      "KKK........KKK.."
    ],
    run2: [
      "................",
      "................",
      "................",
      "..HHHHHHHHHH....",
      "..HHHHHHHHHH....",
      "..HKSSSSSSSKH...",
      "..HKGGKGGKGKH...",
      "..HKGGKGGKGKH...",
      "...KSSSSSSSK....",
      "....KSSMMSK.....",
      "....KSKKSK......",
      "...KTTTTTTK.....",
      "..KTTTTTTTTK....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "...KKTTTTKK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      ".KSK......KSK...",
      "KFK........KFK..",
      "KK..........KK.."
    ],
    duck: [
      "................",
      "................",
      "................",
      "................",
      "...HHHHHHHHHH...",
      "...HHHHHHHHHH...",
      "..HKGGKGGKGGKH..",
      "..HKGGKGGKGGKH..",
      "..HKSSSMMSSSKH..",
      "..KTTTTTTTTTK...",
      "..KTTTTATTTTK...",
      "..KKTTTTTTTKK...",
      "...KBBBBBBBK....",
      "...KBBBBBBBK....",
      "...KKK...KKK....",
      "...KFF...KFF....",
      "...KKK...KKK....",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },

  /* ---------- MARZHAN: short, wavy hair, jeans + top ---------- */
  marzhan: {
    idle: [
      "................",
      "................",
      "...HHHHHHHH.....",
      "..HHHHHHHHHH....",
      "..HHKKKKKKHH....",
      "..HKSSSSSSKHH...",
      "..HSSESSESSHH...",
      "..HSSSSSSSSHH...",
      "..HKSSMMSSKHH...",
      "...KSSSSSSSK....",
      "....KSKKSK......",
      "...KTTTTTTK.....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "...KKTTTTKK.....",
      "....KBBBBK......",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKKBK.....",
      "...KBK..KBK.....",
      "...KFF..KFF.....",
      "...KKK..KKK....."
    ],
    run1: [
      "................",
      "................",
      "...HHHHHHHH.....",
      "..HHHHHHHHHH....",
      "..HHKKKKKKHH....",
      "..HKSSSSSSKHH...",
      "..HSSESSESSHH...",
      "..HSSSSSSSSHH...",
      "..HKSSMMSSKHH...",
      "...KSSSSSSSK....",
      "....KSKKSK......",
      "...KTTTTTTK.....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "...KKTTTTKK.....",
      "....KBBBBK......",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      "..KBK....KBK....",
      ".KFK......KFK...",
      "KKK........KKK.."
    ],
    run2: [
      "................",
      "................",
      "...HHHHHHHH.....",
      "..HHHHHHHHHH....",
      "..HHKKKKKKHH....",
      "..HKSSSSSSKHH...",
      "..HSSESSESSHH...",
      "..HSSSSSSSSHH...",
      "..HKSSMMSSKHH...",
      "...KSSSSSSSK....",
      "....KSKKSK......",
      "...KTTTTTTK.....",
      "..KTTTATTTTK....",
      "..KTTTTTTTTK....",
      "...KKTTTTKK.....",
      "....KBBBBK......",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      ".KBK......KBK...",
      "KFK........KFK..",
      "KK..........KK.."
    ],
    duck: [
      "................",
      "................",
      "................",
      "................",
      "...HHHHHHHHH....",
      "..HHHHHHHHHHH...",
      "..HHKKKKKKKHH...",
      "..HKSSESSEKHH...",
      "..HKSSMMSSSKH...",
      "..KTTTTTTTTK....",
      "..KTTTATTTTK....",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KKK..KKK.....",
      "...KFF..KFF.....",
      "...KKK..KKK.....",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },

  /* ---------- RUSLAN: middle height, muscular, t-shirt + trousers ---------- */
  ruslan: {
    idle: [
      "................",
      "................",
      "................",
      "....HHHHHHHH....",
      "...HKKKKKKKKH...",
      "...HKSSSSSSKH...",
      "...HSSESSESSH...",
      "...HSSSSSSSSH...",
      "...HKSSMMSSKH...",
      "....KSSSSSSK....",
      "....KKSSKKK.....",
      "..KKKTTTTTKKK...",   // wide shoulders
      ".KTTTTTTTTTTK...",
      ".KTTTTATTTTTK...",
      ".KTTTTTTTTTTK...",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKKBK.....",
      "...KFF..KFF.....",
      "...KKK..KKK....."
    ],
    run1: [
      "................",
      "................",
      "................",
      "....HHHHHHHH....",
      "...HKKKKKKKKH...",
      "...HKSSSSSSKH...",
      "...HSSESSESSH...",
      "...HSSSSSSSSH...",
      "...HKSSMMSSKH...",
      "....KSSSSSSK....",
      "....KKSSKKK.....",
      "..KKKTTTTTKKK...",
      ".KTTTTTTTTTTK...",
      ".KTTTTATTTTTK...",
      ".KTTTTTTTTTTK...",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      "..KBK....KBK....",
      ".KFK......KFK...",
      "KKK........KKK.."
    ],
    run2: [
      "................",
      "................",
      "................",
      "....HHHHHHHH....",
      "...HKKKKKKKKH...",
      "...HKSSSSSSKH...",
      "...HSSESSESSH...",
      "...HSSSSSSSSH...",
      "...HKSSMMSSKH...",
      "....KSSSSSSK....",
      "....KKSSKKK.....",
      "..KKKTTTTTKKK...",
      ".KTTTTTTTTTTK...",
      ".KTTTTATTTTTK...",
      ".KTTTTTTTTTTK...",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      ".KBK......KBK...",
      "KFK........KFK..",
      "KK..........KK.."
    ],
    duck: [
      "................",
      "................",
      "................",
      "................",
      "...HHHHHHHHH....",
      "..HKKKKKKKKKH...",
      "..HKSSESSESKH...",
      "..HKSSMMSSSKH...",
      ".KKTTTTTTTTKK...",
      "KTTTTTTTTTTTTK..",
      "KTTTTTATTTTTTK..",
      ".KKTTTTTTTTKK...",
      "..KBBBBBBBBK....",
      "..KBBBBBBBBK....",
      "..KKK....KKK....",
      "..KFF....KFF....",
      "..KKK....KKK....",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },

  /* ---------- VAHA: shortish, bulked, buzzcut ---------- */
  vaha: {
    idle: [
      "................",
      "................",
      "................",
      "................",
      "...HHHHHHHH.....",   // buzzcut = thin hair line
      "..KKKKKKKKKK....",
      "..KSSSSSSSSK....",
      "..KSSESSESSK....",
      "..KSSSSSSSSK....",
      "..KKSSMMSSKK....",
      "...KSSSSSSK.....",
      ".KKKKTTTTKKKK...",   // very wide shoulders
      "KTTTTTTTTTTTTK..",
      "KTTTTTATTTTTTK..",
      "KTTTTTTTTTTTTK..",
      ".KKTTTTTTTTKK...",
      "..KBBBBBBBBK....",
      "..KBBBBBBBBK....",
      "..KBBBBBBBBK....",
      "..KBKKKKKKBK....",
      "..KFF....KFF....",
      "..KKK....KKK...."
    ],
    run1: [
      "................",
      "................",
      "................",
      "................",
      "...HHHHHHHH.....",
      "..KKKKKKKKKK....",
      "..KSSSSSSSSK....",
      "..KSSESSESSK....",
      "..KSSSSSSSSK....",
      "..KKSSMMSSKK....",
      "...KSSSSSSK.....",
      ".KKKKTTTTKKKK...",
      "KTTTTTTTTTTTTK..",
      "KTTTTTATTTTTTK..",
      "KTTTTTTTTTTTTK..",
      ".KKTTTTTTTTKK...",
      "..KBBBBBBBBK....",
      "..KBBBBBBBBK....",
      "..KBKKKKKBK.....",
      "..KBK....KBK....",
      "..KFK....KFK....",
      "..KKK.....KKK..."
    ],
    run2: [
      "................",
      "................",
      "................",
      "................",
      "...HHHHHHHH.....",
      "..KKKKKKKKKK....",
      "..KSSSSSSSSK....",
      "..KSSESSESSK....",
      "..KSSSSSSSSK....",
      "..KKSSMMSSKK....",
      "...KSSSSSSK.....",
      ".KKKKTTTTKKKK...",
      "KTTTTTTTTTTTTK..",
      "KTTTTTATTTTTTK..",
      "KTTTTTTTTTTTTK..",
      ".KKTTTTTTTTKK...",
      "..KBBBBBBBBK....",
      "..KBBBBBBBBK....",
      "..KBKKKKKBK.....",
      ".KBK......KBK...",
      ".KFK......KFK...",
      "KKK........KKK.."
    ],
    duck: [
      "................",
      "................",
      "................",
      "................",
      "................",
      "..HHHHHHHHHH....",
      "..KKKKKKKKKK....",
      "..KSSESSESSK....",
      "..KKSSMMSSKK....",
      "KKKTTTTTTTTKKK..",
      "KTTTTTTTTTTTTK..",
      "KTTTTTATTTTTTK..",
      ".KKTTTTTTTTKK...",
      "..KBBBBBBBBK....",
      "..KBBBBBBBBK....",
      "..KKK....KKK....",
      "..KFF....KFF....",
      "..KKK....KKK....",
      "................",
      "................",
      "................",
      "................"
    ]
  },

  /* ---------- TIMA: shortish, suit, facial hair (beard) ---------- */
  tima: {
    idle: [
      "................",
      "................",
      "................",
      "...HHHHHHHHH....",
      "..HHHHHHHHHHH...",
      "..HKSSSSSSSKH...",
      "..HSSESSESSSH...",
      "..HSSSSSSSSSH...",
      "..HMSSMMSSSMH...",   // beard sides
      "..HKMMMMMMMKH...",   // full beard line
      "...KMMMMMMMK....",
      "...KTTTTTTTK....",
      "..KKTKAAAATKK...",   // tie at neck
      ".KTTTKAATTTKK...",
      ".KTTTKAATTTTK...",
      ".KTTTKAATTTTK...",
      ".KKTTTAATTTKK...",
      "..KBBBBBBBBK....",
      "..KBBBBBBBBK....",
      "..KBKKKKKKBK....",
      "..KFF....KFF....",
      "..KKK....KKK...."
    ],
    run1: [
      "................",
      "................",
      "................",
      "...HHHHHHHHH....",
      "..HHHHHHHHHHH...",
      "..HKSSSSSSSKH...",
      "..HSSESSESSSH...",
      "..HSSSSSSSSSH...",
      "..HMSSMMSSSMH...",
      "..HKMMMMMMMKH...",
      "...KMMMMMMMK....",
      "...KTTTTTTTK....",
      "..KKTKAAAATKK...",
      ".KTTTKAATTTKK...",
      ".KTTTKAATTTTK...",
      ".KTTTKAATTTTK...",
      ".KKTTTAATTTKK...",
      "..KBBBBBBBBK....",
      "..KBKKKKKKBK....",
      "..KBK....KBK....",
      ".KFK......KFK...",
      "KKK........KKK.."
    ],
    run2: [
      "................",
      "................",
      "................",
      "...HHHHHHHHH....",
      "..HHHHHHHHHHH...",
      "..HKSSSSSSSKH...",
      "..HSSESSESSSH...",
      "..HSSSSSSSSSH...",
      "..HMSSMMSSSMH...",
      "..HKMMMMMMMKH...",
      "...KMMMMMMMK....",
      "...KTTTTTTTK....",
      "..KKTKAAAATKK...",
      ".KTTTKAATTTKK...",
      ".KTTTKAATTTTK...",
      ".KTTTKAATTTTK...",
      ".KKTTTAATTTKK...",
      "..KBBBBBBBBK....",
      "..KBKKKKKKBK....",
      ".KBK......KBK...",
      "KFK........KFK..",
      "KK..........KK.."
    ],
    duck: [
      "................",
      "................",
      "................",
      "................",
      "..HHHHHHHHHHH...",
      "..HHHHHHHHHHH...",
      "..HKSSESSESSKH..",
      "..HMSSMMSSSMH...",
      "..HKMMMMMMMKH...",
      ".KTTTKAAAATTK...",
      "KTTTTKAATTTTTK..",
      "KTTTTKAATTTTTK..",
      "KKTTTTAATTTTKK..",
      "..KBBBBBBBBBK...",
      "..KKK......KKK..",
      "..KFF......KFF..",
      "..KKK......KKK..",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },

  /* ---------- ALDI: tall, bulked, dress shirt + trousers ---------- */
  aldi: {
    idle: [
      "....HHHHHHHH....",
      "...HHHHHHHHHH...",
      "...HKKKKKKKKH...",
      "...HKSSSSSSKH...",
      "...HSSESSESSH...",
      "...HSSSSSSSSH...",
      "...HKSSMMSSKH...",
      "....KSSSSSSK....",
      "....KKSSKKK.....",
      "..KKKTTTTTKKK...",   // wide
      ".KTTTAATTTTTK...",   // shirt with collar accent
      "KTTTTAATTTTTTK..",
      "KTTTTTTTTTTTTK..",
      "KTTTTTTTTTTTTK..",
      ".KTTTTTTTTTTK...",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKKBK.....",
      "...KFF..KFF.....",
      "...KKK..KKK....."
    ],
    run1: [
      "....HHHHHHHH....",
      "...HHHHHHHHHH...",
      "...HKKKKKKKKH...",
      "...HKSSSSSSKH...",
      "...HSSESSESSH...",
      "...HSSSSSSSSH...",
      "...HKSSMMSSKH...",
      "....KSSSSSSK....",
      "....KKSSKKK.....",
      "..KKKTTTTTKKK...",
      ".KTTTAATTTTTK...",
      "KTTTTAATTTTTTK..",
      "KTTTTTTTTTTTTK..",
      "KTTTTTTTTTTTTK..",
      ".KTTTTTTTTTTK...",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      "..KBK....KBK....",
      ".KFK......KFK...",
      "KKK........KKK.."
    ],
    run2: [
      "....HHHHHHHH....",
      "...HHHHHHHHHH...",
      "...HKKKKKKKKH...",
      "...HKSSSSSSKH...",
      "...HSSESSESSH...",
      "...HSSSSSSSSH...",
      "...HKSSMMSSKH...",
      "....KSSSSSSK....",
      "....KKSSKKK.....",
      "..KKKTTTTTKKK...",
      ".KTTTAATTTTTK...",
      "KTTTTAATTTTTTK..",
      "KTTTTTTTTTTTTK..",
      "KTTTTTTTTTTTTK..",
      ".KTTTTTTTTTTK...",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      ".KBK......KBK...",
      "KFK........KFK..",
      "KK..........KK.."
    ],
    duck: [
      "................",
      "................",
      "...HHHHHHHHHH...",
      "..HHHHHHHHHHHH..",
      "..HKKKKKKKKKKH..",
      "..HKSSESSESSKH..",
      "..HKSSMMSSSSKH..",
      ".KKTTTTTTTTTKK..",
      "KTTTTAATTTTTTK..",
      "KTTTTAATTTTTTK..",
      "KTTTTTTTTTTTTK..",
      ".KKTTTTTTTTKK...",
      "..KBBBBBBBBK....",
      "..KBBBBBBBBK....",
      "..KKK....KKK....",
      "..KFF....KFF....",
      "..KKK....KKK....",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  },

  /* ============================================================
     CREATOR-ONLY TEMPLATES (for users to design custom heroes)
     ============================================================ */

  /* generic medium-build runner */
  classic: {
    idle: [
      "................",
      "................",
      "................",
      "....HHHHHHHH....",
      "...HKKKKKKKKH...",
      "...HKSSSSSSKH...",
      "...HSSESSESSH...",
      "...HSSSSSSSSH...",
      "...HKSSMMSSKH...",
      "....KSSSSSSK....",
      "....KKSSKKK.....",
      "...KTTTTTTTK....",
      "..KTTTTATTTTK...",
      "..KTTTTTTTTTK...",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKKBK.....",
      "...KBK..KBK.....",
      "...KFF..KFF.....",
      "...KKK..KKK....."
    ],
    run1: [
      "................",
      "................",
      "................",
      "....HHHHHHHH....",
      "...HKKKKKKKKH...",
      "...HKSSSSSSKH...",
      "...HSSESSESSH...",
      "...HSSSSSSSSH...",
      "...HKSSMMSSKH...",
      "....KSSSSSSK....",
      "....KKSSKKK.....",
      "...KTTTTTTTK....",
      "..KTTTTATTTTK...",
      "..KTTTTTTTTTK...",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      "..KBK....KBK....",
      ".KFK......KFK...",
      "KKK........KKK.."
    ],
    run2: [
      "................",
      "................",
      "................",
      "....HHHHHHHH....",
      "...HKKKKKKKKH...",
      "...HKSSSSSSKH...",
      "...HSSESSESSH...",
      "...HSSSSSSSSH...",
      "...HKSSMMSSKH...",
      "....KSSSSSSK....",
      "....KKSSKKK.....",
      "...KTTTTTTTK....",
      "..KTTTTATTTTK...",
      "..KTTTTTTTTTK...",
      "..KKTTTTTTKK....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBBBBBBK.....",
      "...KBKKKBK......",
      ".KBK......KBK...",
      "KFK........KFK..",
      "KK..........KK.."
    ],
    duck: [
      "................",
      "................",
      "................",
      "................",
      "...HHHHHHHHH....",
      "..HKKKKKKKKKH...",
      "..HKSSESSESKH...",
      "..HKSSMMSSSKH...",
      ".KTTTTTTTTTK....",
      "KTTTTTATTTTTK...",
      "KKTTTTTTTTTKK...",
      ".KBBBBBBBBBK....",
      ".KBBBBBBBBBK....",
      ".KKK......KKK...",
      ".KFF......KFF...",
      ".KKK......KKK...",
      "................",
      "................",
      "................",
      "................",
      "................",
      "................"
    ]
  }
};

/* template aliases — creator templates that share existing silhouettes */
TEMPLATES.tall      = TEMPLATES.aldi;
TEMPLATES.curly     = TEMPLATES.akbayan;
TEMPLATES.wavy      = TEMPLATES.leyla;
TEMPLATES.plump     = TEMPLATES.amal;
TEMPLATES.muscular  = TEMPLATES.ruslan;
TEMPLATES.buzzcut   = TEMPLATES.vaha;
TEMPLATES.suit      = TEMPLATES.tima;

/**
 * Draw a character sprite onto a canvas context.
 * @param {CanvasRenderingContext2D} ctx
 * @param {Object} char  - {template, skin, hair, top, bottom, shoes, accent}
 * @param {string} pose  - 'idle' | 'run1' | 'run2' | 'duck'
 * @param {number} x     - top-left x in canvas pixels
 * @param {number} y     - top-left y in canvas pixels
 * @param {number} pixelSize - size of one logical pixel in canvas pixels
 */
function drawSprite(ctx, char, pose, x, y, pixelSize) {
  const tmpl = TEMPLATES[char.template] || TEMPLATES.classic;
  const grid = tmpl[pose] || tmpl.idle;

  // mouth/beard color: slightly darker version of skin, except when char has
  // explicit facial hair (tima) — then we want it dark like hair.
  const facialColor = char.template === 'tima'
    ? char.hair
    : darken(char.skin, 0.55);

  const colorMap = {
    'S': char.skin,
    'H': char.hair,
    'T': char.top,
    'B': char.bottom,
    'F': char.shoes,
    'A': char.accent,
    'G': '#0a0a0a',     // sunglasses lens — always dark
    'E': '#0a0a0a',
    'M': facialColor,
    'K': '#0a0a0a',
    'W': '#ffffff'
  };

  for (let row = 0; row < grid.length; row++) {
    const line = grid[row];
    for (let col = 0; col < line.length; col++) {
      const ch = line[col];
      if (ch === '.') continue;
      const color = colorMap[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(
        x + col * pixelSize,
        y + row * pixelSize,
        pixelSize,
        pixelSize
      );
    }
  }
}

/* simple color darkener for the mouth/cheek shadow */
function darken(hex, amount) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return '#5a3825';
  const n = parseInt(m[1], 16);
  let r = (n >> 16) & 0xff;
  let g = (n >> 8) & 0xff;
  let b = n & 0xff;
  r = Math.max(0, Math.floor(r * (1 - amount)));
  g = Math.max(0, Math.floor(g * (1 - amount)));
  b = Math.max(0, Math.floor(b * (1 - amount)));
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

/** Sprite dimensions in canvas pixels at a given pixel size. */
function spriteSize(pixelSize) {
  return SPRITE_H * pixelSize;
}
function spriteWidth(pixelSize) {
  return SPRITE_W * pixelSize;
}
