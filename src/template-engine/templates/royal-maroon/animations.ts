import type { AnimationSystem } from '../../types'

const royalEase: [number, number, number, number] = [0.16, 1, 0.3, 1]

export const royalMaroonAnimations: AnimationSystem = {
    container: {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.06,
            },
        },
    },
    reveal: {
        hidden: { opacity: 0, y: 14, scale: 0.99 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.5, ease: royalEase },
        },
    },
}
