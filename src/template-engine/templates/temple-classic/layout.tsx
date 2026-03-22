import { motion, useReducedMotion } from 'framer-motion'
import type { TemplateLayoutProps } from '../../types'

export function templeClassicLayout({
    data,
    theme,
    animations,
    components,
    weddingDateIso,
}: TemplateLayoutProps) {
    const shouldReduceMotion = useReducedMotion()

    const {
        Hero,
        CoupleIntro,
        Timeline,
        VenueMap,
        PhotoGallery,
        Rsvp,
        Blessings,
        Countdown,
    } = components

    const revealProps = shouldReduceMotion
        ? {}
        : {
            variants: animations.reveal,
            initial: 'hidden' as const,
            whileInView: 'visible' as const,
            viewport: { once: true, amount: 0.24 },
        }

    return (
        <main className="tpl-page" style={{ background: theme.background }}>
            <motion.div
                className="tpl-canvas temple-classic"
                style={{ background: theme.cardBackground, color: theme.textPrimary, borderColor: theme.border }}
                variants={animations.container}
                initial="hidden"
                animate="visible"
            >
                <div className="tpl-overlay" style={{ background: theme.floralOverlay }} />
                {!shouldReduceMotion && (
                    <div className="tpl-petal-layer" aria-hidden="true">
                        {Array.from({ length: 10 }).map((_, idx) => (
                            <span className="tpl-petal" key={`petal-${idx}`} />
                        ))}
                    </div>
                )}
                <motion.div
                    id="opening"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 22, scale: 0.975 }}
                    animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                    transition={
                        shouldReduceMotion
                            ? undefined
                            : {
                                duration: 0.72,
                                ease: [0.22, 1, 0.36, 1],
                            }
                    }
                >
                    <Hero data={data} theme={theme} />
                </motion.div>
                <div className="tpl-two-col">
                    <motion.div {...revealProps} id="couple">
                        <CoupleIntro data={data} theme={theme} />
                    </motion.div>
                    <motion.div {...revealProps} id="countdown">
                        <Countdown data={data} theme={theme} weddingDateIso={weddingDateIso} />
                    </motion.div>
                </div>
                <motion.div {...revealProps} id="timeline">
                    <Timeline data={data} theme={theme} />
                </motion.div>
                <div className="tpl-two-col">
                    <motion.div {...revealProps} id="venue">
                        <VenueMap data={data} theme={theme} />
                    </motion.div>
                    <motion.div {...revealProps} id="rsvp">
                        <Rsvp data={data} theme={theme} />
                    </motion.div>
                </div>
                <motion.div {...revealProps} id="gallery">
                    <PhotoGallery data={data} theme={theme} />
                </motion.div>
                <motion.div {...revealProps} id="blessings">
                    <Blessings data={data} theme={theme} />
                </motion.div>
            </motion.div>
        </main>
    )
}
