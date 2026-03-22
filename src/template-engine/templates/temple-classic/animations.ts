import type { AnimationSystem } from '../../types'

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const templeClassicAnimations: AnimationSystem = {
    container: {
        hidden: { opacity: 0, scale: 0.995 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.6,
                ease: smoothEase,
            },
        },
    },
    reveal: {
        hidden: { opacity: 0, y: 20, filter: 'blur(2px)' },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { duration: 0.52, ease: smoothEase },
        },
    },
}
