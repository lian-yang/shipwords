import './photo-slice.css';

export function SliceFrame({ photo, play = false }: { photo?: string; play?: boolean }) {
  return (
    <span className={play ? 'slice-frame slice-playing' : 'slice-frame'} aria-hidden="true">
      {['top', 'middle', 'bottom'].map((strip) => (
        <img key={strip} src={photo || '/examples/product-input.jpg'} alt="" />
      ))}
    </span>
  );
}
