import { type FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import type { LocalizedContent } from '../data/content'

type RsvpFormState = {
    name: string
    guests: string
    attending: 'yes' | 'no'
}

type RSVPProps = {
    text: LocalizedContent
}

export function RSVP({ text }: RSVPProps) {
    const [submitted, setSubmitted] = useState(false)
    const [form, setForm] = useState<RsvpFormState>({
        name: '',
        guests: '1',
        attending: 'yes',
    })

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        setSubmitted(true)
    }

    return (
        <motion.section
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="rounded-[28px] border border-amber-100/70 bg-white/80 p-6 shadow-lg backdrop-blur sm:p-8"
        >
            <h2 className="font-display text-3xl text-stone-900">{text.rsvpTitle}</h2>
            <p className="mt-2 text-sm text-stone-600">{text.rsvpDescription}</p>

            <form className="mt-5 space-y-4" onSubmit={onSubmit}>
                <label className="block text-sm text-stone-700">
                    {text.form.name}
                    <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                        className="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3 py-2 text-sm text-stone-800 outline-none transition focus:border-amber-400"
                    />
                </label>

                <label className="block text-sm text-stone-700">
                    {text.form.guests}
                    <input
                        required
                        min={1}
                        max={20}
                        type="number"
                        value={form.guests}
                        onChange={(event) => setForm((prev) => ({ ...prev, guests: event.target.value }))}
                        className="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3 py-2 text-sm text-stone-800 outline-none transition focus:border-amber-400"
                    />
                </label>

                <label className="block text-sm text-stone-700">
                    {text.form.attending}
                    <select
                        value={form.attending}
                        onChange={(event) =>
                            setForm((prev) => ({ ...prev, attending: event.target.value as 'yes' | 'no' }))
                        }
                        className="mt-1 w-full rounded-xl border border-amber-200 bg-white px-3 py-2 text-sm text-stone-800 outline-none transition focus:border-amber-400"
                    >
                        <option value="yes">{text.form.yes}</option>
                        <option value="no">{text.form.no}</option>
                    </select>
                </label>

                <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:opacity-95"
                >
                    {text.form.submit}
                </button>
            </form>

            {submitted ? <p className="mt-4 text-sm text-emerald-700">{text.rsvpSuccess}</p> : null}
        </motion.section>
    )
}
