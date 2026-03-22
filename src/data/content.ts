export type Language = 'en' | 'kn'

export type LocalizedContent = {
    openInvitation: string
    skipToContent: string
    subtitle: string
    heroTagline: string
    storyTitle: string
    storyBody: string
    eventsTitle: string
    countdownTitle: string
    countdownSuffix: string
    countdownLabels: {
        days: string
        hours: string
        minutes: string
        seconds: string
    }
    locationTitle: string
    mapButton: string
    galleryTitle: string
    rsvpTitle: string
    rsvpDescription: string
    form: {
        name: string
        guests: string
        attending: string
        yes: string
        no: string
        submit: string
    }
    rsvpSuccess: string
    footerThanks: string
    musicOn: string
    musicOff: string
    audioUnavailable: string
    close: string
    openMapsAria: string
    labels: {
        eventDate: string
        eventTime: string
        eventVenue: string
        families: string
        welcome: string
    }
    eventLabels: Record<string, string>
}

export const content: Record<Language, LocalizedContent> = {
    en: {
        openInvitation: 'Open Invitation',
        skipToContent: 'Skip to invitation content',
        subtitle: 'Together with their families',
        heroTagline: 'invite you to celebrate love, laughter, and forever.',
        storyTitle: 'Our Story',
        storyBody:
            'From a serendipitous first conversation to a journey filled with prayer, friendship, and joy, our story has always felt guided by grace. We are deeply grateful to celebrate this new chapter with the people who mean the most to us.',
        eventsTitle: 'Wedding Celebrations',
        countdownTitle: 'Countdown To The Wedding',
        countdownSuffix: 'until we say "I do"',
        countdownLabels: {
            days: 'Days',
            hours: 'Hours',
            minutes: 'Minutes',
            seconds: 'Seconds',
        },
        locationTitle: 'Venue & Directions',
        mapButton: 'Open in Maps',
        galleryTitle: 'Moments Of Us',
        rsvpTitle: 'RSVP',
        rsvpDescription:
            'Your presence is the greatest gift. Please let us know if you can join us.',
        form: {
            name: 'Your Name',
            guests: 'Number of Guests',
            attending: 'Attending',
            yes: 'Yes, with joy',
            no: 'Unable to attend',
            submit: 'Send RSVP',
        },
        rsvpSuccess: 'Thank you. Your RSVP has been received.',
        footerThanks: 'With love and gratitude,',
        musicOn: 'Music On',
        musicOff: 'Music Off',
        audioUnavailable: 'Music file is not available yet. Add the MP3 in public/assets/music.',
        close: 'Close',
        openMapsAria: 'Open venue in Google Maps',
        labels: {
            eventDate: 'Date',
            eventTime: 'Time',
            eventVenue: 'Venue',
            families: 'Families',
            welcome: 'Welcome',
        },
        eventLabels: {
            engagement: 'Engagement',
            mehendi: 'Engagement & Mehendi',
            haldi: 'Haldi',
            wedding: 'Wedding',
            muhurtham: 'Wedding Ceremony',
            reception: 'Reception',
        },
    },
    kn: {
        openInvitation: 'ಆಮಂತ್ರಣ ತೆರೆಯಿರಿ',
        skipToContent: 'ಆಮಂತ್ರಣ ವಿಷಯಕ್ಕೆ ಹೋಗಿ',
        subtitle: 'ತಮ್ಮ ಕುಟುಂಬಗಳೊಂದಿಗೆ',
        heroTagline: 'ಪ್ರೀತಿ, ಸಂತೋಷ ಮತ್ತು ಶಾಶ್ವತ ಬಂಧವನ್ನು ಆಚರಿಸಲು ನಿಮ್ಮನ್ನು ಆತ್ಮೀಯವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತೇವೆ.',
        storyTitle: 'ನಮ್ಮ ಕಥೆ',
        storyBody:
            'ಒಂದು ಸುಂದರ ಪರಿಚಯದಿಂದ ಆರಂಭವಾದ ನಮ್ಮ ಪಯಣ, ಪ್ರಾರ್ಥನೆ, ಸ್ನೇಹ ಮತ್ತು ಸಂತೋಷದಿಂದ ತುಂಬಿದ ನೆನಪುಗಳಾಗಿ ಬೆಳೆದಿದೆ. ನಮ್ಮ ಜೀವನದ ಈ ಹೊಸ ಅಧ್ಯಾಯವನ್ನು ನಿಮ್ಮ ಸಾನ್ನಿಧ್ಯದಲ್ಲಿ ಆಚರಿಸುವುದಕ್ಕೆ ನಾವು ಕೃತಜ್ಞರಾಗಿದ್ದೇವೆ.',
        eventsTitle: 'ವಿವಾಹ ಕಾರ್ಯಕ್ರಮಗಳು',
        countdownTitle: 'ವಿವಾಹಕ್ಕೆ ಉಳಿದ ಸಮಯ',
        countdownSuffix: 'ನಾವು "ಹೌದು" ಎನ್ನುವ ಕ್ಷಣಕ್ಕೆ',
        countdownLabels: {
            days: 'ದಿನಗಳು',
            hours: 'ಗಂಟೆಗಳು',
            minutes: 'ನಿಮಿಷಗಳು',
            seconds: 'ಕ್ಷಣಗಳು',
        },
        locationTitle: 'ಸ್ಥಳ ಮತ್ತು ದಿಕ್ಕು',
        mapButton: 'ಮ್ಯಾಪ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
        galleryTitle: 'ನಮ್ಮ ನೆನಪುಗಳು',
        rsvpTitle: 'ದಯವಿಟ್ಟು ತಿಳಿಸಿ (RSVP)',
        rsvpDescription:
            'ನಿಮ್ಮ ಸಾನ್ನಿಧ್ಯವೇ ನಮಗೆ ಅತ್ಯಂತ ಅಮೂಲ್ಯವಾದ ಉಡುಗೊರೆ. ದಯವಿಟ್ಟು ನೀವು ಭಾಗವಹಿಸುವುದನ್ನು ತಿಳಿಸಿ.',
        form: {
            name: 'ನಿಮ್ಮ ಹೆಸರು',
            guests: 'ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ',
            attending: 'ಹಾಜರಾತಿ',
            yes: 'ಹೌದು, ಖಂಡಿತವಾಗಿಯೂ',
            no: 'ಹಾಜರಾಗಲು ಸಾಧ್ಯವಿಲ್ಲ',
            submit: 'RSVP ಕಳುಹಿಸಿ',
        },
        rsvpSuccess: 'ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ RSVP ಸ್ವೀಕರಿಸಲಾಗಿದೆ.',
        footerThanks: 'ಪ್ರೀತಿ ಮತ್ತು ಕೃತಜ್ಞತೆಯೊಂದಿಗೆ,',
        musicOn: 'ಸಂಗೀತ ಚಾಲು',
        musicOff: 'ಸಂಗೀತ ಮ್ಯೂಟ್',
        audioUnavailable: 'ಸಂಗೀತ ಫೈಲ್ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು public/assets/music ಗೆ MP3 ಸೇರಿಸಿ.',
        close: 'ಮುಚ್ಚಿ',
        openMapsAria: 'ಗೂಗಲ್ ಮ್ಯಾಪ್‌ನಲ್ಲಿ ಸ್ಥಳ ತೆರೆಯಿರಿ',
        labels: {
            eventDate: 'ದಿನಾಂಕ',
            eventTime: 'ಸಮಯ',
            eventVenue: 'ಸ್ಥಳ',
            families: 'ಕುಟುಂಬಗಳು',
            welcome: 'ಸ್ವಾಗತ',
        },
        eventLabels: {
            engagement: 'ನಿಶ್ಚಿತಾರ್ಥ',
            mehendi: 'ನಿಶ್ಚಿತಾರ್ಥ ಮತ್ತು ಮೆಹೆಂದಿ',
            haldi: 'ಹಳದಿ',
            wedding: 'ವಿವಾಹ',
            muhurtham: 'ವಿವಾಹ ಮುಹೂರ್ತ',
            reception: 'ಆತಿಥ್ಯ ಸಮಾರಂಭ',
        },
    },
}
