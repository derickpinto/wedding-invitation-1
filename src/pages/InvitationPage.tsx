import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { LanguageToggle } from '../components/LanguageToggle'
import { MusicControl } from '../components/MusicControl'
import { content, type Language } from '../data/content'
import { getInvitationBySlug } from '../data/invitations'
import { formatDateLabel, formatTimeLabel, toEventTimestamp } from '../lib/dateTime'

const Story = lazy(() => import('../components/Story').then((module) => ({ default: module.Story })))
const Events = lazy(() => import('../components/Events').then((module) => ({ default: module.Events })))
const Countdown = lazy(() =>
    import('../components/Countdown').then((module) => ({ default: module.Countdown })),
)
const Gallery = lazy(() => import('../components/Gallery').then((module) => ({ default: module.Gallery })))
const RSVP = lazy(() => import('../components/RSVP').then((module) => ({ default: module.RSVP })))
const Footer = lazy(() => import('../components/Footer').then((module) => ({ default: module.Footer })))

function SectionFallback() {
    return <div className="h-20 animate-pulse rounded-3xl bg-white/50" aria-hidden />
}

export function InvitationPage() {
    const { slug } = useParams()
    const [searchParams] = useSearchParams()
    const invitationConfig = useMemo(() => getInvitationBySlug(slug), [slug])
    const data = invitationConfig.data

    const [language, setLanguage] = useState<Language>('en')
    const [opened, setOpened] = useState(false)
    const [muted, setMuted] = useState(true)
    const [audioAvailable, setAudioAvailable] = useState(true)
    const [progress, setProgress] = useState(0)
    const audioRef = useRef<HTMLAudioElement | null>(null)

    const text = content[language]
    const guestName = searchParams.get('guest')?.trim()

    const localizedWeddingDate = useMemo(
        () => formatDateLabel(data.wedding_date, language),
        [data.wedding_date, language],
    )
    const localizedWeddingTime = useMemo(
        () => formatTimeLabel(data.wedding_date, data.wedding_time, language),
        [data.wedding_date, data.wedding_time, language],
    )

    const orderedEvents = useMemo(() => {
        return Object.entries(data.events)
            .map(([key, event]) => ({
                key,
                title: text.eventLabels[key] ?? event.title,
                date: formatDateLabel(event.date, language),
                time: formatTimeLabel(event.date, event.time, language),
                venue: event.venue,
                details: event.details,
                timestamp: toEventTimestamp(event.date, event.time),
            }))
            .sort((a, b) => a.timestamp - b.timestamp)
            .map(({ timestamp, ...event }) => {
                return event
            })
    }, [data.events, language, text.eventLabels])

    useEffect(() => {
        const savedLanguage = window.localStorage.getItem('invite-language') as Language | null
        if (savedLanguage === 'en' || savedLanguage === 'kn') {
            setLanguage(savedLanguage)
        }
    }, [])

    useEffect(() => {
        window.localStorage.setItem('invite-language', language)
    }, [language])

    useEffect(() => {
        document.documentElement.lang = language
    }, [language])

    useEffect(() => {
        if (!opened) {
            return undefined
        }

        const onScroll = () => {
            const maxHeight =
                document.documentElement.scrollHeight - document.documentElement.clientHeight
            const ratio = maxHeight > 0 ? window.scrollY / maxHeight : 0
            setProgress(Math.min(100, Math.max(0, ratio * 100)))
        }

        onScroll()
        window.addEventListener('scroll', onScroll)

        return () => window.removeEventListener('scroll', onScroll)
    }, [opened])

    useEffect(() => {
        const title = `${data.bride_name} & ${data.groom_name} | Wedding Invitation`
        const description = `Celebrate the wedding of ${data.bride_name} and ${data.groom_name} on ${data.wedding_date} at ${data.venue}.`
        const ogImage = data.photo_gallery[0]

        document.title = title

        const ensureMeta = (selector: string, attrName: string, attrValue: string) => {
            let element = document.head.querySelector<HTMLMetaElement>(selector)

            if (!element) {
                element = document.createElement('meta')
                element.setAttribute(attrName, attrValue)
                document.head.appendChild(element)
            }

            return element
        }

        ensureMeta('meta[name="description"]', 'name', 'description').setAttribute(
            'content',
            description,
        )
        ensureMeta('meta[property="og:title"]', 'property', 'og:title').setAttribute(
            'content',
            title,
        )
        ensureMeta(
            'meta[property="og:description"]',
            'property',
            'og:description',
        ).setAttribute('content', description)
        ensureMeta('meta[property="og:image"]', 'property', 'og:image').setAttribute(
            'content',
            ogImage,
        )
        ensureMeta('meta[property="og:url"]', 'property', 'og:url').setAttribute(
            'content',
            window.location.href,
        )
    }, [data.bride_name, data.groom_name, data.photo_gallery, data.venue, data.wedding_date])

    const handleOpenInvitation = async () => {
        setOpened(true)
        const audio = audioRef.current

        if (audio && audioAvailable) {
            audio.muted = true
            try {
                await audio.play()
            } catch {
                // Ignore autoplay failures; user can retry with music toggle.
            }
        }
    }

    const handleMusicToggle = async () => {
        const nextMuted = !muted
        if (!audioAvailable) {
            return
        }

        setMuted(nextMuted)

        const audio = audioRef.current
        if (!audio) {
            return
        }

        audio.muted = nextMuted

        if (!nextMuted) {
            try {
                await audio.play()
            } catch {
                setMuted(true)
            }
        }
    }

    return (
        <MotionConfig reducedMotion="user">
            <div className={`${language === 'kn' ? 'font-kannada' : 'font-body'} min-h-screen`}>
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-md focus:bg-stone-900 focus:px-3 focus:py-2 focus:text-sm focus:text-amber-100"
                >
                    {text.skipToContent}
                </a>

                <LanguageToggle language={language} onChange={setLanguage} />

                <audio
                    ref={audioRef}
                    src="/assets/music/wedding-instrumental.mp3"
                    preload="metadata"
                    loop
                    muted={muted}
                    onError={() => setAudioAvailable(false)}
                />

                <AnimatePresence>
                    {!opened ? (
                        <motion.section
                            key="entry"
                            initial={{ opacity: 1 }}
                            exit={{ opacity: 0, scale: 1.02 }}
                            transition={{ duration: 0.7 }}
                            className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-stone-950"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{
                                    backgroundImage:
                                        'url(https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1600&q=80)',
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-stone-900/30 via-stone-900/55 to-stone-900/85" />

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1.1 }}
                                className="relative z-10 mx-5 text-center text-white"
                            >
                                <p className="text-xs uppercase tracking-[0.35em] text-amber-200">{text.subtitle}</p>
                                <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
                                    {data.bride_name} <span className="text-amber-300">&</span> {data.groom_name}
                                </h1>
                                <p className="mt-4 text-sm text-stone-100">{localizedWeddingDate}</p>

                                <button
                                    type="button"
                                    onClick={handleOpenInvitation}
                                    className="mt-8 rounded-full border border-amber-200/70 bg-amber-500/90 px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-glow transition hover:scale-[1.02]"
                                >
                                    {text.openInvitation}
                                </button>
                            </motion.div>
                        </motion.section>
                    ) : null}
                </AnimatePresence>

                {opened ? (
                    <div
                        className="fixed left-0 right-0 top-0 z-40 h-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-rose-300"
                        style={{ width: `${progress}%` }}
                    />
                ) : null}

                <main id="main-content" className="relative mx-auto w-full max-w-5xl px-4 pb-10 pt-20 sm:px-6">
                    <div className="pointer-events-none absolute -top-10 left-0 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />
                    <div className="pointer-events-none absolute -right-8 top-48 h-64 w-64 rounded-full bg-rose-200/25 blur-3xl" />

                    <div className="relative z-10 space-y-6 sm:space-y-8">
                        <Hero
                            brideName={data.bride_name}
                            groomName={data.groom_name}
                            weddingDate={localizedWeddingDate}
                            weddingTime={localizedWeddingTime}
                            venue={data.venue}
                            guestName={guestName ?? undefined}
                            text={text}
                        />

                        <Suspense fallback={<SectionFallback />}>
                            <Story text={text} families={data.family_names} />
                        </Suspense>

                        <Suspense fallback={<SectionFallback />}>
                            <Events events={orderedEvents} text={text} />
                        </Suspense>

                        <Suspense fallback={<SectionFallback />}>
                            <Countdown targetDateIso={`${data.wedding_date}T00:00:00`} text={text} />
                        </Suspense>

                        <motion.section
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.8 }}
                            className="rounded-[28px] border border-amber-100/70 bg-white/80 p-5 shadow-lg backdrop-blur sm:p-6"
                        >
                            <h2 className="font-display text-3xl text-stone-900">{text.locationTitle}</h2>
                            <p className="mt-2 text-sm text-stone-700">{data.map_location.address}</p>

                            <div className="mt-4 overflow-hidden rounded-2xl border border-amber-100">
                                <iframe
                                    title={data.map_location.label}
                                    src={data.map_location.embed_url}
                                    loading="lazy"
                                    className="h-64 w-full border-0"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>

                            <a
                                href={data.map_location.maps_link}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={text.openMapsAria}
                                className="mt-4 inline-flex rounded-full bg-stone-900 px-5 py-2 text-sm font-semibold text-amber-100 transition hover:opacity-90"
                            >
                                {text.mapButton}
                            </a>
                        </motion.section>

                        <Suspense fallback={<SectionFallback />}>
                            <Gallery images={data.photo_gallery} text={text} closeLabel={text.close} />
                        </Suspense>

                        <Suspense fallback={<SectionFallback />}>
                            <RSVP text={text} />
                        </Suspense>

                        <Suspense fallback={<SectionFallback />}>
                            <Footer brideName={data.bride_name} groomName={data.groom_name} text={text} />
                        </Suspense>
                    </div>
                </main>

                {opened && !audioAvailable ? (
                    <p className="fixed bottom-4 left-4 z-50 max-w-xs rounded-xl bg-white/90 px-3 py-2 text-xs text-stone-700 shadow-md">
                        {text.audioUnavailable}
                    </p>
                ) : null}

                {opened ? (
                    <MusicControl
                        muted={muted}
                        onToggle={handleMusicToggle}
                        musicOn={text.musicOn}
                        musicOff={text.musicOff}
                        disabled={!audioAvailable}
                    />
                ) : null}
            </div>
        </MotionConfig>
    )
}
