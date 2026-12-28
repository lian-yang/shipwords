import type { Motion } from '~/photo-effects';

interface EffectGuide {
  description: string;
  question: string;
  advice: string;
  related: { path: string; label: string };
}

export const effectGuides: Partial<Record<Motion, EffectGuide>> = {
  'fx-face-stretch': {
    description:
      'Turn one selfie into a four-second face stretch video. Preview the cheek bounce for free, then use credits to animate your own photo.',
    question: 'Which selfie works best for the face stretch filter?',
    advice:
      'Choose a straight-on shot with both cheeks visible. A plain wall makes the sideways stretch easier to see. Keep hair and hands away from the jawline so they don’t stretch with the smile. This effect starts from a still photo and needs no webcam.',
    related: { path: '/sunlight-eye-portrait-ai', label: 'Try a portrait with sunlight across the eyes' },
  },
  'fx-tabletop-race': {
    description:
      'Make a four-second race car animation from a tabletop photo. A chalk car draws itself and races to the flag. Preview the motion before using credits.',
    question: 'How do I leave room for the race car?',
    advice:
      'Photograph an empty strip of desk from one end to the other. Leave the lower half clear for the wheels and put a small object, like a pencil, near the back for scale. The effect adds a chalk drawing, so you don’t need a toy car in the photo.',
    related: { path: '/doodle-dance-partner-ai', label: 'Animate a chalk dance partner instead' },
  },
  'fx-midnight-clock': {
    description:
      'Add a golden midnight clock animation to a night photo. Watch the hands meet and fade into stars in a four-second AI video. Preview the motion for free.',
    question: 'Where should the clock appear in a night photo?',
    advice:
      'Frame rooftops or a distant horizon in the bottom third. Leave a dark patch of sky above them so the gold hands stand out. The clock sweeps through the last quarter hour in four seconds. It creates a midnight video effect, not a live time display.',
    related: { path: '/hello-2027-ai-video', label: 'Make a New Year greeting with your night shot' },
  },
};
