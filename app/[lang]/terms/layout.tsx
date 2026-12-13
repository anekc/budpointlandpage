import { routeMetadata } from '../../i18n'

export const generateMetadata = routeMetadata('/terms', {
  en: { title: 'Terms of Service · Budpoint', description: 'The terms for using Budpoint: subscriptions, payments and the rules of use.' },
  es: { title: 'Términos de servicio · Budpoint', description: 'Los términos para usar Budpoint: suscripciones, pagos y reglas de uso.' },
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
