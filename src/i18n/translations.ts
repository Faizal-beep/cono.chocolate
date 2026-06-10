/**
 * Translation dictionaries for Cono Chocolate.
 *
 * ADDING A LANGUAGE: copy the `en` object, translate the values, and add it to
 * `translations` below (e.g. `fr`). TypeScript enforces that every language has
 * the exact same shape as `en`, so you can't miss a key. Then add its code +
 * label to `LANGS`.
 *
 * Only human-readable copy lives here. Brand constants (the "Cono" wordmark,
 * product names, contact values/handles, place names, testimonial names) stay
 * the same across languages and remain in the components.
 */

// ---- English (source of truth for the shape) --------------------------------
const en = {
  nav: { home: 'Home', about: 'About', contact: 'Contact' },

  hero: {
    eyebrow: 'Premium Artisan Chocolate',
    titleLines: ['Authentic Bean to Bar', 'Chocolate Experience'],
    subheading: 'From Nature, For Your Happiness',
    bottomLeft: 'Elevating Taste with Artisan Excellence',
    bottomRight: 'Presented by: Cono Chocolate',
    ctaPrimary: 'Get the Product',
    ctaSecondary: 'Book a Chocolate Tour',
    scroll: 'Scroll',
  },

  who: {
    eyebrow: 'Who We Are',
    headingLines: ['Our Journey'],
    p1: 'Born in the hills of Menoreh in 2021, Cono Chocolate began with a single belief: local cacao holds extraordinary potential that has yet to be fully uncovered. We are committed to transforming it into something truly special.',
    p2: 'Working side by side with the farmers of Menoreh, we draw out the finest character of every cacao bean through a long and meticulous process — from nurturing the cacao trees, post-harvest handling, fermentation, roasting, and conching, to tempering. The result: the full flavor of the Menoreh hills, brought to life in every single bite.',
    cta: 'Lets See More',
  },

  products: {
    eyebrow: 'Our Products',
    heading: 'Our Products',
    intro:
      'Crafted through a joyful process, each piece is made\nfrom single origin Menoreh cacao and carefully finished by hand.',
    discover: 'Discover',
    items: [
      {
        name: 'Choco Bar',
        desc: 'A chocolate bar with distinctive fruity notes, crafted purely from 100% quality cacao. Ready to enjoy, whenever you like.',
      },
      {
        name: 'Choco Grain',
        desc: 'Coarsely crushed chocolate granules — practical and versatile. Enjoy them as a mix-in or your favorite topping, or brew them on their own whenever you like.',
      },
      {
        name: 'Choco Bites',
        desc: "Bite-sized chocolate that's perfect in every bite, ready to keep you company through every snack moment, anytime and anywhere.",
      },
    ],
  },

  resource: {
    eyebrow: 'Our Resource & Quality',
    headingA: 'Our Resource',
    headingB: 'Quality',
    lead: 'Every delicious bite begins on the hillside, with premium cocoa beans lovingly grown by local farmers. We let their natural flavor shine at every step, using simple, wholesome ingredients, the careful touch of our makers, and plenty of patience along the way.',
    pillars: [
      {
        title: 'Handpicked at Origin.',
        body: 'Premium beans bought directly from Menoreh farmers at a fair price.',
      },
      {
        title: 'Finest Beans Selected.',
        body: 'No shortcuts, no fillers — only what belongs in fine chocolate.',
      },
      {
        title: 'Thoughtfully Crafted.',
        body: 'Small batches, hand-tempered, watched over from bean to bar.',
      },
      {
        title: 'Quality in Every Step.',
        body: 'Controlled, hygienic process at every step for a flawless finish.',
      },
    ],
  },

  experience: {
    eyebrow: 'Brand Experience',
    heading: 'Come to Experience Crafting Chocolate Firsthand',
    quote:
      'Experience the joy of chocolate making from bean to bar. Harvest cacao directly from the farm, create your own chocolate by hand, and enjoy every bite surrounded by the peaceful landscape of the Menoreh Hills.',
    cta: 'Make Reservation',
    items: [
      { title: 'Farm Tour', body: 'Walk the grove and pick the cocoa straight from the tree.' },
      { title: 'The Making Process', body: 'A guided tour through roasting, conching and tempering.' },
      { title: 'Tasting Session', body: 'A guided flight across our single-origin chocolate.' },
      { title: 'Interactive Workshop', body: 'Mould and temper your own bar — by request.' },
      { title: 'On Menoreh Hill', body: 'Savour the finished chocolate over a hillside view.' },
    ],
  },

  customers: {
    eyebrow: 'Customer Experience',
    heading: 'Loved by Chocolate Enthusiasts',
    subtitle: 'Creating sweet moments through every bite.',
    testimonials: [
      {
        quote:
          'The cleanest, most honest chocolate I have had in Indonesia. You can taste the hills.',
        role: 'Pastry Chef, Yogyakarta',
      },
      {
        quote: 'We did the farm tour and tasting — an afternoon I keep telling everyone about.',
        role: 'Traveller',
      },
      {
        quote: 'Choco Bites never last a day in our house. Genuinely premium, beautifully made.',
        role: 'Regulars',
      },
    ],
  },

  contact: {
    thankYou: 'Thank You',
    tagline: 'Crafted from the heart of Menoreh. Thank you for tasting the hills with us.',
    getInTouch: 'Get in touch',
    getInTouchSub:
      'Stockists, tours and collaborations — we would love to hear from you.',
    scanToOrder: 'Scan to order',
    labels: {
      website: 'Website',
      instagram: 'Instagram',
      tiktok: 'TikTok',
      whatsapp: 'WhatsApp',
      email: 'Email',
      location: 'Location',
    },
    partner: 'Partner With Us Today',
    footerName: 'Cono Chocolate — Ngargoretno, Salaman, Magelang',
    footerTag: 'Premium · Chocolate · Artisan',
  },

  a11y: {
    switchLanguage: 'Switch language',
    backToTop: 'Cono Chocolate — back to top',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
}

// ---- Bahasa Indonesia --------------------------------------------------------
// Typed as `typeof en` so any missing/renamed key is a compile error.
const id: typeof en = {
  nav: { home: 'Beranda', about: 'Tentang', contact: 'Kontak' },

  hero: {
    eyebrow: 'Cokelat Artisan Premium',
    titleLines: ['Pengalaman Menikmati', 'Cokelat Bean to Bar', 'yang Sesungguhnya'],
    subheading: 'Dari Alam, Untuk Kebahagiaan Anda',
    bottomLeft: 'Mengangkat Cita Rasa dengan Keunggulan Artisan',
    bottomRight: 'Dipersembahkan oleh: Cono Chocolate',
    ctaPrimary: 'Dapatkan Produk',
    ctaSecondary: 'Pesan Tur Cokelat',
    scroll: 'Gulir',
  },

  who: {
    eyebrow: 'Tentang Kami',
    headingLines: ['Perjalanan Kami'],
    p1: 'Lahir di Pegunungan Menoreh pada tahun 2021, Cono Chocolate bermula dari satu keyakinan: kakao lokal menyimpan potensi luar biasa yang belum sepenuhnya terungkap. Kami berkomitmen mengubahnya menjadi sesuatu yang benar-benar istimewa.',
    p2: 'Bekerja berdampingan dengan para petani Menoreh, kami menggali karakter terbaik dari setiap biji kakao melalui proses panjang nan teliti — mulai dari merawat pohon kakao, penanganan pascapanen, fermentasi, penyangraian, dan conching, hingga tempering. Hasilnya: cita rasa utuh Pegunungan Menoreh, hadir dalam setiap gigitan.',
    cta: 'Lihat Selengkapnya',
  },

  products: {
    eyebrow: 'Produk Kami',
    heading: 'Produk Kami',
    intro:
      'Dibuat melalui proses yang penuh sukacita, setiap potongnya berasal dari kakao single-origin Menoreh dan diselesaikan dengan tangan secara saksama.',
    discover: 'Jelajahi',
    items: [
      {
        name: 'Choco Bar',
        desc: 'Cokelat batang dengan cita rasa buah yang khas, dibuat murni dari kakao berkualitas 100%. Siap dinikmati, kapan pun Anda mau.',
      },
      {
        name: 'Choco Grain',
        desc: 'Butiran cokelat yang dihancurkan kasar — praktis dan serbaguna. Nikmati sebagai campuran atau topping favorit Anda, atau seduh sendiri kapan pun Anda mau.',
      },
      {
        name: 'Choco Bites',
        desc: 'Cokelat seukuran gigitan yang sempurna di setiap gigitan, siap menemani setiap momen ngemil Anda, kapan pun dan di mana pun.',
      },
    ],
  },

  resource: {
    eyebrow: 'Sumber Daya & Kualitas Kami',
    headingA: 'Sumber Daya',
    headingB: 'Kualitas',
    lead: 'Setiap gigitan lezat bermula di lereng bukit, dengan biji kakao premium yang ditanam penuh kasih oleh para petani lokal. Kami membiarkan cita rasa alaminya bersinar di setiap langkah — menggunakan bahan-bahan sederhana nan murni, sentuhan cermat para perajin kami, dan kesabaran sepanjang prosesnya.',
    pillars: [
      {
        title: 'Kakao Lokal Berkualitas',
        body: 'Biji premium yang dibeli langsung dari petani Menoreh dengan harga yang adil.',
      },
      {
        title: 'Bahan Alami',
        body: 'Tanpa jalan pintas, tanpa bahan pengisi — hanya yang layak ada dalam cokelat berkualitas.',
      },
      {
        title: 'Produksi Artisan',
        body: 'Dalam jumlah kecil, di-temper dengan tangan, dijaga dari biji hingga batang.',
      },
      {
        title: 'Kualitas & Higienitas',
        body: 'Proses terkontrol dan higienis di setiap langkah demi hasil yang sempurna.',
      },
    ],
  },

  experience: {
    eyebrow: 'Pengalaman Brand',
    heading: 'Rasakan Langsung Pengalaman Membuat Cokelat',
    quote:
      '“Mencicipi cokelat kami adalah satu hal — membuatnya langsung di bukit tempatnya tumbuh adalah hal yang berbeda.”',
    cta: 'Buat Reservasi',
    items: [
      { title: 'Tur Kebun', body: 'Menyusuri kebun dan memetik kakao langsung dari pohonnya.' },
      { title: 'Proses Pembuatan', body: 'Tur berpemandu melalui penyangraian, conching, dan tempering.' },
      { title: 'Sesi Mencicipi', body: 'Cicipi rangkaian cokelat single-origin kami bersama pemandu.' },
      { title: 'Workshop Interaktif', body: 'Cetak dan temper cokelat batang Anda sendiri — sesuai permintaan.' },
      { title: 'Di Bukit Menoreh', body: 'Nikmati cokelat dengan pemandangan perbukitan.' },
    ],
  },

  customers: {
    eyebrow: 'Pengalaman Pelanggan',
    heading: 'Dicintai Para Pecinta Cokelat',
    subtitle: 'Menciptakan momen manis dalam setiap gigitan.',
    testimonials: [
      {
        quote:
          'Cokelat paling bersih dan paling jujur yang pernah saya cicipi di Indonesia. Rasa pegunungannya benar-benar terasa.',
        role: 'Pastry Chef, Yogyakarta',
      },
      {
        quote: 'Kami mengikuti tur kebun dan sesi mencicipi — sore yang terus saya ceritakan ke semua orang.',
        role: 'Wisatawan',
      },
      {
        quote: 'Choco Bites tidak pernah bertahan sehari di rumah kami. Benar-benar premium dan dibuat dengan indah.',
        role: 'Pelanggan Tetap',
      },
    ],
  },

  contact: {
    thankYou: 'Terima Kasih',
    tagline: 'Diciptakan dari jantung Menoreh. Terima kasih telah mencicipi pegunungan bersama kami.',
    getInTouch: 'Hubungi Kami',
    getInTouchSub:
      'Penjualan, tur, dan kolaborasi — kami senang mendengar kabar dari Anda.',
    scanToOrder: 'Pindai untuk memesan',
    labels: {
      website: 'Situs Web',
      instagram: 'Instagram',
      tiktok: 'TikTok',
      whatsapp: 'WhatsApp',
      email: 'Email',
      location: 'Lokasi',
    },
    partner: 'Jadi Mitra Kami Hari Ini',
    footerName: 'Cono Chocolate — Ngargoretno, Salaman, Magelang',
    footerTag: 'Premium · Cokelat · Artisan',
  },

  a11y: {
    switchLanguage: 'Ganti bahasa',
    backToTop: 'Cono Chocolate — kembali ke atas',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
  },
}

export const translations = { en, id }

export type Lang = keyof typeof translations
export type Translation = typeof en

/** Languages shown in the switcher. Add new entries here when expanding. */
export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'id', label: 'ID' },
]
