/**
 * ============================================================
 *  WEDDING INVITATION CONFIGURATION
 *  Edit the values below to customize your invitation easily!
 * ============================================================
 */
window.WEDDING_CONFIG = {
  // Browser tab & link preview title
  pageTitle: "Dr Albin & H — Wedding Invitation",

  // Couple Names (dummy names — replace with your own)
  groomName: "Dr Albin Mathew",
  brideName: "Dr Aleena Thomas",
  shortNames: "Albin & Aleena",

  // Couple Photo
  // Currently uses a placeholder illustration (`assets/couple.svg`).
  // When ready, drop your photo in `assets/couple.jpg` (or `.png`) and update the path below!
  // Tip: Portrait photos with breathing room above the couple's heads look best.
  couplePhoto: "assets/couple.svg",
  couplePhotoAlt: "Daniel and Hannah smiling together",

  // Bible Verse shown at the very top of the invitation
  bibleVerse: "Therefore what God has joined together, let no one separate.",
  bibleReference: "Mark 10:9",

  // Hero subtitle & wedding date display
  eyebrowText: "Together with their families",
  heroDateText: "30 JANUARY 2027",
  ctaButtonText: "VIEW CELEBRATIONS",

  // Invitation Message Section
  inviteHeading: "With Joy, We Invite You",
  inviteMessage:
    "With hearts full of gratitude and the blessings of Almighty God, we cordially invite you and your family to share in the joy of the Holy Matrimony of",
  inviteQuote: "Your prayers and presence are the greatest gifts we could ask for.",

  // Countdown Target (ISO 8601 format with timezone offset, e.g., +05:30 for IST)
  // Wedding Date: 30-01-2027 at 10:30 AM
  countdownTitle: "Countdown to the Wedding",
  countdownTargetISO: "2027-01-30T10:30:00+05:30",
  countdownCompletedText: "Today is the Blessed Day!",

  // Celebrations / Events Section
  // You can add, remove, or edit events freely.
  // Replace `mapUrl` with your actual Google Maps share link later!
  eventsHeading: "Celebrations",
  events: [
    {
      type: "ceremony", // "ceremony" (cross icon) or "reception" (chalice/celebration icon)
      title: "HOLY MATRIMONY",
      dayNumber: "30",
      dateLine: "SATURDAY · JANUARY 2027",
      subNote: "Nuptial Mass & Exchange of Vows",
      time: "10:30 AM – 12:00 PM",
      venueName: "St. Mary's Cathedral Church",
      venueAddress: "Cathedral Road, Rose Garden, Kochi",
      // >>> CUSTOMIZE THIS GOOGLE MAPS LINK LATER <<<
      mapUrl: "https://maps.google.com/?q=St+Marys+Cathedral+Church",
      mapLabel: "VIEW MAP",
    },
    {
      type: "reception",
      title: "WEDDING RECEPTION",
      dayNumber: "30",
      dateLine: "SATURDAY · JANUARY 2027",
      subNote: "Fellowship, Dinner & Blessings",
      time: "5:00 PM – 9:00 PM",
      venueName: "Grace Heritage Pavilion",
      venueAddress: "Riverside Avenue, Green Valley, Kochi",
      // >>> CUSTOMIZE THIS GOOGLE MAPS LINK LATER <<<
      mapUrl: "https://maps.google.com/?q=Grace+Heritage+Pavilion",
      mapLabel: "VIEW MAP",
    },
  ],

  // Contact Numbers (tap-to-call buttons)
  contactHeading: "Get in Touch",
  contacts: [
    {
      label: "+91 98765 43210",
      tel: "+919876543210",
      note: "Groom's Family",
    },
    {
      label: "+91 91234 56789",
      tel: "+919123456789",
      note: "Bride's Family",
    },
  ],

  // Footer Scripture Blessing
  footerVerse: "“The Lord bless you and keep you; the Lord make His face shine on you.”",
  footerReference: "Numbers 6:24–25",
};
