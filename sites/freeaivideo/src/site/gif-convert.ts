// One worker per export. Wait for each frame to be encoded before decoding the next.
export async function convertGif(
  source: string | File,
  size: number,
  fps: number,
  signal: AbortSignal,
  progress: (percent: number) => void,
) {
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  // The file endpoint returns the entire object, without byte-range seeks.
  const blob =
    typeof source === 'string'
      ? await fetch(source, { signal }).then((response) => {
          if (!response.ok) throw new Error('Video unavailable');
          return response.blob();
        })
      : source;
  signal.throwIfAborted();
  const worker = new Worker(new URL('./gif.worker.ts', import.meta.url), { type: 'module' });
  let url: string | undefined;
  let fail: (reason: unknown) => void;
  const abort = () => fail(signal.reason);
  function waitFor(event: 'loadeddata' | 'seeked') {
    return new Promise<void>((resolve, reject) => {
      fail = reject;
      video.addEventListener(event, () => resolve(), { once: true });
    });
  }
  try {
    url = URL.createObjectURL(blob);
    const ready = waitFor('loadeddata');
    signal.addEventListener('abort', abort);
    video.onerror = () => fail(video.error);
    worker.onerror = (event) => fail(event.error);
    video.src = url;
    await ready;
    if (!Number.isFinite(video.duration) || !video.videoWidth) throw new Error('Invalid video');
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, size / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    const duration = Math.min(6, video.duration);
    const count = Math.max(1, Math.round(duration * fps));
    // GIF delays use centiseconds. Round cumulative times to avoid drifting at 12/15 fps.
    const tick = (i: number) => Math.round((i * duration * 100) / count);
    for (let i = 0; i < count; i++) {
      // Chrome can draw a black frame after loadeddata. Seek even for frame zero.
      const seek = waitFor('seeked');
      video.currentTime = (i * duration) / count;
      await seek;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const result = await new Promise<Blob | null>((resolve, reject) => {
        fail = reject;
        worker.onmessage = (event) => resolve(event.data);
        worker.postMessage({ frame, delay: 10 * Math.max(2, tick(i + 1) - tick(i)), last: i === count - 1 }, [
          frame.data.buffer,
        ]);
      });
      progress(Math.round((100 * (i + 1)) / count));
      if (result) return result;
    }
    throw new Error('Missing encoded GIF');
  } finally {
    signal.removeEventListener('abort', abort);
    worker.terminate();
    video.removeAttribute('src');
    video.load();
    if (url) URL.revokeObjectURL(url);
  }
}
