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
        "Kost putri 2 lantai ber-AC dengan dapur bersama, ruang makan, dan kamar mandi dalam di Wonokromo.",
      summary:
        "Kost khusus putri dua lantai di Wonokromo, Surabaya Selatan. Dilengkapi pagar besi penuh dan kanopi parkir motor yang teduh, ruang makan bersama lantai satu, dua area dapur lengkap dengan kompor gas, pengawasan CCTV di area tangga, serta tujuh kamar ber-AC dengan meteran listrik masing-masing dan kamar mandi dalam.",
      district: "Wonokromo, Surabaya Selatan",
      highlights: [
        "AC split, kipas angin plafon, dan meteran listrik mandiri di tiap kamar",
        "Bangunan 2 lantai berpagar penuh dengan parkir motor berkanopi dan CCTV",
        "Ruang makan bersama, pantry bawah tangga, dan dapur belakang dengan dua kompor gas",
        "Lantai keramik marun, lemari kayu tanam, serta kamar mandi dalam",
      ],
      rules: [
        "Khusus penghuni putri; tamu pria tidak diperkenankan masuk ke area kamar",
        "Menjaga kebersihan dapur bersama, kompor, dan meja makan setelah digunakan",
        "Sepeda motor diparkir rapi di dalam pagar berkanopi",
        "Pembayaran sewa bulanan dilakukan pada awal periode sewa",
      ],
    },
    en: {
      name: "Kost Achmad Raihan — AC Wing",
      tagline:
        "Two-story women's boarding house with air-conditioned en-suite rooms and shared kitchen in Wonokromo.",
      summary:
        "A two-story women-only boarding house in Wonokromo, South Surabaya. The building includes a full-width steel gate with covered motorbike parking, a ground-floor dining room, an under-stair kitchenette plus a rear dual-burner shared kitchen, stairwell CCTV, and seven private air-conditioned rooms with individual electric sub-meters and en-suite bathrooms.",
      district: "Wonokromo, South Surabaya",
      highlights: [
        "Split AC, ceiling fan, and individual electricity sub-meter in every room",
        "Gated two-story residence with covered motorbike parking and CCTV",
        "Shared dining room, under-stair kitchenette, and rear kitchen with dual gas stoves",
        "Maroon tile flooring, built-in wood wardrobe, and private en-suite bathroom",
      ],
      rules: [
        "Women residents only; male visitors are not permitted inside rooms",
        "Keep the shared kitchen, gas stoves, and dining table clean after use",
        "Park motorbikes neatly inside the covered courtyard gate",
        "Monthly rent is due at the start of each rental period",
      ],
    },
  },

  "prop-achmad-raihan-non-ac": {
    id: {
      name: "Kost Achmad Raihan — Tipe Non-AC",
      tagline:
        "Kost putra 2 lantai terjangkau dengan ruang makan bersama, dapur bawah tangga, dan kamar berventilasi baik di Wonokromo.",
      summary:
        "Kost khusus putra dua lantai di Wonokromo, Surabaya Selatan yang rapi dan terang. Tersedia halaman parkir motor berkanopi, ruang makan bersama di lantai dasar, dapur keramik bawah tangga lengkap dengan kompor dan bak cuci, meteran listrik per kamar, serta kamar berperabot lengkap dengan jendela nako berteralis dan kipas angin.",
      district: "Wonokromo, Surabaya Selatan",
      highlights: [
        "Lengkap dengan spring bed, lemari cermin, meja belajar, kursi putar, dan kipas angin",
        "Bangunan 2 lantai berpagar penuh, parkir motor berkanopi, dan balkon atas",
        "Ruang makan bersama, dapur bawah tangga lengkap dengan kompor dan Wi-Fi",
        "Jendela nako berteralis dengan ventilasi kasa serta meteran listrik per kamar",
      ],
      rules: [
        "Parkir sepeda motor rapi di area berkanopi (maksimal 1 motor per kamar)",
        "Menjaga kebersihan dapur bersama, meja makan, kamar mandi, dan area jemuran",
        "Pemakaian listrik dihitung terpisah sesuai meteran sub-kWh masing-masing kamar",
        "Menjaga ketenangan lingkungan kost dan memperhatikan jam bertamu yang wajar",
      ],
    },
    en: {
      name: "Kost Achmad Raihan — Non-AC Wing",
      tagline:
        "Practical two-story men's boarding house with shared dining, kitchen, and well-ventilated furnished rooms in Wonokromo.",
      summary:
        "A clean, well-ventilated two-story men's boarding house in Wonokromo, South Surabaya. Features covered motorbike parking behind a full steel gate, a ground-floor dining area, an under-stair tiled kitchen with gas stove and sink, individual electric sub-meters, and furnished rooms with grilled louver windows and wall fans.",
      district: "Wonokromo, South Surabaya",
      highlights: [
        "Furnished with spring bed, mirrored wardrobe, study desk, swivel chair, and fan",
        "Gated two-story residence with covered motorbike parking and upper balcony",
        "Shared dining room, under-stair kitchen with gas stove, and Wi-Fi",
        "Grilled louver windows with mesh vents and individual room sub-meters",
      ],
      rules: [
        "Park motorbikes neatly under the front canopy (max 1 bike per room)",
        "Keep the shared kitchen, dining table, bathrooms, and drying terrace clean",
        "Electricity is billed separately per room via individual sub-kWh meters",
        "Observe quiet hours and respectful visiting times for all residents",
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

  // ---- Kost Achmad Raihan — Tipe AC ----
  "ar-ac-porch": {
    id: {
      name: "Halaman Parkir Berkanopi & Pagar Hijau",
      description:
        "Area parkir beton berpagar besi lipat hijau penuh dengan kanopi polikarbonat lengkung di sisi kanan dan pohon peneduh di sisi kiri, menjaga sepeda motor tetap teduh dan aman.",
      facilities: [
        "Pagar Besi Lipat Hijau",
        "Kanopi Polikarbonat Lengkung",
        "Parkir Motor Teduh",
        "Pohon Peneduh",
      ],
    },
    en: {
      name: "Covered Courtyard Parking & Green Gate",
      description:
        "Concrete front yard enclosed by a full-width green steel folding gate, with a curved polycarbonate canopy on the right and shade tree on the left for secure motorbike parking.",
      facilities: [
        "Full-Width Steel Gate",
        "Curved Polycarbonate Canopy",
        "Shaded Motorbike Parking",
        "Courtyard Shade Tree",
      ],
    },
  },
  "ar-ac-hall-1f": {
    id: {
      name: "Ruang Makan Bersama, Tangga & Pantry",
      description:
        "Ruang bersama lantai satu berkeramik krem dengan meja makan kayu 4 kursi, deretan meteran listrik per kamar, tangga beton berpagar besi tempa dengan CCTV, serta pantry kompak di bawah tangga.",
      facilities: [
        "Meja Makan 4 Kursi",
        "Pantry Bawah Tangga",
        "CCTV Area Tangga",
        "Meteran kWh per Kamar",
      ],
    },
    en: {
      name: "Shared Dining Hall, Stairs & Kitchenette",
      description:
        "Cream-tiled ground-floor common area with a 4-seat wooden dining table, individual room electric meters along the corridor, wrought-iron staircase monitored by CCTV, and a compact under-stair kitchenette.",
      facilities: [
        "4-Seat Dining Table",
        "Under-Stair Kitchenette",
        "Stairwell CCTV",
        "Per-Room Electric Meters",
      ],
    },
  },
  "ar-ac-kitchen": {
    id: {
      name: "Dapur Bersama & Kompor Gas",
      description:
        "Dapur belakang berkeramik merah marun dilengkapi meja dapur keramik putih dengan dua kompor gas, penyimpanan tabung LPG di bawah meja, rak piring, peralatan masak, lemari penyimpanan, dan kipas plafon.",
      facilities: [
        "2 Kompor Gas & LPG",
        "Meja Dapur Keramik",
        "Rak Piring & Peralatan Masak",
        "Lemari & Kipas Plafon",
      ],
    },
    en: {
      name: "Rear Shared Kitchen & Gas Stoves",
      description:
        "Maroon-tiled rear shared kitchen with white ceramic countertops, twin gas stoves with LPG storage below, dish racks, cooking ware, storage cabinet, ceiling fan, and grilled garden window.",
      facilities: [
        "Dual Gas Stoves & LPG",
        "Tiled Kitchen Counter",
        "Dish Rack & Cookware",
        "Storage & Ceiling Fan",
      ],
    },
  },
  "ar-ac-101": {
    id: {
      name: "Kamar AC-101 · Putri (Lantai 1 Depan)",
      description:
        "Kamar putri lantai satu dekat ruang makan dengan lantai keramik merah marun, AC split, kipas plafon, ranjang kayu single, meja samping, lemari kayu tanam, jendela nako berteralis, dan kamar mandi dalam.",
      facilities: [
        "AC Split",
        "Kipas Angin Plafon",
        "Ranjang Single",
        "Lemari Kayu Tanam",
        "Kamar Mandi Dalam",
        "Wi-Fi",
      ],
    },
    en: {
      name: "Room AC-101 · Women's AC (1F Front)",
      description:
        "First-floor room near the dining hall with maroon ceramic tiles, split AC, ceiling fan, wooden single bed, side table, built-in wood wardrobe, grilled louver window, and en-suite bathroom.",
      facilities: [
        "Split AC",
        "Ceiling Fan",
        "Single Bed",
        "Built-in Wood Wardrobe",
        "En-Suite Bathroom",
        "Wi-Fi",
      ],
    },
  },
  "ar-ac-102": {
    id: {
      name: "Kamar AC-102 · Putri (Lantai 1 Tengah)",
      description:
        "Kamar putri lantai satu di posisi tengah yang tenang, berlantai keramik merah marun dengan AC split, kipas plafon, ranjang single, meja samping, lemari kayu tanam, dan kamar mandi dalam.",
      facilities: [
        "AC Split",
        "Kipas Angin Plafon",
        "Ranjang Single",
        "Lemari Kayu Tanam",
        "Kamar Mandi Dalam",
        "Wi-Fi",
      ],
    },
    en: {
      name: "Room AC-102 · Women's AC (1F Middle)",
      description:
        "Quiet mid-corridor first-floor room with maroon tiles, split AC, ceiling fan, single bed, side table, built-in wood closet, and en-suite bathroom.",
      facilities: [
        "Split AC",
        "Ceiling Fan",
        "Single Bed",
        "Built-in Wood Wardrobe",
        "En-Suite Bathroom",
        "Wi-Fi",
      ],
    },
  },
  "ar-ac-103": {
    id: {
      name: "Kamar AC-103 · Putri (Lantai 1 Belakang)",
      description:
        "Kamar lantai satu sisi belakang dengan akses dekat ke dapur bersama. Dilengkapi pintu kayu berventilasi kaca atas, lemari kayu tanam bertirai, meja samping, ranjang single, AC split, kipas plafon, jendela tinggi berkasa, dan kamar mandi dalam.",
      facilities: [
        "AC Split",
        "Kipas Angin Plafon",
        "Lemari Kayu Tanam",
        "Ranjang Single",
        "Dekat Dapur Bersama",
        "Kamar Mandi Dalam",
      ],
    },
    en: {
      name: "Room AC-103 · Women's AC (1F Rear)",
      description:
        "Rear ground-floor room with quick access to the shared kitchen. Features a transom wood door, curtained built-in wood wardrobe, side table, single bed, split AC, ceiling fan, tall screened window, and en-suite bathroom.",
      facilities: [
        "Split AC",
        "Ceiling Fan",
        "Built-in Wood Wardrobe",
        "Single Bed",
        "Direct Kitchen Access",
        "En-Suite Bathroom",
      ],
    },
  },
  "ar-ac-balcony-2f": {
    id: {
      name: "Balkon Depan Lantai 2",
      description:
        "Balkon teduh lantai dua dengan pagar besi horizontal dan tanaman pot yang menghadap halaman depan.",
      facilities: [
        "Pagar Besi Horizontal",
        "Tanaman Pot",
        "Sirkulasi Udara Terbuka",
      ],
    },
    en: {
      name: "Second-Floor Front Balcony",
      description:
        "Shaded second-floor balcony with horizontal steel railings and potted plants overlooking the front courtyard.",
      facilities: [
        "Horizontal Steel Railing",
        "Potted Plants",
        "Open-Air Ventilation",
      ],
    },
  },
  "ar-ac-hall-2f": {
    id: {
      name: "Koridor & Ruang Santai Lantai 2",
      description:
        "Koridor lantai dua berkeramik krem yang menghubungkan tangga, pintu kaca menuju balkon depan, panel meteran listrik, serta akses ke kamar-kamar lantai atas.",
      facilities: [
        "Akses Balkon Depan",
        "Tangga ke Lantai 1",
        "Wi-Fi Repeater",
        "Meteran kWh Mandiri",
      ],
    },
    en: {
      name: "Second-Floor Corridor & Lounge",
      description:
        "Cream-tiled upper hallway connecting the main staircase, glass door to the front balcony, electric sub-meters, and all second-floor rooms.",
      facilities: [
        "Front Balcony Access",
        "Stairs to 1F",
        "Wi-Fi Repeater",
        "Individual Electric Meters",
      ],
    },
  },
  "ar-ac-hall-2f-back": {
    id: {
      name: "Lorong Belakang & Area Cuci Lantai 2",
      description:
        "Lorong belakang lantai dua dilengkapi tempat jemuran praktis yang menghubungkan kamar AC-203 dan AC-204.",
      facilities: ["Area Jemuran", "Akses AC-203 & AC-204"],
    },
    en: {
      name: "2F Rear Corridor & Drying Corner",
      description:
        "Upper rear passage with a convenient clothes-drying rack serving rooms AC-203 and AC-204.",
      facilities: ["Drying Area", "Access to AC-203 & AC-204"],
    },
  },
  "ar-ac-201": {
    id: {
      name: "Kamar AC-201 · Putri (Lantai 2 Depan)",
      description:
        "Kamar lantai dua hadap depan dengan jendela tinggi yang terang, lantai keramik merah marun, AC split, kipas plafon, ranjang single, meja samping, lemari tanam, dan kamar mandi dalam.",
      facilities: [
        "AC Split",
        "Kipas Angin Plafon",
        "Jendela Depan Terang",
        "Lemari Kayu Tanam",
        "Kamar Mandi Dalam",
        "Wi-Fi",
      ],
    },
    en: {
      name: "Room AC-201 · Women's AC (2F Front)",
      description:
        "Front-facing second-floor room with tall daylight windows above the canopy, maroon tiles, split AC, ceiling fan, single bed, side table, built-in wardrobe, and en-suite bathroom.",
      facilities: [
        "Split AC",
        "Ceiling Fan",
        "Bright Front Window",
        "Built-in Wood Wardrobe",
        "En-Suite Bathroom",
        "Wi-Fi",
      ],
    },
  },
  "ar-ac-202": {
    id: {
      name: "Kamar AC-202 · Putri (Lantai 2 Tengah)",
      description:
        "Kamar lantai dua posisi tengah yang sejuk dan privat dengan AC split, kipas plafon, ranjang single, meja samping, lemari tanam, dan kamar mandi dalam.",
      facilities: [
        "AC Split",
        "Kipas Angin Plafon",
        "Ranjang Single",
        "Lemari Kayu Tanam",
        "Kamar Mandi Dalam",
        "Wi-Fi",
      ],
    },
    en: {
      name: "Room AC-202 · Women's AC (2F Middle)",
      description:
        "Private mid-floor room on the second level with split AC, ceiling fan, single bed, side table, built-in wardrobe, and en-suite bathroom.",
      facilities: [
        "Split AC",
        "Ceiling Fan",
        "Single Bed",
        "Built-in Wood Wardrobe",
        "En-Suite Bathroom",
        "Wi-Fi",
      ],
    },
  },
  "ar-ac-203": {
    id: {
      name: "Kamar AC-203 · Putri (Lantai 2 Belakang Timur)",
      description:
        "Kamar lantai dua sisi belakang timur yang tenang, dilengkapi AC split, kipas plafon, jendela berkasa, ranjang single, lemari kayu tanam, dan kamar mandi dalam.",
      facilities: [
        "AC Split",
        "Kipas Angin Plafon",
        "Lemari Kayu Tanam",
        "Kamar Mandi Dalam",
        "Wi-Fi",
      ],
    },
    en: {
      name: "Room AC-203 · Women's AC (2F Rear East)",
      description:
        "Quiet rear-east second-floor room with split AC, ceiling fan, screened window, single bed, built-in wood wardrobe, and en-suite bathroom.",
      facilities: [
        "Split AC",
        "Ceiling Fan",
        "Built-in Wood Wardrobe",
        "En-Suite Bathroom",
        "Wi-Fi",
      ],
    },
  },
  "ar-ac-204": {
    id: {
      name: "Kamar AC-204 · Putri (Lantai 2 Belakang Barat)",
      description:
        "Kamar lantai dua sisi belakang barat berukuran lebih lega (13 m²) dengan keramik marun, AC split, kipas plafon, ranjang single, meja samping, lemari tanam, jendela berkasa, dan kamar mandi dalam.",
      facilities: [
        "AC Split",
        "Kipas Angin Plafon",
        "Ukuran Lebih Lega (13 m²)",
        "Lemari Kayu Tanam",
        "Kamar Mandi Dalam",
        "Wi-Fi",
      ],
    },
    en: {
      name: "Room AC-204 · Women's AC (2F Rear West)",
      description:
        "Larger rear-west room (13 m²) on the second floor featuring maroon tile flooring, split AC, ceiling fan, single bed, side table, built-in wardrobe, screened window, and en-suite bathroom.",
      facilities: [
        "Split AC",
        "Ceiling Fan",
        "Larger Floorplan (13 m²)",
        "Built-in Wood Wardrobe",
        "En-Suite Bathroom",
        "Wi-Fi",
      ],
    },
  },

  // ---- Kost Achmad Raihan — Tipe Non-AC ----
  "ar-nac-parkir": {
    id: {
      name: "Halaman Depan, Pagar Hijau & Parkir Berkanopi",
      description:
        "Halaman depan berpagar besi lipat hijau tua dengan kanopi polikarbonat lengkung untuk parkir motor teduh, pepohonan di sisi kiri, serta akses langsung ke pintu utama.",
      facilities: [
        "Pagar Besi Lipat Hijau",
        "Kanopi Lengkung Polikarbonat",
        "Parkir Sepeda Motor",
        "Rak Sepatu",
      ],
    },
    en: {
      name: "Front Yard, Green Gate & Covered Parking",
      description:
        "Front courtyard secured by a dark-green steel folding gate with a curved polycarbonate canopy for shaded motorbike parking, mature trees on the left, and main entrance access.",
      facilities: [
        "Green Steel Folding Gate",
        "Curved Polycarbonate Canopy",
        "Motorbike Parking",
        "Shoe Rack",
      ],
    },
  },
  "ar-nac-hall-1f": {
    id: {
      name: "Ruang Makan Bersama, Dapur Bawah Tangga & Tangga 2F",
      description:
        "Ruang bersama berkeramik krem dengan meja makan kayu 4 kursi, dapur keramik putih di bawah tangga lengkap dengan kompor 2 tungku, tabung LPG, bak cuci piring, lemari piring gantung, tangga beton menuju lantai dua, serta meteran listrik di dinding koridor.",
      facilities: [
        "Meja Makan 4 Kursi",
        "Dapur Keramik & Kompor",
        "Bak Cuci & Lemari Piring",
        "Tangga Besi Tempa & CCTV",
        "Meteran kWh per Kamar",
      ],
    },
    en: {
      name: "Shared Dining Hall, Under-Stair Kitchen & Stairs",
      description:
        "Cream-tiled common hall with a 4-seat dining set, white-tiled under-stair kitchen featuring a two-burner stove, LPG cylinder, sink, overhead dish cabinet, concrete stairs with iron railing to 2F, and per-room electric sub-meters.",
      facilities: [
        "4-Seat Dining Table",
        "Tiled Kitchen & Gas Stove",
        "Sink & Dish Cabinet",
        "Wrought-Iron Stairs & CCTV",
        "Per-Room Electric Meters",
      ],
    },
  },
  "ar-nac-101": {
    id: {
      name: "Kamar N-101 · Putra Non-AC (Lantai 1 Depan)",
      description:
        "Kamar lantai satu dekat ruang makan depan dengan pintu kayu, jendela nako kaca berteralis dan gorden krem, ventilasi kasa atas, spring bed, lemari kayu 2 pintu bercermin, meja belajar dengan kursi putar, gantungan baju dinding, dan kipas angin.",
      facilities: [
        "Spring Bed & Dipan",
        "Lemari Kayu 2 Pintu + Cermin",
        "Meja Belajar & Kursi Putar",
        "Jendela Nako Berteralis",
        "Kipas Angin & Wi-Fi",
      ],
    },
    en: {
      name: "Room N-101 · Men's Non-AC (1F Front)",
      description:
        "First-floor room near the front dining area with a dark-wood door, grilled glass louver windows with cream curtains, upper mesh vents, spring bed, 2-door mirrored wardrobe, study desk with swivel chair, wall hooks, and fan.",
      facilities: [
        "Spring Bed & Frame",
        "2-Door Mirrored Wardrobe",
        "Study Desk & Swivel Chair",
        "Grilled Louver Window",
        "Fan & Wi-Fi",
      ],
    },
  },
  "ar-nac-102": {
    id: {
      name: "Kamar N-102 · Putra Non-AC (Lantai 1 Tengah)",
      description:
        "Kamar lantai satu menghadap ruang makan dan dapur bawah tangga. Dilengkapi spring bed dengan sandaran empuk, lemari kayu 2 pintu bercermin, meja belajar beserta kursi putar, gantungan baju dinding, jendela nako bergorden, dan kipas angin dinding.",
      facilities: [
        "Spring Bed Lengkap",
        "Lemari Kayu 2 Pintu + Cermin",
        "Meja Belajar & Kursi Putar",
        "Jendela Nako & Gorden",
        "Kipas Angin & Wi-Fi",
      ],
    },
    en: {
      name: "Room N-102 · Men's Non-AC (1F Middle)",
      description:
        "Ground-floor room facing the shared dining area and under-stair kitchen. Furnished with an upholstered spring bed, honey-brown 2-door mirrored wardrobe, study desk with black swivel chair, wall coat hooks, curtained louver windows, and a wall fan.",
      facilities: [
        "Furnished Spring Bed",
        "2-Door Mirrored Wardrobe",
        "Study Desk & Swivel Chair",
        "Curtained Louver Window",
        "Wall Fan & Wi-Fi",
      ],
    },
  },
  "ar-nac-back-1f": {
    id: {
      name: "Lorong Belakang & Akses KM Lantai 1",
      description:
        "Lorong di sudut belakang dapur menuju kamar mandi bersama lantai satu dan area cuci belakang.",
      facilities: ["Akses KM Lantai 1", "Akses Area Cuci"],
    },
    en: {
      name: "1F Rear Passage & Bath Access",
      description:
        "Rear corridor off the kitchen leading to the ground-floor shared bathroom and laundry area.",
      facilities: ["1F Bathroom Access", "Laundry Yard Access"],
    },
  },
  "ar-nac-bath-1f": {
    id: {
      name: "Kamar Mandi Bersama Lantai 1",
      description:
        "Kamar mandi bersama lantai satu berkeramik terang dengan kloset duduk, shower, dan sirkulasi udara yang lancar.",
      facilities: ["Kloset Duduk", "Shower", "Keramik Antiselip"],
    },
    en: {
      name: "First-Floor Shared Bathroom",
      description:
        "Clean ground-floor shared bathroom with bright wall tiles, seated toilet, shower, and good ventilation.",
      facilities: ["Seated Toilet", "Shower", "Non-Slip Floor Tiles"],
    },
  },
  "ar-nac-laundry-1f": {
    id: {
      name: "Area Cuci & Utilitas Belakang",
      description:
        "Area cuci belakang lantai satu yang dilengkapi mesin cuci bersama dan rak jemur lipat.",
      facilities: ["Mesin Cuci Bersama", "Area Cuci"],
    },
    en: {
      name: "Rear Laundry & Utility Area",
      description:
        "Ground-floor rear utility area equipped with a shared washing machine and folding drying rack.",
      facilities: ["Shared Washing Machine", "Laundry Area"],
    },
  },
  "ar-nac-hall-2f": {
    id: {
      name: "Koridor & Ruang Santai Lantai 2",
      description:
        "Koridor lantai dua di ujung tangga beton yang menghubungkan kamar lantai atas, balkon depan, kamar mandi lantai dua, dan area jemuran belakang.",
      facilities: [
        "Akses Balkon Depan",
        "Tangga ke Lantai 1",
        "Wi-Fi Repeater",
        "Meteran kWh Lantai 2",
      ],
    },
    en: {
      name: "Second-Floor Corridor & Lounge",
      description:
        "Upper hallway at the top of the concrete stairs linking second-floor rooms, the front balcony, 2F bathroom, and rear drying terrace.",
      facilities: [
        "Front Balcony Access",
        "Stairs to 1F",
        "Wi-Fi Repeater",
        "2F Electric Meters",
      ],
    },
  },
  "ar-nac-balcony-2f": {
    id: {
      name: "Balkon Depan Lantai 2",
      description:
        "Balkon teduh lantai dua menghadap jalan depan dengan pagar besi horizontal putih dan tanaman pot.",
      facilities: [
        "Pagar Besi Horizontal",
        "Teras Teduh Lantai 2",
        "Tanaman Pot",
      ],
    },
    en: {
      name: "Second-Floor Front Balcony",
      description:
        "Shaded upper balcony facing the front street and canopy with white horizontal steel railings and potted plants.",
      facilities: [
        "Horizontal Steel Railing",
        "Shaded 2F Terrace",
        "Potted Plants",
      ],
    },
  },
  "ar-nac-201": {
    id: {
      name: "Kamar N-201 · Putra Non-AC (Lantai 2 Depan)",
      description:
        "Kamar lantai dua menghadap depan dengan pencahayaan alami yang baik, pintu kayu, jendela nako, spring bed, lemari cermin 2 pintu, meja belajar, dan kipas angin.",
      facilities: [
        "Spring Bed & Dipan",
        "Lemari Kayu 2 Pintu + Cermin",
        "Meja Belajar & Kursi Putar",
        "Jendela Depan & Nako",
        "Kipas Angin & Wi-Fi",
      ],
    },
    en: {
      name: "Room N-201 · Men's Non-AC (2F Front)",
      description:
        "Bright front-facing second-floor room with wood door, louver windows, spring bed, 2-door mirrored wardrobe, study desk with swivel chair, and fan.",
      facilities: [
        "Spring Bed & Frame",
        "2-Door Mirrored Wardrobe",
        "Study Desk & Swivel Chair",
        "Front Louver Window",
        "Fan & Wi-Fi",
      ],
    },
  },
  "ar-nac-202": {
    id: {
      name: "Kamar N-202 · Putra Non-AC (Lantai 2 Belakang)",
      description:
        "Kamar lantai dua di posisi tenang dekat area jemuran atas, lengkap dengan spring bed, lemari kayu 2 pintu bercermin, meja belajar beserta kursi putar, jendela nako berteralis, dan kipas angin.",
      facilities: [
        "Spring Bed & Dipan",
        "Lemari Kayu 2 Pintu + Cermin",
        "Meja Belajar & Kursi Putar",
        "Jendela Nako Berteralis",
        "Kipas Angin & Wi-Fi",
      ],
    },
    en: {
      name: "Room N-202 · Men's Non-AC (2F Rear)",
      description:
        "Quiet rear second-floor room near the upper drying terrace, equipped with a spring bed, 2-door mirrored wardrobe, study desk with swivel chair, grilled louver window, and fan.",
      facilities: [
        "Spring Bed & Frame",
        "2-Door Mirrored Wardrobe",
        "Study Desk & Swivel Chair",
        "Grilled Louver Window",
        "Fan & Wi-Fi",
      ],
    },
  },
  "ar-nac-jemuran-2f": {
    id: {
      name: "Area Jemuran Lantai 2",
      description:
        "Teras jemuran terbuka di bagian belakang lantai dua dengan paparan sinar matahari dan aliran angin langsung.",
      facilities: [
        "Jemuran Pakaian",
        "Sinar Matahari Langsung",
        "Dekat KM Lantai 2",
      ],
    },
    en: {
      name: "Second-Floor Drying Terrace",
      description:
        "Open-air drying terrace at the back of the second floor with direct sunlight and natural airflow.",
      facilities: [
        "Clothes Drying Space",
        "Direct Sunlight",
        "Near 2F Bathroom",
      ],
    },
  },
  "ar-nac-bath-2f": {
    id: {
      name: "Kamar Mandi Bersama Lantai 2",
      description:
        "Kamar mandi bersama lantai dua dilengkapi kloset duduk, shower, dan keramik lantai antiselip.",
      facilities: ["Kloset Duduk", "Shower", "Keramik Antiselip"],
    },
    en: {
      name: "Second-Floor Shared Bathroom",
      description:
        "Upper-level shared bathroom fitted with a seated toilet, shower, and non-slip ceramic flooring.",
      facilities: ["Seated Toilet", "Shower", "Non-Slip Floor Tiles"],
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
