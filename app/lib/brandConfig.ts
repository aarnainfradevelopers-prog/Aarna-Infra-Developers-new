export const MAIN_LOGO_SRC = "/img/Logo.jpg";
export const CHRISTMAS_LOGO_SRC = "/img/Logo-Christmas.jpg";

export const MAIN_FAVICON_SRC = "/assets/img/favicon.png";
export const CHRISTMAS_FAVICON_SRC = "/assets/img/favicon-christmas.png";

export const MAIN_APPLE_ICON_SRC = "/assets/img/apple-touch-icon.png";
export const CHRISTMAS_APPLE_ICON_SRC =
  "/assets/img/apple-touch-icon-christmas.png";

// Set at 2026-12-24 16:32:33 +05:30; automatically reverts to main logo/favicon after 36 hours.
export const CHRISTMAS_LOGO_EXPIRES_AT = new Date(
  "2026-12-26T04:32:33+05:30"
).getTime();

export function isChristmasBrandActive(now = Date.now()): boolean {
  return now < CHRISTMAS_LOGO_EXPIRES_AT;
}
