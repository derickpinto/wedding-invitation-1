import { motion } from 'framer-motion'
import type { LocalizedContent } from '../data/content'

type FooterProps = {
    brideName: string
    groomName: string
    text: LocalizedContent
}

export function Footer({ brideName, groomName, text }: FooterProps) {
    return (
        <motion.footer
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="rounded-[28px] border border-amber-100/80 bg-gradient-to-br from-stone-900 to-stone-800 p-8 text-center text-amber-100 shadow-glow"
        >
            <p className="text-sm uppercase tracking-[0.2em] text-amber-200/90">{text.footerThanks}</p>
            <p className="mt-3 font-display text-3xl text-white">
                {brideName} & {groomName}
            </p>
        </motion.footer>
    )
}
