/* ═══════════════════════════════════════════════════════════════
   Fairy · config.js
   ---------------------------------------------------------------
   Main personalisation data for the site and visual editor.
   Longer copy, palette, and theme are editable here. Values
   marked SAMPLE are tasteful placeholders — replace them with
   your own before sending the link to your guests.
   ═══════════════════════════════════════════════════════════════ */

window.HEIRLOOM = {
  templateId: "fairy",

  /* ── The couple — SAMPLE content, replace with your names ────── */
  couple: {
    partnerOne: "Elowen",                      // SAMPLE
    partnerTwo: "Finnian",                     // SAMPLE
    initials:  "E · F",                        // SAMPLE — used on seals & monograms
    namesLine: "Elowen & Finnian"              // SAMPLE — used across the site
  },

  /* ── The wedding date & time ─────────────────────────────────
     iso : ISO 8601 date-time WITH an explicit UTC offset, so the
           countdown and the calendar files are correct on every
           guest's device, wherever they are in the world.
           Format: "YYYY-MM-DDTHH:MM:SS±HH:MM"                    */
  wedding: {
    iso: "2027-06-19T18:30:00-04:00",                                        // EDIT
    endIso: "2027-06-20T01:00:00-04:00",                                     // EDIT — end of the celebration
    display: "Saturday, 19 June 2027 · the Holy Matrimony begins at half past six in the evening", // EDIT
    zoneLabel: "EDT",                                                        // EDIT — optional note for guests abroad
    words: "Saturday · The Nineteenth of June · Two Thousand Twenty-Seven",  // EDIT
    numerals: "19 · 06 · 2027",                                              // EDIT
    weekday: "Saturday",                                                     // EDIT — the ornamental date row
    month: "June",                                                           // EDIT
    day: "19",                                                               // EDIT — the large numeral
    year: "2027",                                                            // EDIT
    ceremonyLabel: "Holy Matrimony",                                         // EDIT
    ceremony: "half past six in the evening",                                // EDIT
    eventTitle: "Elowen & Finnian — Wedding"                                 // EDIT (calendar entry)
  },

  /* ── The venue ──────────────────────────────────────────────── */
  venue: {
    name: "The Wisteria Pavilion at Starhollow",               // SAMPLE
    address: "Starhollow Gardens, Hudson Valley, New York",    // SAMPLE
    mapsQuery: "Wisteria Pavilion at Starhollow Gardens, Hudson Valley, New York",
    /* A full URL here overrides the map link built above, e.g. an
       exact Google Maps place link or an Apple Maps URL.          */
    mapUrl: ""
  },

  /* ── Copy shown throughout the invitation ────────────────────
     The visual editor can change these values without editing HTML. */
  content: {
    pageTitle: "Elowen & Finnian · 19 June 2027 — Wedding Invitation",
    pageDescription: "Elowen and Finnian request the honour of your presence at the Holy Matrimony at the Wisteria Pavilion at Starhollow — wisteria, doves and the time of singing, on Saturday the nineteenth of June 2027. Open your invitation.",
    socialTitle: "Elowen & Finnian — An Invitation · 19.06.2027",
    socialDescription: "Wisteria, gold light and the time of singing — you are cordially invited.",
    navStory: "Story",
    navDetails: "The Day",
    navVenue: "Venue",
    navRsvp: "RSVP",
    menuInvitation: "The Invitation",
    menuStory: "Our Story",
    menuSaveDate: "Save the Date",
    menuDetails: "The Order of the Day",
    menuPalette: "The Palette",
    menuWeddingDay: "The Wedding Day",
    menuVenue: "Venue & Location",
    menuRsvp: "Kindly Respond",
    menuCountdown: "The Countdown",
    menuClosing: "A Closing Blessing",
    openingEyebrow: "With the grace of God and the blessing of their families, you are invited to the Holy Matrimony of",
    openingHint: "Touch the seal to break it",
    openButton: "Enter the Morning Garden",
    skipButton: "Skip straight to the invitation",
    envelopeAddress: "their honoured guests",
    verseLine: "Arise, my love, and come away",
    invitationEyebrow: "With the blessings of our families",
    invitationLead: "We joyfully invite you to celebrate the Holy Matrimony of",
    invitationAnd: "and",
    invitationClosing: "Your presence is our greatest blessing",
    heroVenueLabel: "Venue",
    sceneSignboard: "Written in the morning garden",
    invitationVenueSuffix: "· Hudson Valley",
    storyKicker: "The Chronicle",
    storyTitle: "Two blossoms,",
    storyTitleScript: "one season",
    storyParagraphOne: "Every good story begins with a season, and ours began in a garden of wisteria — one shared parasol, a bench beneath the trellis, and a first conversation that outlasted the golden hour. We talked until the fireflies rose, and somewhere between the last blossom and the first starlight, we knew the time of singing had come.",
    storyParagraphTwo: "Four years and two cities later, our families gathered beneath one roof to give their blessing, and the date was written in pen and prayer. Nothing would mean more than to have you standing beside us as we exchange our vows before God, and begin a home built on faith, hope and love.",
    storyQuote: "I have found the one whom my soul loves.",
    storyQuoteLabel: "— Song of Songs 3:4 — the verse that carried us",
    storyNote: "chapter one, and every chapter after",
    storyNoteCredit: "— pencilled on the back of a wedding date card",
    storyCaptionOne: "the evening beneath the trellis",
    storyCaptionTwo: "one parasol against the golden hour",
    storyCaptionFour: "the vows",
    storyAside: "and they lived",
    scriptureKicker: "The Word",
    scriptureVerse: "Arise, my love, my fair one, and come away; flowers appear on the earth, the time of singing has come.",
    scriptureVerseLatin: "Surge, amica mea, et veni; flores apparuerunt in terra, tempus cantandi venit.",
    scriptureReference: "Song of Songs 2 · 10–12",
    saveDateTitle: "Save the Date",
    saveDateCrossing: "the blossoms, the vows & the singing",
    saveDateNote: "Add the date to your calendar and keep these particulars close.",
    calendarDownloadLabel: "Add to Calendar",
    calendarGoogleLabel: "Google Calendar",
    detailsKicker: "The Order of the Day",
    detailsTitleFirst: "The",
    detailsTitleSecond: "Wedding Day",
    detailsIntro: "One blessed day with our families — at a glance.",
    eventOneLabel: "The Garden Gathering",
    eventOneTime: "Saturday, 19 June 2027 · half past five in the evening",
    eventOneNote: "Lemonade beneath the wisteria as the lanterns are lit — arrive through the trellis walk.",
    eventTwoLabel: "The Ceremony",
    eventTwoTime: "Saturday, 19 June 2027 · half past six in the evening",
    eventTwoNote: "The Holy Matrimony beneath the pavilion arch — vows, rings, and a covenant before God.",
    eventThreeLabel: "The Supper",
    eventThreeTime: "Saturday, 19 June 2027 · eight in the evening",
    eventThreeNote: "A lantern-lit supper in the garden — toasts, dancing and song until the fireflies rest.",
    eventFourLabel: "The Farewell Breakfast",
    eventFourTime: "Sunday, 20 June 2027 · nine in the morning",
    eventFourNote: "One last morning among the blossoms — coffee, warm bread and farewells in the dew.",
    kindlyReplyLabel: "Kindly Reply",
    kindlyReplyNote: "Kindly send your response using the reply card further below.",
    particularsEyebrow: "The Particulars",
    particularsDateLabel: "The Date",
    particularsPlaceLabel: "The Place",
    particularsAttireLabel: "The Attire",
    particularsAttire: "Wisteria, celadon & gold",
    particularsAttireNote: "Formal attire touched by the garden — dress as though the morning light might keep you.",
    particularsCarriagesLabel: "Kindly Reply",
    particularsCarriagesTime: "the nineteenth of May, 2027",
    particularsCarriagesNote: "So the supper count is right and every seat is saved.",
    paletteKicker: "The Colours of the Day",
    paletteTitleFirst: "The wisteria &",
    paletteTitleSecond: "morning gold",
    paletteIntro: "Soft wisteria and celadon green, morning gold and warm cream — the colours of the garden at first light, worn by our favourite people.",
    dressCodeLabel: "Attire · Wisteria & Gold",
    dressCodeTitle: "Colours of the morning garden",
    dressCodeNote: "Lilac silks, celadon linen and gold accessories are most welcome — dress as splendidly as you feel.",
    weddingDayKicker: "The Celebration",
    weddingDayTitleFirst: "The wedding",
    weddingDayTitleSecond: "celebration",
    venueKicker: "The Place",
    venueDescription: "A pavilion of trellis and wisteria — blossom light at golden hour, doves on the lattice, song among the vines, and candle lanterns down every path.",
    venueCeremonyLabel: "Ceremony",
    venueCeremonyText: "beneath the pavilion arch, at half past six, before God and our families",
    venueReceptionLabel: "Supper",
    venueReceptionText: "a lantern-lit supper in the garden",
    mapButton: "View Location",
    rsvpKicker: "Your Reply",
    rsvpTitle: "Kindly Respond",
    rsvpLead: "Kindly reply by",
    rsvpNameLabel: "Your name",
    rsvpNamePlaceholder: "e.g. Eleanor Whitmore",
    rsvpNameError: "May we have your name? Two letters or more will do.",
    rsvpAttendanceLabel: "Will you be joining us?",
    rsvpAcceptLabel: "Joyfully accepts",
    rsvpDeclineLabel: "Regretfully declines",
    rsvpAttendanceError: "Please let us know whether you can come.",
    rsvpGuestsLabel: "Seats in your party",
    rsvpGuestsError: "May we have a seat count between one and the party size allowed?",
    rsvpGuestSingular: "guest",
    rsvpGuestPlural: "guests",
    rsvpDietaryLabel: "Dietary requirements",
    rsvpDietaryPlaceholder: "Vegetarian, allergies…",
    rsvpMessageLabel: "A note for the couple",
    rsvpMessagePlaceholder: "Blessings, memories, wishes…",
    rsvpSubmitLabel: "Send Response",
    rsvpAmendLabel: "Amend the reply",
    countdownDaysLabel: "Days",
    countdownHoursLabel: "Hours",
    countdownMinutesLabel: "Minutes",
    countdownSecondsLabel: "Seconds",
    countdownKicker: "The Grand Countdown",
    countdownTitle: "counting the hours until",
    countdownPromise: "the vows are exchanged",
    closingScript: "with all our love",
    closingMessage: "Thank you, from the depths of our hearts, for being part of our story. May the God of hope fill our home with joy and peace — and may every guest who walks through our door leave with a blessing. Your presence completes our celebration.",
    closingBlessing: "May the God of hope fill you with all joy and peace in believing.",
    closingBlessingReference: "Romans 15 · 13",
    footerTagline: "Wisteria & gold — from the morning garden, with love."
  },

  palette: [
    { name: "Wisteria Lilac",  color: "#8E7CAB" },
    { name: "Celadon Green",   color: "#5E8270" },
    { name: "Morning Gold",    color: "#C9A24B" },
    { name: "Sapphire Glass",  color: "#274D6D" },
    { name: "Deep Gold Ink",   color: "#6D5518" },
    { name: "Warm Cream",      color: "#F6F1E0" }
  ],
  theme: "fairy",
  themeColors: {},
  fonts: {
    editorial: "cormorant",
    display: "italiana",
    script: "alexBrush",
    hand: "caveat",
    body: "ebGaramond"
  },

  /* ── Wedding moments — SAMPLE words for the string of lights.
     Use one short phrase per entry; an empty list hides the section. */
  moments: ["The Garden Gathering", "The Processional", "The Vows", "The Rings", "The Supper", "The Singing"],

  /* ── RSVP ─────────────────────────────────────────────────────
     endpoint : leave "" for the honest demonstration mode — the
                form validates and shows a preview of the reply and
                states clearly that nothing is sent or stored.
                Cloudflare's publishing service supplies the invitation-
                specific RSVP endpoint to public invitation pages.
     maxGuests: the number allowed by the invitation.
     deadline  : shown above the form.                                  */
  rsvp: {
    endpoint: "",
    maxGuests: 4,
    deadline: "the nineteenth of May, 2027"        // SAMPLE
  },

  /* ── Countdown wording (invalid or passed dates) ─────────────── */
  countdown: {
    invalidMessage: "The hour is still being finalised — see the order of the day below.",
    pastMessage: "The celebration has begun — thank you for being part of our story."
  },

  /* ── Optional ambient music ───────────────────────────────────
     Drop a small looping file at assets/audio/theme.mp3 and set
     src to enable the volume toggle in the navigation. Never
     autoplays; stays silent if the file is missing.                  */
  audio: {
    src: ""             // e.g. "assets/audio/theme.mp3"
  }
};
