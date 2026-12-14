export function pngFilename(name: string, date: string): string {
  const slug = name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'project';
  return `huddlin-${slug}-${date}.png`;
}
export async function exportPng(svg: SVGSVGElement, name: string, date: string): Promise<void> {
  await document.fonts.ready;
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); clone.setAttribute('width', '1080'); clone.setAttribute('height', '1080'); clone.setAttribute('viewBox', '0 0 1080 1080');
  const serialized = new XMLSerializer().serializeToString(clone);
  const svgUrl = URL.createObjectURL(new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' }));
  let pngUrl: string | null = null;
  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => { image.onload = () => resolve(); image.onerror = () => reject(new Error('Could not render the SVG artwork.')); image.src = svgUrl; });
    const canvas = document.createElement('canvas'); canvas.width = 1080; canvas.height = 1080;
    const context = canvas.getContext('2d'); if (!context) throw new Error('Canvas is unavailable.');
    context.drawImage(image, 0, 0, 1080, 1080);
    const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((value) => value ? resolve(value) : reject(new Error('Could not create the PNG.')), 'image/png'));
    pngUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = pngUrl; anchor.download = pngFilename(name, date); document.body.appendChild(anchor); anchor.click(); anchor.remove();
  } finally { URL.revokeObjectURL(svgUrl); if (pngUrl) window.setTimeout(() => URL.revokeObjectURL(pngUrl!), 1000); }
}
