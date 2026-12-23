export const ROUTES = {
  home: "/",
  privacy: "/kebijakan-privasi",
  terms: "/syarat-ketentuan",
} as const;

/** Home-page section link that also works from other pages. */
export const homeSection = (id: string) => `${ROUTES.home}#${id}`;
