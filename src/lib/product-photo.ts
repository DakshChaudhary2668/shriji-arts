export function studioGeometry(
  bounds: readonly number[],
  width: number,
  height: number,
) {
  const [left, top, right, bottom] = bounds;
  const xRatio = width / Math.max(width, height);
  const yRatio = height / Math.max(width, height);
  const scale = Math.min(
    0.8 / ((right - left) * xRatio),
    0.8 / ((bottom - top) * yRatio),
  );
  const subjectHeight = (bottom - top) * yRatio * scale;
  return {
    scale,
    x: (0.5 - (left + right) / 2) * xRatio * 100,
    y:
      ((0.5 - (top + bottom) / 2) * yRatio +
        (0.8 - subjectHeight) / 2 / scale) *
      100,
  };
}
