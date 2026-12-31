import {
  byListing,
  fireworksTemplateId,
  type Motion,
  motionFor,
  type PhotoEffect,
  sampleFor,
} from './photo-effects';

const motionDirections: Record<Motion, string> = {
  'fx-vhs-tracking':
    'Roll one narrow band of tape noise from bottom to top over the middle two seconds. Bend vertical edges slightly inside the moving band. Briefly offset red and cyan channels at the midpoint, then restore clean alignment and hold the original frame. Keep the scene and camera still. No flashing, cuts, dates, overlays or player controls.',
  'fx-camera-focus':
    'Lock the framing and lens position. Begin with the far plane crisp and the nearest distinct object softly defocused. Over the middle two seconds pull focus smoothly to that object, letting distant details fall into optical blur. Hold the near plane sharp for the last second. Preserve the original edges, colors and light. No physical movement, zoom, cuts, added objects or overlays.',
  'fx-face-stretch':
    'Keep the eyes, nose, hair and background fixed. Pull the cheeks gently sideways in sync, widening the smile. Release with one soft bounce and return to the original proportions. Preserve identity. No hands or extra teeth.',
  'fx-tabletop-race':
    'Draw a small side-view racing car in creamy chalk strokes on the left side of the surface. A miniature checkered flag appears on the right. Spin the wheels and accelerate the car along the tabletop past the flag, trailing a wisp of chalk dust. Lock the camera and preserve the objects in the photo.',
  'fx-midnight-clock':
    'Hold the camera still. In the open sky, trace a fine gold clock face with twelve small ticks and no numerals. Hold the short hand upright while the long hand sweeps clockwise from nine to twelve. At alignment the dial breaks into tiny fading points of light. Leave the city unchanged.',
  'fx-rainbow-breath':
    'Start the ribbon at the lips. Let the colors fan out in a single soft arc. Keep the face still and the eyes natural.',
  'fx-dog-hearts':
    'Keep the dog in place. Lift one ear, then tilt the head a little. Stagger the hearts and let them fade above the head.',
  'fx-calendar-flip-2027':
    'Keep the original calendar fixed underneath. Flip a thin translucent sheet upward and out of frame. Preserve the original dates and hold on the calendar for the last second.',
  'fx-neon-eyes':
    'Anchor one cyan streak at each pupil. Extend both toward the upper right in parallel and dim them together. Keep the face and eyelids still.',
  'fx-retro-film':
    'Keep the horizon level. Move one translucent orange flare from left to right, with a subtle film weave and fine grain. Avoid flicker or abrupt exposure changes.',
  'fx-afterimage-dance':
    'Keep the camera fixed. Take a short step to the right, trailing one violet and one turquoise silhouette. Merge both outlines back into the dancer before the final pose.',
  'fx-crystal-nails':
    'Move only the wrist slightly. Sweep a narrow highlight across the polish from left to right. Keep the number, length and shape of the fingers unchanged.',
  'fx-wok-toss':
    'Tip the pan up once. Let the grains rise together, slow at the peak and fall under gravity into the same pan. Keep the stove and handle steady.',
  'fx-cat-tear':
    'Keep both ears and whiskers still. Add just one tiny blue droplet below one eye after the blink. Let it slide down the fur and disappear.',
  'fx-anniversary-petals':
    'Move the two heads only slightly. Drop a few petals at different depths, keeping both faces unobstructed. Hold the gentle pose for the final second.',
  'fx-gift-reveal':
    'Let a gold ribbon briefly form a bow across the center, loosen its loops and pull the two ends apart. Keep product edges and original lettering fixed.',
  'fx-roller-coaster-trail':
    'Trace a single luminous line across the sky, climbing one high hill then dipping and climbing a smaller hill. Keep the landscape and camera locked.',
  'fx-photo-slice':
    'Locked camera. Slide the top and bottom thirds slightly left and the middle third right. Keep each strip rigid with the original lettering and colors intact. Hold briefly at two seconds. Align the strips precisely for the final half second.',
};

const directions = {
  'fx-pet-street-style':
    'One pair of glossy black wayfarer sunglasses enters from just above the forehead, settles neatly across the bridge of the nose by second two, then stays attached while the pet lifts its chin. The lenses fully cover both eyes. Keep ears, fur and existing accessories unchanged. Locked camera. No people, hands, hats or extra glasses. A little click as the glasses settle.',
  'fx-slow-motion-push':
    'A smooth physical dolly forward, decelerating gently. Follow the original main subject in slow motion and keep it fully visible. Foreground drifts by faster than distant scenery, giving clear depth. Move in about thirty percent. Preserve natural secondary motion and soft light. No cut, fake zoom blur, shake or new objects. Soft airy ambience.',
  [fireworksTemplateId]:
    'Locked-off camera. A bright gold rocket rises from the distant horizon at once. At second one a large round peony firework blooms high in the open sky. A second red and gold burst fans out alongside it, then the embers drift down. Soft flashes illuminate the original scenery with realistic reflections. Keep the scene intact. Distant crackling and soft booms, no text or numbers.',
};

export const effectPrompts: Record<PhotoEffect, string> = {
  ...byListing((item) => {
    const start = `One continuous four-second shot. Match the uploaded photo at the start. ${item.lead}`;
    const motion = motionFor(item);
    if (motion) {
      return `${start} ${motionDirections[motion]} No added text, logos, music or speech.`;
    }
    if (sampleFor(item)) {
      const direction = directions[item.id as keyof typeof directions];
      return `${start} ${direction} Keep the subject recognizable. No captions, logos, cuts, music or speech.`;
    }
    return `${start} Keep the subject recognizable, preserve proportions and background, use natural movement and finish on a stable frame. No captions, logos, cuts or speech.`;
  }),

  'dougie-dog':
    'One continuous locked camera shot. Keep the same real dog, markings, accessory and room from the photo. The dog immediately does a playful rhythmic Dougie-style dance facing the camera: it bounces its shoulders left and right twice, lifts one front paw, then the other, shuffles two tiny steps and ends with a happy head tilt. Natural canine anatomy, all four paws in frame, wagging tail. Soft paw taps, no music or speech.',
  'product-light':
    'One continuous product shot. Keep the product, its shape, printed details and background unchanged. Slowly push the camera forward while one soft studio highlight moves across the surface. Keep the object still, no new objects, lettering, speech or cuts.',
  'cover-motion':
    'Animate this cover artwork in a subtle continuous shot. Preserve the original composition, colors and lettering. Let existing lights breathe gently and background reflections shimmer with a very slow camera push. Keep the main subject still. No new text, people, logos, cuts or speech.',
  'doodle-partner':
    'One adult fully visible in the supplied photo takes two small rhythmic side steps. A simple white chalk outline appears next to them and mirrors the same playful movement. Keep the original subject, clothing and background stable. One locked camera shot with no cuts or text.',
  'rain-umbrella':
    'Two adults stand close together beneath a shared umbrella. In one gentle shot fine rain falls around them and they lean a little closer, soft reflections moving on the ground. Keep both faces, their clothing and the original background consistent. No music, speech, cuts or text.',
};
