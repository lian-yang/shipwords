export const photoModel = 'minimax-h3-v2';
export const photoPaid = { resolution: '768P', duration: 4 } as const;

export function h3PhotoError({ width, height }: { width: number; height: number }) {
  if (Math.min(width, height) < 256) return 'h3_small';
  if (width / height < 0.4 || width / height > 2.5) return 'h3_ratio';
}
