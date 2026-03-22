import classicInvite from './bangalore-classic.json'
import modernInvite from './bangalore-modern.json'
import rahulAnanyaInvite from './rahul-ananya.json'
import invitationConfig from './config.json'
import type { InvitationData } from '../../template-engine/types'

type InvitationConfigEntry = {
    slug: string
    template_id: string
    data_id: string
}

const invitationsById: Record<string, InvitationData> = {
    'bangalore-classic': classicInvite,
    'bangalore-modern': modernInvite,
    'rahul-ananya': rahulAnanyaInvite,
}

const invitationConfigEntries = invitationConfig as InvitationConfigEntry[]

export type InvitationConfig = {
    slug: string
    templateId: string
    dataId: string
    data: InvitationData
}

const invitationConfigBySlug: Record<string, InvitationConfig> =
    invitationConfigEntries.reduce<Record<string, InvitationConfig>>((acc, entry) => {
        const invitationData = invitationsById[entry.data_id]

        if (invitationData) {
            acc[entry.slug] = {
                slug: entry.slug,
                templateId: entry.template_id,
                dataId: entry.data_id,
                data: invitationData,
            }
        }

        return acc
    }, {})

export const DEFAULT_INVITATION_SLUG = 'rahul-ananya'

export function getInvitationBySlug(slug?: string): InvitationConfig {
    if (!slug) {
        return invitationConfigBySlug[DEFAULT_INVITATION_SLUG]
    }

    return invitationConfigBySlug[slug] ?? invitationConfigBySlug[DEFAULT_INVITATION_SLUG]
}

export function generateInvitationLink(origin: string, slug: string): string {
    return `${origin}/invite/${slug}`
}

export const availableInvitationSlugs = Object.keys(invitationConfigBySlug)
