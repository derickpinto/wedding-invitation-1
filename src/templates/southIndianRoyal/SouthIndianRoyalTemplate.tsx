import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import type { WeddingRenderProps } from '../types'

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

const reveal: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: smoothEase },
    },
}

export function SouthIndianRoyalTemplate({
    content,
    theme,
    assets,
}: WeddingRenderProps) {
    return (
        <main className="invite-shell" style={{ background: theme.bg }}>
            <motion.section
                className="invite-card"
                style={{
                    background: theme.bgCard,
                    color: theme.textPrimary,
                    borderColor: theme.borderSoft,
                }}
                initial="hidden"
                animate="visible"
                variants={{
                    visible: {
                        transition: {
                            staggerChildren: 0.11,
                            delayChildren: 0.1,
                        },
                    },
                }}
            >
                <img className="mandala-watermark" src={assets.watermarkMandala} alt="" />

                <motion.header className="invite-header" variants={reveal}>
                    <img
                        className="floral-corner floral-left"
                        src={assets.heroFloral}
                        alt=""
                        aria-hidden
                    />
                    <img
                        className="floral-corner floral-right"
                        src={assets.heroFloral}
                        alt=""
                        aria-hidden
                    />
                    <p className="kicker" style={{ color: theme.accentDeep }}>
                        Hindu Wedding Invitation • Bengaluru
                    </p>
                    <h1 className="title">{content.weddingTitle}</h1>
                    <p className="family-line" style={{ color: theme.textMuted }}>
                        {content.familyLine}
                    </p>
                </motion.header>

                <motion.section className="names-block" variants={reveal}>
                    <p className="invite-line">{content.invitationLine}</p>
                    <div className="couple-names" style={{ color: theme.accentGold }}>
                        <span>{content.brideName}</span>
                        <span className="amp">&amp;</span>
                        <span>{content.groomName}</span>
                    </div>
                </motion.section>

                <motion.img
                    className="temple-divider"
                    src={assets.dividerTemple}
                    alt="Temple motif divider"
                    variants={reveal}
                />

                <motion.section className="event-grid" variants={reveal}>
                    <article className="event-card">
                        <h2>Date &amp; Muhurtham</h2>
                        <p>{content.dateLine}</p>
                        <p className="accent">{content.muhurthamLine}</p>
                    </article>
                    <article className="event-card">
                        <h2>Venue</h2>
                        <p>{content.venueName}</p>
                        <p>{content.venueAddress}</p>
                    </article>
                    <article className="event-card">
                        <h2>Reception</h2>
                        <p>{content.receptionLine}</p>
                        <p>{content.dressCode}</p>
                    </article>
                </motion.section>

                <motion.section className="timeline" variants={reveal}>
                    <h2 style={{ color: theme.accentLeaf }}>Ceremony Highlights</h2>
                    {content.timeline.map((ritual) => (
                        <div className="ritual-row" key={ritual.title}>
                            <p className="ritual-time">{ritual.time}</p>
                            <div>
                                <p className="ritual-title">{ritual.title}</p>
                                <p className="ritual-details">{ritual.details}</p>
                            </div>
                        </div>
                    ))}
                </motion.section>

                <motion.footer className="invite-footer" variants={reveal}>
                    <p>{content.closingLine}</p>
                </motion.footer>
            </motion.section>
        </main>
    )
}
