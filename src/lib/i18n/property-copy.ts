import type { Property, RoomSpec } from "@/types/property";
import type { Locale } from "./config";

interface LocalizedPropertyCopy {
  name: string;
  tagline: string;
  summary: string;
  district: string;
  highlights: string[];
  rules: string[];
}

interface LocalizedRoomCopy {
  name: string;
  description: string;
  facilities: string[];
}

const PROPERTY_COPY: Record<string, Record<Locale, LocalizedPropertyCopy>> = {
  "prop-kost-harmoni-mezzanine": {
    id: {
      name: "Kontrakan Mezzanine — Kost Harmoni",
      tagline:
        "Rumah kontrakan kembar berkonsep mezzanine dengan roster terakota dan halaman luas di Sukolilo.",
      summary:
        "Berlokasi di Kav 8 No 1 / 59A, Sukolilo, Surabaya Timur. Dua unit rumah kontrakan bergaya industrial rapi dengan ruang tamu plafon tinggi 4,9 meter, tangga besi menuju area tidur mezzanine, ventilasi roster terakota, dapur bawah tangga, kamar mandi dalam, halaman belakang untuk mencuci, serta pekarangan depan berpaving untuk parkir motor dan mobil kompak.",
      district: "Sukolilo, Surabaya Timur",
      highlights: [
        "Ruang tamu plafon tinggi 4,9 m dengan skylight dan tangga besi putih",
        "Ventilasi roster terakota dan dinding acian industrial yang sejuk",
        "Halaman depan berpaving dengan pagar lipat dan parkir mobil kompak",
        "Area tidur mezzanine dengan wastafel pribadi, kamar mandi dalam, dan halaman cuci belakang",
      ],
      rules: [
        "Akses 24 jam dengan kunci pagar dan pintu masing-masing unit",
        "Parkir motor dan mobil kompak ditata rapi di halaman depan berpaving",
        "Penghuni menjaga kebersihan dapur, kamar mandi dalam, dan area cuci belakang",
        "Pembayaran sewa bulanan atau tahunan; tamu menginap wajib melapor kepada pengelola",
      ],
    },
    en: {
      name: "Kontrakan Mezzanine — Kost Harmoni",
      tagline:
        "Twin-unit mezzanine rented home with terracotta breeze blocks and a gated courtyard in Sukolilo.",
      summary:
        "Located at Kav 8 No 1 / 59A in Sukolilo, East Surabaya. Two industrial-minimalist units featuring a 4.9 m double-height living room with roof skylight, steel stairs up to a raised sleeping mezzanine, terracotta ventilation blocks, an under-stair kitchen, an en-suite bathroom, a private rear laundry yard, and a gated paved courtyard for motorbikes and compact cars.",
      district: "Sukolilo, East Surabaya",
      highlights: [
        "4.9 m double-height living room with roof skylight and steel mezzanine stairs",
        "Terracotta breeze-block ventilation and cool raw-plaster walls",
        "Gated paved courtyard with canopy porch and space for compact cars",
        "Mezzanine sleeping loft with private sink, en-suite bathroom, and rear laundry yard",
      ],
      rules: [
        "24-hour entry with dedicated gate and front-door keys for each unit",
        "Motorbikes and compact cars park neatly in the paved front courtyard",
        "Residents maintain cleanliness across the kitchen, bathroom, and rear laundry yard",
        "Monthly or annual rent terms; overnight guests must be registered with the caretaker",
      ],
    },
  },

  "prop-achmad-raihan-ac": {
    id: {
      name: "Kost Achmad Raihan — Tipe AC",
      tagline:
        "Kamar kost putri Tipe AC di lantai 2 Kost Achmad Raihan dengan dapur keramik marun, balkon depan, dan kamar mandi dalam di Wonokromo.",
      summary:
        "Menempati lantai 2 bangunan dua lantai Kost Achmad Raihan di Wonokromo, Surabaya Selatan (satu gedung dengan Tipe Non-AC di lantai 1). Dilengkapi akses pagar besi hijau dan kanopi parkir motor bersama, ruang makan & dapur bawah tangga lantai 1, tangga besi tempa berteralis pengaman & CCTV, balkon depan, dapur bersama lantai 2 dengan dua kompor gas, serta tiga kamar ber-AC berlantai keramik marun dengan meteran listrik mandiri dan kamar mandi dalam.",
      district: "Wonokromo, Surabaya Selatan",
      highlights: [
        "Lantai 2 (Tipe AC) · AC split, kipas angin plafon, dan meteran listrik mandiri",
        "Satu gedung 2 lantai dengan Tipe Non-AC (Lantai 1) · tangga berteralis & CCTV",
        "Dapur bersama lantai 2 (2 kompor gas), balkon depan, dan ruang makan lantai 1",
        "Lantai keramik marun, lemari kayu tanam, serta kamar mandi dalam",
      ],
      rules: [
        "Khusus penghuni putri di area lantai 2; tamu pria tidak diperkenankan masuk ke area kamar",
        "Menjaga kebersihan dapur bersama lantai 2, ruang makan lantai 1, dan kompor",
        "Sepeda motor diparkir rapi di dalam pagar berkanopi",
        "Pembayaran sewa bulanan dilakukan pada awal periode sewa",
      ],
    },
    en: {
      name: "Kost Achmad Raihan — AC Wing (2F)",
      tagline:
        "Second-floor women's AC rooms at Kost Achmad Raihan with maroon-tiled 2F shared kitchen, balcony, and en-suite bathrooms in Wonokromo.",
      summary:
        "Occupies the 2nd floor of the two-story Kost Achmad Raihan residence in Wonokromo, South Surabaya (sharing the same house with the Non-AC wing on the 1st floor). Includes shared gated motorbike parking under the curved canopy, ground-floor dining hall and under-stair kitchen, wrought-iron stairwell with security grille and CCTV, a front 2F balcony, a maroon-tiled 2F shared kitchen with dual gas stoves, and three air-conditioned en-suite rooms with individual electric sub-meters.",
      district: "Wonokromo, South Surabaya",
      highlights: [
        "2nd Floor (AC Type) · Split AC, ceiling fan, and individual electric sub-meter",
        "Same 2-story house as Non-AC (1st Floor) · gated stairwell with CCTV",
        "2F maroon-tiled shared kitchen (2 gas stoves), front balcony & 1F dining hall",
        "Maroon tile flooring, built-in wood wardrobe, and private en-suite bathroom",
      ],
      rules: [
        "Women residents only on the 2nd floor; male visitors are not permitted inside rooms",
        "Keep the 2F shared kitchen, gas stoves, and 1F dining table clean after use",
        "Park motorbikes neatly inside the covered courtyard gate",
        "Monthly rent is due at the start of each rental period",
      ],
    },
  },

  "prop-achmad-raihan-non-ac": {
    id: {
      name: "Kost Achmad Raihan — Tipe Non-AC",
      tagline:
        "Kamar kost putra Tipe Non-AC di lantai 1 Kost Achmad Raihan dengan ruang makan bersama, dapur bawah tangga, dan parkir berkanopi di Wonokromo.",
      summary:
        "Menempati lantai 1 bangunan dua lantai Kost Achmad Raihan di Wonokromo, Surabaya Selatan (satu gedung dengan Tipe AC di lantai 2). Tersedia halaman parkir motor berkanopi di balik pagar besi hijau, ruang makan bersama lantai 1, dapur keramik bawah tangga lengkap dengan kompor 2 tungku dan bak cuci, kamar mandi bersama dan area cuci belakang, meteran listrik per kamar, serta tiga kamar berperabot lengkap dengan jendela nako berteralis dan kipas angin.",
      district: "Wonokromo, Surabaya Selatan",
      highlights: [
        "Lantai 1 (Tipe Non-AC) · spring bed, lemari cermin, meja belajar, dan kipas angin",
        "Satu gedung 2 lantai dengan Tipe AC (Lantai 2) · pagar hijau & kanopi lengkung",
        "Ruang makan bersama, dapur bawah tangga lengkap dengan kompor, dan area cuci",
        "Jendela nako berteralis dengan ventilasi kasa serta meteran listrik per kamar",
      ],
      rules: [
        "Parkir sepeda motor rapi di area berkanopi (maksimal 1 motor per kamar)",
        "Menjaga kebersihan dapur bawah tangga, meja makan, kamar mandi, dan area cuci",
        "Pemakaian listrik dihitung terpisah sesuai meteran sub-kWh masing-masing kamar",
        "Menjaga ketenangan lingkungan kost dan menghormati area Tipe AC di lantai 2",
      ],
    },
    en: {
      name: "Kost Achmad Raihan — Non-AC Wing (1F)",
      tagline:
        "First-floor men's Non-AC rooms at Kost Achmad Raihan with shared dining, under-stair kitchen, and covered parking in Wonokromo.",
      summary:
        "Occupies the 1st floor of the two-story Kost Achmad Raihan residence in Wonokromo, South Surabaya (sharing the exact same house with the AC wing on the 2nd floor). Features covered motorbike parking behind the full forest-green steel gate, a ground-floor dining hall, an under-stair tiled kitchen with two-burner stove and sink, shared 1F bathroom and rear laundry area, individual electric sub-meters, and three furnished rooms with grilled louver windows and wall fans.",
      district: "Wonokromo, South Surabaya",
      highlights: [
        "1st Floor (Non-AC Type) · Spring bed, mirrored wardrobe, study desk & wall fan",
        "Same 2-story house as AC Type (2nd Floor) · gated parking & curved canopy",
        "Shared dining hall, under-stair kitchen with gas stove & rear laundry area",
        "Grilled louver windows with mesh vents and individual room sub-meters",
      ],
      rules: [
        "Park motorbikes neatly under the front canopy (max 1 bike per room)",
        "Keep the under-stair kitchen, dining table, 1F bathroom, and laundry area clean",
        "Electricity is billed separately per room via individual sub-kWh meters",
        "Observe quiet hours and respect the 2nd-floor AC wing privacy",
      ],
    },
  },
};

const ROOM_COPY: Record<string, Record<Locale, LocalizedRoomCopy>> = {
  // ---- Kontrakan Mezzanine — Kost Harmoni ----
  "km-courtyard": {
    id: {
      name: "Halaman Depan, Pagar Putih & Teras Kanopi",
      description:
        "Halaman depan berpaving beton dengan dua jalur rumput hijau, taman pot di bagian tengah, dua pagar besi lipat putih, serta teras teduh berkanopi besi hitam di depan kedua unit.",
      facilities: [
        "Pagar Besi Lipat Putih",
        "Kanopi Besi Hitam",
        "Parkir Motor & Mobil Kompak",
        "Taman & Jalur Rumput",
      ],
    },
    en: {
      name: "Front Courtyard, White Gates & Canopy Porch",
      description:
        "Paved concrete courtyard with twin turf strips, potted greenery, exposed red-brick center pier, two white folding steel gates, and a shaded black-steel veranda canopy.",
      facilities: [
        "White Folding Gates",
        "Black Steel Canopy",
        "Motorbike & Compact Car Parking",
        "Garden & Turf Strips",
      ],
    },
  },
  "km-a-living": {
    id: {
      name: "Unit A — Ruang Tamu Plafon Tinggi & Tangga",
      description:
        "Ruang tamu berplafon 4,9 meter dengan skylight atap dan dinding acian industrial. Dilengkapi jendela roster terakota, pintu kayu mahoni berbingkai hitam, sofa futon di bawah tangga besi putih, dan set meja kursi bistro.",
      facilities: [
        "Plafon Tinggi 4,9 m",
        "Tangga Besi Putih",
        "Jendela Roster Terakota",
        "Sofa Futon & Set Bistro",
      ],
    },
    en: {
      name: "Unit A — Double-Height Living Room & Stairs",
      description:
        "4.9 m high-ceiling living area with a roof skylight and raw-plaster walls. Includes terracotta breeze-block vents, a mahogany timber entry door, a futon sofa tucked beneath the white steel stairs, and a black bistro set.",
      facilities: [
        "4.9 m Double-Height Ceiling",
        "White Steel Stairs",
        "Terracotta Breeze Blocks",
        "Futon Sofa & Bistro Set",
      ],
    },
  },
  "km-a-kitchen": {
    id: {
      name: "Unit A — Dapur & Area Makan",
      description:
        "Dapur kompak di bawah lantai mezzanine lengkap dengan bak cuci piring baja tahan karat, meja kompor bertirai, rak dinding putih, meja makan anyaman, roster ventilasi, serta pintu akses ke halaman cuci belakang.",
      facilities: [
        "Bak Cuci Piring Stainless",
        "Meja Kompor & Tirai Kolong",
        "Rak Dinding Putih",
        "Pintu Akses Belakang",
      ],
    },
    en: {
      name: "Unit A — Kitchen & Dining Corner",
      description:
        "Compact kitchen under the mezzanine fitted with a stainless-steel sink, stove counter with under-counter curtain, white wall shelves, woven dining table, rear breeze-block ventilation, and direct door to the back yard.",
      facilities: [
        "Stainless Sink & Faucet",
        "Stove Counter & Curtain",
        "White Wall Shelf",
        "Rear Yard Door",
      ],
    },
  },
  "km-a-alcove": {
    id: {
      name: "Unit A — Lorong Penyimpanan & Akses KM",
      description:
        "Area penghubung antara ruang tamu, dapur, dan kamar mandi dalam yang dilengkapi rak besi siku 4 tingkat untuk menata barang harian.",
      facilities: ["Rak Besi Siku 4 Tingkat", "Akses Kamar Mandi Dalam"],
    },
    en: {
      name: "Unit A — Storage Alcove & Bath Passage",
      description:
        "Transition alcove linking the living room, kitchen, and en-suite bathroom, fitted with a 4-tier steel utility rack.",
      facilities: ["4-Tier Steel Rack", "En-Suite Bath Access"],
    },
  },
  "km-a-bath": {
    id: {
      name: "Unit A — Kamar Mandi Dalam",
      description:
        "Kamar mandi dalam berdinding keramik penuh bernuansa terang, dilengkapi kloset duduk keramik putih, jet shower, dan area mandi shower.",
      facilities: ["Kloset Duduk", "Jet Shower", "Dinding Full Keramik", "Shower"],
    },
    en: {
      name: "Unit A — En-Suite Bathroom",
      description:
        "Bright full-tiled interior bathroom equipped with a white seated toilet, handheld bidet spray, and shower area.",
      facilities: ["Seated Toilet", "Bidet Spray", "Full Ceramic Walls", "Shower"],
    },
  },
  "km-a-mezz": {
    id: {
      name: "Unit A — Kamar Tidur Mezzanine",
      description:
        "Area tidur lantai mezzanine dengan pagar besi putih menghadap ruang tamu. Dilengkapi ranjang kayu putih, jendela roster terakota, rak sepatu, gantungan baju, wastafel dinding pribadi, dan meja belajar kompak.",
      facilities: [
        "Pagar Besi Putih",
        "Ranjang Single Kayu Putih",
        "Wastafel Dinding Pribadi",
        "Meja Belajar & Rak Baju",
        "Jendela Roster Terakota",
      ],
    },
    en: {
      name: "Unit A — Mezzanine Sleeping Loft",
      description:
        "Upper sleeping loft overlooking the double-height living room behind a white vertical steel railing. Furnished with a white timber single bed, terracotta breeze-block window, shoe rack, clothes rail, private wall sink, and compact study desk.",
      facilities: [
        "White Steel Railing",
        "White Timber Single Bed",
        "Private Wall Sink",
        "Study Desk & Clothes Rail",
        "Terracotta Breeze Blocks",
      ],
    },
  },
  "km-a-yard": {
    id: {
      name: "Unit A — Halaman Cuci & KM Belakang",
      description:
        "Halaman belakang semi-terbuka dengan kran air, tempat jemuran pakaian, serta kamar mandi tambahan beratap seng dengan kloset jongkok.",
      facilities: [
        "Area Cuci & Jemuran",
        "Kamar Mandi Luar",
        "Sirkulasi Udara Terbuka",
      ],
    },
    en: {
      name: "Unit A — Rear Laundry Yard & Secondary Bath",
      description:
        "Semi-open rear utility yard with water tap, clothes-drying space, and a roofed secondary bathroom with squat toilet.",
      facilities: [
        "Laundry & Drying Area",
        "Secondary Outdoor Bath",
        "Open-Air Ventilation",
      ],
    },
  },
  "km-b-living": {
    id: {
      name: "Unit B — Ruang Tamu Plafon Tinggi & Tangga",
      description:
        "Unit kembar sisi timur dengan ruang tamu berplafon 4,9 meter, tangga besi putih, sofa futon bermotif floral, meja lipat batik, set bistro hitam, jendela roster terakota, dan pintu kayu mahoni.",
      facilities: [
        "Plafon Tinggi 4,9 m",
        "Tangga Besi Putih",
        "Sofa Futon & Meja Lipat",
        "Jendela Roster Terakota",
      ],
    },
    en: {
      name: "Unit B — Double-Height Living Room & Stairs",
      description:
        "East-side twin unit with a 4.9 m double-height living room, white steel staircase, floral futon sofa, batik folding table, black bistro seating, terracotta breeze blocks, and mahogany entry door.",
      facilities: [
        "4.9 m Double-Height Ceiling",
        "White Steel Stairs",
        "Futon Sofa & Folding Table",
        "Terracotta Breeze Blocks",
      ],
    },
  },
  "km-b-kitchen": {
    id: {
      name: "Unit B — Dapur & Area Makan",
      description:
        "Dapur Unit B di bawah mezzanine dengan bak cuci piring stainless, meja kompor bertirai, meja makan anyaman, rak dinding putih, jendela roster, dan pintu belakang.",
      facilities: [
        "Bak Cuci Piring Stainless",
        "Meja Kompor & Tirai Kolong",
        "Rak Dinding Putih",
        "Pintu Akses Belakang",
      ],
    },
    en: {
      name: "Unit B — Kitchen & Dining Corner",
      description:
        "Unit B under-mezzanine kitchen with stainless sink, curtained stove counter, woven table, white wall shelf, breeze-block window, and rear yard access.",
      facilities: [
        "Stainless Sink & Faucet",
        "Stove Counter & Curtain",
        "White Wall Shelf",
        "Rear Yard Door",
      ],
    },
  },
  "km-b-alcove": {
    id: {
      name: "Unit B — Lorong Penyimpanan & Akses KM",
      description:
        "Area penyimpanan dengan rak besi siku 4 tingkat yang menghubungkan ruang tamu, dapur, dan kamar mandi dalam Unit B.",
      facilities: ["Rak Besi Siku 4 Tingkat", "Akses Kamar Mandi Dalam"],
    },
    en: {
      name: "Unit B — Storage Alcove & Bath Passage",
      description:
        "Storage passage with a 4-tier steel rack connecting the living room, kitchen, and en-suite bathroom in Unit B.",
      facilities: ["4-Tier Steel Rack", "En-Suite Bath Access"],
    },
  },
  "km-b-bath": {
    id: {
      name: "Unit B — Kamar Mandi Dalam",
      description:
        "Kamar mandi dalam Unit B berkeramik terang dengan kloset duduk putih, jet shower, dan area mandi shower.",
      facilities: ["Kloset Duduk", "Jet Shower", "Dinding Full Keramik", "Shower"],
    },
    en: {
      name: "Unit B — En-Suite Bathroom",
      description:
        "Unit B bright full-tiled bathroom with white seated toilet, bidet spray, and shower.",
      facilities: ["Seated Toilet", "Bidet Spray", "Full Ceramic Walls", "Shower"],
    },
  },
  "km-b-mezz": {
    id: {
      name: "Unit B — Kamar Tidur Mezzanine",
      description:
        "Area tidur mezzanine Unit B berpagar besi putih, lengkap dengan kasur beralas matras, jendela roster terakota, rak baju, rak sepatu, wastafel dinding pribadi, dan meja belajar.",
      facilities: [
        "Pagar Besi Putih",
        "Kasur & Alas Matras",
        "Wastafel Dinding Pribadi",
        "Meja Belajar & Rak Baju",
        "Jendela Roster Terakota",
      ],
    },
    en: {
      name: "Unit B — Mezzanine Sleeping Loft",
      description:
        "Unit B upper sleeping loft with white vertical railing, floor mattress setup, terracotta breeze-block window, clothes rail, shoe rack, private wall sink, and study desk.",
      facilities: [
        "White Steel Railing",
        "Mattress & Floor Pad",
        "Private Wall Sink",
        "Study Desk & Clothes Rail",
        "Terracotta Breeze Blocks",
      ],
    },
  },
  "km-b-yard": {
    id: {
      name: "Unit B — Halaman Cuci & KM Belakang",
      description:
        "Halaman belakang semi-terbuka Unit B dengan area cuci jemuran dan kamar mandi tambahan beratap seng.",
      facilities: [
        "Area Cuci & Jemuran",
        "Kamar Mandi Luar",
        "Sirkulasi Udara Terbuka",
      ],
    },
    en: {
      name: "Unit B — Rear Laundry Yard & Secondary Bath",
      description:
        "Unit B semi-open rear yard equipped for laundry and clothes drying, plus a roofed outdoor bathroom.",
      facilities: [
        "Laundry & Drying Area",
        "Secondary Outdoor Bath",
        "Open-Air Ventilation",
      ],
    },
  },

  // ---- Kost Achmad Raihan (Unified 2-Story House: 1F Non-AC + 2F AC) ----
  "ar-parkir": {
    id: {
      name: "Halaman Depan, Pagar Hijau & Parkir Berkanopi",
      description:
        "Halaman carport beton berpagar besi lipat hijau tua dengan kanopi polikarbonat lengkung cokelat transparan di sisi kanan untuk parkir motor teduh, pohon sukun rindang di sisi kiri, serta akses pintu utama bersama untuk lantai 1 (Non-AC) dan lantai 2 (AC).",
      facilities: [
        "Pagar Besi Lipat Hijau",
        "Kanopi Polikarbonat Lengkung",
        "Parkir Motor Teduh",
        "Pohon Peneduh & Rak Sepatu",
      ],
    },
    en: {
      name: "Front Yard, Green Gate & Covered Parking",
      description:
        "Concrete carport courtyard enclosed by a full-width forest-green folding steel gate, featuring a curved translucent polycarbonate canopy on the right, shade trees on the left, and shared main entrance to 1F (Non-AC) and 2F (AC).",
      facilities: [
        "Green Steel Folding Gate",
        "Curved Polycarbonate Canopy",
        "Shaded Motorbike Parking",
        "Shade Tree & Shoe Rack",
      ],
    },
  },
  "ar-hall-1f": {
    id: {
      name: "Ruang Makan Bersama, Dapur Bawah Tangga & Tangga 2F",
      description:
        "Ruang bersama lantai 1 berkeramik krem dengan meja makan kayu 4 kursi bertaplak floral lapis kaca, dapur keramik putih bawah tangga lengkap dengan kompor 2 tungku, tabung LPG, sink bertirai marun, lemari piring gantung, deretan meteran sub-kWh di dinding koridor kamar Non-AC, serta tangga beton berpagar besi tempa dengan teralis pengaman dan CCTV menuju lantai 2 (Tipe AC).",
      facilities: [
        "Meja Makan 4 Kursi",
        "Dapur Keramik Bawah Tangga",
        "Tangga Besi Tempa & CCTV",
        "Teralis Pengaman Lantai 2",
        "Meteran kWh Per Kamar",
      ],
    },
    en: {
      name: "Shared Dining Hall, Under-Stair Kitchen & 2F Stairs",
      description:
        "Cream-tiled ground-floor common hall with a 4-seat floral dining set, white-tiled under-stair kitchen (2-burner gas stove, LPG, sink, hanging dish rack), per-room electric sub-meters along the 1F Non-AC corridor, and an L-shaped wrought-iron staircase with mid-landing security gate and CCTV leading to the 2nd-floor AC wing.",
      facilities: [
        "4-Seat Dining Table",
        "Tiled Under-Stair Kitchen",
        "Wrought-Iron Stairs & CCTV",
        "2F Staircase Security Gate",
        "Per-Room Electric Meters",
      ],
    },
  },
  "ar-n-101": {
    id: {
      name: "Kamar N-101 · Tipe Non-AC (Lantai 1 Depan)",
      description:
        "Kamar Tipe Non-AC di lantai 1 dekat ruang makan depan dengan pintu kayu cokelat gelap, jendela nako kaca berteralis dan gorden krem, ventilasi kasa atas, spring bed sandaran tufted, lemari kayu madu 2 pintu bercermin, meja belajar bertaplak batik lengkap dengan kursi putar hitam, dan kipas angin dinding.",
      facilities: [
        "Tipe Non-AC (Lantai 1)",
        "Spring Bed & Dipan",
        "Lemari Kayu 2 Pintu + Cermin",
        "Meja Belajar & Kursi Putar",
        "Jendela Nako Berteralis",
        "Kipas Angin & Wi-Fi",
      ],
    },
    en: {
      name: "Room N-101 · Non-AC Type (1F Front)",
      description:
        "First-floor Non-AC room near the dining hall featuring a dark-wood door, grilled glass louver window with cream curtains, upper mesh vents, upholstered spring bed, 2-door mirrored wardrobe, batik-cloth study desk with black swivel chair, and wall fan.",
      facilities: [
        "Non-AC Type (1st Floor)",
        "Spring Bed & Frame",
        "2-Door Mirrored Wardrobe",
        "Study Desk & Swivel Chair",
        "Grilled Louver Window",
        "Wall Fan & Wi-Fi",
      ],
    },
  },
  "ar-n-102": {
    id: {
      name: "Kamar N-102 · Tipe Non-AC (Lantai 1 Tengah)",
      description:
        "Kamar Tipe Non-AC lantai 1 menghadap ruang makan dan dapur bawah tangga. Dilengkapi spring bed dengan sandaran empuk, lemari kayu 2 pintu bercermin, meja belajar beserta kursi putar, jendela nako bergorden krem, ventilasi kasa, dan kipas angin dinding.",
      facilities: [
        "Tipe Non-AC (Lantai 1)",
        "Spring Bed & Dipan",
        "Lemari Kayu 2 Pintu + Cermin",
        "Meja Belajar & Kursi Putar",
        "Jendela Nako & Gorden",
        "Kipas Angin & Wi-Fi",
      ],
    },
    en: {
      name: "Room N-102 · Non-AC Type (1F Middle)",
      description:
        "Ground-floor Non-AC room facing the shared dining area and under-stair kitchen. Furnished with an upholstered spring bed, 2-door mirrored wardrobe, study desk with swivel chair, curtained grilled louver window, mesh transoms, and wall fan.",
      facilities: [
        "Non-AC Type (1st Floor)",
        "Spring Bed & Frame",
        "2-Door Mirrored Wardrobe",
        "Study Desk & Swivel Chair",
        "Curtained Louver Window",
        "Wall Fan & Wi-Fi",
      ],
    },
  },
  "ar-n-103": {
    id: {
      name: "Kamar N-103 · Tipe Non-AC (Lantai 1 Belakang)",
      description:
        "Kamar Tipe Non-AC lantai 1 di sisi belakang yang tenang dengan akses dekat ke kamar mandi bersama dan area cuci lantai 1. Dilengkapi spring bed, lemari kayu 2 pintu bercermin, meja belajar dengan kursi putar, jendela nako berteralis, dan kipas angin dinding.",
      facilities: [
        "Tipe Non-AC (Lantai 1)",
        "Spring Bed & Dipan",
        "Lemari Kayu 2 Pintu + Cermin",
        "Meja Belajar & Kursi Putar",
        "Dekat KM & Area Cuci 1F",
        "Kipas Angin & Wi-Fi",
      ],
    },
    en: {
      name: "Room N-103 · Non-AC Type (1F Rear)",
      description:
        "Quiet rear ground-floor Non-AC room close to the 1F shared bathroom and laundry area. Furnished with a spring bed, 2-door mirrored wardrobe, study desk with swivel chair, grilled louver windows, and wall fan.",
      facilities: [
        "Non-AC Type (1st Floor)",
        "Spring Bed & Frame",
        "2-Door Mirrored Wardrobe",
        "Study Desk & Swivel Chair",
        "Near 1F Bath & Laundry",
        "Wall Fan & Wi-Fi",
      ],
    },
  },
  "ar-blkg-1f": {
    id: {
      name: "Lorong Belakang & Akses KM Lantai 1",
      description:
        "Lorong penghubung di belakang dapur lantai 1 menuju kamar N-103, kamar mandi bersama lantai 1, dan area cuci belakang.",
      facilities: ["Wastafel Bersama", "Akses KM Lantai 1", "Akses Area Cuci"],
    },
    en: {
      name: "1F Rear Passage & Bath Access",
      description:
        "Rear corridor off the ground-floor kitchen linking room N-103, the shared 1F bathroom, and the rear laundry area.",
      facilities: ["Shared Wall Sink", "1F Bathroom Access", "Laundry Yard Access"],
    },
  },
  "ar-km-1f": {
    id: {
      name: "Kamar Mandi Bersama Lantai 1",
      description:
        "Kamar mandi bersama lantai 1 berkeramik terang dengan kloset duduk, shower, wastafel, dan sirkulasi udara lancar untuk penghuni lantai 1.",
      facilities: ["Kloset Duduk", "Shower", "Keramik Antiselip"],
    },
    en: {
      name: "First-Floor Shared Bathroom",
      description:
        "Clean ground-floor shared bathroom with bright ceramic tiles, seated toilet, shower, vanity sink, and good ventilation for 1F residents.",
      facilities: ["Seated Toilet", "Shower", "Non-Slip Floor Tiles"],
    },
  },
  "ar-cuci-1f": {
    id: {
      name: "Area Cuci & Utilitas Belakang Lantai 1",
      description:
        "Area cuci dan utilitas belakang di lantai 1 lengkap dengan mesin cuci bersama dan rak jemur lipat.",
      facilities: ["Mesin Cuci Bersama", "Rak Jemur Lipat", "Ventilasi Nako"],
    },
    en: {
      name: "1F Rear Laundry & Utility Area",
      description:
        "Ground-floor rear utility space equipped with a shared washing machine, folding drying rack, and grilled ventilation window.",
      facilities: ["Shared Washing Machine", "Folding Drying Rack", "Louver Vent"],
    },
  },
  "ar-balkon-2f": {
    id: {
      name: "Balkon Depan Lantai 2",
      description:
        "Balkon teduh lantai 2 dengan railing besi pipa horizontal dan tanaman pot hijau menghadap halaman depan, pohon sukun, dan kanopi carport.",
      facilities: [
        "Railing Besi Horizontal",
        "Tanaman Pot Balkon",
        "Sirkulasi Udara Terbuka",
      ],
    },
    en: {
      name: "Second-Floor Front Balcony",
      description:
        "Shaded second-floor balcony with horizontal metal pipe railings and potted greenery overlooking the front courtyard, breadfruit tree, and curved canopy.",
      facilities: [
        "Horizontal Steel Railing",
        "Balcony Potted Plants",
        "Open-Air Ventilation",
      ],
    },
  },
  "ar-hall-2f": {
    id: {
      name: "Koridor & Ruang Santai Lantai 2 (Area Tipe AC)",
      description:
        "Koridor dan ruang santai lantai 2 di ujung tangga beton dari lantai 1, menghubungkan balkon depan, panel meteran sub-kWh kamar AC, dapur bersama lantai 2 berkeramik marun, dan seluruh kamar Tipe AC.",
      facilities: [
        "Akses Balkon Depan",
        "Tangga ke Lantai 1",
        "Wi-Fi Repeater",
        "Meteran kWh Mandiri 2F",
      ],
    },
    en: {
      name: "2F Corridor & Lounge (AC Wing)",
      description:
        "Upper hallway at the top of the concrete stairs connecting the front balcony, 2F individual electric meters, the maroon-tiled 2F shared kitchen, and all second-floor AC rooms.",
      facilities: [
        "Front Balcony Access",
        "Stairs to 1F",
        "Wi-Fi Repeater",
        "2F Electric Sub-Meters",
      ],
    },
  },
  "ar-dapur-2f": {
    id: {
      name: "Dapur Bersama Lantai 2 (Keramik Marun & Kompor Gas)",
      description:
        "Dapur bersama dan ruang transisi lantai 2 berkeramik merah marun dilengkapi meja beton keramik putih dengan dua kompor gas, tiga tabung LPG 3kg di kolong meja, rak piring hijau 3 susun, rak lipat pink, wajan gantung, lemari kayu cermin, kipas angin plafon, rak jemur, serta jendela nako berteralis.",
      facilities: [
        "2 Kompor Gas & Tabung LPG",
        "Meja Dapur Keramik Putih",
        "Rak Piring & Peralatan Masak",
        "Lemari Penyimpanan & Kipas Plafon",
      ],
    },
    en: {
      name: "2F Shared Kitchen (Maroon Tile & Gas Stoves)",
      description:
        "Maroon-tiled second-floor shared kitchen featuring a white-tiled concrete counter with twin gas stoves, three 3kg LPG cylinders below, dish racks, cookware, mirrored wood storage cabinet, ceiling fan, drying rack, and grilled louver window.",
      facilities: [
        "Dual Gas Stoves & LPG",
        "White-Tiled Kitchen Counter",
        "Dish Rack & Cookware",
        "Storage & Ceiling Fan",
      ],
    },
  },
  "ar-ac-201": {
    id: {
      name: "Kamar AC-201 · Tipe AC (Lantai 2 Depan)",
      description:
        "Kamar Tipe AC di lantai 2 hadap depan dengan jendela kaca tinggi di atas kanopi carport, lantai keramik merah marun, AC Split, kipas angin plafon, ranjang kayu sprei floral, meja samping toska, lemari kayu built-in bertirai, dan kamar mandi dalam.",
      facilities: [
        "Tipe AC (Lantai 2)",
        "AC Split & Kipas Plafon",
        "Jendela Depan Terang",
        "Lemari Kayu Built-in",
        "Kamar Mandi Dalam",
        "Wi-Fi",
      ],
    },
    en: {
      name: "Room AC-201 · AC Type (2F Front)",
      description:
        "Front-facing second-floor AC room with tall daylight window above the curved canopy, maroon ceramic tiles, split AC, ceiling fan, floral single bed, teal side table, built-in wood wardrobe, and private en-suite bathroom.",
      facilities: [
        "AC Type (2nd Floor)",
        "Split AC & Ceiling Fan",
        "Bright Front Window",
        "Built-in Wood Wardrobe",
        "En-Suite Bathroom",
        "Wi-Fi",
      ],
    },
  },
  "ar-ac-202": {
    id: {
      name: "Kamar AC-202 · Tipe AC (Lantai 2 Tengah)",
      description:
        "Kamar Tipe AC lantai 2 posisi tengah yang sejuk dan privat dengan lantai keramik merah marun, AC Split, kipas angin plafon, ranjang single sprei floral, meja samping toska, lemari kayu built-in, jendela berkasa hijau tua, dan kamar mandi dalam.",
      facilities: [
        "Tipe AC (Lantai 2)",
        "AC Split & Kipas Plafon",
        "Ranjang Single Floral",
        "Lemari Kayu Built-in",
        "Kamar Mandi Dalam",
        "Wi-Fi",
      ],
    },
    en: {
      name: "Room AC-202 · AC Type (2F Middle)",
      description:
        "Private mid-corridor second-floor AC room featuring maroon ceramic tiles, split AC, ceiling fan, floral single bed, side table, built-in wood closet, screened window, and en-suite bathroom.",
      facilities: [
        "AC Type (2nd Floor)",
        "Split AC & Ceiling Fan",
        "Floral Single Bed",
        "Built-in Wood Wardrobe",
        "En-Suite Bathroom",
        "Wi-Fi",
      ],
    },
  },
  "ar-ac-203": {
    id: {
      name: "Kamar AC-203 · Tipe AC (Lantai 2 Belakang)",
      description:
        "Kamar Tipe AC lantai 2 sisi belakang dengan akses langsung ke dapur bersama keramik marun lantai 2. Dilengkapi pintu kayu berventilasi kaca atas, lemari kayu built-in bertirai putih, meja samping toska, ranjang single sprei floral, AC Split, kipas plafon, jendela tinggi berkasa hijau tua, dan kamar mandi dalam.",
      facilities: [
        "Tipe AC (Lantai 2)",
        "AC Split & Kipas Plafon",
        "Lemari Kayu Built-in & Tirai",
        "Akses Langsung Dapur 2F",
        "Kamar Mandi Dalam",
        "Wi-Fi",
      ],
    },
    en: {
      name: "Room AC-203 · AC Type (2F Rear)",
      description:
        "Rear second-floor AC room opening directly onto the maroon-tiled 2F shared kitchen. Features a wood transom door, curtained built-in wood wardrobe, teal side table, floral single bed, split AC, ceiling fan, tall screened window, and en-suite bathroom.",
      facilities: [
        "AC Type (2nd Floor)",
        "Split AC & Ceiling Fan",
        "Built-in Wood Wardrobe",
        "Direct 2F Kitchen Access",
        "En-Suite Bathroom",
        "Wi-Fi",
      ],
    },
  },
};

export function localizeRoom(room: RoomSpec, locale: Locale): RoomSpec {
  const localized = ROOM_COPY[room.id]?.[locale];
  const baselineId = ROOM_COPY[room.id]?.id;
  if (!localized) return room;

  // Respect live admin overrides if the stored value was modified away from the baseline ID copy
  const nameEdited = baselineId && room.name !== baselineId.name && locale === "id";
  const descEdited =
    baselineId && room.description !== baselineId.description && locale === "id";

  return {
    ...room,
    name: nameEdited ? room.name : localized.name,
    description: descEdited ? room.description : localized.description,
    facilities:
      locale === "id" && baselineId && room.facilities.join("|") !== baselineId.facilities.join("|")
        ? room.facilities
        : localized.facilities,
  };
}

export function localizeProperty(property: Property, locale: Locale): Property {
  const localized = PROPERTY_COPY[property.id]?.[locale];
  if (!localized) {
    return {
      ...property,
      building: {
        ...property.building,
        rooms: property.building.rooms.map((r) => localizeRoom(r, locale)),
      },
    };
  }

  return {
    ...property,
    name: localized.name,
    tagline: localized.tagline,
    summary: localized.summary,
    district: localized.district,
    highlights: localized.highlights,
    rules: localized.rules,
    building: {
      ...property.building,
      rooms: property.building.rooms.map((r) => localizeRoom(r, locale)),
    },
  };
}

export function getBaselineIdPropertyCopy(propertyId: string) {
  return PROPERTY_COPY[propertyId]?.id;
}

export function getBaselineIdRoomCopy(roomId: string) {
  return ROOM_COPY[roomId]?.id;
}
