import { PLACEHOLDERS } from "@/config/placeholders";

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
  eyebrow: string;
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
    eyebrow: string;
    titleLead: string;
    titleHighlight: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    checks: string[];
    imageAlt: string;
    floatMedication: TitledItem;
    floatMeal: TitledItem;
  };
  trustStrip: { label: string; items: string[] };
  demo: SectionCopy & {
    gridLabel: string;
    tapHint: string;
    logged: string;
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
  pains: SectionCopy & {
    via: string;
    items: { pain: string; fix: string }[];
    incidentsTitle: string;
    incidentsBody: string;
    incidents: { fall: string; injury: string; behavior: string };
  };
  audience: SectionCopy & { items: { title: string; body: string; points: string[] }[] };
  flow: SectionCopy & {
    tabs: TitledItem[];
    rows: { eyebrow: string; title: string; body: string; points: string[]; imageAlt: string }[];
  };
  steps: SectionCopy & { items: TitledItem[]; cta: string };
  privacy: SectionCopy & { items: TitledItem[] };
  commitments: SectionCopy & { items: TitledItem[] };
  pricing: SectionCopy & {
    plans: {
      name: string;
      price: string;
      period: string;
      body: string;
      features: string[];
      cta: string;
      badge?: string;
    }[];
  };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  finalCta: { title: string; lead: string; cta: string };
  footer: {
    tagline: string;
    product: string;
    company: string;
    legal: string;
    privacy: string;
    terms: string;
    soon: string;
    rights: (year: number) => string;
  };
  imagePlaceholder: string;
}

const { companyName, supportEmail, backupFrequency } = PLACEHOLDERS;

// PLACEHOLDER claims to verify before launch: offline logging, photo privacy,
// export/delete, no contract, backup frequency.
const id: Dictionary = {
  meta: {
    title: "CareLog — Laporan perawatan harian yang rapi dan bisa ditelusuri",
    description:
      "CareLog menggantikan obrolan WhatsApp yang berantakan dengan catatan perawatan harian yang terstruktur untuk orang tua, pengasuh, ART, dan perawat lansia.",
  },
  nav: {
    features: "Fitur",
    howItWorks: "Cara Kerja",
    audience: "Untuk Siapa",
    pricing: "Harga",
    cta: "Mulai Gratis",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    languageLabel: "Pilih bahasa",
    themeToDark: "Ganti ke mode gelap",
    themeToLight: "Ganti ke mode terang",
    skipToContent: "Langsung ke konten",
  },
  hero: {
    eyebrow: "Untuk keluarga yang saling menjaga",
    titleLead: "Catatan rapi, pengasuh terarah,",
    titleHighlight: "hati tenang.",
    lead: "Tidak perlu lagi menggulir ratusan chat WhatsApp untuk tahu jam berapa anak makan atau Ibu sudah minum obat. CareLog merangkum semuanya dalam satu catatan harian yang rapi.",
    primaryCta: "Coba Sekarang",
    secondaryCta: "Lihat Contoh Laporan",
    checks: ["Gratis untuk mulai", "Tanpa kartu kredit", "Mudah untuk pengasuh"],
    imageAlt: "Orang tua di kantor tetap terhubung dengan anak di rumah lewat CareLog",
    floatMedication: { title: "Obat sudah diberikan", body: "11.30 · Mbak Sri" },
    floatMeal: { title: "3x Makan hari ini", body: "Terakhir 12.10" },
  },
  trustStrip: {
    label: "Kenapa keluarga memilih CareLog",
    items: [
      "Tetap bisa mencatat tanpa sinyal",
      "Foto hanya untuk tim Anda",
      "Hanya data yang diperlukan",
      "Dalam Bahasa Indonesia",
    ],
  },
  demo: {
    eyebrow: "Coba langsung",
    title: "Catat dalam satu ketukan",
    lead: "Ketuk kategori di bawah seperti pengasuh mencatat di aplikasi. Ringkasan harian langsung diperbarui.",
    gridLabel: "Kategori catatan cepat",
    tapHint: "Ketuk lagi untuk membatalkan",
    logged: "Tercatat",
    reset: "Ulangi demo",
    summaryTitle: "Ringkasan hari ini",
    today: "Hari ini",
    recipientName: "Alya",
    recipientMeta: "2 tahun · Terawat",
    totalEntries: (n) => `${n} catatan`,
    countLabel: (n, category) => `${n}x ${category}`,
    tileLabel: (category, n) => `Catat ${category}. ${n} catatan hari ini`,
    recentTitle: "Catatan terbaru",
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
  roles: { owner: "Pengelola", caregiver: "Pengasuh", family: "Keluarga" },
  seedEntries: [
    { time: "12.10", category: "meal", note: "Nasi tim ayam, habis", by: "Mbak Sri", role: "caregiver" },
    { time: "11.30", category: "medication", note: "Vitamin D, 1 tetes", by: "Mbak Sri", role: "caregiver" },
    { time: "09.00", category: "sleep", note: "Tidur pagi, nyenyak", by: "Mbak Sri", role: "caregiver" },
    { time: "07.15", category: "meal", note: "Bubur oat & pisang", by: "Ibu Rina", role: "owner" },
  ],
  pains: {
    eyebrow: "Terdengar akrab?",
    title: "Masih mengandalkan grup WhatsApp?",
    lead: "Kabar kecil yang terlewat bisa jadi kekhawatiran besar. CareLog dibuat untuk merapikannya.",
    via: "Dengan CareLog",
    items: [
      {
        pain: "Kabar penting tenggelam di antara stiker dan foto",
        fix: "Setiap catatan punya kategori dan jam, jadi mudah dibaca sekilas.",
      },
      {
        pain: "Lupa apakah Ibu sudah minum obat siang",
        fix: "Obat tercatat lengkap dengan jam dan siapa yang memberikan.",
      },
      {
        pain: "Harus terus bertanya “sudah makan belum?”",
        fix: "Ringkasan harian terbarui sendiri, tanpa perlu menunggu balasan.",
      },
      {
        pain: "Kejadian jatuh atau luka hanya diceritakan lisan",
        fix: "Kejadian dicatat khusus dan ditandai jelas, lengkap dengan riwayatnya.",
      },
    ],
    incidentsTitle: "Pencatatan kejadian",
    incidentsBody: "Kejadian penting dicatat terpisah, lengkap dengan waktu dan pencatatnya, jadi tidak ada yang terlewat.",
    incidents: { fall: "Jatuh", injury: "Luka", behavior: "Perilaku" },
  },
  audience: {
    eyebrow: "Untuk siapa",
    title: "Dibuat untuk semua yang ikut merawat",
    lead: "Satu catatan bersama, dengan peran yang jelas untuk setiap orang di tim perawatan.",
    items: [
      {
        title: "Orang Tua Bekerja",
        body: "Pantau hari si kecil dari kantor tanpa harus terus bertanya lewat chat.",
        points: ["Ringkasan harian sekilas", "Notifikasi hal penting saja"],
      },
      {
        title: "Pengasuh & ART",
        body: "Mencatat jadi cepat dan jelas, tanpa harus mengetik panjang atau mengirim banyak foto.",
        points: ["Catat dalam satu ketukan", "Tugas harian yang jelas"],
      },
      {
        title: "Perawat Lansia & Keluarga",
        body: "Jadwal obat, kondisi kesehatan, dan kejadian penting tercatat rapi untuk seluruh keluarga.",
        points: ["Riwayat obat dan kesehatan", "Mudah dibagikan ke dokter"],
      },
    ],
  },
  flow: {
    eyebrow: "Cara kerja",
    title: "Empat layar, semua yang Anda butuhkan",
    lead: "Navigasi sederhana yang mudah dipahami, bahkan untuk yang baru pertama kali memakai aplikasi.",
    tabs: [
      { title: "Beranda", body: "Ringkasan hari ini" },
      { title: "Terawat", body: "Profil & riwayat" },
      { title: "Tim", body: "Peran & undangan" },
      { title: "Akun", body: "Bahasa & privasi" },
    ],
    rows: [
      {
        eyebrow: "Untuk pengasuh",
        title: "Mencatat dalam hitungan detik",
        body: "Ikon besar dan jelas, tanpa perlu mengetik panjang. Cocok untuk yang baru pertama memakai aplikasi.",
        points: ["Satu ketukan per catatan", "Tugas harian yang jelas", "Tetap jalan saat sinyal lemah"],
        imageAlt: "Pengasuh mencatat aktivitas harian di CareLog",
      },
      {
        eyebrow: "Untuk keluarga",
        title: "Tahu kabarnya tanpa harus bertanya",
        body: "Buka Beranda, langsung terlihat apa saja yang sudah terjadi hari ini dan siapa yang mencatat.",
        points: ["Warna berbeda untuk tiap peran", "Riwayat yang bisa ditelusuri", "Notifikasi hanya untuk hal penting"],
        imageAlt: "Keluarga membaca laporan harian dengan tenang",
      },
    ],
  },
  steps: {
    eyebrow: "Mulai sekarang",
    title: "Siap dalam 3 langkah",
    lead: "Tanpa pelatihan, tanpa perangkat baru.",
    items: [
      { title: "Buat akun gratis", body: "Daftar dalam beberapa menit, tanpa kartu kredit." },
      { title: "Undang pengasuh", body: "Kirim tautan undangan. Pengasuh cukup membukanya di HP." },
      { title: "Mulai mencatat", body: "Ringkasan pertama sudah bisa Anda baca hari ini." },
    ],
    cta: "Buat Akun Gratis",
  },
  privacy: {
    eyebrow: "Privasi & keamanan data",
    title: "Data keluarga Anda tetap aman",
    lead: "Pertanyaan yang selalu muncul: data apa saja yang disimpan, siapa yang bisa melihatnya, dan bagaimana kalau sinyal hilang?",
    items: [
      {
        title: "Hanya data yang diperlukan",
        body: "Dari terawat, kami hanya menyimpan foto profil, tanggal lahir, jenis kelamin, berat badan, dan tinggi badan.",
      },
      {
        title: "Aman dan hanya untuk tim",
        body: "Data terawat disimpan dengan aman, hanya bisa dilihat tim yang Anda undang, dan tidak pernah tampil publik.",
      },
      { title: "Tetap jalan tanpa sinyal", body: "Catatan tersinkron otomatis begitu kembali online." },
      {
        title: `Dicadangkan ${backupFrequency.id}`,
        body: "Satu hari yang buruk tidak menghapus riwayat berbulan-bulan.",
      },
    ],
  },
  commitments: {
    eyebrow: "Komitmen kami",
    title: "Kenapa keluarga bisa tenang memakai CareLog",
    lead: "Tidak ada syarat tersembunyi. Inilah yang kami pegang.",
    items: [
      { title: "Harga terbuka", body: "Tanpa kontrak. Berhenti kapan saja." },
      { title: "Data milik Anda", body: "Ekspor atau hapus semua catatan kapan pun Anda mau." },
      { title: "Dibantu dalam Bahasa Indonesia", body: `Tanya langsung ke tim kami lewat ${supportEmail}.` },
    ],
  },
  pricing: {
    eyebrow: "Harga",
    title: "Mulai gratis, berkembang sesuai kebutuhan",
    lead: "Coba semua fitur inti tanpa biaya. Paket keluarga akan segera hadir.",
    plans: [
      {
        name: "Gratis",
        price: "Rp0",
        period: "selamanya",
        body: "Untuk satu rumah tangga yang ingin mulai mencatat dengan rapi.",
        features: ["Catatan harian semua kategori", "Undang pengasuh dan keluarga", "Riwayat yang bisa ditelusuri"],
        cta: "Mulai Gratis",
      },
      {
        name: "Keluarga Plus",
        price: "Segera hadir",
        period: "",
        body: "Untuk keluarga dengan lebih dari satu terawat atau beberapa pengasuh.",
        features: ["Beberapa terawat sekaligus", "Laporan mingguan siap dibagikan", "Ekspor untuk dokter"],
        cta: "Kabari Saya",
        badge: "Segera",
      },
    ],
  },
  faq: {
    eyebrow: "Pertanyaan umum",
    title: "Yang sering ditanyakan",
    items: [
      {
        q: "Apakah foto anak atau orang tua saya aman?",
        a: "Aman. Dari terawat, CareLog hanya menyimpan foto profil, tanggal lahir, jenis kelamin, berat badan, dan tinggi badan. Data ini disimpan dengan aman, hanya bisa dilihat anggota tim yang Anda undang, tidak pernah ditampilkan publik, dan bisa Anda hapus kapan saja.",
      },
      {
        q: "Apakah bisa dipakai tanpa internet?",
        a: "Bisa. Pengasuh tetap bisa mencatat saat sinyal lemah, dan catatan akan tersinkron otomatis begitu kembali online.",
      },
      {
        q: "Pengasuh saya kurang terbiasa dengan aplikasi. Apakah sulit?",
        a: "Tidak. Pengasuh cukup membuka tautan undangan, lalu mencatat dengan mengetuk ikon besar yang jelas. Kebanyakan pengasuh sudah lancar di hari pertama.",
      },
      {
        q: "Siapa saja yang bisa melihat catatan?",
        a: "Hanya anggota tim. Pengelola mengatur siapa yang bisa mencatat dan siapa yang hanya bisa membaca.",
      },
    ],
  },
  finalCta: {
    title: "Siap merapikan catatan perawatan keluarga?",
    lead: "Mulai gratis hari ini. Undang pengasuh dalam hitungan menit.",
    cta: "Mulai Gratis",
  },
  footer: {
    tagline: "Catatan perawatan harian yang rapi, untuk keluarga yang saling menjaga.",
    product: "Produk",
    company: "Perusahaan",
    legal: "Legal",
    privacy: "Kebijakan Privasi",
    terms: "Syarat & Ketentuan",
    soon: "segera",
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
    features: "Features",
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
    eyebrow: "For families who look after each other",
    titleLead: "Clear logs, confident caregivers,",
    titleHighlight: "peace of mind.",
    lead: "Stop scrolling through hundreds of WhatsApp messages to find out when your child ate or whether Grandma took her medicine. CareLog gathers it all into one clear daily log.",
    primaryCta: "Try Now",
    secondaryCta: "See Sample Report",
    checks: ["Free to start", "No credit card", "Easy for caregivers"],
    imageAlt: "A parent at work stays connected to their child at home with CareLog",
    floatMedication: { title: "Medicine given", body: "11:30 · Mbak Sri" },
    floatMeal: { title: "3x Meal today", body: "Last at 12:10" },
  },
  trustStrip: {
    label: "Why families choose CareLog",
    items: [
      "Keeps logging without signal",
      "Photos only for your team",
      "Only the data that's needed",
      "Fully in Bahasa Indonesia",
    ],
  },
  demo: {
    eyebrow: "Try it live",
    title: "Log it in one tap",
    lead: "Tap a category below, just like a caregiver would in the app. The daily summary updates instantly.",
    gridLabel: "Quick-log categories",
    tapHint: "Tap again to undo",
    logged: "Logged",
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
  pains: {
    eyebrow: "Sound familiar?",
    title: "Still relying on a WhatsApp group?",
    lead: "A small missed update can turn into a big worry. CareLog is built to keep things clear.",
    via: "With CareLog",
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
    incidentsTitle: "Incident tracking",
    incidentsBody: "Important incidents are logged separately with the time and who recorded them, so nothing slips through.",
    incidents: { fall: "Fall", injury: "Injury", behavior: "Behaviour" },
  },
  audience: {
    eyebrow: "Who it's for",
    title: "Made for everyone who helps care",
    lead: "One shared log, with a clear role for every person on the care team.",
    items: [
      {
        title: "Working Parents",
        body: "Follow your little one's day from the office without chasing updates over chat.",
        points: ["Daily summary at a glance", "Alerts only for what matters"],
      },
      {
        title: "Nannies & Domestic Helpers",
        body: "Logging is quick and clear, with no long messages or endless photos to send.",
        points: ["One-tap logging", "Clear daily tasks"],
      },
      {
        title: "Elderly Caregivers & Family",
        body: "Medication schedules, health updates, and incidents are recorded neatly for the whole family.",
        points: ["Medication and health history", "Easy to share with doctors"],
      },
    ],
  },
  flow: {
    eyebrow: "How it works",
    title: "Four screens, everything you need",
    lead: "Simple navigation that's easy to grasp, even for first-time app users.",
    tabs: [
      { title: "Home", body: "Today's summary" },
      { title: "Care Recipient", body: "Profile & history" },
      { title: "Team", body: "Roles & invites" },
      { title: "Account", body: "Language & privacy" },
    ],
    rows: [
      {
        eyebrow: "For caregivers",
        title: "Log it in seconds",
        body: "Large, clear icons with no long typing. Made for people using an app for the first time.",
        points: ["One tap per entry", "Clear daily tasks", "Works on a weak signal"],
        imageAlt: "A caregiver logging daily activities in CareLog",
      },
      {
        eyebrow: "For family",
        title: "Know how they're doing without asking",
        body: "Open Home and see everything that happened today, and who logged it.",
        points: ["A distinct colour for each role", "Traceable history", "Alerts only for what matters"],
        imageAlt: "Family members calmly reading the daily report",
      },
    ],
  },
  steps: {
    eyebrow: "Get started",
    title: "Ready in 3 steps",
    lead: "No training, no new devices.",
    items: [
      { title: "Create a free account", body: "Sign up in minutes, no credit card needed." },
      { title: "Invite your caregiver", body: "Send an invite link. They just open it on their phone." },
      { title: "Start logging", body: "You can read your first summary today." },
    ],
    cta: "Create Free Account",
  },
  privacy: {
    eyebrow: "Privacy & data security",
    title: "Your family's data stays safe",
    lead: "The questions that always come up: what data is stored, who can see it, and what happens when the signal drops?",
    items: [
      {
        title: "Only the data that's needed",
        body: "For each care recipient we store only a profile photo, date of birth, gender, weight, and height.",
      },
      {
        title: "Safe and only for your team",
        body: "Care recipient data is stored securely, visible only to the team you invite, and never shown publicly.",
      },
      { title: "Works without signal", body: "Entries sync automatically once you're back online." },
      {
        title: `Backed up ${backupFrequency.en}`,
        body: "One bad day won't wipe out months of history.",
      },
    ],
  },
  commitments: {
    eyebrow: "Our commitments",
    title: "Why families feel at ease with CareLog",
    lead: "No hidden terms. Here's what we stand by.",
    items: [
      { title: "Transparent pricing", body: "No contracts. Cancel any time." },
      { title: "Your data is yours", body: "Export or delete all your logs whenever you want." },
      { title: "Support in Bahasa Indonesia", body: `Reach our team directly at ${supportEmail}.` },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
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
        badge: "Soon",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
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
        a: "Not at all. They just open the invite link and log by tapping large, clearly labelled icons. Most caregivers are comfortable on day one.",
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
    soon: "soon",
    rights: (year) => `© ${year} ${companyName} · Carelog.id`,
  },
  imagePlaceholder: "Image coming soon",
};

export const dictionaries: Record<Locale, Dictionary> = { id, en };
export type { Dictionary };
