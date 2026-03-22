import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { LocalizedContent } from '../data/content'

type EventCard = {
    key: string
    title: string
    date: string
    time: string
    venue: string
    details: string
}

type EventsProps = {
    events: EventCard[]
    text: LocalizedContent
}

const iconClassName = 'h-5 w-5 text-amber-800'

const eventIcons: Record<string, ReactNode> = {
    engagement: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
            <path d="M12 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
            <path d="M8.2 14.4 5 20h14l-3.2-5.6" />
            <path d="m12 3 1.2 2.2L15.5 6l-2.3.8L12 9l-1.2-2.2L8.5 6l2.3-.8L12 3Z" />
        </svg>
    ),
    mehendi: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
            <path d="M5 18c5 0 7-3 7-8 0 0-5 1-7 8Z" />
            <path d="M12 18c4 0 7-2.3 7-7 0 0-5 .4-7 7Z" />
            <path d="M10 9c1.8-2.8 4.1-4.2 7-4" />
        </svg>
    ),
    haldi: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
            <circle cx="12" cy="12" r="2.8" />
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        </svg>
    ),
    wedding: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
            <path d="M12 4c2.8 0 5 2.1 5 5 0 4.5-5 8-5 8s-5-3.5-5-8c0-2.9 2.2-5 5-5Z" />
            <path d="M9.8 9.8h4.4" />
        </svg>
    ),
    muhurtham: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
            <path d="M12 3c2.8 2.7 4.2 5.2 4.2 7.2A4.2 4.2 0 1 1 7.8 10c0-2 1.4-4.5 4.2-7Z" />
            <path d="M12 15.3c1.6 0 2.8 1.3 2.8 2.9v2.8H9.2v-2.8c0-1.6 1.2-2.9 2.8-2.9Z" />
        </svg>
    ),
    reception: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={iconClassName}>
            <path d="M12 3v18" />
            <path d="M6 7h12l-1.8 8H7.8L6 7Z" />
            <path d="M8.5 20h7" />
        </svg>
    ),
}

export function Events({ events, text }: EventsProps) {
    return (
        <section>
            <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65 }}
                className="mb-4 font-display text-3xl text-stone-900"
            >
                {text.eventsTitle}
            </motion.h2>

            <div className="grid gap-4 sm:grid-cols-2">
                {events.map((event, index) => (
                    <motion.article
                        key={`${event.key}-${event.date}`}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.6, delay: index * 0.05 }}
                        className="group rounded-3xl border border-amber-100/80 bg-white/80 p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                    >
                        <div className="inline-flex rounded-full bg-amber-100/80 p-2" aria-hidden>
                            {eventIcons[event.key] ?? eventIcons.wedding}
                        </div>
                        <h3 className="mt-2 font-display text-2xl text-stone-900">{event.title}</h3>
                        <p className="mt-3 text-sm text-stone-700">
                            <span className="font-semibold text-amber-800">{text.labels.eventDate}:</span> {event.date}
                        </p>
                        <p className="text-sm text-stone-700">
                            <span className="font-semibold text-amber-800">{text.labels.eventTime}:</span> {event.time}
                        </p>
                        <p className="text-sm text-stone-700">
                            <span className="font-semibold text-amber-800">{text.labels.eventVenue}:</span> {event.venue}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-stone-600">{event.details}</p>
                    </motion.article>
                ))}
            </div>
        </section>
    )
}
