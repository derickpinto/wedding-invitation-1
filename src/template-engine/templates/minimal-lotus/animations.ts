import type { AnimationSystem } from '../../types'

const lotusEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const minimalLotusAnimations: AnimationSystem = {
    container: {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.075,
                delayChildren: 0.04,
            },
        },
    },
    reveal: {
        hidden: { opacity: 0, y: 10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.38, ease: lotusEase },
        },
    },
}
