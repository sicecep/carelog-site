"use client";

import { useEffect } from "react";
import { legalDocs, type LegalDocKey } from "./legal";
import { useLocale } from "./LocaleProvider";

/** Keeps document.title in the visitor's chosen language. */
export function PageTitle({ page }: { page: "home" | LegalDocKey }) {
  const { locale, t } = useLocale();
  useEffect(() => {
    document.title = page === "home" ? t.meta.title : `${legalDocs[page][locale].title} — CareLog`;
  }, [page, locale, t]);
  return null;
}
