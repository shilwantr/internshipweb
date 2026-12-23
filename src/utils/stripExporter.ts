/**
 * Client-side high-DPI PNG exporter for the SVG Comic Strip Canvas.
 * Converts the live SVG into a crisp 2x/3x PNG Blob for device gallery download,
 * clipboard copy, or native Web Share API app sharing.
 */

export async function renderSvgToPngBlob(
  svgEl: SVGSVGElement,
  exportWidth = 1200
): Promise<Blob> {
  const viewBox = svgEl.viewBox.baseVal;
  const vbWidth = viewBox && viewBox.width > 0 ? viewBox.width : 480;
  const vbHeight = viewBox && viewBox.height > 0 ? viewBox.height : 480;
  const aspect = vbHeight / vbWidth;
  const exportHeight = Math.round(exportWidth * aspect);

  const cloned = svgEl.cloneNode(true) as SVGSVGElement;
  cloned.setAttribute('width', String(exportWidth));
  cloned.setAttribute('height', String(exportHeight));
  if (!cloned.getAttribute('xmlns')) {
    cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  }

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(cloned);
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Could not rasterize comic strip SVG.'));
      image.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = exportWidth;
    canvas.height = exportHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable.');

    ctx.fillStyle = '#FAF9F6';
    ctx.fillRect(0, 0, exportWidth, exportHeight);
    ctx.drawImage(img, 0, 0, exportWidth, exportHeight);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Failed to encode PNG image.'));
        },
        'image/png',
        1
      );
    });

    return pngBlob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
