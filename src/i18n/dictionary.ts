import { PLACEHOLDERS } from "@/config/placeholders";
import { DATA_POLICY, SUPPORT_EMAIL } from "@/config/site";

export const LOCALES = ["id", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "id";

export const CATEGORY_KEYS = [
  "meal",
  "medication",
  "activity",
  "sleep",
  "diaper",
  "mood",
  "health",
  "learning",
  "notes",
] as const;
export type CategoryKey = (typeof CATEGORY_KEYS)[number];

export type Role = "owner" | "caregiver" | "family";

interface TitledItem {
  title: string;
  body: string;
}

interface SectionCopy {
  title: string;
  lead: string;
}

interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    features: string;
    howItWorks: string;
    audience: string;
    pricing: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    themeToDark: string;
    themeToLight: string;
    skipToContent: string;
  };
  hero: {
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    terms: string;
    sampleLabel: string;
  };
  demo: {
    title: string;
    lead: string;
    gridLabel: string;
    tapHint: string;
    /** Heading of the quick-options panel for the tapped category. */
    pickTitle: (category: string) => string;
    cancel: string;
    /** Quick options per category, as in the app; one tap on an option saves the entry. */
    options: Record<CategoryKey, string[]>;
    reset: string;
    summaryTitle: string;
    today: string;
    recipientName: string;
    recipientMeta: string;
    totalEntries: (n: number) => string;
    countLabel: (n: number, category: string) => string;
    tileLabel: (category: string, n: number) => string;
    recentTitle: string;
    justNow: string;
    you: string;
  };
  categories: Record<CategoryKey, string>;
  roles: Record<Role, string>;
  seedEntries: { time: string; category: CategoryKey; note: string; by: string; role: Role }[];
  compare: {
    title: string;
    lead: string;
    sampleLabel: string;
    chatTitle: string;
    chatMembers: string;
    chat: { from: string; time: string; text: string; mine?: boolean; match?: boolean }[];
    logTitle: string;
    matchNote: string;
    items: { pain: string; fix: string }[];
  };
  incident: {
    title: string;
    lead: string;
    sampleLabel: string;
    kindLabel: string;
    kind: string;
    day: string;
    time: string;
    note: string;
    by: string;
    fields: { when: string; who: string; what: string };
    typesLabel: string;
    incidents: { fall: string; injury: string; behavior: string };
  };
  audience: SectionCopy & {
    items: { title: string; body: string; points: string[]; imageAlt: string }[];
  };
  offline: {
    title: string;
    lead: string;
    sampleLabel: string;
    goOffline: string;
    goOnline: string;
    statusOnline: string;
    statusOffline: string;
    pending: string;
    synced: string;
    entries: { time: string; category: CategoryKey; note: string }[];
    privacyTitle: string;
    items: TitledItem[];
  };
  steps: SectionCopy & { items: TitledItem[]; cta: string; screensTitle: string; screens: TitledItem[] };
  pricing: SectionCopy & {
    plans: {
      name: string;
      price: string;
      period: string;
      body: string;
      features: string[];
      cta: string;
      /** Subject line for the pre-filled email when the plan isn't available yet. */
      notifySubject?: string;
      badge?: string;
    }[];
    terms: TitledItem[];
  };
  faq: { title: string; items: { q: string; a: string }[] };
  finalCta: { title: string; lead: string; cta: string };
  footer: {
    tagline: string;
    product: string;
    company: string;
    legal: string;
    privacy: string;
    terms: string;
    rights: (year: number) => string;
  };
  imagePlaceholder: string;
}

const { companyName } = PLACEHOLDERS;
const supportEmail = SUPPORT_EMAIL;
const { backupFrequency } = DATA_POLICY;

const id: Dictionary = {
  meta: {
    title: "CareLog — Kabar harian anak dan orang tua, rapi di satu tempat",
    description:
      "Pengasuh mencatat makan, obat, dan tidur langsung di aplikasi. Anda tinggal membaca ringkasannya, tanpa scroll grup WhatsApp. Untuk orang tua, pengasuh, ART, dan perawat lansia.",
  },
  nav: {
    features: "Kenapa CareLog",
    howItWorks: "Cara Kerja",
    audience: "Untuk Siapa",
    pricing: "Harga",
    cta: "Mulai Gratis",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    languageLabel: "Pilih bahasa",
    themeToDark: "Ganti ke mode gelap",
    themeToLight: "Ganti ke mode terang",
    skipToContent: "Langsung ke isi halaman",
  },
  hero: {
    title: "Tahu kabar di rumah, tanpa scroll grup WA.",
    lead: "Pengasuh mencatat makan, obat, dan tidur anak atau orang tua Anda hanya dalam hitungan detik. Anda tinggal baca ringkasannya.",
    primaryCta: "Mulai Gratis",
    secondaryCta: "Coba demonya",
    terms: "Gratis untuk mulai · Tanpa kartu kredit · Foto hanya untuk orang yang Anda undang",
    sampleLabel: "Contoh laporan harian",
  },
  demo: {
    title: "Catat dalam hitungan detik",
    lead: "Coba seperti pengasuh di aplikasi: ketuk kategori, lalu pilih detailnya. Ringkasan di sebelahnya langsung ikut berubah.",
    gridLabel: "Catat cepat",
    tapHint: "Ketuk kategori, lalu pilih detailnya",
    pickTitle: (category) => `${category}: pilih satu`,
    cancel: "Batal",
    options: {
      meal: ["Habis", "Setengah", "Sedikit", "Tidak mau makan"],
      medication: ["Sudah diberikan", "Ditunda", "Ditolak"],
      activity: ["Main di dalam", "Main di luar", "Mandi", "Jalan-jalan"],
      sleep: ["Tidur nyenyak", "Tidur sebentar", "Susah tidur"],
      diaper: ["Basah", "Kotor", "Basah dan kotor"],
      mood: ["Ceria", "Tenang", "Rewel", "Sedih"],
      health: ["Sehat", "Demam", "Batuk atau pilek", "Sakit perut"],
      learning: ["Membaca", "Menggambar", "Bernyanyi"],
      notes: ["Stok popok menipis", "Ada tamu datang", "Pesan untuk keluarga"],
    },
    reset: "Ulangi demo",
    summaryTitle: "Ringkasan hari ini",
    today: "Hari ini",
    recipientName: "Alya",
    recipientMeta: "2 tahun",
    totalEntries: (n) => `${n} catatan`,
    countLabel: (n, category) => `${n}x ${category}`,
    tileLabel: (category, n) => `Catat ${category}. Hari ini sudah ${n} catatan`,
    recentTitle: "Catatan terakhir",
    justNow: "Baru saja",
    you: "Anda",
  },
  categories: {
    meal: "Makan",
    medication: "Obat",
    activity: "Aktivitas",
    sleep: "Tidur",
    diaper: "Popok",
    mood: "Suasana Hati",
    health: "Kesehatan",
    learning: "Belajar",
    notes: "Catatan",
  },
  // Role names match the app and the legal pages.
  roles: { owner: "Pengelola", caregiver: "Pengasuh", family: "Keluarga" },
  seedEntries: [
    { time: "12.10", category: "meal", note: "Nasi tim ayam, habis", by: "Mbak Sri", role: "caregiver" },
    { time: "11.30", category: "medication", note: "Vitamin D, 1 tetes", by: "Mbak Sri", role: "caregiver" },
    { time: "09.00", category: "sleep", note: "Tidur pagi, nyenyak", by: "Mbak Sri", role: "caregiver" },
    { time: "07.15", category: "meal", note: "Bubur oat & pisang", by: "Ibu Rina", role: "owner" },
  ],
  compare: {
    title: "Dari grup WA yang ramai ke satu catatan rapi",
    lead: "Di grup chat, kabar penting mudah tertimbun. Di CareLog, setiap catatan ada jamnya, jenisnya, dan siapa yang mencatat.",
    sampleLabel: "Contoh percakapan",
    chatTitle: "Grup Keluarga",
    chatMembers: "Ibu Rina, Mbak Sri, Nenek",
    chat: [
      { from: "Ibu Rina", time: "10.48", text: "Mbak, Alya sudah makan?", mine: true },
      { from: "Nenek", time: "10.55", text: "(stiker)" },
      { from: "Mbak Sri", time: "11.20", text: "Sudah, Bu, tadi pagi" },
      { from: "Nenek", time: "11.24", text: "(foto)" },
      { from: "Ibu Rina", time: "12.40", text: "Vitamin D-nya sudah dikasih?", mine: true, match: true },
      { from: "Nenek", time: "12.41", text: "Aduh, lucunya cucu Nenek" },
    ],
    logTitle: "Hari yang sama di CareLog",
    matchNote: "Jawabannya sudah tercatat. Tidak usah tanya lagi.",
    items: [
      {
        pain: "Kabar penting tertimbun stiker dan foto",
        fix: "Setiap catatan ada jenis dan jamnya, jadi sekali lihat langsung ketemu.",
      },
      {
        pain: "Lupa, Ibu sudah minum obat siang atau belum?",
        fix: "Obat tercatat bersama jamnya dan siapa yang memberikan.",
      },
      {
        pain: "Terus-terusan bertanya “sudah makan belum?”",
        fix: "Ringkasan hari ini langsung diperbarui. Anda tidak perlu menunggu dibalas.",
      },
      {
        pain: "Kalau jatuh atau luka, ceritanya hanya disampaikan lisan",
        fix: "Kejadian seperti ini dicatat tersendiri dan diberi tanda, jadi bisa dilihat lagi kapan saja.",
      },
    ],
  },
  incident: {
    title: "Kalau ada kejadian, semuanya tercatat jelas",
    lead: "Jatuh, luka, atau perilaku yang tidak biasa dicatat terpisah, lengkap dengan waktu dan siapa yang mencatat. Tidak ada yang terlewat.",
    sampleLabel: "Contoh catatan kejadian",
    kindLabel: "Kejadian",
    kind: "Jatuh",
    day: "Kemarin",
    time: "15.20",
    note: "Terpeleset di teras waktu bermain. Lutut lecet, sudah dibersihkan dan diberi plester.",
    by: "Mbak Sri",
    fields: { when: "Kapan", who: "Yang mencatat", what: "Yang terjadi" },
    typesLabel: "Jenis kejadian",
    incidents: { fall: "Jatuh", injury: "Luka", behavior: "Perilaku" },
  },
  audience: {
    title: "Satu catatan untuk semua yang ikut menjaga",
    lead: "Orang tua, pengasuh, dan keluarga melihat catatan yang sama, sesuai perannya masing-masing.",
    items: [
      {
        title: "Orang tua yang bekerja",
        body: "Dari kantor pun Anda tahu kabar si kecil, tanpa harus bolak-balik bertanya di chat.",
        points: ["Ringkasan harian yang cepat dibaca", "Notifikasi hanya untuk hal penting"],
        imageAlt: "Orang tua di kantor tetap tahu kabar anak di rumah lewat CareLog",
      },
      {
        title: "Pengasuh dan ART",
        body: "Tombolnya besar dan jelas. Tidak perlu mengetik panjang atau mengirim banyak foto.",
        points: ["Ketuk kategori, pilih detail", "Tugas harian yang jelas"],
        imageAlt: "Pengasuh mencatat kegiatan harian di CareLog",
      },
      {
        title: "Perawat lansia dan keluarga",
        body: "Jadwal obat, kondisi kesehatan, dan kejadian penting tercatat rapi, dan seluruh keluarga bisa ikut melihat.",
        points: ["Riwayat obat dan kesehatan", "Mudah ditunjukkan ke dokter"],
        imageAlt: "Keluarga membaca laporan harian dengan tenang",
      },
    ],
  },
  offline: {
    title: "Sinyal hilang? Pengasuh tetap bisa mencatat.",
    lead: "Begitu sinyal kembali, catatannya terkirim sendiri.",
    sampleLabel: "Coba sendiri",
    goOffline: "Matikan sinyal",
    goOnline: "Nyalakan sinyal",
    statusOnline: "Ada sinyal",
    statusOffline: "Tanpa sinyal",
    pending: "Menunggu sinyal",
    synced: "Terkirim",
    entries: [
      { time: "12.25", category: "activity", note: "Main balok di ruang tamu" },
      { time: "12.40", category: "meal", note: "Camilan pepaya" },
    ],
    privacyTitle: "Data keluarga Anda aman",
    items: [
      {
        title: "Hanya data yang perlu",
        body: "Tentang anak atau orang tua Anda, kami hanya menyimpan foto profil, tanggal lahir, jenis kelamin, berat badan, dan tinggi badan.",
      },
      {
        title: "Hanya untuk orang yang Anda undang",
        body: "Datanya disimpan dengan aman, hanya bisa dilihat orang yang Anda undang, dan tidak pernah tampil ke publik.",
      },
      {
        title: `Dicadangkan ${backupFrequency.id}`,
        body: "Kalau HP hilang atau rusak, catatan yang sudah terkirim tetap tersimpan.",
      },
    ],
  },
  steps: {
    title: "Mulai dalam 3 langkah",
    lead: "Tidak perlu pelatihan, tidak perlu HP baru.",
    items: [
      { title: "Buat akun gratis", body: "Daftarnya hanya beberapa menit, tanpa kartu kredit." },
      { title: "Undang pengasuh", body: "Kirim link undangan. Pengasuh cukup membukanya di HP." },
      { title: "Mulai mencatat", body: "Hari ini juga Anda sudah bisa membaca ringkasan pertama." },
    ],
    cta: "Buat Akun Gratis",
    screensTitle: "Empat menu utama di aplikasi",
    // Titles are the app's tab names.
    screens: [
      { title: "Beranda", body: "Ringkasan hari ini" },
      { title: "Terawat", body: "Profil & riwayat" },
      { title: "Tim", body: "Peran & undangan" },
      { title: "Akun", body: "Bahasa & privasi" },
    ],
  },
  pricing: {
    title: "Gratis untuk dipakai sekarang",
    lead: "Semua fitur inti bisa Anda pakai tanpa biaya. Paket keluarga menyusul.",
    plans: [
      {
        name: "Gratis",
        price: "Rp0",
        period: "selamanya",
        body: "Untuk satu rumah yang ingin mulai mencatat dengan rapi.",
        features: ["Catatan harian untuk semua kategori", "Undang pengasuh dan keluarga", "Riwayat yang bisa dilihat lagi kapan saja"],
        cta: "Mulai Gratis",
      },
      {
        name: "Keluarga Plus",
        price: "Segera hadir",
        period: "",
        body: "Untuk keluarga yang merawat lebih dari satu orang, atau punya beberapa pengasuh.",
        features: ["Beberapa anak atau orang tua sekaligus", "Laporan mingguan yang siap dibagikan", "Ekspor untuk dokter"],
        cta: "Kabari Saya",
        notifySubject: "Kabari saya saat Keluarga Plus tersedia",
        badge: "Segera",
      },
    ],
    terms: [
      { title: "Tanpa kontrak", body: "Berhenti kapan saja." },
      { title: "Data milik Anda", body: "Unduh atau hapus semua catatan kapan pun Anda mau." },
      { title: "Bantuan dalam Bahasa Indonesia", body: `Tanya langsung ke tim kami lewat ${supportEmail}.` },
    ],
  },
  faq: {
    title: "Pertanyaan yang sering muncul",
    items: [
      {
        q: "Apakah foto anak atau orang tua saya aman?",
        a: "Aman. Tentang anak atau orang tua Anda, CareLog hanya menyimpan foto profil, tanggal lahir, jenis kelamin, berat badan, dan tinggi badan. Data ini disimpan dengan aman, hanya bisa dilihat orang yang Anda undang, tidak pernah tampil ke publik, dan bisa Anda hapus kapan saja.",
      },
      {
        q: "Bisa dipakai tanpa internet?",
        a: "Bisa. Pengasuh tetap bisa mencatat walau sinyal lemah. Begitu sinyal kembali, catatannya terkirim sendiri.",
      },
      {
        q: "Pengasuh saya kurang terbiasa pakai aplikasi. Susah tidak?",
        a: "Tidak. Pengasuh cukup membuka link undangan, lalu mencatat dengan mengetuk ikon yang besar. Tampilannya dibuat sederhana supaya mudah dipelajari.",
      },
      {
        q: "Siapa saja yang bisa melihat catatan?",
        a: "Hanya orang yang Anda undang. Anda yang mengatur siapa yang boleh mencatat dan siapa yang hanya bisa membaca.",
      },
    ],
  },
  finalCta: {
    title: "Satu catatan untuk semua kabar di rumah.",
    lead: "Mulai gratis hari ini. Mengundang pengasuh hanya butuh beberapa menit.",
    cta: "Mulai Gratis",
  },
  footer: {
    tagline: "Catatan harian yang rapi, untuk keluarga yang saling menjaga.",
    product: "Produk",
    company: "Perusahaan",
    legal: "Legal",
    privacy: "Kebijakan Privasi",
    terms: "Syarat & Ketentuan",
    rights: (year) => `© ${year} ${companyName} · Carelog.id`,
  },
  imagePlaceholder: "Gambar segera hadir",
};

const en: Dictionary = {
  meta: {
    title: "CareLog — Structured, auditable daily care reports",
    description:
      "CareLog replaces messy WhatsApp threads with structured daily care logs for parents, nannies, domestic helpers, and elderly caregivers.",
  },
  nav: {
    features: "Why CareLog",
    howItWorks: "How It Works",
    audience: "Who It's For",
    pricing: "Pricing",
    cta: "Start Free",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageLabel: "Choose language",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    skipToContent: "Skip to content",
  },
  hero: {
    title: "Today's care, without scrolling the chat.",
    lead: "Caregivers log meals, medicine and sleep for your child or parent in seconds. You just read the summary.",
    primaryCta: "Start Free",
    secondaryCta: "Try the demo",
    terms: "Free to start · No credit card · Photos only for your team",
    sampleLabel: "Sample daily report",
  },
  demo: {
    title: "Log it in seconds",
    lead: "Try it like a caregiver would in the app: tap a category, then pick the detail. The summary beside it updates instantly.",
    gridLabel: "Quick-log categories",
    tapHint: "Tap a category, then pick the detail",
    pickTitle: (category) => `${category}: pick one`,
    cancel: "Cancel",
    options: {
      meal: ["Ate it all", "Ate half", "Ate a little", "Refused to eat"],
      medication: ["Given", "Postponed", "Refused"],
      activity: ["Played indoors", "Played outside", "Bath time", "Went for a walk"],
      sleep: ["Slept well", "Short nap", "Trouble sleeping"],
      diaper: ["Wet", "Dirty", "Wet and dirty"],
      mood: ["Cheerful", "Calm", "Fussy", "Sad"],
      health: ["Feeling well", "Fever", "Cough or cold", "Tummy ache"],
      learning: ["Reading", "Drawing", "Singing"],
      notes: ["Diapers running low", "A visitor came", "Message for the family"],
    },
    reset: "Reset demo",
    summaryTitle: "Today's summary",
    today: "Today",
    recipientName: "Alya",
    recipientMeta: "2 years old · Care recipient",
    totalEntries: (n) => `${n} ${n === 1 ? "entry" : "entries"}`,
    countLabel: (n, category) => `${n}x ${category}`,
    tileLabel: (category, n) => `Log ${category}. ${n} ${n === 1 ? "entry" : "entries"} today`,
    recentTitle: "Latest entries",
    justNow: "Just now",
    you: "You",
  },
  categories: {
    meal: "Meal",
    medication: "Medicine",
    activity: "Activity",
    sleep: "Sleep",
    diaper: "Diaper",
    mood: "Mood",
    health: "Health",
    learning: "Learning",
    notes: "Notes",
  },
  roles: { owner: "Manager", caregiver: "Caregiver", family: "Family" },
  seedEntries: [
    { time: "12:10", category: "meal", note: "Chicken rice porridge, finished", by: "Mbak Sri", role: "caregiver" },
    { time: "11:30", category: "medication", note: "Vitamin D, 1 drop", by: "Mbak Sri", role: "caregiver" },
    { time: "09:00", category: "sleep", note: "Morning nap, slept well", by: "Mbak Sri", role: "caregiver" },
    { time: "07:15", category: "meal", note: "Oatmeal & banana", by: "Ibu Rina", role: "owner" },
  ],
  compare: {
    title: "From a group chat to one log",
    lead: "Important updates get lost in a group chat. In CareLog, every update has a time, a category and the name of whoever logged it.",
    sampleLabel: "Sample conversation",
    chatTitle: "Family Group",
    chatMembers: "Ibu Rina, Mbak Sri, Grandma",
    chat: [
      { from: "Ibu Rina", time: "10:48", text: "Mbak, has Alya eaten?", mine: true },
      { from: "Grandma", time: "10:55", text: "(sticker)" },
      { from: "Mbak Sri", time: "11:20", text: "Yes ma'am, this morning" },
      { from: "Grandma", time: "11:24", text: "(photo)" },
      { from: "Ibu Rina", time: "12:40", text: "Did she get her vitamin D?", mine: true, match: true },
      { from: "Grandma", time: "12:41", text: "So cute, my grandchild" },
    ],
    logTitle: "The same day in CareLog",
    matchNote: "The answer is already logged. No need to ask.",
    items: [
      {
        pain: "Important updates get buried under stickers and photos",
        fix: "Every entry has a category and a time, so it's readable at a glance.",
      },
      {
        pain: "Not sure if Grandma took her midday medicine",
        fix: "Medication is logged with the time and who gave it.",
      },
      {
        pain: "Constantly asking “has she eaten yet?”",
        fix: "The daily summary updates itself, no waiting for replies.",
      },
      {
        pain: "Falls or injuries are only mentioned in passing",
        fix: "Incidents are logged separately and clearly flagged, with full history.",
      },
    ],
  },
  incident: {
    title: "Incidents, clearly on record",
    lead: "Important incidents are logged separately with the time and who recorded them, so nothing slips through.",
    sampleLabel: "Sample incident entry",
    kindLabel: "Incident",
    kind: "Fall",
    day: "Yesterday",
    time: "15:20",
    note: "Slipped on the porch while playing. Scraped knee, cleaned and bandaged.",
    by: "Mbak Sri",
    fields: { when: "When", who: "Logged by", what: "What happened" },
    typesLabel: "Incident types",
    incidents: { fall: "Fall", injury: "Injury", behavior: "Behaviour" },
  },
  audience: {
    title: "One log for everyone who helps care",
    lead: "Every person on the care team has a clear role.",
    items: [
      {
        title: "Working parents",
        body: "Follow your little one's day from the office without chasing updates over chat.",
        points: ["Daily summary at a glance", "Alerts only for what matters"],
        imageAlt: "A parent at work stays connected to their child at home with CareLog",
      },
      {
        title: "Nannies and domestic helpers",
        body: "Large, clear icons with no long typing or endless photos to send.",
        points: ["Tap a category, pick a detail", "Clear daily tasks"],
        imageAlt: "A caregiver logging daily activities in CareLog",
      },
      {
        title: "Elderly caregivers and family",
        body: "Medication schedules, health updates and incidents are recorded neatly for the whole family.",
        points: ["Medication and health history", "Easy to share with doctors"],
        imageAlt: "Family members calmly reading the daily report",
      },
    ],
  },
  offline: {
    title: "Lost the signal? Caregivers can still log.",
    lead: "Entries sync automatically once you're back online.",
    sampleLabel: "Try it",
    goOffline: "Turn signal off",
    goOnline: "Turn signal on",
    statusOnline: "Online",
    statusOffline: "No signal",
    pending: "Waiting for signal",
    synced: "Synced",
    entries: [
      { time: "12:25", category: "activity", note: "Played with blocks in the living room" },
      { time: "12:40", category: "meal", note: "Papaya snack" },
    ],
    privacyTitle: "Your family's data stays safe",
    items: [
      {
        title: "Only the data that's needed",
        body: "For each care recipient we store only a profile photo, date of birth, gender, weight, and height.",
      },
      {
        title: "Only for your team",
        body: "Care recipient data is stored securely, visible only to the team you invite, and never shown publicly.",
      },
      {
        title: `Backed up ${backupFrequency.en}`,
        body: "One bad day won't wipe out months of history.",
      },
    ],
  },
  steps: {
    title: "Ready in 3 steps",
    lead: "No training, no new devices.",
    items: [
      { title: "Create a free account", body: "Sign up in minutes, no credit card needed." },
      { title: "Invite your caregiver", body: "Send an invite link. They just open it on their phone." },
      { title: "Start logging", body: "You can read your first summary today." },
    ],
    cta: "Create Free Account",
    screensTitle: "Four screens in the app",
    screens: [
      { title: "Home", body: "Today's summary" },
      { title: "Care Recipient", body: "Profile & history" },
      { title: "Team", body: "Roles & invites" },
      { title: "Account", body: "Language & privacy" },
    ],
  },
  pricing: {
    title: "Start free, grow when you need to",
    lead: "Try every core feature at no cost. A family plan is coming soon.",
    plans: [
      {
        name: "Free",
        price: "Rp0",
        period: "forever",
        body: "For a household that wants to start logging care properly.",
        features: ["Daily logs in every category", "Invite caregivers and family", "Traceable history"],
        cta: "Start Free",
      },
      {
        name: "Family Plus",
        price: "Coming soon",
        period: "",
        body: "For families with more than one care recipient or several caregivers.",
        features: ["Multiple care recipients", "Shareable weekly reports", "Export for doctors"],
        cta: "Notify Me",
        notifySubject: "Notify me when Family Plus launches",
        badge: "Soon",
      },
    ],
    terms: [
      { title: "No contracts", body: "Cancel any time." },
      { title: "Your data is yours", body: "Export or delete all your logs whenever you want." },
      { title: "Support in Bahasa Indonesia", body: `Reach our team directly at ${supportEmail}.` },
    ],
  },
  faq: {
    title: "Common questions",
    items: [
      {
        q: "Are photos of my child or parent safe?",
        a: "Yes. For each care recipient, CareLog stores only a profile photo, date of birth, gender, weight, and height. This data is stored securely, visible only to team members you invite, never shown publicly, and you can delete it at any time.",
      },
      {
        q: "Does it work without internet?",
        a: "Yes. Caregivers can keep logging on a weak signal, and entries sync automatically once they're back online.",
      },
      {
        q: "My caregiver isn't used to apps. Is it hard to learn?",
        a: "Not at all. They just open the invite link and log by tapping large, clearly labelled icons. The screens are kept simple so they are easy to learn.",
      },
      {
        q: "Who can see the logs?",
        a: "Only team members. The manager decides who can log entries and who can only read.",
      },
    ],
  },
  finalCta: {
    title: "Ready to bring order to your family's care notes?",
    lead: "Start free today. Invite your caregiver in minutes.",
    cta: "Start Free",
  },
  footer: {
    tagline: "Clear daily care logs, for families who look after each other.",
    product: "Product",
    company: "Company",
    legal: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    rights: (year) => `© ${year} ${companyName} · Carelog.id`,
  },
  imagePlaceholder: "Image coming soon",
};

export const dictionaries: Record<Locale, Dictionary> = { id, en };
export type { Dictionary };
