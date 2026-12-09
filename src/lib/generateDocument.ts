/**
 * Tamil Document Generation Module
 *
 * Generates the completed Tamil .docx file in browser memory
 * using Docxtemplater + PizZip from public/templates/rental-agreement-tamil.docx.
 */

import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
import { saveAs } from 'file-saver';
import type { RentalFormData, GenerationResult } from '../types/rentalAgreement';
import { formatIndianNumber } from './formatCurrency';
import { tamilNumberToWords } from './tamilNumberToWords';
import { transliterateOffline } from './tamilTransliterate';
import {
  formatTamilDate,
  getEffectiveFloorTamil,
  getTamilRelationship,
  getTamilSalutation,
} from './templateMappings';
import { parseAmount } from './validation';

const TAMIL_TEMPLATE_PATH = '/templates/rental-agreement-tamil.docx';

async function fetchTemplate(path: string): Promise<ArrayBuffer> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load template: ${path} (HTTP ${response.status})`);
  }
  return response.arrayBuffer();
}

/**
 * Resolve the Tamil text for a free-text field.
 * Uses the live/edited Tamil value if present, otherwise runs instant offline transliteration.
 */
export function resolveTamilText(rawInput: string, tamilValue: string): string {
  const trimmedTa = tamilValue.trim();
  if (trimmedTa.length > 0) return trimmedTa;
  return transliterateOffline(rawInput.trim());
}

/**
 * Build the exact template placeholder data for the Tamil Rental Agreement.
 */
export function buildTamilTemplateData(
  formData: RentalFormData
): Record<string, string> {
  const advanceNum = parseAmount(formData.advanceAmount);
  const rentNum = parseAmount(formData.rentAmount);

  const customFloorResolved = resolveTamilText(
    formData.customFloor,
    formData.customFloorTa
  );

  return {
    AGREEMENT_DATE_TA: formatTamilDate(formData.agreementDate),
    OWNER_SALUTATION_TA: getTamilSalutation(formData.ownerSalutation),
    OWNER_NAME: resolveTamilText(formData.ownerName, formData.ownerNameTa),
    OWNER_AGE: formData.ownerAge.trim(),
    OWNER_ADDRESS: resolveTamilText(formData.ownerAddress, formData.ownerAddressTa),
    RENTER_SALUTATION_TA: getTamilSalutation(formData.renterSalutation),
    RENTER_NAME: resolveTamilText(formData.renterName, formData.renterNameTa),
    RENTER_AGE: formData.renterAge.trim(),
    PARENT_SALUTATION_TA: getTamilSalutation(formData.parentSalutation),
    PARENT_NAME: resolveTamilText(formData.parentName, formData.parentNameTa),
    RELATIONSHIP_TA: getTamilRelationship(formData.renterRelationship),
    RENTER_ADDRESS: resolveTamilText(formData.renterAddress, formData.renterAddressTa),
    PROPERTY_ADDRESS: resolveTamilText(
      formData.propertyAddress,
      formData.propertyAddressTa
    ),
    HOUSE_FLOOR: getEffectiveFloorTamil(
      formData.houseFloor,
      formData.customFloor,
      customFloorResolved
    ),
    ADVANCE_AMOUNT: formatIndianNumber(advanceNum),
    ADVANCE_WORDS: tamilNumberToWords(advanceNum),
    RENT_AMOUNT: formatIndianNumber(rentNum),
    RENT_WORDS: tamilNumberToWords(rentNum),
    START_DATE_TA: formatTamilDate(formData.startDate),
    END_DATE_TA: formatTamilDate(formData.endDate),
  };
}

function getFilenameDate(): string {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  return `${day}-${month}-${year}`;
}

/**
 * Generate the completed Tamil rental agreement .docx file in browser memory.
 */
export async function generateTamilDocument(
  formData: RentalFormData
): Promise<GenerationResult> {
  try {
    const templateBuffer = await fetchTemplate(TAMIL_TEMPLATE_PATH);
    const zip = new PizZip(templateBuffer);

    const doc = new Docxtemplater(zip, {
      paragraphLoop: false,
      linebreaks: true,
    });

    const data = buildTamilTemplateData(formData);
    doc.render(data);

    const tamilBlob = doc.getZip().generate({
      type: 'blob',
      mimeType:
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    });

    return {
      success: true,
      tamilBlob,
      tamilFilename: `Vadagai_Oppandham_Tamil_${getFilenameDate()}.docx`,
    };
  } catch (e) {
    return {
      success: false,
      error:
        e instanceof Error
          ? e.message
          : 'Could not create the Tamil document. Please try again.',
    };
  }
}

export function downloadDocument(blob: Blob, filename: string): void {
  saveAs(blob, filename);
}
