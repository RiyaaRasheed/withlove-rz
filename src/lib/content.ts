export const CONTENT = {
  eventType: "Nikah Ceremony",
  hosts: "Mr. & Mrs. K.H. Rasheed",
  honoree1: { name: "Dr. Reema Rasheed", sub: "D/O K.H Rasheed & Bushra Rasheed" },
  honoree2: { name: "Dr. Zafeer Abdul Hameed", sub: "S/O MP Abdul Hameed & Kadeeja Abdul Hameed" },
  connector: "&",
  openingArabic: "بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ",
  openingTranslation:
    "In the name of Almighty Allah, The Most Gracious, The Most Merciful",
  body: "With the blessings of Almighty Allah, Mr. & Mrs. K.H. Rasheed cordially invite you and your family to grace the joyous Nikah ceremony of their beloved daughter and seek your prayers and presence as we celebrate this blessed union.",
  culturalPhrase: "بِسْمِ اللهِ",
  event: {
    label: "Nikah Ceremony",
    cultural: "نِكَاح",
    date: "Saturday, 8th August 2026",
    secondaryDate: "24th Safar 1448 AH",
    time: "11:30 AM",
    venueName: "Paradise International Convention Center",
    venueAddress: "Koppam",
    mapsUrl: "https://maps.app.goo.gl/ko4yG5EucnPk8GWZA",
    iso: "2026-08-08T11:30:00+05:30",
  },
  closingBlessing:
    "May Allah (SWT) bless this union with love, mercy and abundant barakah. We humbly request your prayers as we begin this blessed journey together. We look forward to celebrating this joyous occasion with you and your family. Your presence and blessings will make our day even more special.",
  closingWord: "Ameen",
  closingScript: "آمين",
  footerTagline: "Your Presence & Duas Are Our Greatest Blessings",
};

export function slugify(name: string) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
