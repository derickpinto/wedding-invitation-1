import type { ComponentType, ReactNode } from 'react'
import type { Variants } from 'framer-motion'

export type EventKey = 'haldi' | 'mehendi' | 'muhurtham' | 'reception'

export type EventDetails = {
    title: string
    date: string
    time: string
    venue: string
    details: string
}

export type MapLocation = {
    label: string
    address: string
    maps_link: string
    embed_url: string
}

export type InvitationData = {
    bride_name: string
    groom_name: string
    wedding_date: string
    wedding_time: string
    venue: string
    map_location: MapLocation
    family_names: string[]
    events: Record<EventKey, EventDetails>
    photo_gallery: string[]
    RSVP_link: string
}

export type ThemeTokens = {
    background: string
    cardBackground: string
    textPrimary: string
    textMuted: string
    accent: string
    accentSecondary: string
    border: string
    floralOverlay: string
}

export type AnimationSystem = {
    reveal: Variants
    container: Variants
}

export type TemplateComponents = {
    Hero: ComponentType<TemplateRenderProps>
    CoupleIntro: ComponentType<TemplateRenderProps>
    Timeline: ComponentType<TemplateRenderProps>
    VenueMap: ComponentType<TemplateRenderProps>
    PhotoGallery: ComponentType<TemplateRenderProps>
    Rsvp: ComponentType<TemplateRenderProps>
    Blessings: ComponentType<TemplateRenderProps>
    Countdown: ComponentType<TemplateRenderProps & { weddingDateIso: string }>
}

export type TemplateLayoutProps = TemplateRenderProps & {
    animations: AnimationSystem
    components: TemplateComponents
    weddingDateIso: string
}

export type TemplateRenderProps = {
    data: InvitationData
    theme: ThemeTokens
}

export type WeddingTemplate = {
    id: string
    name: string
    description: string
    theme: ThemeTokens
    animations: AnimationSystem
    components: TemplateComponents
    layout: (props: TemplateLayoutProps) => ReactNode
}
