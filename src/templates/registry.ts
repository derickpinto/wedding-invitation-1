import { SouthIndianRoyalTemplate } from './southIndianRoyal/SouthIndianRoyalTemplate'
import {
    southIndianRoyalAssets,
    southIndianRoyalDefaults,
    southIndianRoyalTheme,
} from './southIndianRoyal/data'
import type { WeddingTemplateModule } from './types'

export const weddingTemplates: Record<string, WeddingTemplateModule> = {
    'south-indian-royal': {
        meta: {
            id: 'south-indian-royal',
            name: 'South Indian Royal Classic',
            culture: 'Hindu Wedding',
            region: 'Bengaluru, Karnataka',
            description:
                'Luxury invitation styling with temple motifs, floral accents, and gold detailing.',
        },
        theme: southIndianRoyalTheme,
        defaults: southIndianRoyalDefaults,
        assets: southIndianRoyalAssets,
        render: SouthIndianRoyalTemplate,
    },
}

export const DEFAULT_TEMPLATE_ID = 'south-indian-royal'

export function getTemplateById(templateId?: string): WeddingTemplateModule {
    if (!templateId) {
        return weddingTemplates[DEFAULT_TEMPLATE_ID]
    }

    return weddingTemplates[templateId] ?? weddingTemplates[DEFAULT_TEMPLATE_ID]
}
