import { Play } from 'lucide-react';
import { useState } from 'react';
import { track } from '~/lib/track';
import { m } from '~/paraglide/messages.js';
import type { Motion } from '~/photo-effects';
import events from '~/template-events.json';
import { MotionArt } from './motion-art';
import { SliceFrame } from './photo-slice';

export function MotionFrame({ motion, photo, play }: { motion: Motion; photo?: string; play?: boolean }) {
  return motion === 'fx-photo-slice' ? (
    <SliceFrame photo={photo} play={play} />
  ) : (
    <MotionArt motion={motion} play={play} />
  );
}

export function MotionPreview({ motion, photo, source }: { motion: Motion; photo: string; source: string }) {
  const [play, setPlay] = useState(0);
  return (
    <div className="slice-preview">
      <MotionFrame motion={motion} key={play} photo={photo} play={play > 0} />
      <button
        className="button"
        type="button"
        onClick={() => {
          setPlay(play + 1);
          track(events.motion_preview, { source });
        }}
      >
        <Play size={16} aria-hidden="true" />
        {m.home_slice_preview()}
      </button>
      <small>{motion === 'fx-photo-slice' ? m.home_slice_note() : m.home_motion_note()}</small>
    </div>
  );
}
