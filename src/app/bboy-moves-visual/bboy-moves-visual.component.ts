import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MOVE_TREE, Move, clipsIn } from './moves.data';

/** How many clips per family play straight away, before "more" is clicked. */
const LIVE_PER_FAMILY = 3;

@Component({
  selector: 'bboy-moves-visual',
  templateUrl: './bboy-moves-visual.component.html',
  styleUrl: './bboy-moves-visual.component.scss'
})
export class BboyMovesVisualComponent {
  readonly families = MOVE_TREE;

  /** Clips that are currently playing (by YouTube id). */
  private live = new Set<string>();
  /** Families whose "more" has been clicked. */
  private expanded = new Set<string>();
  private urls = new Map<string, SafeResourceUrl>();

  constructor(private sanitizer: DomSanitizer) {
    for (const family of this.families) {
      clipsIn(family).slice(0, LIVE_PER_FAMILY).forEach(m => this.live.add(m.clip!.youtubeId));
    }
  }

  clipCount(family: Move): number {
    return clipsIn(family).length;
  }

  hiddenCount(family: Move): number {
    return clipsIn(family).filter(m => !this.live.has(m.clip!.youtubeId)).length;
  }

  isExpanded(family: Move): boolean {
    return this.expanded.has(family.name);
  }

  isLive(move: Move): boolean {
    return !!move.clip && this.live.has(move.clip.youtubeId);
  }

  /** "More": start every clip in the family. "Less": back to the first few. */
  toggleMore(family: Move) {
    const clips = clipsIn(family);
    if (this.expanded.has(family.name)) {
      this.expanded.delete(family.name);
      clips.slice(LIVE_PER_FAMILY).forEach(m => this.live.delete(m.clip!.youtubeId));
    } else {
      this.expanded.add(family.name);
      clips.forEach(m => this.live.add(m.clip!.youtubeId));
    }
  }

  play(move: Move) {
    if (move.clip) this.live.add(move.clip.youtubeId);
  }

  embedUrl(move: Move): SafeResourceUrl {
    const c = move.clip!;
    const key = c.youtubeId + ':' + (c.start ?? 0);
    let url = this.urls.get(key);
    if (!url) {
      // Muted autoplay is what browsers allow; loop needs playlist=<same id>.
      const params = new URLSearchParams({
        autoplay: '1', mute: '1', loop: '1', playlist: c.youtubeId,
        controls: '1', playsinline: '1', rel: '0', modestbranding: '1',
      });
      if (c.start) params.set('start', String(Math.floor(c.start)));
      if (c.end) params.set('end', String(Math.ceil(c.end)));
      url = this.sanitizer.bypassSecurityTrustResourceUrl(
        `https://www.youtube-nocookie.com/embed/${c.youtubeId}?${params}`);
      this.urls.set(key, url);
    }
    return url;
  }

  thumbUrl(move: Move): string {
    return `https://i.ytimg.com/vi/${move.clip!.youtubeId}/hqdefault.jpg`;
  }

  watchUrl(move: Move): string {
    const c = move.clip!;
    return `https://www.youtube.com/watch?v=${c.youtubeId}` + (c.start ? `&t=${c.start}s` : '');
  }
}
