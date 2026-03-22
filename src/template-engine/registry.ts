import { minimalLotusAnimations } from './templates/minimal-lotus/animations'
import { minimalLotusComponents } from './templates/minimal-lotus/components'
import { minimalLotusLayout } from './templates/minimal-lotus/layout'
import { minimalLotusTheme } from './templates/minimal-lotus/theme'
import { royalMaroonAnimations } from './templates/royal-maroon/animations'
import { royalMaroonComponents } from './templates/royal-maroon/components'
import { royalMaroonLayout } from './templates/royal-maroon/layout'
import { royalMaroonTheme } from './templates/royal-maroon/theme'
import { templeClassicAnimations } from './templates/temple-classic/animations'
import { templeClassicComponents } from './templates/temple-classic/components'
import { templeClassicLayout } from './templates/temple-classic/layout'
import { templeClassicTheme } from './templates/temple-classic/theme'
import type { WeddingTemplate } from './types'

export const templateRegistry: Record<string, WeddingTemplate> = {
    'temple-classic': {
        id: 'temple-classic',
        name: 'Classic South Indian',
        description: 'Traditional temple-inspired layout with ceremonial elegance.',
        theme: templeClassicTheme,
        animations: templeClassicAnimations,
        components: templeClassicComponents,
        layout: templeClassicLayout,
    },
    'royal-maroon': {
        id: 'royal-maroon',
        name: 'Modern Luxury',
        description: 'Rich maroon and gold composition with premium card styling.',
        theme: royalMaroonTheme,
        animations: royalMaroonAnimations,
        components: royalMaroonComponents,
        layout: royalMaroonLayout,
    },
    'minimal-lotus': {
        id: 'minimal-lotus',
        name: 'Traditional Temple Theme',
        description: 'Soft minimal lotus-led palette with temple detailing.',
        theme: minimalLotusTheme,
        animations: minimalLotusAnimations,
        components: minimalLotusComponents,
        layout: minimalLotusLayout,
    },
}

export const DEFAULT_TEMPLATE_ID = 'temple-classic'

export function getTemplateById(templateId?: string): WeddingTemplate {
    if (!templateId) {
        return templateRegistry[DEFAULT_TEMPLATE_ID]
    }

    return templateRegistry[templateId] ?? templateRegistry[DEFAULT_TEMPLATE_ID]
}

export const availableTemplateIds = Object.keys(templateRegistry)
