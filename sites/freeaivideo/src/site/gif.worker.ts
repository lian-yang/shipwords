import { applyPalette, GIFEncoder, quantize } from 'gifenc';

const encoder = GIFEncoder();
self.onmessage = ({ data }: MessageEvent<{ frame: ImageData; delay: number; last: boolean }>) => {
  const { frame, delay, last } = data;
  const palette = quantize(frame.data, 256, { format: 'rgb444' });
  encoder.writeFrame(applyPalette(frame.data, palette, 'rgb444'), frame.width, frame.height, {
    palette,
    delay,
    repeat: 0,
  });
  if (last) {
    encoder.finish();
    self.postMessage(new Blob([encoder.bytes()], { type: 'image/gif' }));
  } else self.postMessage(null);
};
