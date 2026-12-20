import { useEffect, useRef, useState } from 'react';
import { m } from '~/paraglide/messages.js';
import './gif.css';

export function GifExport({ source, onDownload }: { source: string; onDownload?: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="gif-export" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>{m.gif_export()}</summary>
      {open && <GifControls source={source} onDownload={onDownload} />}
    </details>
  );
}

export function GifControls({ source, onDownload }: { source: string | File; onDownload?: () => void }) {
  const [size, setSize] = useState(480);
  const [fps, setFps] = useState(12);
  const [progress, setProgress] = useState<number | null>(null);
  const [result, setResult] = useState<Blob>();
  const [failed, setFailed] = useState(false);
  const run = useRef<AbortController | null>(null);
  useEffect(() => () => run.current?.abort(), []);
  async function start() {
    const controller = new AbortController();
    run.current = controller;
    setProgress(0);
    setFailed(false);
    try {
      const { convertGif } = await import('./gif-convert');
      controller.signal.throwIfAborted();
      const gif = await convertGif(source, size, fps, controller.signal, setProgress);
      setResult(gif);
    } catch {
      if (!controller.signal.aborted) setFailed(true);
    } finally {
      setProgress(null);
      run.current = null;
    }
  }
  return (
    <div className="gif-controls">
      <p>{m.gif_local()}</p>
      <div className="gif-options">
        <label>
          {m.gif_size()}
          <select
            value={size}
            disabled={progress !== null}
            onChange={(e) => {
              setSize(Number(e.target.value));
              setResult(undefined);
            }}
          >
            {[320, 480, 640].map((x) => (
              <option value={x} key={x}>
                {x} px
              </option>
            ))}
          </select>
        </label>
        <label>
          {m.gif_fps()}
          <select
            value={fps}
            disabled={progress !== null}
            onChange={(e) => {
              setFps(Number(e.target.value));
              setResult(undefined);
            }}
          >
            {[8, 12, 15].map((x) => (
              <option value={x} key={x}>
                {x} fps
              </option>
            ))}
          </select>
        </label>
        {progress !== null ? (
          <button type="button" className="button" onClick={() => run.current?.abort()}>
            {m.gif_cancel()} · {progress}%
          </button>
        ) : (
          !result && (
            <button type="button" className="button primary" onClick={start}>
              {m.gif_make()}
            </button>
          )
        )}
      </div>
      {failed && (
        <p className="error" role="alert">
          {m.gif_error()}
        </p>
      )}
      {result && <GifPreview blob={result} onDownload={onDownload} />}
    </div>
  );
}

function GifPreview({ blob, onDownload }: { blob: Blob; onDownload?: () => void }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [blob]);
  return (
    url && (
      <div className="gif-preview">
        <img src={url} alt={m.gif_preview()} />
        <a
          className="button primary"
          download="freeaivideo.gif"
          href={url}
          onClick={onDownload}
          data-rybbit-event="gif_download"
        >
          {m.gif_save()} · {(blob.size / 1e6).toFixed(2)} MB
        </a>
      </div>
    )
  );
}
