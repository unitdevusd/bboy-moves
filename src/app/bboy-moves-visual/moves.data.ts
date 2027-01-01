/**
 * Move tree data, following Mad Tek's "Development in freezes and power" chart
 * (inspired by Sesshoumaru's "Tricking Bible").
 *
 * Each family starts from a base freeze; children are moves derived from it.
 * `kind` drives the colour: freezes are purple, power moves are red.
 *
 * CLIP RULES (see CLIPS below):
 *  - portrait only: a YouTube Short (youtube.com/shorts/<id>) or an Instagram Reel
 *  - the clip shows ONLY the move in the node name — no combos, entries or other moves
 *  - the bboy/bgirl doing it is credited
 *  - use start/end (seconds, YouTube only) to cut a Short down to just the move
 * Moves with no clip show an empty "clip needed" slot.
 */

export type MoveKind = 'freeze' | 'power';

export interface Clip {
  /** YouTube Shorts id (youtube.com/shorts/<id>) — portrait only */
  youtubeId?: string;
  /** Instagram Reel id (instagram.com/reel/<id>) — portrait only */
  instagramId?: string;
  bboy: string;          // who is doing the move
  crew?: string;         // crew / country, when known
  note?: string;
  start?: number;        // seconds — where the move starts in the video
  end?: number;          // seconds — where it ends
  crop?: boolean;        // landscape video: center-crop it to fill the portrait frame
  poster?: string;       // cover image (site-relative), shown before the clip plays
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
    f('Babyfreeze', [f('Sidebaby')]),
    f('Airbaby'),
    f('Gorillafreeze', [p('Gorilla'), f('Planche', [p('UFO')]), f('Sniperfreeze', [p('Sniperspin')])]),
    f('Spider', []),
  ]),

  f('Headstand', [
    p('Headspin tap', [
      p('Headspin glide', []),
      p('1shot drill'),
    ]),
    f('Headinvert'),
    f('Headhollow', []),
    f('Headbridge', [
      p('Headswipe', [
        p('Halo', [
          p('Double halo'),
          p('1arm halo'),
          p('Shoulder halo', [
            p('1arm shoulder halo'),
            p('Shoulder halo hops'),
          ]),
        ]),
      ]),
      f('Halofreeze'),
    ]),
  ]),

  f('Misc ground freezes', [
    f('Shoulderfreeze', [f('Shoulderbaby', [p('Shoulderspin')])]),
    f('Boomerangfreeze', [p('Boomerang')]),
    f('V-kick', [
      p('Flare', [
        p('Chairflare', []),
        p('Virgin flare'),
      ]),
    ]),
  ]),

  f('Handstand', [
    f('1arm airfreeze', [f('Flag / hangfreeze')]),
    p('Eclipse', [
      p('1990 / 2000', [
        p('Airflare', [
          p('1arm airflare', []),
          p('1.5 airflare', []),
        ]),
      ]),
    ]),
    p('Bronco', [
      p('Swipe', [
        p('Doubleswipe'),
      ]),
    ]),
    f('Invert'),
  ]),

  f('Bridge', [f('Hollowback')]),

  f('Elbowfreeze', [
    f('Scorpion', [f('Elbowhollow')]),
    f('Elbow babyfreeze'),
    f('1arm elbowfreeze', [f('Elbowtip freeze', [p('Elbowtip 90')])]),
    f('Elbow airchair'),
    p('Elbow airflare', [
      p('1arm elbow airflare'),
      p('1.5 elbow airflare'),
    ]),
    p('Elbowspin', []),
  ]),

  f('Turtle / crabfreeze', [
    f('Chair', [
      f('Airchair', [p('Airchairspin')]),
    ]),
    p('Crab dance', [p('Turtle', [p('Deadman turtle')])]),
    p('Ninja', [p('Critical')]),
    p('Handspin', [
      p('Cricket', [
        p('Jackhammer', []),
      ]),
    ]),
    p('Windmill', [
      p('Mummy', [p('Doublespin')]),
      p('Nutcracker', [p('Handcuff')]),
      p('Barrel', [
        p('Babymill', [
          p('Australian', []),
          p('Tapping mills', []),
          p('Tombstone', []),
        ]),
      ]),
      p('Coindrop'),
    ]),
  ]),

  p('Backspin'),
];

/** One clip per move name. Add a line here to give a move its clip. */
export const CLIPS: Record<string, Clip> = {
  'Babyfreeze':     { youtubeId: 'ISBSsXFUsEQ', bboy: 'VincaniTV', note: 'old school baby freeze' },
  'Spider':         { youtubeId: 'b71gjKnE_oo', bboy: 'VincaniTV' },
  'Sidebaby':       { youtubeId: '0MWpG3C8FBo', bboy: 'Swahili Smoov', crop: true, start: 0, end: 6 },
  'Shoulderfreeze': { youtubeId: 'MIky98m2jwU', bboy: 'VincaniTV', poster: 'posters/shoulderfreeze.jpg' },
  'Windmill':       { youtubeId: 'DX1sQ5wXu3o', bboy: 'Bgirl Superlina', crew: 'Russia' },
  'Airflare':       { youtubeId: 'zriqOQuCpOc', bboy: 'Bgirl Arisha', note: 'slow airflare' },
  '1arm airflare':  { youtubeId: 'QoEmJzgwvxQ', bboy: 'Bboy Lei', note: '8 one-handed airflares, Nordic Break League' },
  '1990 / 2000':    { youtubeId: 'OUGKlIrUAqc', bboy: 'Bboy Crumbs', note: "1990s, '95–'99" },
};

(function attach(moves: Move[]) {
  for (const m of moves) {
    if (CLIPS[m.name]) m.clip = CLIPS[m.name];
    attach(m.children ?? []);
  }
})(MOVE_TREE);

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
