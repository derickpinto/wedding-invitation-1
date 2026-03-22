import { motion } from 'framer-motion'
import type { LocalizedContent } from '../data/content'

type HeroProps = {
    brideName: string
    groomName: string
    weddingDate: string
    weddingTime: string
    venue: string
    guestName?: string
    text: LocalizedContent
}

export function Hero({
    brideName,
    groomName,
    weddingDate,
    weddingTime,
    venue,
    guestName,
    text,
}: HeroProps) {
    return (
        <section className="relative overflow-hidden rounded-[28px] border border-amber-100/60 bg-white/70 px-5 pb-10 pt-16 shadow-xl backdrop-blur-sm sm:px-8">
            <div className="absolute -left-16 top-10 h-48 w-48 rounded-full bg-amber-300/20 blur-3xl" />
            <div className="absolute -right-10 bottom-6 h-40 w-40 rounded-full bg-rose-300/20 blur-3xl" />

            <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.6 }}
                className="text-center text-xs uppercase tracking-[0.3em] text-amber-800"
            >
                {text.subtitle}
            </motion.p>

            <motion.h1
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="mt-4 text-center font-display text-4xl leading-tight text-stone-900 sm:text-5xl"
            >
                {brideName}
                <span className="mx-2 inline-block text-amber-700">&</span>
                {groomName}
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mx-auto mt-5 max-w-xl text-center text-sm text-stone-700 sm:text-base"
            >
                {text.heroTagline}
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="mx-auto mt-8 max-w-xl rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 to-rose-50 p-5 text-center"
            >
                <p className="text-sm font-semibold text-stone-800">{weddingDate}</p>
                <p className="mt-1 text-sm text-stone-700">{weddingTime}</p>
                <p className="mt-2 text-sm text-amber-900">{venue}</p>
            </motion.div>

            {guestName ? (
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 0.8, delay: 0.32 }}
                    className="mt-6 text-center text-sm text-stone-700"
                >
                    {text.labels.welcome} {guestName}
                </motion.p>
            ) : null}
        </section>
    )
}
