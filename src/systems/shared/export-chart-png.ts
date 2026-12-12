// Dipakai bersama oleh chart Astrology & Human Design.

/**
 * Memilih elemen <svg> chart utama (terbesar) di dalam container,
 * sehingga tidak keliru mengambil ikon kecil (mis. glyph planet 24x24).
 */
export function findPrimaryChartSvg(container: HTMLElement | null): SVGSVGElement | null {
  if (!container) return null;
  const svgs = Array.from(container.querySelectorAll('svg'));
  if (svgs.length === 0) return null;

  let best: SVGSVGElement | null = null;
  let bestScore = -1;

  for (const svg of svgs) {
    const vb = svg.viewBox?.baseVal;
    const rect = svg.getBoundingClientRect();
    const w = vb && vb.width > 0 ? vb.width : rect.width;
    const h = vb && vb.height > 0 ? vb.height : rect.height;
    const area = w * h;
    // Prioritaskan SVG dengan role="img" apabila ukurannya cukup besar sebagai diagram utama
    const roleBonus = svg.getAttribute('role') === 'img' && w >= 120 && h >= 120 ? 1_000_000 : 0;
    const score = area + roleBonus;

    if (score > bestScore) {
      bestScore = score;
      best = svg;
    }
  }

  return best;
}

/** Ekspor elemen <svg> chart ke PNG 2x berlatar Putih Perak Orias (glyph <image> di-inline sebagai data URI). */
export async function downloadSvgAsPng(svg: SVGSVGElement, filename: string) {
  const vb = svg.viewBox.baseVal;
  const rect = svg.getBoundingClientRect();
  const baseW = vb && vb.width > 0 ? vb.width : rect.width || 600;
  const baseH = vb && vb.height > 0 ? vb.height : rect.height || 600;
  const scale = 2;
  const padding = 24 * scale;
  const drawW = Math.round(baseW * scale);
  const drawH = Math.round(baseH * scale);
  const w = drawW + padding * 2;
  const h = drawH + padding * 2;

  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
  clone.setAttribute('width', String(drawW));
  clone.setAttribute('height', String(drawH));
  if (!clone.getAttribute('viewBox')) {
    clone.setAttribute('viewBox', `0 0 ${baseW} ${baseH}`);
  }

  await Promise.all(
    Array.from(clone.querySelectorAll('image')).map(async (img) => {
      const href = img.getAttribute('href') || img.getAttribute('xlink:href');
      if (!href || href.startsWith('data:')) return;
      const blob = await (await fetch(href)).blob();
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result as string);
        r.onerror = reject;
        r.readAsDataURL(blob);
      });
      img.setAttribute('href', dataUrl);
      img.removeAttribute('xlink:href');
    })
  );

  const xml = new XMLSerializer().serializeToString(clone);
  const url = URL.createObjectURL(new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = reject;
      image.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#F4F5F8';
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(image, padding, padding, drawW, drawH);
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = filename;
    a.click();
  } finally {
    URL.revokeObjectURL(url);
  }
}
