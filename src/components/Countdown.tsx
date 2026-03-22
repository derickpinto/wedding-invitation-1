import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import type { LocalizedContent } from '../data/content'

type CountdownProps = {
    targetDateIso: string
    text: LocalizedContent
}

type CountdownState = {
    days: number
    hours: number
    minutes: number
    seconds: number
    isComplete: boolean
}

function getCountdown(targetDateIso: string): CountdownState {
    const target = new Date(targetDateIso).getTime()
    const now = Date.now()
    const distance = target - now

    if (distance <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true }
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24))
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((distance / (1000 * 60)) % 60)
    const seconds = Math.floor((distance / 1000) % 60)

    return { days, hours, minutes, seconds, isComplete: false }
}

const pad = (value: number) => String(value).padStart(2, '0')

export function Countdown({ targetDateIso, text }: CountdownProps) {
    const [countdown, setCountdown] = useState<CountdownState>(() =>
        getCountdown(targetDateIso),
    )

    useEffect(() => {
        const timer = window.setInterval(() => {
            setCountdown(getCountdown(targetDateIso))
        }, 1000)

        return () => window.clearInterval(timer)
    }, [targetDateIso])

    const units = useMemo(
        () => [
            { value: countdown.days, label: text.countdownLabels.days },
            { value: countdown.hours, label: text.countdownLabels.hours },
            { value: countdown.minutes, label: text.countdownLabels.minutes },
            { value: countdown.seconds, label: text.countdownLabels.seconds },
        ],
        [countdown, text.countdownLabels],
    )

    return (
        <motion.section
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="rounded-[28px] border border-amber-100 bg-gradient-to-br from-amber-50/90 to-rose-50/90 p-6 shadow-lg"
        >
            <h2 className="text-center font-display text-3xl text-stone-900">{text.countdownTitle}</h2>
            <p className="mt-2 text-center text-sm text-stone-600">{text.countdownSuffix}</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {units.map((unit) => (
                    <div
                        key={unit.label}
                        className="rounded-2xl border border-white/80 bg-white/80 p-3 text-center shadow-sm"
                    >
                        <p className="font-display text-3xl text-amber-900">{pad(unit.value)}</p>
                        <p className="mt-1 text-xs uppercase tracking-[0.18em] text-stone-500">{unit.label}</p>
                    </div>
                ))}
            </div>

            {countdown.isComplete ? (
                <p className="mt-4 text-center text-sm font-medium text-amber-900">Celebration day has arrived.</p>
            ) : null}
        </motion.section>
    )
}
