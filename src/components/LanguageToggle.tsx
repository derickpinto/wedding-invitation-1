import type { Language } from '../data/content'

type LanguageToggleProps = {
    language: Language
    onChange: (language: Language) => void
}

export function LanguageToggle({ language, onChange }: LanguageToggleProps) {
    return (
        <div
            className="fixed right-4 top-4 z-50 rounded-full border border-amber-200/70 bg-white/85 p-1 shadow-lg backdrop-blur-md"
            role="group"
            aria-label="Language switcher"
        >
            <div className="flex items-center gap-1">
                <button
                    type="button"
                    onClick={() => onChange('en')}
                    aria-pressed={language === 'en'}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${language === 'en'
                            ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white'
                            : 'text-stone-700 hover:bg-amber-50'
                        }`}
                >
                    EN
                </button>
                <button
                    type="button"
                    onClick={() => onChange('kn')}
                    aria-pressed={language === 'kn'}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${language === 'kn'
                            ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white'
                            : 'text-stone-700 hover:bg-amber-50'
                        }`}
                >
                    ಕನ್ನಡ
                </button>
            </div>
        </div>
    )
}
