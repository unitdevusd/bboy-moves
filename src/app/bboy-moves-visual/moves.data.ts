/**
 * Move tree data, following the "Development in freezes and power" chart
 * (by Teck, inspired by Sesshoumaru's "Tricking Bible").
 *
 * Each family starts from a base freeze; children are moves derived from it.
 * `kind` drives the colour: freezes are purple, power moves are red.
 *
 * `clip` is an example of a real bboy doing the move. Only add a clip when the
 * video's title/description names the bboy and shows the move.
 *
 * Trimming: `start` / `end` (seconds) loop just that part of the video so only
 * the move itself plays. Open the site with ?trim to mark them while watching.
 */

export type MoveKind = 'freeze' | 'power';

export interface Clip {
  youtubeId: string;
  bboy: string;          // who is doing the move
  crew?: string;         // crew / country, when known
  note?: string;         // e.g. "tutorial" or "battle"
  start?: number;        // seconds
  end?: number;          // seconds
}

export interface Move {
  name: string;
  kind: MoveKind;
  clip?: Clip;
  children?: Move[];
}

const f = (name: string, children?: Move[], clip?: Clip): Move => ({ name, kind: 'freeze', children, clip });
const p = (name: string, children?: Move[], clip?: Clip): Move => ({ name, kind: 'power', children, clip });

export const MOVE_TREE: Move[] = [
  f('Frogstand', [
    f('Babyfreeze', [f('Sidebaby')], { youtubeId: 'AUVdmBUhFLw', bboy: 'Ivan "Flipz" Velez', note: 'tutorial' }),
    f('Airbaby', [], { youtubeId: '7sA3tpaYPbs', bboy: 'Bboy Punkick', note: 'short · transition to airbaby' }),
    f('Gorillafreeze', [p('Gorilla')]),
    f('Spider'),
  ]),

  f('Headstand', [
    p('Headspin tap', [
      p('Headspin glide', [
        p('Headspin variations', [], { youtubeId: 'tHmpjFmuIxo', bboy: 'Bboy Kaku', crew: 'Mortal Combat', note: '25 variations from battles' }),
      ], { youtubeId: 'IYrzAVVz5t0', bboy: 'B-Boy Lorenzo', note: 'short · Red Bull BC One' }),
      p('1shot drill'),
    ], { youtubeId: 'dLN0ZTINC-I', bboy: 'Bboy Matt Action', crew: 'Rock Force Crew', note: 'tutorial · tapping' }),
    f('Headinvert'),
    f('Headhollow', [], { youtubeId: '5tkj5chEV5o', bboy: 'B-Boy Coelho', note: 'head hollow training' }),
  ]),

  f('Headbridge', [
    p('Headswipe', [
      p('Halo', [
        p('Halo variations', [], { youtubeId: 'SPMJ-5BZPT0', bboy: 'Bboy Killa', note: '50 track/halo variations' }),
        p('Double halo'),
        p('1arm halo'),
        p('Shoulder halo', [
          p('1arm shoulder halo'),
          p('Shoulder halo hops'),
          p('Shoulder halo variations', [], { youtubeId: 'cCwnhda7XEU', bboy: 'Bboy Stash', crew: 'Full Funktion' }),
        ], { youtubeId: 'mfPFQa3wcIA', bboy: 'B-boy Siri', crew: 'Jinjo Crew', note: 'BBOY.ONLINE breakadvice' }),
      ], { youtubeId: 'Lkf1kl_u_sU', bboy: 'Bboy Dsleep' }),
    ]),
    f('Halofreeze'),
  ]),

  f('Groundfreeze', [
    f('Shoulderfreeze', [f('Shoulderbaby', [p('Shoulderspin')])]),
    f('Boomerangfreeze', [p('Boomerang')]),
    f('Sniperfreeze', [p('Sniperspin')]),
    f('V-kick', [
      p('Flare', [
        p('Chairflare', [
          p('Chairflare variations', [], { youtubeId: '3cK_86W88hA', bboy: 'Bboy Kill', note: 'one-handed chair flare' }),
        ], { youtubeId: 'AXFV7O0kY6c', bboy: 'Bboy Toumeng' }),
        p('Flare variations'),
      ], { youtubeId: 'aZqmAUnrpbk', bboy: 'Bboy Onel', crew: 'Dead Prez (Greece)', note: '40 flares, World Bboy Classic 2017' }),
    ]),
  ]),

  f('Handstand', [
    f('Planche', [
      p('Virgin flare', [], { youtubeId: 'gK7H0rtzyzQ', bboy: 'Bboy Matt Action', crew: 'Waseda Breakers / Rock Force', note: 'tutorial' }),
    ], { youtubeId: 'B6_4PGdnrvU', bboy: 'Bboy Junior', crew: 'Wanted Posse', note: 'planche & strength moves' }),
    f('1arm airfreeze', [f('Flag / hangfreeze')],
      { youtubeId: '3JEVFfW3ELE', bboy: 'B-Boy Bootuz', note: 'Break Advice · push-up to one-hand freeze' }),
    p('Eclipse', [
      p('1990 / 2000', [
        p('Airflare', [
          p('1arm airflare', [], { youtubeId: 'K-AMkRi-jto', bboy: 'Bboy Clil', crew: 'Laos', note: 'first 3 real one-handed airflares' }),
          p('1.5 airflare', [], { youtubeId: 'CZX02YYNxkU', bboy: 'Bboy Nightcrawler' }),
          p('Airflare variations', [], { youtubeId: 'rKHfGMUppf8', bboy: 'Bboy Chura-san', crew: 'One Piece (Okinawa)', note: '4 styles of airflare' }),
        ], { youtubeId: 'MHJNQsEAqvE', bboy: 'Bboy Ryuji', crew: 'Body Carnival (Japan)' }),
      ], { youtubeId: 'l_RWi0AJInc', bboy: 'Bboy Kaku', crew: 'Mortal Combat', note: 'headspins & 2000s' }),
    ]),
    p('Babyswipe', [
      p('Swipe', [
        p('Masterswipe', [], { youtubeId: 'BQ9FjPxxyJ8', bboy: 'Bboy Dothai', note: 'tutorial' }),
        p('Doubleswipe'),
        p('Swipe variations'),
      ], { youtubeId: 'u04MtjUHizg', bboy: 'B-Boy Lego', note: 'Red Bull BC One tutorial' }),
    ]),
    f('Invert'),
    f('Hollowback', [], { youtubeId: 'wq3QyjqABok', bboy: 'Ilya Kheruvimov', crew: 'Svoi Ludi (Russia)', note: 'tutorial' }),
  ], { youtubeId: 'B_8G5ZrBF48', bboy: 'Bboy Thi', note: 'tutorial' }),

  f('Bridge'),

  f('Elbowfreeze', [
    f('Scorpion', [f('Elbowhollow')], { youtubeId: 'YQNJW4kR0Y4', bboy: 'Kuro', note: 'tutorial' }),
    f('Elbow babyfreeze', [p('Hurricanes')]),
    f('1arm elbowfreeze', [f('Elbowtip freeze')]),
    f('Elbow airchair', [
      p('Elbow airflare', [
        p('1arm elbow airflare'),
        p('1.5 elbow airflare'),
        p('Elbow airflare variations'),
      ], { youtubeId: 'lysoCL3NXaY', bboy: 'Bboy Ener', note: 'practice' }),
    ]),
    p('Elbowspin', [], { youtubeId: 'gCBMEE2FAns', bboy: 'Bboy The End', crew: 'Gamblerz (Korea)' }),
  ], { youtubeId: '5NKmO2MW48c', bboy: 'B Boy Kanha', note: 'tutorial' }),

  f('Turtle / crabfreeze', [
    f('Chair', [
      f('Airchair', [
        p('Airchairspin', [], { youtubeId: 'OwBizPkNUo0', bboy: 'Bboy Sota', crew: 'Kyushu Danji (Japan)', note: 'spinning airchairs' }),
      ], { youtubeId: 'c7ZnuKI6tuk', bboy: 'B-boy Roger', crew: 'Looney Tunes Crew', note: 'tutorial' }),
    ], { youtubeId: 'xtrttjb-l5g', bboy: 'Ivan "Flipz" Velez', note: 'tutorial' }),
    p('Crab dance', [p('Turtle', [p('Deadman turtle')],
      { youtubeId: 'iwQRXc_HJyE', bboy: 'B-boy Ice', crew: 'Suicidal Lifestyle', note: 'turtles, UFOs, deadman floats' })]),
    p('Ninja', [p('Critical', [p('UFO')])]),
    p('Handspin', [
      p('Cricket', [
        p('Jackhammer', [], { youtubeId: 'I8yHhepJskU', bboy: 'Bboy Pop', crew: 'Gamblerz', note: '100 jackhammers' }),
      ], { youtubeId: '9rntJ886T_0', bboy: 'Ryohei Chiba', crew: 'w-inds.', note: 'lesson' }),
    ], { youtubeId: 'B_15ddurXG0', bboy: 'Miroslav "Bruise" Žilka', note: 'one-hand handglide' }),
    p('Windmill', [
      p('Mummy', [p('Doublespin')]),
      p('Nutcracker', [
        p('Handcuff', [], { youtubeId: 'jN6ABIK4Mac', bboy: 'Bboy Remedy', note: 'tutorial' }),
      ], { youtubeId: 'SaM5rKmO2tE', bboy: 'Bboy Angel', crew: 'Infinite Crew (Palawan)', note: 'tutorial' }),
      p('Barrel', [
        p('Tombstone', [], { youtubeId: 'saCE1XqoHA0', bboy: 'Bboy Gombi', crew: 'Suicidal Lifestyle', note: 'originator of tombstone mills' }),
      ], { youtubeId: '4PbaXjRtP9I', bboy: 'Icey Ives', crew: 'Rock Force Crew / Frozen Flow', note: 'magnet (barrel) mills tutorial' }),
      p('Babymill', [
        p('Australian', [], { youtubeId: 'm4JVzodDuNw', bboy: 'Bboy Yotta' }),
      ], { youtubeId: 'DFuLYS8i0mk', bboy: 'Bboy Mace', crew: 'TMB / Mighty Zulu Kings', note: 'tutorial' }),
      p('Coindrop', [], { youtubeId: 'SXd4QKYIOr0', bboy: 'Bboy Kidguma', crew: 'Funk Fockers', note: 'tutorial' }),
      p('Windmill variations', [], { youtubeId: 'JAgDqv0e1zI', bboy: 'Bboy Sambo', note: '40 windmill variations' }),
    ], { youtubeId: 'QQDCvFFx7WE', bboy: 'B-Boy Revenge' }),
  ], { youtubeId: 'EoFzwFlfliE', bboy: 'Bboy Bruce Almighty', note: 'turtle to one-hand freeze' }),

  p('Backspin', [f('Bodyglide'), f('Bellymill')],
    { youtubeId: 'GtALuQK88Y4', bboy: 'Bboy RTHYM (Taylor Lomba)', crew: 'Swift Charakterz Kruh', note: '71-backspin world record' }),
];

/** All clips under a family, in tree order. */
export function clipsIn(move: Move): Move[] {
  const out: Move[] = [];
  const walk = (m: Move) => {
    if (m.clip) out.push(m);
    (m.children ?? []).forEach(walk);
  };
  walk(move);
  return out;
}

export function countMoves(moves: Move[] = MOVE_TREE): { total: number; withClip: number } {
  let total = 0, withClip = 0;
  const walk = (m: Move) => { total++; if (m.clip) withClip++; (m.children ?? []).forEach(walk); };
  moves.forEach(walk);
  return { total, withClip };
}
