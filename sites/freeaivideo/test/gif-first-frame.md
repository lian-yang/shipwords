# GIF first-frame regression (Chrome)

Open `/ai-kissing-gif` in Chrome and download **Source video**. Under **Already have a video?**, select that MP4, choose 320 px and 8 fps, convert and download. Check the **new download**, since the sample on the page was encoded separately.

Open the downloaded GIF in a new tab. In the browser console, decode the first frame independently of the playback position:

```js
const frame = await createImageBitmap(document.querySelector('img'));
const ctx = new OffscreenCanvas(1, 1).getContext('2d');
ctx.drawImage(frame, 0, 0, 1, 1);
console.assert(ctx.getImageData(0, 0, 1, 1).data[0] > 0, 'Black first frame');
```

The first frame shows the couple facing each other. With the initial seek omitted Chrome can draw black on the first frame and flash black on every repeat.
