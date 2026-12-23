/**
 * PLACEHOLDER VALUES — not yet confirmed by the business.
 * Every bracketed value renders on the live page; replace before launch.
 * Grep for `PLACEHOLDER` to find claims in the copy that also need sign-off.
 */
export const PLACEHOLDERS = {
  companyName: "[PT Nama Perusahaan]",
  companyAddress: "[Alamat kantor]",
  supportEmail: "[halo@carelog.id]",
  backupFrequency: { id: "[setiap hari]", en: "[daily]" },
  legalEffectiveDate: { id: "[tanggal berlaku]", en: "[effective date]" },
  /** Days until data is permanently erased after account deletion. */
  deletionPeriodDays: "[30]",
} as const;
