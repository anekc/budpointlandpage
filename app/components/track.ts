import { track as vercelTrack } from '@vercel/analytics'

/**
 * Landing events for Vercel Web Analytics. Properties never carry personal data
 * (no emails, no amounts): only where on the page something happened and the language.
 *
 * - appstore_click    An App Store button was clicked. placement: header | hero | cta | blog
 * - pricing_view      The pricing section scrolled into view (once per page load)
 * - language_switch   The ES/EN toggle was used. to: es | en
 *
 * A click is not a download; downloads are counted in App Store Connect ▸ Analytics.
 */
export type LandingEvent = 'appstore_click' | 'pricing_view' | 'language_switch'

export function track(name: LandingEvent, props?: Record<string, string>) {
  // Analytics must never break the page (ad blockers, script not loaded yet)
  try {
    vercelTrack(name, props)
  } catch {}
}
