/**
 * 1-Click 3-Page A4 Tamil PDF Generator (100% Browser-Side)
 *
 * Captures each of the 3 `.a4-page` DOM elements using html2canvas at 2x DPI
 * (preserving native browser Tamil Unicode shaping, ligatures, underlines, and
 * justified layout) and assembles them into a strictly 3-page A4 jsPDF file.
 */

import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { saveAs } from 'file-saver';

function getPdfFilename(): string {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  return `Vadagai_Oppandham_Tamil_${day}-${month}-${year}.pdf`;
}

/**
 * Generate a strictly 3-page A4 PDF Blob from a container holding `.a4-page` elements.
 */
export async function generateTamilPdfBlob(
  containerEl: HTMLElement
): Promise<{ blob: Blob; filename: string }> {
  // Ensure web fonts (Noto Sans Tamil) are fully loaded before rendering
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback system Tamil fonts
    }
  }

  const pageNodes = Array.from(
    containerEl.querySelectorAll<HTMLElement>('.a4-page')
  );

  if (pageNodes.length !== 3) {
    throw new Error(
      `Expected 3 agreement pages for PDF export, found ${pageNodes.length}.`
    );
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const A4_WIDTH_MM = 210;
  const A4_HEIGHT_MM = 297;

  for (let i = 0; i < pageNodes.length; i += 1) {
    const pageEl = pageNodes[i];
    const canvas = await html2canvas(pageEl, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
      width: pageEl.offsetWidth,
      height: pageEl.offsetHeight,
      windowWidth: pageEl.offsetWidth,
      windowHeight: pageEl.offsetHeight,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.96);

    if (i > 0) {
      pdf.addPage('a4', 'portrait');
    }

    pdf.addImage(imgData, 'JPEG', 0, 0, A4_WIDTH_MM, A4_HEIGHT_MM, undefined, 'FAST');
  }

  const blob = pdf.output('blob');
  return {
    blob,
    filename: getPdfFilename(),
  };
}

/**
 * Generate and immediately download the 3-page Tamil Rental Agreement PDF.
 */
export async function downloadTamilPdf(containerEl: HTMLElement): Promise<string> {
  const { blob, filename } = await generateTamilPdfBlob(containerEl);
  saveAs(blob, filename);
  return filename;
}
