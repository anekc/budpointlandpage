'use client'

import { createContext, useContext, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { LANG_COOKIE, isLang, localePath, type Lang } from '../i18n'

export type { Lang }

interface LanguageContextType {
    lang: Lang
    /** Go to the same page in the other language and remember the choice */
    switchLang: () => void
    /** A site path in the current language: href('/blog') is /es/blog on Spanish pages */
    href: (path: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

function saveChoice(lang: Lang) {
    // The middleware reads the cookie to send returning visitors to their language
    document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`
}

/** The language comes from the URL (/es/... or the bare English path), so the server renders it too. */
export function LanguageProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
    const pathname = usePathname()
    const router = useRouter()

    // Visitors from before /es saved their choice only in localStorage: hand it to the cookie once
    useEffect(() => {
        try {
            if (document.cookie.includes(`${LANG_COOKIE}=`)) return
            const saved = localStorage.getItem(LANG_COOKIE)
            if (isLang(saved)) saveChoice(saved)
        } catch {}
    }, [])

    const switchLang = () => {
        const next: Lang = lang === 'en' ? 'es' : 'en'
        saveChoice(next)
        try { localStorage.setItem(LANG_COOKIE, next) } catch {}
        router.push(localePath(next, pathname) + window.location.hash, { scroll: false })
    }

    const href = (path: string) => localePath(lang, path)

    return (
        <LanguageContext.Provider value={{ lang, switchLang, href }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    return context
}
