/**
 * Move tree data, following the "Development in freezes and power" chart
 * (by Teck, inspired by Sesshoumaru's "Tricking Bible").
 *
 * Each family starts from a base freeze; children are moves derived from it.
 * `kind` drives the colour: freezes are purple, power moves are red.
 *
 * `clip` is an example of a real bboy doing the move. Only add a clip when the
 * video's title/description names the bboy and shows the move.
 * `start` (seconds) skips to the part of the video where the move happens.
 */

export type MoveKind = 'freeze' | 'power';

export interface Clip {
  youtubeId: string;
  bboy: string;          // who is doing the move
  crew?: string;         // crew / country, when known
  note?: string;         // e.g. "tutorial" or "battle"
  start?: number;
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
    f('Airbaby'),
    f('Gorillafreeze', [p('Gorilla')]),
    f('Spider'),
  ]),

  f('Headstand', [
    p('Headspin tap', [
      p('Headspin glide', [
        p('Headspin variations', [], { youtubeId: 'tHmpjFmuIxo', bboy: 'Bboy Kaku', crew: 'Mortal Combat', note: '25 variations from battles' }),
      ], { youtubeId: 'n5Y0R4xgoTg', bboy: 'Bboy Cartoon', crew: 'NSB (New Style Breakers)' }),
      p('1shot drill'),
    ]),
    f('Headinvert'),
    f('Headhollow'),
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
          p('Shoulder halo variations'),
        ]),
      ], { youtubeId: '7N6kJLvPN8I', bboy: 'Bboy Pocket', crew: 'South Korea', note: 'tutorial' }),
    ]),
    f('Halofreeze'),
  ]),

  f('Groundfreeze', [
    f('Shoulderfreeze', [f('Shoulderbaby', [p('Shoulderspin')])]),
    f('Boomerangfreeze', [p('Boomerang')]),
    f('Sniperfreeze', [p('Sniperspin')]),
    f('V-kick', [
      p('Flare', [
        p('Chairflare', [p('Chairflare variations')]),
        p('Flare variations'),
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
          p('1.5 airflare'),
          p('Airflare variations'),
        ], { youtubeId: 'rKHfGMUppf8', bboy: 'Bboy Chura-san', crew: 'One Piece (Okinawa)', note: '4 styles of airflare' }),
      ], { youtubeId: 'MHJNQsEAqvE', bboy: 'Bboy Ryuji', crew: 'Body Carnival (Japan)' }),
    ]),
    p('Babyswipe', [
      p('Swipe', [
        p('Masterswipe'),
        p('Doubleswipe'),
        p('Swipe variations'),
      ], { youtubeId: 'aJEKbQiDHgw', bboy: 'Bboy Sney', note: 'tutorial' }),
    ]),
    f('Invert'),
    f('Hollowback', [], { youtubeId: 'wq3QyjqABok', bboy: 'Ilya Kheruvimov', crew: 'Svoi Ludi (Russia)', note: 'tutorial' }),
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
        p('Elbow airflare variations'),
      ]),
    ]),
    p('Elbowspin', [], { youtubeId: 'gCBMEE2FAns', bboy: 'Bboy The End', crew: 'South Korea' }),
  ]),

  f('Turtle / crabfreeze', [
    f('Chair', [
      f('Airchair', [p('Airchairspin')],
        { youtubeId: 'OwBizPkNUo0', bboy: 'Bboy Sota', crew: 'Kyushu Danji (Japan)', note: 'airchair + airflare combos' }),
    ], { youtubeId: 'xtrttjb-l5g', bboy: 'Ivan "Flipz" Velez', note: 'tutorial' }),
    p('Crab dance', [p('Turtle', [p('Deadman turtle')])]),
    p('Ninja', [p('Critical', [p('UFO')])]),
    p('Handspin', [p('Cricket', [p('Jackhammer')])]),
    p('Windmill', [
      p('Mummy', [p('Doublespin')]),
      p('Nutcracker', [p('Handcuff')]),
      p('Barrel', [p('Tombstone')],
        { youtubeId: '4PbaXjRtP9I', bboy: 'Icey Ives', crew: 'Rock Force Crew / Frozen Flow', note: 'magnet (barrel) mills tutorial' }),
      p('Babymill', [p('Australian')],
        { youtubeId: 'DFuLYS8i0mk', bboy: 'Bboy Mace', crew: 'TMB / Mighty Zulu Kings', note: 'tutorial' }),
      p('Coindrop'),
      p('Windmill variations'),
    ], { youtubeId: 'QQDCvFFx7WE', bboy: 'B-Boy Revenge' }),
  ]),

  p('Backspin', [f('Bodyglide'), f('Bellymill')]),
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
