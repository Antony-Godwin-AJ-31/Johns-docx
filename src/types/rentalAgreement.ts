/**
 * Type definitions for the Tamil Rental Agreement Generator.
 * Matches all user-fillable fields in Tempate/Rental document template Tamil.pdf.
 */

export type UiLanguage = 'en' | 'ta';

export const FLOOR_OPTIONS = [
  'First Floor',
  'Second Floor',
  'Third Floor',
  'Ground Floor',
  'Other',
] as const;

export type FloorOption = (typeof FLOOR_OPTIONS)[number];

export const OWNER_SALUTATION_OPTIONS = ['Mr.', 'Mrs.'] as const;
export type OwnerSalutationOption = (typeof OWNER_SALUTATION_OPTIONS)[number];

export const RENTER_SALUTATION_OPTIONS = ['Mr.', 'Mrs.', 'Ms.'] as const;
export type RenterSalutationOption = (typeof RENTER_SALUTATION_OPTIONS)[number];

export type RelationshipOption = 'son' | 'daughter';

export interface RentalFormData {
  // Step 1: Agreement Dates (stored as DD/MM/YYYY)
  agreementDate: string;
  startDate: string;
  endDate: string;

  // Step 2: House Owner Details
  ownerSalutation: OwnerSalutationOption;
  ownerName: string;
  ownerNameTa: string;
  ownerAge: string;
  ownerAddress: string;
  ownerAddressTa: string;

  // Step 3: Renter (Tenant) Details
  renterSalutation: RenterSalutationOption;
  renterName: string;
  renterNameTa: string;
  renterAge: string;
  renterRelationship: RelationshipOption;
  parentSalutation: OwnerSalutationOption;
  parentName: string;
  parentNameTa: string;
  renterAddress: string;
  renterAddressTa: string;

  // Step 4: House & Rent Details
  propertyAddress: string;
  propertyAddressTa: string;
  sameAsOwnerAddress: boolean;
  houseFloor: FloorOption | '';
  customFloor: string;
  customFloorTa: string;
  advanceAmount: string;
  rentAmount: string;
}

export type ValidationErrors = Partial<Record<keyof RentalFormData, string>>;

export interface GenerationResult {
  success: boolean;
  tamilBlob?: Blob;
  tamilFilename?: string;
  error?: string;
}
