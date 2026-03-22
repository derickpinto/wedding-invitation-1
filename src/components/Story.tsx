import { motion } from 'framer-motion'
import type { LocalizedContent } from '../data/content'

type StoryProps = {
    text: LocalizedContent
    families: string[]
}

export function Story({ text, families }: StoryProps) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="rounded-[28px] border border-amber-100/70 bg-white/80 p-6 shadow-lg backdrop-blur sm:p-8"
        >
            <h2 className="font-display text-3xl text-stone-900">{text.storyTitle}</h2>
            <p className="mt-4 leading-relaxed text-stone-700">{text.storyBody}</p>
            <p className="mt-5 text-sm text-amber-900">
                {text.labels.families}: {families.join(' & ')}
            </p>
        </motion.section>
    )
}
