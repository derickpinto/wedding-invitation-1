import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import type { EventKey, TemplateComponents, TemplateRenderProps } from '../../types'

type CountDigitProps = {
    value: number
    accentColor: string
    reduceMotion: boolean
}

function CountDigit({ value, accentColor, reduceMotion }: CountDigitProps) {
    const displayValue = String(value).padStart(2, '0')

    if (reduceMotion) {
        return (
            <p className="tpl-count" style={{ color: accentColor }}>
                {displayValue}
            </p>
        )
    }

    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.p
                key={displayValue}
                className="tpl-count"
                style={{ color: accentColor }}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
                {displayValue}
            </motion.p>
        </AnimatePresence>
    )
}

function Hero({ data, theme }: TemplateRenderProps) {
    return (
        <motion.section
            className="tpl-hero"
            style={{ borderColor: theme.border }}
            aria-label="Opening invitation screen"
        >
            <img
                className="tpl-jasmine-garland"
                src="/assets/templates/south-indian-royal/jasmine-garland.svg"
                alt=""
                aria-hidden="true"
            />
            <img
                className="tpl-floral tpl-floral-left"
                src="/assets/templates/south-indian-royal/floral-corner.svg"
                alt=""
                aria-hidden="true"
            />
            <img
                className="tpl-floral tpl-floral-right"
                src="/assets/templates/south-indian-royal/floral-corner.svg"
                alt=""
                aria-hidden="true"
            />
            <img
                className="tpl-mandala"
                src="/assets/templates/south-indian-royal/mandala-watermark.svg"
                alt=""
                aria-hidden="true"
            />
            <p className="tpl-kicker" style={{ color: theme.accentSecondary }}>
                Hindu Wedding Invitation • Bengaluru, Karnataka
            </p>
            <h1 className="tpl-title" style={{ color: theme.textPrimary }} id="invitation-title">
                {data.bride_name} &amp; {data.groom_name}
            </h1>
            <p className="tpl-subtitle" style={{ color: theme.textMuted }}>
                With blessings of {data.family_names.join(' and ')}
            </p>
            <p className="tpl-wedding-meta" style={{ color: theme.accent }}>
                {data.wedding_date} • {data.wedding_time} • {data.venue}
            </p>
        </motion.section>
    )
}

function CoupleIntro({ data, theme }: TemplateRenderProps) {
    const [bridePhoto, groomPhoto] = data.photo_gallery

    return (
        <motion.section
            className="tpl-section-card"
            style={{ borderColor: theme.border }}
            aria-label="Bride and Groom section"
        >
            <h2>Bride &amp; Groom</h2>
            <div className="tpl-profile-grid">
                <article className="tpl-profile-card">
                    <img
                        className="tpl-profile-image"
                        src={bridePhoto}
                        alt={`${data.bride_name} portrait`}
                        loading="eager"
                        decoding="async"
                    />
                    <p className="tpl-profile-role">Bride</p>
                    <p className="tpl-feature-line" style={{ color: theme.accent }}>
                        {data.bride_name}
                    </p>
                </article>
                <article className="tpl-profile-card">
                    <img
                        className="tpl-profile-image"
                        src={groomPhoto ?? bridePhoto}
                        alt={`${data.groom_name} portrait`}
                        loading="lazy"
                        decoding="async"
                    />
                    <p className="tpl-profile-role">Groom</p>
                    <p className="tpl-feature-line" style={{ color: theme.accent }}>
                        {data.groom_name}
                    </p>
                </article>
            </div>
            <p style={{ color: theme.textMuted }}>
                Families invite you to bless the couple on this auspicious occasion in Bangalore.
            </p>
        </motion.section>
    )
}

function Timeline({ data, theme }: TemplateRenderProps) {
    const eventOrder: EventKey[] = ['haldi', 'mehendi', 'muhurtham', 'reception']

    return (
        <motion.section
            className="tpl-section-card"
            style={{ borderColor: theme.border }}
            aria-label="Wedding event timeline"
        >
            <h2>Ceremony Timeline</h2>
            {eventOrder.map((eventKey) => {
                const event = data.events[eventKey]

                return (
                    <article className="tpl-event-row" key={event.title}>
                        <p className="tpl-event-time" style={{ color: theme.accentSecondary }}>
                            {event.date} • {event.time}
                        </p>
                        <div>
                            <p className="tpl-event-title">{event.title}</p>
                            <p className="tpl-event-details" style={{ color: theme.textMuted }}>
                                {event.venue} — {event.details}
                            </p>
                        </div>
                    </article>
                )
            })}
        </motion.section>
    )
}

function VenueMap({ data, theme }: TemplateRenderProps) {
    return (
        <motion.section
            className="tpl-section-card"
            style={{ borderColor: theme.border }}
            aria-label="Venue and map"
        >
            <h2>Venue</h2>
            <p className="tpl-feature-line" style={{ color: theme.accent }}>
                {data.venue}
            </p>
            <p style={{ color: theme.textMuted }}>{data.map_location.address}</p>
            <iframe
                className="tpl-map"
                src={data.map_location.embed_url}
                loading="lazy"
                title={data.map_location.label}
            />
            <a className="tpl-link-btn" href={data.map_location.maps_link} target="_blank" rel="noreferrer">
                Open in Maps
            </a>
        </motion.section>
    )
}

function PhotoGallery({ data, theme }: TemplateRenderProps) {
    return (
        <motion.section
            className="tpl-section-card"
            style={{ borderColor: theme.border }}
            aria-label="Photo gallery"
        >
            <h2>Photo Gallery</h2>
            <div className="tpl-gallery-grid">
                {data.photo_gallery.map((photo, idx) => (
                    <img
                        className="tpl-gallery-photo"
                        src={photo}
                        alt={`Wedding gallery photo ${idx + 1}`}
                        key={photo}
                        loading={idx <= 1 ? 'eager' : 'lazy'}
                        decoding="async"
                    />
                ))}
            </div>
        </motion.section>
    )
}

function Rsvp({ data, theme }: TemplateRenderProps) {
    return (
        <motion.section className="tpl-section-card" style={{ borderColor: theme.border }} aria-label="RSVP section">
            <h2>RSVP</h2>
            <p style={{ color: theme.textMuted }}>Please confirm your presence at the earliest.</p>
            <form className="tpl-rsvp-form" onSubmit={(event) => event.preventDefault()}>
                <input type="text" placeholder="Your Name" aria-label="Your Name" />
                <input type="number" min={1} max={8} placeholder="Guest Count" aria-label="Guest Count" />
                <select aria-label="Attendance Status" defaultValue="">
                    <option value="" disabled>
                        Attendance
                    </option>
                    <option value="yes">Joyfully attending</option>
                    <option value="no">Unable to attend</option>
                </select>
            </form>
            <a className="tpl-link-btn" href={data.RSVP_link} target="_blank" rel="noreferrer">
                Confirm via RSVP Link
            </a>
        </motion.section>
    )
}

function Blessings({ data, theme }: TemplateRenderProps) {
    return (
        <motion.section
            className="tpl-section-card tpl-blessings"
            style={{ borderColor: theme.border }}
            aria-label="Blessings section"
        >
            <h2>Blessings</h2>
            <img
                className="tpl-lotus-motif"
                src="/assets/templates/south-indian-royal/lotus-motif.svg"
                alt=""
                aria-hidden="true"
            />
            <p style={{ color: theme.textMuted }}>
                We warmly welcome your blessings as {data.bride_name} and {data.groom_name} begin this sacred journey.
            </p>
            <p className="tpl-shloka" style={{ color: theme.accentSecondary }}>
                Mangalam Bhagavan Vishnu, Mangalam Garudadhwaja.
            </p>
        </motion.section>
    )
}

function Countdown({ data, theme, weddingDateIso }: TemplateRenderProps & { weddingDateIso: string }) {
    const reduceMotion = useReducedMotion()
    const weddingTs = useMemo(() => new Date(weddingDateIso).getTime(), [weddingDateIso])
    const [nowTs, setNowTs] = useState(() => Date.now())

    useEffect(() => {
        const timerId = window.setInterval(() => {
            setNowTs(Date.now())
        }, 1000)

        return () => {
            window.clearInterval(timerId)
        }
    }, [])

    const diffMs = Math.max(0, weddingTs - nowTs)
    const totalSeconds = Math.floor(diffMs / 1000)
    const days = Math.floor(totalSeconds / 86400)
    const hours = Math.floor((totalSeconds % 86400) / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60

    return (
        <motion.section className="tpl-section-card" style={{ borderColor: theme.border }} aria-label="Countdown timer">
            <h2>Countdown</h2>
            <div className="tpl-count-grid">
                <div>
                    <CountDigit value={days} accentColor={theme.accentSecondary} reduceMotion={Boolean(reduceMotion)} />
                    <p className="tpl-count-label">Days</p>
                </div>
                <div>
                    <CountDigit value={hours} accentColor={theme.accentSecondary} reduceMotion={Boolean(reduceMotion)} />
                    <p className="tpl-count-label">Hours</p>
                </div>
                <div>
                    <CountDigit value={minutes} accentColor={theme.accentSecondary} reduceMotion={Boolean(reduceMotion)} />
                    <p className="tpl-count-label">Minutes</p>
                </div>
                <div>
                    <CountDigit value={seconds} accentColor={theme.accentSecondary} reduceMotion={Boolean(reduceMotion)} />
                    <p className="tpl-count-label">Seconds</p>
                </div>
            </div>
            <p style={{ color: theme.textMuted }}>
                {data.wedding_date} at {data.wedding_time}
            </p>
        </motion.section>
    )
}

export const templeClassicComponents: TemplateComponents = {
    Hero,
    CoupleIntro,
    Timeline,
    VenueMap,
    PhotoGallery,
    Rsvp,
    Blessings,
    Countdown,
}
