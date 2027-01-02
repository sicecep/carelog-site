import { PLACEHOLDERS } from "@/config/placeholders";
import { DATA_POLICY, OPERATOR } from "@/config/site";
import type { Locale } from "./dictionary";

/**
 * DRAFT legal copy written in plain language. It must be reviewed by a legal
 * advisor (incl. UU No. 27/2022 on Personal Data Protection) before launch.
 */

/** A paragraph, or a bulleted list. */
export type LegalBlock = string | { list: string[] };

export interface LegalSection {
  id: string;
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDoc {
  title: string;
  metaDescription: string;
  updated: string;
  intro: string;
  summaryTitle: string;
  summary: string[];
  tocTitle: string;
  sections: LegalSection[];
}

export type LegalDocKey = "privacy" | "terms";

export interface LegalUi {
  backHome: string;
  draftNotice: string;
}

const { legalEffectiveDate } = PLACEHOLDERS;
const { name: operatorName, supportEmail } = OPERATOR;
const { backupFrequency, deletionPeriodDays } = DATA_POLICY;

const RECIPIENT_DATA_ID = "foto profil, tanggal lahir, jenis kelamin, berat badan, dan tinggi badan";
const RECIPIENT_DATA_EN = "profile photo, date of birth, gender, weight, and height";

export const legalUi: Record<Locale, LegalUi> = {
  id: {
    backHome: "Kembali ke beranda",
    draftNotice: "Draf: dokumen ini masih ditinjau dan bisa berubah sebelum CareLog resmi diluncurkan.",
  },
  en: {
    backHome: "Back to home",
    draftNotice: "Draft: this document is still under review and may change before CareLog officially launches.",
  },
};

export const legalDocs: Record<LegalDocKey, Record<Locale, LegalDoc>> = {
  privacy: {
    id: {
      title: "Kebijakan Privasi",
      metaDescription: "Data apa yang disimpan CareLog, untuk apa, siapa yang bisa melihatnya, dan hak Anda atas data tersebut.",
      updated: `Berlaku sejak ${legalEffectiveDate.id}`,
      intro:
        "Kami tahu data anak dan orang tua Anda sangat pribadi. Halaman ini menjelaskan dengan bahasa sederhana data apa yang kami simpan, untuk apa, dan bagaimana kami menjaganya.",
      summaryTitle: "Singkatnya",
      summary: [
        `Dari terawat, kami hanya menyimpan ${RECIPIENT_DATA_ID}.`,
        "Catatan perawatan hanya bisa dilihat oleh tim yang Anda undang.",
        "Kami tidak menjual data Anda dan tidak menampilkannya secara publik.",
        "Anda bisa melihat, mengubah, mengunduh, atau menghapus data kapan saja.",
      ],
      tocTitle: "Isi halaman",
      sections: [
        {
          id: "data-yang-disimpan",
          title: "Data apa yang kami simpan",
          blocks: [
            "Kami hanya menyimpan data yang benar-benar dibutuhkan agar CareLog bisa berjalan:",
            {
              list: [
                "Data akun: nama dan kontak (email atau nomor HP) untuk masuk ke aplikasi.",
                `Data terawat (anak atau lansia yang dirawat): hanya ${RECIPIENT_DATA_ID}.`,
                "Catatan perawatan: isi catatan, kategori (misalnya makan atau obat), jam, dan siapa yang mencatat.",
                "Data tim: siapa saja yang Anda undang dan perannya (Pengelola, Pengasuh, atau Keluarga).",
                "Data teknis seperlunya, misalnya jenis perangkat, agar aplikasi aman dan bisa diperbaiki jika ada masalah.",
              ],
            },
            "Kami tidak meminta foto lain dari terawat selain foto profil.",
            "Di situs carelog.id, kami memakai statistik kunjungan tanpa cookie (Vercel Web Analytics) untuk tahu halaman mana yang dibaca. Datanya hanya berupa angka gabungan dan tidak bisa dipakai untuk mengenali Anda.",
          ],
        },
        {
          id: "untuk-apa",
          title: "Untuk apa data dipakai",
          blocks: [
            {
              list: [
                "Menampilkan catatan dan ringkasan harian kepada tim Anda.",
                "Menyinkronkan catatan antar-perangkat, termasuk saat kembali online.",
                "Mengirim notifikasi penting yang Anda aktifkan.",
                "Membantu Anda saat menghubungi tim dukungan kami.",
                "Menjaga keamanan akun dan memperbaiki gangguan.",
              ],
            },
            "Kami tidak memakai data terawat untuk iklan.",
          ],
        },
        {
          id: "siapa-yang-bisa-melihat",
          title: "Siapa yang bisa melihat data",
          blocks: [
            {
              list: [
                "Tim Anda: hanya orang yang diundang oleh Pengelola. Pengelola menentukan siapa yang bisa mencatat dan siapa yang hanya bisa membaca.",
                "Penyedia layanan kami: misalnya penyedia server, yang hanya boleh memproses data untuk menjalankan CareLog dan terikat perjanjian kerahasiaan.",
                "Pihak berwenang: hanya jika diwajibkan oleh hukum yang berlaku di Indonesia.",
              ],
            },
            "Selain itu, data Anda tidak dibagikan kepada siapa pun.",
          ],
        },
        {
          id: "keamanan",
          title: "Bagaimana kami menjaga data",
          blocks: [
            {
              list: [
                "Data dikirim dan disimpan dengan aman.",
                `Data dicadangkan ${backupFrequency.id} agar riwayat tidak hilang.`,
                "Hanya anggota tim kami yang berwenang yang bisa mengakses sistem, dan hanya jika diperlukan.",
              ],
            },
            "Jika terjadi kebocoran data yang berdampak pada Anda, kami akan memberi tahu Anda sesuai ketentuan hukum.",
          ],
        },
        {
          id: "data-anak-dan-lansia",
          title: "Data anak dan lansia",
          blocks: [
            "Terawat biasanya adalah anak atau lansia yang tidak membuat akun sendiri. Karena itu:",
            {
              list: [
                "Hanya orang tua, wali, atau anggota keluarga yang berhak yang boleh menambahkan data terawat.",
                "Untuk lansia, sebaiknya minta persetujuan yang bersangkutan atau keluarga lebih dulu.",
                "Pengelola bertanggung jawab memastikan data terawat dimasukkan dengan izin yang sah.",
              ],
            },
          ],
        },
        {
          id: "berapa-lama",
          title: "Berapa lama data disimpan",
          blocks: [
            "Data disimpan selama akun Anda aktif.",
            `Jika Anda menghapus akun atau data terawat, data akan dihapus permanen dalam ${deletionPeriodDays} hari, kecuali hukum mewajibkan kami menyimpannya lebih lama.`,
          ],
        },
        {
          id: "hak-anda",
          title: "Hak Anda",
          blocks: [
            "Sesuai Undang-Undang Pelindungan Data Pribadi, Anda berhak untuk:",
            {
              list: [
                "Melihat data apa saja yang kami simpan tentang Anda.",
                "Memperbaiki data yang salah.",
                "Mengunduh salinan data Anda.",
                "Menghapus data atau seluruh akun Anda.",
                "Menarik persetujuan kapan saja.",
              ],
            },
            `Sebagian besar bisa Anda lakukan langsung di menu Akun. Untuk hal lain, hubungi kami di ${supportEmail}.`,
          ],
        },
        {
          id: "perubahan",
          title: "Jika kebijakan ini berubah",
          blocks: [
            "Kami akan memberi tahu Anda lewat aplikasi atau email sebelum perubahan penting berlaku. Tanggal berlaku terbaru selalu tertulis di bagian atas halaman ini.",
          ],
        },
        {
          id: "kontak",
          title: "Hubungi kami",
          blocks: [`Ada pertanyaan soal privasi? Kirim email ke ${supportEmail}. CareLog dikelola oleh ${operatorName}.`],
        },
      ],
    },
    en: {
      title: "Privacy Policy",
      metaDescription: "What data CareLog stores, why, who can see it, and your rights over it.",
      updated: `Effective from ${legalEffectiveDate.en}`,
      intro:
        "We know your child's and parent's data is deeply personal. This page explains, in plain language, what we store, why, and how we protect it.",
      summaryTitle: "In short",
      summary: [
        `For each care recipient, we store only their ${RECIPIENT_DATA_EN}.`,
        "Care logs are visible only to the team you invite.",
        "We don't sell your data and never show it publicly.",
        "You can view, edit, download, or delete your data at any time.",
      ],
      tocTitle: "On this page",
      sections: [
        {
          id: "data-yang-disimpan",
          title: "What data we store",
          blocks: [
            "We only store what CareLog genuinely needs to work:",
            {
              list: [
                "Account data: your name and contact (email or phone number) so you can sign in.",
                `Care recipient data (the child or elder being cared for): only their ${RECIPIENT_DATA_EN}.`,
                "Care logs: the entry, its category (e.g. meal or medicine), the time, and who logged it.",
                "Team data: who you invited and their role (Manager, Caregiver, or Family).",
                "Minimal technical data, such as device type, to keep the app secure and fix problems.",
              ],
            },
            "We don't ask for any photos of the care recipient other than a profile photo.",
            "On the carelog.id website, we use cookie-free visit statistics (Vercel Web Analytics) to see which pages are read. It only produces combined numbers and can't be used to identify you.",
          ],
        },
        {
          id: "untuk-apa",
          title: "How we use it",
          blocks: [
            {
              list: [
                "Showing logs and the daily summary to your team.",
                "Syncing logs across devices, including when you're back online.",
                "Sending the important notifications you turn on.",
                "Helping you when you contact our support team.",
                "Keeping accounts secure and fixing issues.",
              ],
            },
            "We never use care recipient data for advertising.",
          ],
        },
        {
          id: "siapa-yang-bisa-melihat",
          title: "Who can see it",
          blocks: [
            {
              list: [
                "Your team: only people invited by the Manager. The Manager decides who can log and who can only read.",
                "Our service providers: for example, our hosting provider, who may only process data to run CareLog and are bound by confidentiality.",
                "Authorities: only when required by Indonesian law.",
              ],
            },
            "Beyond that, your data is not shared with anyone.",
          ],
        },
        {
          id: "keamanan",
          title: "How we keep it safe",
          blocks: [
            {
              list: [
                "Data is sent and stored securely.",
                `Data is backed up ${backupFrequency.en} so your history isn't lost.`,
                "Only authorised members of our team can access our systems, and only when needed.",
              ],
            },
            "If a data breach affects you, we will notify you as required by law.",
          ],
        },
        {
          id: "data-anak-dan-lansia",
          title: "Children's and elders' data",
          blocks: [
            "Care recipients are usually children or elders who don't have their own account. So:",
            {
              list: [
                "Only a parent, guardian, or entitled family member may add a care recipient's data.",
                "For elders, ask for their or their family's consent first.",
                "The Manager is responsible for making sure care recipient data is added with proper permission.",
              ],
            },
          ],
        },
        {
          id: "berapa-lama",
          title: "How long we keep it",
          blocks: [
            "Data is kept while your account is active.",
            `If you delete your account or a care recipient, the data is permanently erased within ${deletionPeriodDays} days, unless the law requires us to keep it longer.`,
          ],
        },
        {
          id: "hak-anda",
          title: "Your rights",
          blocks: [
            "Under Indonesia's Personal Data Protection Law, you have the right to:",
            {
              list: [
                "See what data we hold about you.",
                "Correct data that's wrong.",
                "Download a copy of your data.",
                "Delete your data or your whole account.",
                "Withdraw your consent at any time.",
              ],
            },
            `You can do most of this directly in the Account menu. For anything else, contact us at ${supportEmail}.`,
          ],
        },
        {
          id: "perubahan",
          title: "If this policy changes",
          blocks: [
            "We'll let you know in the app or by email before any important change takes effect. The latest effective date is always shown at the top of this page.",
          ],
        },
        {
          id: "kontak",
          title: "Contact us",
          blocks: [`Questions about privacy? Email us at ${supportEmail}. CareLog is operated by ${operatorName}.`],
        },
      ],
    },
  },
  terms: {
    id: {
      title: "Syarat & Ketentuan",
      metaDescription: "Aturan sederhana saat memakai CareLog: akun, peran tim, penggunaan yang wajar, dan batasan layanan.",
      updated: `Berlaku sejak ${legalEffectiveDate.id}`,
      intro:
        "Dengan memakai CareLog, Anda setuju dengan aturan di bawah ini. Kami menulisnya sesingkat dan sejelas mungkin.",
      summaryTitle: "Singkatnya",
      summary: [
        "CareLog adalah alat pencatatan, bukan pengganti dokter atau layanan darurat.",
        "Pengelola bertanggung jawab atas siapa yang diundang dan data terawat yang dimasukkan.",
        "Catatan Anda tetap milik Anda, dan bisa diunduh atau dihapus kapan saja.",
        "Tidak ada kontrak. Anda bisa berhenti kapan saja.",
      ],
      tocTitle: "Isi halaman",
      sections: [
        {
          id: "tentang",
          title: "Tentang CareLog",
          blocks: [
            `CareLog adalah aplikasi untuk mencatat perawatan harian anak atau lansia bersama pengasuh dan keluarga. CareLog dikelola oleh ${operatorName}.`,
          ],
        },
        {
          id: "akun",
          title: "Akun Anda",
          blocks: [
            {
              list: [
                "Pengelola harus berusia minimal 18 tahun.",
                "Isi data akun dengan benar dan jaga kerahasiaan kata sandi atau kode masuk Anda.",
                "Beri tahu kami segera jika Anda curiga akun Anda dipakai orang lain.",
              ],
            },
          ],
        },
        {
          id: "peran-tim",
          title: "Peran dalam tim",
          blocks: [
            {
              list: [
                "Pengelola: membuat profil terawat, mengundang anggota tim, dan mengatur hak akses.",
                "Pengasuh: mencatat kegiatan perawatan sehari-hari.",
                "Keluarga: membaca catatan, dan bisa mencatat jika diizinkan Pengelola.",
              ],
            },
            "Pengelola bertanggung jawab memastikan data terawat dimasukkan dengan izin yang sah dan hanya mengundang orang yang dipercaya.",
          ],
        },
        {
          id: "bukan-saran-medis",
          title: "Bukan pengganti dokter",
          blocks: [
            "CareLog membantu mencatat, tetapi tidak memberi saran medis dan tidak memantau kondisi terawat secara otomatis.",
            {
              list: [
                "Untuk masalah kesehatan, selalu tanyakan ke dokter atau tenaga kesehatan.",
                "Dalam keadaan darurat, segera hubungi 112 atau 119.",
              ],
            },
          ],
        },
        {
          id: "penggunaan-wajar",
          title: "Penggunaan yang wajar",
          blocks: [
            "Saat memakai CareLog, Anda tidak boleh:",
            {
              list: [
                "Memasukkan data orang lain tanpa izin.",
                "Menulis catatan yang menghina, mengancam, atau melanggar hukum.",
                "Mencoba merusak, membobol, atau menyalahgunakan aplikasi.",
              ],
            },
          ],
        },
        {
          id: "isi-catatan",
          title: "Isi catatan",
          blocks: [
            "Catatan dibuat oleh anggota tim Anda, jadi kami tidak memeriksa kebenarannya. Catatan tetap milik Anda. Anda mengizinkan kami menyimpan dan memprosesnya hanya untuk menjalankan CareLog, sesuai Kebijakan Privasi.",
          ],
        },
        {
          id: "harga",
          title: "Harga dan pembayaran",
          blocks: [
            {
              list: [
                "Paket Gratis bisa dipakai tanpa biaya.",
                "Jika paket berbayar tersedia, harganya akan tertulis jelas sebelum Anda membayar.",
                "Tidak ada kontrak. Anda bisa berhenti berlangganan kapan saja.",
              ],
            },
          ],
        },
        {
          id: "ketersediaan",
          title: "Ketersediaan layanan",
          blocks: [
            "Kami berusaha agar CareLog selalu bisa dipakai, tetapi sesekali bisa ada gangguan atau perawatan sistem. Catatan yang dibuat saat offline akan tersinkron begitu kembali online.",
          ],
        },
        {
          id: "berhenti",
          title: "Berhenti memakai CareLog",
          blocks: [
            {
              list: [
                "Anda bisa menghapus akun kapan saja dari menu Akun.",
                "Kami bisa menangguhkan akun yang melanggar aturan ini, dan akan memberi tahu alasannya bila memungkinkan.",
              ],
            },
          ],
        },
        {
          id: "tanggung-jawab",
          title: "Batas tanggung jawab",
          blocks: [
            "Sejauh diizinkan hukum, kami tidak bertanggung jawab atas keputusan perawatan yang diambil berdasarkan catatan di CareLog, atau atas kerugian akibat data yang dimasukkan secara keliru oleh pengguna.",
          ],
        },
        {
          id: "hukum",
          title: "Hukum yang berlaku",
          blocks: ["Syarat ini tunduk pada hukum Republik Indonesia."],
        },
        {
          id: "perubahan",
          title: "Perubahan syarat",
          blocks: [
            "Jika syarat ini berubah, kami akan memberi tahu Anda lewat aplikasi atau email sebelum perubahan berlaku. Jika Anda tetap memakai CareLog setelahnya, berarti Anda menyetujui syarat yang baru.",
          ],
        },
        {
          id: "kontak",
          title: "Hubungi kami",
          blocks: [`Ada pertanyaan? Kirim email ke ${supportEmail}.`],
        },
      ],
    },
    en: {
      title: "Terms of Service",
      metaDescription: "Simple rules for using CareLog: accounts, team roles, fair use, and service limits.",
      updated: `Effective from ${legalEffectiveDate.en}`,
      intro: "By using CareLog, you agree to the rules below. We've kept them as short and clear as possible.",
      summaryTitle: "In short",
      summary: [
        "CareLog is a logging tool, not a substitute for a doctor or emergency services.",
        "The Manager is responsible for who is invited and the care recipient data entered.",
        "Your logs stay yours, and you can download or delete them at any time.",
        "No contracts. You can stop any time.",
      ],
      tocTitle: "On this page",
      sections: [
        {
          id: "tentang",
          title: "About CareLog",
          blocks: [
            `CareLog is an app for logging the daily care of a child or elder together with caregivers and family. CareLog is operated by ${operatorName}.`,
          ],
        },
        {
          id: "akun",
          title: "Your account",
          blocks: [
            {
              list: [
                "Managers must be at least 18 years old.",
                "Keep your account details accurate and your password or sign-in code private.",
                "Tell us right away if you think someone else is using your account.",
              ],
            },
          ],
        },
        {
          id: "peran-tim",
          title: "Team roles",
          blocks: [
            {
              list: [
                "Manager: creates the care recipient profile, invites team members, and sets access.",
                "Caregiver: logs day-to-day care.",
                "Family: reads logs, and can log if the Manager allows it.",
              ],
            },
            "The Manager is responsible for adding care recipient data with proper permission and inviting only people they trust.",
          ],
        },
        {
          id: "bukan-saran-medis",
          title: "Not a substitute for a doctor",
          blocks: [
            "CareLog helps you keep records, but it doesn't give medical advice or automatically monitor the care recipient's condition.",
            {
              list: [
                "For health concerns, always ask a doctor or health professional.",
                "In an emergency, call 112 or 119 immediately.",
              ],
            },
          ],
        },
        {
          id: "penggunaan-wajar",
          title: "Fair use",
          blocks: [
            "When using CareLog, you must not:",
            {
              list: [
                "Enter someone else's data without permission.",
                "Write logs that are abusive, threatening, or unlawful.",
                "Try to break into, damage, or misuse the app.",
              ],
            },
          ],
        },
        {
          id: "isi-catatan",
          title: "Your logs",
          blocks: [
            "Logs are written by your team members, so we don't check whether they're accurate. Your logs remain yours. You allow us to store and process them only to run CareLog, as described in the Privacy Policy.",
          ],
        },
        {
          id: "harga",
          title: "Pricing and payment",
          blocks: [
            {
              list: [
                "The Free plan costs nothing to use.",
                "If paid plans become available, prices will be shown clearly before you pay.",
                "No contracts. You can cancel your subscription any time.",
              ],
            },
          ],
        },
        {
          id: "ketersediaan",
          title: "Service availability",
          blocks: [
            "We work to keep CareLog available, but there may occasionally be outages or maintenance. Entries made offline sync once you're back online.",
          ],
        },
        {
          id: "berhenti",
          title: "Stopping CareLog",
          blocks: [
            {
              list: [
                "You can delete your account any time from the Account menu.",
                "We may suspend accounts that break these rules, and will explain why where possible.",
              ],
            },
          ],
        },
        {
          id: "tanggung-jawab",
          title: "Limits of liability",
          blocks: [
            "As far as the law allows, we are not responsible for care decisions made based on logs in CareLog, or for losses caused by data entered incorrectly by users.",
          ],
        },
        {
          id: "hukum",
          title: "Governing law",
          blocks: ["These terms are governed by the laws of the Republic of Indonesia."],
        },
        {
          id: "perubahan",
          title: "Changes to these terms",
          blocks: [
            "If these terms change, we'll tell you in the app or by email before the change takes effect. If you keep using CareLog afterwards, you agree to the new terms.",
          ],
        },
        {
          id: "kontak",
          title: "Contact us",
          blocks: [`Questions? Email us at ${supportEmail}.`],
        },
      ],
    },
  },
};
