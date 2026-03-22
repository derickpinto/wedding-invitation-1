import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { LocalizedContent } from '../data/content'

type GalleryProps = {
    images: string[]
    text: LocalizedContent
    closeLabel: string
}

export function Gallery({ images, text, closeLabel }: GalleryProps) {
    const [activeImage, setActiveImage] = useState<string | null>(null)

    useEffect(() => {
        if (!activeImage) {
            return undefined
        }

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setActiveImage(null)
            }
        }

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', onKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', onKeyDown)
        }
    }, [activeImage])

    return (
        <section>
            <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65 }}
                className="mb-4 font-display text-3xl text-stone-900"
            >
                {text.galleryTitle}
            </motion.h2>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {images.map((image, index) => (
                    <motion.button
                        key={image}
                        type="button"
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: index * 0.05 }}
                        onClick={() => setActiveImage(image)}
                        className="overflow-hidden rounded-2xl border border-amber-100 bg-white"
                    >
                        <img
                            src={image}
                            alt="Wedding memory"
                            loading="lazy"
                            className="h-36 w-full object-cover transition duration-500 hover:scale-110 sm:h-40"
                        />
                    </motion.button>
                ))}
            </div>

            <AnimatePresence>
                {activeImage ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] grid place-items-center bg-black/80 p-4"
                        onClick={() => setActiveImage(null)}
                        role="dialog"
                        aria-modal="true"
                    >
                        <button
                            type="button"
                            className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-sm text-white"
                            onClick={() => setActiveImage(null)}
                        >
                            {closeLabel}
                        </button>
                        <motion.img
                            initial={{ scale: 0.92, opacity: 0.8 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            src={activeImage}
                            alt="Expanded wedding memory"
                            className="max-h-[85vh] w-auto max-w-[92vw] rounded-2xl border border-white/20"
                            onClick={(event) => event.stopPropagation()}
                        />
                    </motion.div>
                ) : null}
            </AnimatePresence>
        </section>
    )
}
