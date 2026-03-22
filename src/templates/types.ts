import type { ReactNode } from 'react'

export type RitualEvent = {
    title: string
    time: string
    details: string
}

export type WeddingContent = {
    weddingTitle: string
    brideName: string
    groomName: string
    familyLine: string
    invitationLine: string
    dateLine: string
    muhurthamLine: string
    venueName: string
    venueAddress: string
    dressCode: string
    receptionLine: string
    closingLine: string
    timeline: RitualEvent[]
}

export type ThemeTokens = {
    bg: string
    bgCard: string
    textPrimary: string
    textMuted: string
    accentGold: string
    accentDeep: string
    accentLeaf: string
    borderSoft: string
}

export type TemplateAssets = {
    heroFloral: string
    dividerTemple: string
    watermarkMandala: string
}

export type TemplateMeta = {
    id: string
    name: string
    culture: string
    region: string
    description: string
}

export type WeddingTemplateModule = {
    meta: TemplateMeta
    theme: ThemeTokens
    defaults: WeddingContent
    assets: TemplateAssets
    render: (props: WeddingRenderProps) => ReactNode
}

export type WeddingRenderProps = {
    content: WeddingContent
    theme: ThemeTokens
    assets: TemplateAssets
}
