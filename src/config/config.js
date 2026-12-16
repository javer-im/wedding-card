export const SHOW_WISHES_GUESTBOOK = false;
export const SHOW_GIFTS_SECTION = false;

const config = {
  data: {
    title: import.meta.env.VITE_TITLE || "Samavia Mirza & Awais Shoaib | Nikkah",
    description:
      import.meta.env.VITE_DESCRIPTION || "You are warmly invited to celebrate the Nikkah of Samavia Mirza and Awais Shoaib in Lahore, Pakistan.",
    groomName: import.meta.env.VITE_GROOM_NAME || "Awais Shoaib",
    brideName: import.meta.env.VITE_BRIDE_NAME || "Samavia Mirza",
    parentGroom: import.meta.env.VITE_PARENT_GROOM || "The Groom's Parents",
    parentBride: import.meta.env.VITE_PARENT_BRIDE || "The Bride's Parents",
    date: import.meta.env.VITE_DATE || "2026-12-19",
    maps_url: import.meta.env.VITE_MAPS_URL || "https://www.google.com/maps/search/?api=1&query=Olive+%26+Oak+Restaurant%2C+Main+Lahore-Kasur+Road%2C+Lahore%2C+54000",
    maps_embed:
      import.meta.env.VITE_MAPS_EMBED || "https://maps.google.com/maps?q=Olive%20%26%20Oak%20Restaurant%2C%20Main%20Lahore-Kasur%20Road%2C%20adjacent%20to%20Spice%20Arena%2C%20Lahore%2C%2054000%2C%20Pakistan&output=embed",
    time: import.meta.env.VITE_TIME || "6:00 PM – 9:00 PM PKT",
    location: import.meta.env.VITE_LOCATION || "Olive & Oak Restaurant",
    address: import.meta.env.VITE_ADDRESS || "Main Lahore–Kasur Road, adjacent to Spice Arena, Lahore, 54000, Pakistan",
    ogImage: import.meta.env.VITE_OG_IMAGE || "images/og-image.jpg",
    favicon: import.meta.env.VITE_FAVICON || "favicon.ico",
    agenda: [
      {
        title: import.meta.env.VITE_AGENDA1_TITLE || "Nikkah Ceremony",
        date: import.meta.env.VITE_AGENDA1_DATE || "2026-12-19",
        startTime: import.meta.env.VITE_AGENDA1_START || "18:00",
        endTime: import.meta.env.VITE_AGENDA1_END || "21:00",
        location: import.meta.env.VITE_AGENDA1_LOCATION || "Olive & Oak Restaurant, Lahore",
        address: import.meta.env.VITE_AGENDA1_ADDRESS || "Main Lahore–Kasur Road, adjacent to Spice Arena, Lahore, 54000, Pakistan",
        timeZone: "Asia/Karachi",
      }
    ],
    audio: {
      src: import.meta.env.VITE_AUDIO_SRC || "/audio/fulfilling-humming.mp3",
      title: import.meta.env.VITE_AUDIO_TITLE || "Fulfilling Humming",
      autoplay: import.meta.env.VITE_AUDIO_AUTOPLAY !== "false",
      loop: import.meta.env.VITE_AUDIO_LOOP !== "false"
    },
    banks: [
      ...(import.meta.env.VITE_BANK1_NUMBER ? [{
        bank: import.meta.env.VITE_BANK1_NAME || "Bank",
        accountNumber: import.meta.env.VITE_BANK1_NUMBER,
        accountName: import.meta.env.VITE_BANK1_ACCOUNT || "",
      }] : []),
      ...(import.meta.env.VITE_BANK2_NUMBER ? [{
        bank: import.meta.env.VITE_BANK2_NAME || "Bank",
        accountNumber: import.meta.env.VITE_BANK2_NUMBER,
        accountName: import.meta.env.VITE_BANK2_ACCOUNT || "",
      }] : []),
    ]
  }
};

export default config;
