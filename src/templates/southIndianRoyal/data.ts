import type { TemplateAssets, ThemeTokens, WeddingContent } from '../types'

export const southIndianRoyalTheme: ThemeTokens = {
    bg: '#f7f1e6',
    bgCard: '#fffaf2',
    textPrimary: '#3d2b1f',
    textMuted: '#715741',
    accentGold: '#c08b2f',
    accentDeep: '#7a2424',
    accentLeaf: '#3e5f3f',
    borderSoft: '#e8d6b1',
}

export const southIndianRoyalAssets: TemplateAssets = {
    heroFloral: '/assets/templates/south-indian-royal/floral-corner.svg',
    dividerTemple: '/assets/templates/south-indian-royal/temple-divider.svg',
    watermarkMandala: '/assets/templates/south-indian-royal/mandala-watermark.svg',
}

export const southIndianRoyalDefaults: WeddingContent = {
    weddingTitle: 'Sri Lakshmi Narayana Kalyana Mahotsava',
    brideName: 'Ananya R Iyer',
    groomName: 'Rohan S Bhat',
    familyLine:
        'With the blessings of elders, the Iyer and Bhat families request your presence.',
    invitationLine:
        'Please grace the sacred wedding ceremony and shower the couple with your blessings.',
    dateLine: 'Sunday, 20 September 2026',
    muhurthamLine: 'Muhurtham: 7:42 AM',
    venueName: 'The Leela Palace, Bengaluru',
    venueAddress:
        '23, Old Airport Road, HAL 2nd Stage, Kodihalli, Bengaluru, Karnataka 560008',
    dressCode: 'Traditional South Indian Festive Attire',
    receptionLine: 'Reception Dinner to follow at 7:00 PM',
    closingLine: 'No boxed gifts please. Your presence is our greatest blessing.',
    timeline: [
        {
            title: 'Vratham & Naandi',
            time: '6:00 AM',
            details: 'Traditional family rituals invoking auspicious blessings.',
        },
        {
            title: 'Kashi Yatra & Oonjal',
            time: '7:00 AM',
            details: 'Ceremonial welcome and playful customs with family songs.',
        },
        {
            title: 'Muhurtham',
            time: '7:42 AM',
            details: 'Mangalsutra tying and Saptapadi before the sacred fire.',
        },
        {
            title: 'Ashirvada & Lunch',
            time: '12:00 PM',
            details: 'Blessings from elders followed by a traditional feast.',
        },
    ],
}
