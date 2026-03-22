import type { EventKey, InvitationData } from './types'

const eventKeys: EventKey[] = ['haldi', 'mehendi', 'muhurtham', 'reception']

type SupportedKey =
    | 'bride_name'
    | 'groom_name'
    | 'wedding_date'
    | 'wedding_time'
    | 'venue'
    | 'RSVP_link'

const fieldMap: Record<SupportedKey, SupportedKey> = {
    bride_name: 'bride_name',
    groom_name: 'groom_name',
    wedding_date: 'wedding_date',
    wedding_time: 'wedding_time',
    venue: 'venue',
    RSVP_link: 'RSVP_link',
}

function parseCsv(values: string): string[] {
    return values
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean)
}

export function mergeDataFromQuery(
    defaults: InvitationData,
    searchParams: URLSearchParams,
): InvitationData {
    const merged: InvitationData = {
        ...defaults,
        family_names: [...defaults.family_names],
        map_location: { ...defaults.map_location },
        events: {
            haldi: { ...defaults.events.haldi },
            mehendi: { ...defaults.events.mehendi },
            muhurtham: { ...defaults.events.muhurtham },
            reception: { ...defaults.events.reception },
        },
        photo_gallery: [...defaults.photo_gallery],
    }

        ; (Object.keys(fieldMap) as SupportedKey[]).forEach((key) => {
            const raw = searchParams.get(key)
            if (!raw) {
                return
            }

            const value = raw.trim()
            if (!value) {
                return
            }

            merged[fieldMap[key]] = value
        })

    const familyRaw = searchParams.get('family_names')
    if (familyRaw) {
        const parsed = parseCsv(familyRaw)
        if (parsed.length > 0) {
            merged.family_names = parsed
        }
    }

    const photoRaw = searchParams.get('photo_gallery')
    if (photoRaw) {
        const parsed = parseCsv(photoRaw)
        if (parsed.length > 0) {
            merged.photo_gallery = parsed
        }
    }

    const mapLabel = searchParams.get('map_label')?.trim()
    const mapAddress = searchParams.get('map_address')?.trim()
    const mapLink = searchParams.get('map_link')?.trim()
    const mapEmbed = searchParams.get('map_embed')?.trim()

    if (mapLabel) {
        merged.map_location.label = mapLabel
    }
    if (mapAddress) {
        merged.map_location.address = mapAddress
    }
    if (mapLink) {
        merged.map_location.maps_link = mapLink
    }
    if (mapEmbed) {
        merged.map_location.embed_url = mapEmbed
    }

    eventKeys.forEach((eventKey) => {
        const eventDate = searchParams.get(`${eventKey}_date`)?.trim()
        const eventTime = searchParams.get(`${eventKey}_time`)?.trim()
        const eventVenue = searchParams.get(`${eventKey}_venue`)?.trim()
        const eventDetails = searchParams.get(`${eventKey}_details`)?.trim()

        if (eventDate) {
            merged.events[eventKey].date = eventDate
        }
        if (eventTime) {
            merged.events[eventKey].time = eventTime
        }
        if (eventVenue) {
            merged.events[eventKey].venue = eventVenue
        }
        if (eventDetails) {
            merged.events[eventKey].details = eventDetails
        }
    })

    return merged
}
