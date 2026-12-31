import type samples from '~/effect-samples.json';
import type { Motion, PhotoEffect } from '~/photo-effects';
import { effectDetails } from './effect-details';

interface EffectGuide {
  description: string;
  question: string;
  advice: string;
  related: { path: string; label: string };
}

const effectGuides: Partial<Record<string, EffectGuide>> = {
  'fx-vhs-tracking': {
    description:
      'Turn one photo into a four-second VHS glitch video with rolling static and a brief color split. Preview the tracking effect for free before using credits.',
    question: 'What makes a VHS tracking glitch stand out?',
    advice:
      'Try a street photo with a bright shop window against a dark building. The window frame makes the sideways wobble easy to see as the static passes. Keep fine lettering out of the shot because it can break up during the color split. The effect simulates a tape losing its signal. It won’t repair damaged footage.',
    related: {
      path: '/effects/fx-retro-film',
      label: 'Try warm film grain and a light leak',
    },
  },
  'fx-camera-focus': {
    description:
      'Make a four-second rack focus video from one photo. Shift attention from the background to a nearby object. Preview the focus pull for free before using credits.',
    question: 'How do I frame a photo for a focus pull?',
    advice:
      'Try a coffee cup on a windowsill with rooftops across the street. Place the cup in the lower third and leave the skyline visible above the rim. Turn off portrait mode so the rooftops still have detail at the start. A flat wall gives the effect little depth to work with. The template chooses the foreground subject automatically.',
    related: {
      path: '/effects/fx-slow-motion-push',
      label: 'Move the camera closer with a slow push-in',
    },
  },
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
  'fx-rainbow-breath': {
    description:
      'Make a rainbow breath video from a side portrait. A ribbon of color curls from the lips and fades. Preview the four-second motion before using credits.',
    question: 'Which way should the person face?',
    advice:
      'Face the open side of the frame. If the person looks right, place them on the left third so the rainbow has room to curl. A shaded wall behind the face keeps the pale bands visible. Choose a shot with the lips clear of hair, scarves and hands.',
    related: {
      path: '/effects/fx-neon-eyes',
      label: 'Try a laser eyes effect on a front-facing portrait',
    },
  },
  'fx-dog-hearts': {
    description:
      'Turn a dog photo into a short video with a head tilt and three floating pink hearts. Preview the heart filter motion before animating your own dog.',
    question: 'How much room do the hearts need?',
    advice:
      'Leave roughly a third of the picture above the ears. If your dog has tall ears, step back until you can see both tips and the space between them. A quiet background helps the pink hearts stand out as the head tilts.',
    related: {
      path: '/effects/fx-pet-street-style',
      label: 'Put sunglasses on your pet in a video',
    },
  },
  'fx-calendar-flip-2027': {
    description:
      'Animate a finished 2027 calendar design with a single page turn. See how the corner lifts and reveals your artwork in a four-second calendar video.',
    question: 'Can I start with a blank calendar page?',
    advice:
      'Start with the exact 2027 layout you want viewers to see at the end. Export it straight on, with a margin around all four edges. The effect animates a page turn. Set the dates in your design first and check the final frame for changes to small numbers.',
    related: {
      path: '/effects/fx-new-year-2027-transition',
      label: 'Add New Year fireworks to a night photo',
    },
  },
  'fx-neon-eyes': {
    description:
      'Add cyan laser eyes to a portrait. Two beams grow from the pupils and fade back to the original look in a four-second AI video. Preview the motion first.',
    question: 'How do I line up the laser beams?',
    advice:
      'Pick a photo taken at eye level, with both pupils facing the lens. Reflections on glasses can look like extra points of light, so try a shot without glare. Leave the upper right of the picture clear for the beams to travel across.',
    related: {
      path: '/effects/fx-rainbow-breath',
      label: 'Make a rainbow breath video from a profile photo',
    },
  },
  'fx-photo-slice': {
    description:
      'Split a product photo into three sliding strips, then snap them back together. Try the photo slice transition on your image before generating a video.',
    question: 'Where will the cuts fall on my product?',
    advice:
      'Imagine two horizontal lines dividing the frame into thirds. Move the product up or down so the main label sits inside one strip. A simple background makes the gaps easier to see. You can test the split on your photo for free before spending credits.',
    related: {
      path: '/effects/fx-gift-reveal',
      label: 'Reveal a product with a ribbon instead',
    },
  },
  'fx-retro-film': {
    description:
      'Give a travel photo a vintage film look with fine grain and a moving amber light leak. Preview the sweep, then turn the photo into a four-second clip.',
    question: 'What makes the light leak show up?',
    advice:
      'Look for a mix of shade and sun, such as a dark doorway opening onto a bright street. The warm streak is easiest to see as it crosses a shadow. Start with a clean photo so the added grain leaves some texture in the sky and skin tones.',
    related: {
      path: '/effects/fx-slow-motion-push',
      label: 'Add a slow camera push-in to a travel photo',
    },
  },
  'fx-afterimage-dance': {
    description:
      'Create a dance motion trail from one full-body photo. Two colorful echoes follow a sideways step and catch up when the dancer stops.',
    question: 'How do I keep the afterimages separate?',
    advice:
      'Choose one dancer against a plain background with a little space between the arms and torso. Keep the shoes and the floor in view. Leave room for a full step on either side so the two silhouettes can trail behind the dancer without hitting the edge.',
    related: {
      path: '/doodle-dance-partner-ai',
      label: 'Try a sketch that dances beside you',
    },
  },
  'fx-crystal-nails': {
    description:
      'Animate a manicure photo with tiny crystal glints. A gentle hand tilt moves the sparkle from nail to nail in a four-second nail art video.',
    question: 'How should I light a manicure photo?',
    advice:
      'Rest one hand near a window and turn it until you can see a soft highlight on each nail. Tap to focus on the polish. A bright flash can hide the nail art, while chunky rings can draw the sparkle away from the fingertips.',
    related: {
      path: '/effects/fx-slow-motion-push',
      label: 'Show a close-up with a slow camera move',
    },
  },
  'fx-wok-toss': {
    description:
      'Turn a photo of fried rice into a short cooking video. Rice lifts in an arc, falls back into the wok and releases a puff of steam.',
    question: 'Why does the angle of the wok matter?',
    advice:
      'Use a side angle just high enough to see the rice inside the rim. A top-down shot leaves little sense of height when the rice lifts. Pick a frame with a dark, uncluttered area above the pan so the grains and the final wisp of steam stay visible.',
    related: {
      path: '/effects/fx-slow-motion-push',
      label: 'Make a slow push-in on a plated dish',
    },
  },
  'fx-cat-tear': {
    description:
      'Turn a cat photo into a crying cat meme video. A slow blink and one sparkling cartoon tear give your cat a four-second reaction shot.',
    question: 'Which cat photo makes the clearest reaction?',
    advice:
      'Look for a still moment just before a blink. Both eyes should be open, with a clear patch of fur below each one. Crop close enough to see the tear on a phone screen, but keep the chin in frame so the tear has room to roll down.',
    related: {
      path: '/effects/fx-pet-street-style',
      label: 'Try the sunglasses effect on the same cat',
    },
  },
  'fx-anniversary-petals': {
    description:
      'Make a short anniversary video from one couple photo. Rose petals float past as two people lean closer and touch foreheads.',
    question: 'Which couple pose works best with falling petals?',
    advice:
      'Choose a photo where the two people are already turned toward each other, with a small gap between their foreheads. Leave space above their heads for the first petals. A dark or neutral backdrop helps the roses show up without covering the faces.',
    related: {
      path: '/umbrella-ai',
      label: 'Animate a couple under an umbrella',
    },
  },
  'fx-gift-reveal': {
    description:
      'Create a gift reveal video from a product photo. A glossy bow comes undone and the ribbon slips away to show the item beneath it.',
    question: 'Should the product already be wrapped?',
    advice:
      'Use a photo of the unwrapped item you want to reveal. The animation adds the ribbon. Leave clear space on the left and right for the ends to slide away, and keep any important label near the center. Review the lettering in the finished clip.',
    related: {
      path: '/effects/fx-photo-slice',
      label: 'Try a three-strip photo reveal',
    },
  },
  'fx-roller-coaster-trail': {
    description:
      'Draw a glowing roller coaster track across the sky in a landscape photo. A moving point of light follows the curves and races over the last hill.',
    question: 'What kind of sky works for a light trail?',
    advice:
      'A clear stretch of blue hour sky gives the glowing line contrast. Keep the horizon near the bottom and avoid wires or branches crossing the middle. The camera stays on the landscape while the track takes shape above it.',
    related: {
      path: '/effects/fx-new-year-2027-transition',
      label: 'Light up a night sky with fireworks',
    },
  },
  'fx-pet-street-style': {
    description:
      'Add black sunglasses to a dog or cat photo. Watch a sample video of the glasses sliding into place, then animate your pet with a small chin lift.',
    question: 'How can I get the sunglasses to sit straight?',
    advice:
      'Use a portrait with the nose near the center and both eyes at the same height. A little space above the head gives the glasses room to slide down. If fur covers one eye, try a different shot where you can see the bridge of the nose.',
    related: {
      path: '/effects/fx-dog-hearts',
      label: 'Give a dog photo a head tilt and floating hearts',
    },
  },
  'fx-slow-motion-push': {
    description:
      'Create a slow dolly-in effect from one photo. Watch the sample to see how the foreground moves past the camera while the subject comes into focus.',
    question: 'How do I give a still photo a sense of depth?',
    advice:
      'Frame a subject between something close to the lens and a more distant background. For example, place a flower behind a few leaves with a path farther away. As the camera moves in, the nearby leaves slide faster than the path. Leave a margin around the flower for the tighter final frame.',
    related: {
      path: '/effects/fx-retro-film',
      label: 'Give a travel scene a vintage film look',
    },
  },
  'fx-new-year-2027-transition': {
    description:
      'Add gold and red fireworks to a night photo for New Year 2027. Watch the sample, then turn your skyline into a four-second celebration video.',
    question: 'Can I add fireworks above my own skyline?',
    advice:
      'Choose a night photo with a clear gap between the rooftops and the top of the frame. A river or lake beneath the skyline gives the flashes somewhere to reflect. The effect focuses on the bursts. Add any exact year or greeting in your editor after generation.',
    related: {
      path: '/effects/fx-midnight-clock',
      label: 'Animate a clock striking midnight',
    },
  },
} satisfies Record<Motion | keyof typeof samples, EffectGuide>;

// An edited listing loses its motion or sample until the new lead is reviewed.
export function guideFor(id: PhotoEffect) {
  const effect = effectDetails[id];
  return effect.motion || effect.video ? effectGuides[id] : undefined;
}
