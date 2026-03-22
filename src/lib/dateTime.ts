import type { Language } from '../data/content'

const localeMap: Record<Language, string> = {
    en: 'en-IN',
    kn: 'kn-IN',
}

function parseTwelveHourTime(time: string): { hour: number; minute: number } {
    const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)

    if (!match) {
        return { hour: 0, minute: 0 }
    }

    let hour = Number(match[1])
    const minute = Number(match[2])
    const meridiem = match[3].toUpperCase()

    if (meridiem === 'PM' && hour !== 12) {
        hour += 12
    }

    if (meridiem === 'AM' && hour === 12) {
        hour = 0
    }

    return { hour, minute }
}

export function toEventTimestamp(date: string, time: string): number {
    const { hour, minute } = parseTwelveHourTime(time)
    return new Date(
        `${date}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00`,
    ).getTime()
}

export function formatDateLabel(date: string, language: Language): string {
    return new Intl.DateTimeFormat(localeMap[language], {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date(`${date}T00:00:00`))
}

export function formatTimeLabel(date: string, time: string, language: Language): string {
    const { hour, minute } = parseTwelveHourTime(time)
    const dateObject = new Date(`${date}T00:00:00`)
    dateObject.setHours(hour, minute, 0, 0)

    return new Intl.DateTimeFormat(localeMap[language], {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    }).format(dateObject)
}
