/**
 * Move tree data, following Mad Tek's "Development in freezes and power" chart
 * (inspired by Sesshoumaru's "Tricking Bible").
 *
 * Each family starts from a base freeze; children are moves derived from it.
 * `kind` drives the colour: freezes are purple, power moves are red.
 *
 * `clip` rule: the clip on the site must show ONLY the move in the node name,
 * performed by a named bboy/bgirl. Use a video that is entirely that move
 * (a practice run, record attempt or short), or set `start`/`end` (seconds)
 * so the site loops just the move. Clicking a clip plays the full video.
 * Tutorials and mixed compilations without trims don't qualify.
 */

export type MoveKind = 'freeze' | 'power';

export interface Clip {
  youtubeId: string;
  bboy: string;          // who is doing the move
  crew?: string;         // crew / country, when known
  note?: string;
  start?: number;        // seconds — where the move starts in the video
  end?: number;          // seconds — where it ends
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
    f('Babyfreeze', [f('Sidebaby')], { youtubeId: 'ISBSsXFUsEQ', bboy: 'VincaniTV', note: 'short' }),
    f('Airbaby'),
    f('Gorillafreeze', [p('Gorilla')]),
    f('Spider', [], { youtubeId: 'b71gjKnE_oo', bboy: 'VincaniTV', note: 'short' }),
  ]),

  f('Headstand', [
    p('Headspin tap', [
      p('Headspin glide', [], { youtubeId: '2W9a_Eb5fdQ', bboy: 'B-boy Gombi', crew: 'Suicidal Lifestyle', note: 'headspin practice, Zurich 2001–02' }),
      p('1shot drill'),
    ]),
    f('Headinvert'),
    f('Headhollow', [], { youtubeId: '5tkj5chEV5o', bboy: 'B-Boy Coelho', note: 'head hollow training' }),
  ]),

  f('Headbridge', [
    p('Headswipe', [
      p('Halo', [
        p('Double halo'),
        p('1arm halo'),
        p('Shoulder halo', [
          p('1arm shoulder halo'),
          p('Shoulder halo hops'),
        ], { youtubeId: 'cCwnhda7XEU', bboy: 'Bboy Stash' }),
      ], { youtubeId: 'Lkf1kl_u_sU', bboy: 'Bboy Dsleep' }),
    ]),
    f('Halofreeze'),
  ]),

  f('Groundfreeze', [
    f('Shoulderfreeze', [f('Shoulderbaby', [p('Shoulderspin')])], { youtubeId: 'MIky98m2jwU', bboy: 'VincaniTV', note: 'short' }),
    f('Boomerangfreeze', [p('Boomerang')]),
    f('Sniperfreeze', [p('Sniperspin')]),
    f('V-kick', [
      p('Flare', [
        p('Chairflare', [], { youtubeId: 'AXFV7O0kY6c', bboy: 'Bboy Toumeng' }),
      ], { youtubeId: 'aZqmAUnrpbk', bboy: 'Bboy Onel', crew: 'Dead Prez (Greece)', note: '40 flares, World Bboy Classic 2017' }),
    ]),
  ]),

  f('Handstand', [
    f('Planche', [p('Virgin flare')]),
    f('1arm airfreeze', [f('Flag / hangfreeze')]),
    p('Eclipse', [
      p('1990 / 2000', [
        p('Airflare', [
          p('1arm airflare', [], { youtubeId: 'K-AMkRi-jto', bboy: 'Bboy Clil', crew: 'Laos', note: 'first 3 real one-handed airflares' }),
          p('1.5 airflare', [], { youtubeId: 'CZX02YYNxkU', bboy: 'Bboy Nightcrawler' }),
        ], { youtubeId: 'zriqOQuCpOc', bboy: 'Bgirl Arisha', note: 'short · slow airflare' }),
      ], { youtubeId: 'yFZ9RkfDWCs', bboy: 'Bboy The End', crew: 'Gamblerz (Korea)', note: '1990 spins' }),
    ]),
    p('Babyswipe', [
      p('Swipe', [
        p('Masterswipe'),
        p('Doubleswipe'),
      ]),
    ]),
    f('Invert'),
    f('Hollowback'),
  ]),

  f('Bridge'),

  f('Elbowfreeze', [
    f('Scorpion', [f('Elbowhollow')]),
    f('Elbow babyfreeze', [p('Hurricanes')]),
    f('1arm elbowfreeze', [f('Elbowtip freeze')]),
    f('Elbow airchair', [
      p('Elbow airflare', [
        p('1arm elbow airflare'),
        p('1.5 elbow airflare'),
      ], { youtubeId: 'lysoCL3NXaY', bboy: 'Bboy Ener', note: 'practice' }),
    ]),
    p('Elbowspin', [], { youtubeId: 'gCBMEE2FAns', bboy: 'Bboy The End', crew: 'Gamblerz (Korea)' }),
  ]),

  f('Turtle / crabfreeze', [
    f('Chair', [
      f('Airchair', [p('Airchairspin')],
        { youtubeId: '7-OC-cSe0bI', bboy: 'Bboy Akif', crew: 'Adana, Turkey', note: 'airchair hops, slow motion' }),
    ]),
    p('Crab dance', [p('Turtle', [p('Deadman turtle')])]),
    p('Ninja', [p('Critical', [p('UFO')])]),
    p('Handspin', [
      p('Cricket', [
        p('Jackhammer', [], { youtubeId: 'I8yHhepJskU', bboy: 'Bboy Pop', crew: 'Gamblerz', note: '100 jackhammers' }),
      ], { youtubeId: '4FYyW28KBpY', bboy: 'Bboy Verve', note: '21 crickets' }),
    ], { youtubeId: 'B_15ddurXG0', bboy: 'Miroslav "Bruise" Žilka', note: 'one-hand handglide' }),
    p('Windmill', [
      p('Mummy', [p('Doublespin')]),
      p('Nutcracker', [p('Handcuff')]),
      p('Barrel', [
        p('Tombstone', [], { youtubeId: 'bjkpk4gXLic', bboy: 'Bboy Chia', note: '7 tombstones' }),
      ]),
      p('Babymill', [
        p('Australian', [], { youtubeId: 'm4JVzodDuNw', bboy: 'Bboy Yotta' }),
      ], { youtubeId: 'WtmoPy6zhJc', bboy: 'Bboy Jay3' }),
      p('Coindrop'),
    ], { youtubeId: 'QQDCvFFx7WE', bboy: 'B-Boy Revenge' }),
  ]),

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
