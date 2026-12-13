import { routeMetadata } from '../../i18n'

export const generateMetadata = routeMetadata('/privacy', {
  en: { title: 'Privacy Policy · Budpoint', description: 'What Budpoint stores, where it lives and how to delete it. Your finances stay on your iPhone and in your own iCloud.' },
  es: { title: 'Política de privacidad · Budpoint', description: 'Qué guarda Budpoint, dónde vive y cómo borrarlo. Tus finanzas se quedan en tu iPhone y en tu propio iCloud.' },
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
