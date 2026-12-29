import { routeMetadata } from '../../i18n'

export const generateMetadata = routeMetadata('/support', {
  en: { title: 'Support · Budpoint', description: 'Answers to common questions about Budpoint: iCloud sync, Pro purchases, Apple Pay, bank alerts, shared expenses and your account.' },
  es: { title: 'Soporte · Budpoint', description: 'Respuestas a las dudas comunes sobre Budpoint: sincronización con iCloud, compras de Pro, Apple Pay, alertas del banco, gastos compartidos y tu cuenta.' },
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
