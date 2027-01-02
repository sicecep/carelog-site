/** Confirmed site-wide facts used in metadata and copy. */
export const SITE_URL = "https://carelog.id";
export const SITE_NAME = "CareLog";
export const SUPPORT_EMAIL = "hello@carelog.id";

export const DATA_POLICY = {
  backupFrequency: { id: "setiap hari", en: "daily" },
  /** Days until data is permanently erased after account or recipient deletion. */
  deletionPeriodDays: 30,
} as const;
