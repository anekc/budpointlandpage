'use client'

import { ThemeProvider } from './components/ThemeContext'
import { LanguageProvider } from './components/LanguageContext'
import type { Lang } from './i18n'

export function Providers({ lang, children }: { lang: Lang; children: React.ReactNode }) {
    return (
        <ThemeProvider>
            <LanguageProvider lang={lang}>
                {children}
            </LanguageProvider>
        </ThemeProvider>
    )
}
