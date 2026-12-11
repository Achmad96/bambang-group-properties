import type { Locale } from "./config";

export interface UITranslations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brandSubtitle: string;
    allProperties: string;
    harmoni: string;
    raihanAc: string;
    raihanNonAc: string;
    ownerPortal: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    availabilityStrip: (openUnits: number) => string;
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    statProperties: string;
    statOpenUnits: string;
    statRooms: string;
    featuredCaptionLabel: string;
    featuredRentSuffix: string;
    alsoAvailable: string;
    viewListing: string;
  };
  catalog: {
    sectionIndex: string;
    eyebrow: string;
    heading: string;
    filterAll: string;
    filterCampur: string;
    filterPutri: string;
    filterPutra: string;
    emptyState: string;
    resetFilter: string;
    unitsOpen: (available: number, total: number) => string;
    houseAvailable: string;
    houseLeased: string;
    monthlyRate: string;
    perMonthShort: string;
    locationLabel: string;
    availabilityLabel: string;
    view3D: string;
    whatsapp: string;
    mamikos: string;
  };
  guide: {
    sectionIndex: string;
    eyebrow: string;
    heading: string;
    lead: string;
    districtsNote: string;
    steps: {
      number: string;
      title: string;
      body: string;
    }[];
  };
  footer: {
    tagline: string;
    locationsHeading: string;
    propertiesHeading: string;
    managementHeading: string;
    ownerPortal: string;
    copyright: (year: number) => string;
  };
  status: {
    available: string;
    occupied: string;
    maintenance: string;
    maintenanceShort: string;
    included: string;
  };
  gender: {
    campur: string;
    putri: string;
    putra: string;
  };
  explorer: {
    backToAll: string;
    roomsAvailable: (available: number, total: number) => string;
    wholeHouseAvailable: string;
    wholeHouseLeased: string;
    viewOnMamikos: string;
    walkInterior: string;
    whatsappOwner: string;
    loading3DTitle: string;
    loading3DSubtitle: string;
    inspectRoomHeader: (count: number) => string;
    clickToFocus: string;
    floorLabel: (floorNumber: number) => string;
    monthlyRent: string;
    securityDeposit: string;
    wholeHouseRent: string;
    roomDimensionsLabel: string;
    sharedSpaceNote: string;
    featuresHeading: string;
    stepInsideRoom: (code: string) => string;
    inquireRoomWa: (code: string) => string;
    inquirePropertyWa: (name: string) => string;
    directoryEyebrow: string;
    directoryHeading: (name: string) => string;
    allFloors: string;
    sharedBadge: string;
    interiorBadge: string;
    inspectBtn: string;
    walkInBtn: string;
    highlightsHeading: string;
    rulesHeading: string;
    locationHeading: string;
    mapTitle: (name: string) => string;
  };
  viewer: {
    dollhouseMode: string;
    walkthroughMode: string;
    exterior: string;
    floorCutaway: (floorNumber: number) => string;
    statusOverlay: string;
    statusOverlayTitle: string;
    day: string;
    evening: string;
    lightingTitle: string;
    resetCameraTitle: string;
    dollhouseHint: string;
    standingInside: (floorNumber: number) => string;
    walkthroughFallback: string;
    walkthroughHint: string;
  };
  admin: {
    loginHeading: string;
    loginSubtitle: string;
    passcodeLabel: string;
    passcodePlaceholder: string;
    signIn: string;
    signingIn: string;
    invalidPasscode: string;
    signInError: string;
    demoPasscodePrefix: string;
    demoPasscodeSuffix: string;
    consoleEyebrow: string;
    consoleHeading: string;
    signOut: string;
    kpiProperties: string;
    kpiUnits: string;
    kpiAvailable: string;
    kpiOccupancy: string;
    openLive3D: string;
    settingsHeading: string;
    settingsSubtitle: string;
    whatsappLabel: string;
    districtLabel: string;
    addressLabel: string;
    leaseStatusLabel: string;
    monthlyRentIdr: string;
    depositIdr: string;
    saving: string;
    saveSettings: string;
    roomsHeading: (count: number) => string;
    roomsSubtitle: string;
    rentSummary: (rent: string, deposit: string) => string;
    sharedSpaceLabel: string;
    spaceBadge: string;
    editBtn: string;
    editingPrefix: (code: string) => string;
    roomDisplayName: string;
    statusLabel: string;
    areaLabel: string;
    descriptionLabel: string;
    facilitiesLabel: string;
    cancel: string;
    saveChanges: string;
    toastRoomStatus: string;
    toastRoomStatusErr: string;
    toastRoomSaved: (name: string) => string;
    toastRoomSaveErr: string;
    toastPropSaved: string;
    toastPropSaveErr: string;
  };
  notFound: {
    code: string;
    heading: string;
    body: string;
    cta: string;
  };
  whatsapp: {
    boardingRoom: (propertyName: string, roomName: string, rent: string) => string;
    rentedHouse: (propertyName: string, pricePart: string) => string;
    general: (propertyName: string) => string;
  };
}

export const TRANSLATIONS: Record<Locale, UITranslations> = {
  id: {
    meta: {
      title: "Bambang Group — Kost & Kontrakan Surabaya",
      description:
        "Daftar kost putri, kost putra, dan kontrakan mezzanine di Sukolilo dan Wonokromo, Surabaya. Lihat denah 3D, foto asli ruang, dan ketersediaan kamar langsung dari pengelola.",
    },
    nav: {
      brandSubtitle: "Properti Surabaya",
      allProperties: "Semua Hunian",
      harmoni: "Harmoni Mezzanine",
      raihanAc: "Achmad Raihan AC",
      raihanNonAc: "Achmad Raihan Non-AC",
      ownerPortal: "Pengelola",
      languageLabel: "Bahasa",
      menuOpen: "Buka menu",
      menuClose: "Tutup menu",
    },
    hero: {
      eyebrow: "Sukolilo & Wonokromo · Surabaya",
      availabilityStrip: (openUnits) =>
        openUnits > 0
          ? `${openUnits} unit tersedia hari ini`
          : "Seluruh unit sedang terisi",
      headline: "Kost dan kontrakan di Surabaya, terbuka dilihat sebelum survei.",
      lead: "Tiga hunian milik Bambang Group di Sukolilo dan Wonokromo: Kontrakan Mezzanine Kost Harmoni, Kost Achmad Raihan AC, dan Tipe Non-AC. Cek tata ruang 3D, foto lapangan, serta tarif bulanan langsung tanpa perantara.",
      primaryCta: "Lihat Daftar Hunian",
      secondaryCta: "Buka Denah Mezzanine 3D",
      statProperties: "Lokasi di Surabaya",
      statOpenUnits: "Unit Tersedia",
      statRooms: "Ruang Terpetakan",
      featuredCaptionLabel: "Sorotan · Sukolilo",
      featuredRentSuffix: "/ bulan",
      alsoAvailable: "Hunian lainnya",
      viewListing: "Buka denah",
    },
    catalog: {
      sectionIndex: "01",
      eyebrow: "Daftar Hunian",
      heading: "Pilih lokasi dan tipe kamar yang sesuai",
      filterAll: "Semua",
      filterCampur: "Campur",
      filterPutri: "Putri",
      filterPutra: "Putra",
      emptyState: "Belum ada hunian untuk kategori ini.",
      resetFilter: "Tampilkan semua",
      unitsOpen: (available, total) => `${available} dari ${total} kamar kosong`,
      houseAvailable: "Unit tersedia",
      houseLeased: "Sedang tersewa",
      monthlyRate: "Tarif mulai",
      perMonthShort: "/bln",
      locationLabel: "Kawasan",
      availabilityLabel: "Status",
      view3D: "Lihat Denah 3D",
      whatsapp: "WhatsApp",
      mamikos: "Mamikos",
    },
    guide: {
      sectionIndex: "02",
      eyebrow: "Sebelum Datang Survei",
      heading: "Cara memeriksa kamar dari jarak jauh",
      lead: "Bagi mahasiswa maupun pekerja dari luar kota yang mencari tempat tinggal di Surabaya Timur atau Selatan, survei lokasi sering menyita waktu. Setiap properti kami sajikan dengan potongan denah 3D dan foto asli agar Anda tahu posisi jendela, tangga, dapur, dan ukuran kamar sebelum datang.",
      districtsNote:
        "Akses dekat kawasan kampus ITS, UNAIR, dan koridor Wonokromo–Darmo.",
      steps: [
        {
          number: "01",
          title: "Cek potongan tiap lantai",
          body: "Pilih lantai satu, lantai dua, atau tampak luar untuk melihat letak kamar terhadap koridor, tangga, parkir motor, dan area jemuran.",
        },
        {
          number: "02",
          title: "Masuk ke sudut pandang kamar",
          body: "Buka mode jalan untuk melihat proporsi tempat tidur, lemari, meja belajar, serta bukaan jendela secara langsung di tiap ruang.",
        },
        {
          number: "03",
          title: "Hubungi pengelola langsung",
          body: "Jika sudah cocok, kirim pesan WhatsApp dari halaman kamar agar jadwal kunjungan langsung ditangani pengelola tanpa biaya perantara.",
        },
      ],
    },
    footer: {
      tagline:
        "Pengelolaan kost dan rumah kontrakan langsung oleh pemilik di Surabaya Timur dan Surabaya Selatan.",
      locationsHeading: "Kawasan",
      propertiesHeading: "Daftar Properti",
      managementHeading: "Pengelolaan",
      ownerPortal: "Masuk Portal Pengelola",
      copyright: (year) => `© ${year} Bambang Group Properties · Surabaya`,
    },
    status: {
      available: "Tersedia",
      occupied: "Terisi",
      maintenance: "Perawatan",
      maintenanceShort: "Rawat",
      included: "Termasuk",
    },
    gender: {
      campur: "Kost Campur",
      putri: "Kost Putri",
      putra: "Kost Putra",
    },
    explorer: {
      backToAll: "Kembali ke daftar hunian",
      roomsAvailable: (available, total) =>
        `${available} dari ${total} kamar tersedia`,
      wholeHouseAvailable: "Tersedia untuk disewa",
      wholeHouseLeased: "Sedang tersewa",
      viewOnMamikos: "Buka di Mamikos",
      walkInterior: "Masuk ke Dalam",
      whatsappOwner: "WhatsApp Pengelola",
      loading3DTitle: "Memuat model bangunan 3D…",
      loading3DSubtitle: "Menyiapkan ruang, pencahayaan, dan mode jelajah",
      inspectRoomHeader: (count) => `Pilih Ruang (${count})`,
      clickToFocus: "Klik untuk fokus",
      floorLabel: (floorNumber) => `Lantai ${floorNumber}`,
      monthlyRent: "Sewa bulanan",
      securityDeposit: "Deposit jaminan",
      wholeHouseRent: "Sewa satu unit",
      roomDimensionsLabel: "Ukuran ruang",
      sharedSpaceNote: "Area bersama · Termasuk untuk seluruh penghuni",
      featuresHeading: "Fasilitas & Dimensi",
      stepInsideRoom: (code) => `Masuk & Keliling ${code}`,
      inquireRoomWa: (code) => `Tanya Kamar ${code} via WhatsApp`,
      inquirePropertyWa: (name) => `Tanya ${name} via WhatsApp`,
      directoryEyebrow: "Rincian Ruang",
      directoryHeading: (name) => `Daftar Ruang di ${name}`,
      allFloors: "Semua Lantai",
      sharedBadge: "Area Bersama",
      interiorBadge: "Interior",
      inspectBtn: "Lihat Denah",
      walkInBtn: "Masuk",
      highlightsHeading: "Keunggulan Bangunan",
      rulesHeading: "Ketentuan Hunian",
      locationHeading: "Lokasi & Sekitar",
      mapTitle: (name) => `Peta lokasi ${name}`,
    },
    viewer: {
      dollhouseMode: "Denah 3D",
      walkthroughMode: "Masuk Ruang",
      exterior: "Tampak Luar",
      floorCutaway: (floorNumber) => `Lt. ${floorNumber}`,
      statusOverlay: "Warna Status",
      statusOverlayTitle: "Tampilkan atau sembunyikan warna status kamar",
      day: "Siang",
      evening: "Malam",
      lightingTitle: "Ganti pencahayaan siang atau malam",
      resetCameraTitle: "Atur ulang sudut kamera 3D",
      dollhouseHint: "Geser untuk memutar · Gulir untuk zoom · Klik ruang",
      standingInside: (floorNumber) => `Di dalam ruang · Lantai ${floorNumber}`,
      walkthroughFallback: "Jelajah Interior",
      walkthroughHint:
        "Geser untuk menoleh 360° · Klik titik lantai atau tombol WASD untuk berpindah",
    },
    admin: {
      loginHeading: "Portal Pengelola",
      loginSubtitle:
        "Perbarui status kamar, tarif sewa, fasilitas, dan nomor WhatsApp. Perubahan langsung tampil pada denah 3D.",
      passcodeLabel: "Kode Akses Pengelola",
      passcodePlaceholder: "Masukkan kode akses",
      signIn: "Masuk ke Panel",
      signingIn: "Memverifikasi…",
      invalidPasscode: "Kode akses tidak sesuai.",
      signInError: "Gagal masuk. Silakan coba kembali.",
      demoPasscodePrefix: "Kode akses demo:",
      demoPasscodeSuffix: "(dapat diubah melalui ADMIN_PASSCODE di .env.local).",
      consoleEyebrow: "Panel Pengelola",
      consoleHeading: "Kelola Properti Bambang Group",
      signOut: "Keluar",
      kpiProperties: "Total Properti",
      kpiUnits: "Unit Sewaan",
      kpiAvailable: "Kosong Hari Ini",
      kpiOccupancy: "Tingkat Hunian",
      openLive3D: "Buka Halaman 3D",
      settingsHeading: "Pengaturan Properti",
      settingsSubtitle:
        "Perubahan nomor WhatsApp dan alamat langsung berlaku di situs.",
      whatsappLabel: "Nomor WhatsApp (kode negara tanpa tanda +)",
      districtLabel: "Kawasan / Kecamatan",
      addressLabel: "Alamat Lengkap",
      leaseStatusLabel: "Status Sewa Unit",
      monthlyRentIdr: "Sewa Bulanan (Rp)",
      depositIdr: "Deposit (Rp)",
      saving: "Menyimpan…",
      saveSettings: "Simpan Pengaturan",
      roomsHeading: (count) => `Daftar Ruang & Status (${count} ruang)`,
      roomsSubtitle:
        "Ubah status kamar dalam satu klik untuk memperbarui tanda pada denah 3D.",
      rentSummary: (rent, deposit) => `${rent} / bulan · Deposit ${deposit}`,
      sharedSpaceLabel: "Area bersama / interior",
      spaceBadge: "Ruang",
      editBtn: "Ubah",
      editingPrefix: (code) => `Mengubah ${code}`,
      roomDisplayName: "Nama Ruang",
      statusLabel: "Status",
      areaLabel: "Luas (m²)",
      descriptionLabel: "Deskripsi",
      facilitiesLabel: "Fasilitas (pisahkan dengan koma)",
      cancel: "Batal",
      saveChanges: "Simpan Perubahan",
      toastRoomStatus: "Status kamar diperbarui di denah 3D.",
      toastRoomStatusErr: "Gagal memperbarui status kamar.",
      toastRoomSaved: (name) => `Perubahan untuk ${name} tersimpan.`,
      toastRoomSaveErr: "Gagal menyimpan detail kamar.",
      toastPropSaved: "Pengaturan properti tersimpan.",
      toastPropSaveErr: "Gagal menyimpan pengaturan properti.",
    },
    notFound: {
      code: "404 · Halaman Tidak Ditemukan",
      heading: "Properti tidak ditemukan",
      body: "Alamat tautan mungkin telah berubah atau hunian tidak lagi terdaftar. Lihat seluruh kost dan kontrakan yang tersedia di halaman utama.",
      cta: "Kembali ke Halaman Utama",
    },
    whatsapp: {
      boardingRoom: (propertyName, roomName, rent) =>
        `Halo pengelola Bambang Group, saya melihat denah 3D ${propertyName} dan berminat dengan ${roomName} (${rent}/bulan). Apakah kamar tersebut masih tersedia untuk survei?`,
      rentedHouse: (propertyName, pricePart) =>
        `Halo pengelola Bambang Group, saya melihat denah 3D ${propertyName}${pricePart}. Apakah unit tersebut masih tersedia untuk jadwal survei?`,
      general: (propertyName) =>
        `Halo pengelola Bambang Group, saya ingin menanyakan ketersediaan kamar di ${propertyName}.`,
    },
  },

  en: {
    meta: {
      title: "Bambang Group — Surabaya Boarding Houses & Rented Homes",
      description:
        "Boarding houses and mezzanine rented homes in Sukolilo and Wonokromo, Surabaya. Inspect 3D floorplans, real site photos, and live availability directly from the owner.",
    },
    nav: {
      brandSubtitle: "Surabaya Properties",
      allProperties: "All Properties",
      harmoni: "Harmoni Mezzanine",
      raihanAc: "Achmad Raihan AC",
      raihanNonAc: "Achmad Raihan Non-AC",
      ownerPortal: "Owner Portal",
      languageLabel: "Language",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      eyebrow: "Sukolilo & Wonokromo · Surabaya",
      availabilityStrip: (openUnits) =>
        openUnits > 0
          ? `${openUnits} units open today`
          : "All units currently occupied",
      headline: "Surabaya boarding houses and rentals, open to inspect before you visit.",
      lead: "Three owner-managed properties in Sukolilo and Wonokromo: Kontrakan Mezzanine Kost Harmoni, Kost Achmad Raihan AC, and the Non-AC wing. Review 3D floorplans, real site photography, and monthly rates with no broker involved.",
      primaryCta: "Browse Properties",
      secondaryCta: "Open Mezzanine 3D Plan",
      statProperties: "Surabaya Sites",
      statOpenUnits: "Units Available",
      statRooms: "Mapped Spaces",
      featuredCaptionLabel: "Featured · Sukolilo",
      featuredRentSuffix: "/ month",
      alsoAvailable: "Other residences",
      viewListing: "Open 3D plan",
    },
    catalog: {
      sectionIndex: "01",
      eyebrow: "Property Index",
      heading: "Choose a neighborhood and room type",
      filterAll: "All",
      filterCampur: "Mixed",
      filterPutri: "Women Only",
      filterPutra: "Men Only",
      emptyState: "No properties match this category right now.",
      resetFilter: "Show all properties",
      unitsOpen: (available, total) => `${available} of ${total} rooms open`,
      houseAvailable: "Unit open",
      houseLeased: "Currently leased",
      monthlyRate: "Starting at",
      perMonthShort: "/mo",
      locationLabel: "District",
      availabilityLabel: "Status",
      view3D: "Inspect in 3D",
      whatsapp: "WhatsApp",
      mamikos: "Mamikos",
    },
    guide: {
      sectionIndex: "02",
      eyebrow: "Before You Visit",
      heading: "How to review each room from anywhere",
      lead: "If you are moving to East or South Surabaya for university or work, touring listings in person takes hours. Each building includes a floor-by-floor 3D plan and real room photos so you can check daylight, stair placement, kitchens, and room sizes beforehand.",
      districtsNote:
        "Convenient to ITS, UNAIR, and the Wonokromo–Darmo corridor.",
      steps: [
        {
          number: "01",
          title: "Slice floor by floor",
          body: "Switch between the exterior, first floor, and second floor to see how rooms sit relative to hallways, stairs, scooter parking, and drying areas.",
        },
        {
          number: "02",
          title: "Step inside at eye level",
          body: "Enter walkthrough view to check bed clearance, wardrobe storage, study desks, and window ventilation across every room.",
        },
        {
          number: "03",
          title: "Message the owner directly",
          body: "Once a room fits your needs, send a WhatsApp message straight from the room panel to arrange a viewing with zero agent fees.",
        },
      ],
    },
    footer: {
      tagline:
        "Owner-managed boarding houses and rented homes across East and South Surabaya.",
      locationsHeading: "Districts",
      propertiesHeading: "Properties",
      managementHeading: "Management",
      ownerPortal: "Owner Portal Sign-In",
      copyright: (year) => `© ${year} Bambang Group Properties · Surabaya`,
    },
    status: {
      available: "Available",
      occupied: "Occupied",
      maintenance: "Maintenance",
      maintenanceShort: "Maint.",
      included: "Included",
    },
    gender: {
      campur: "Mixed Boarding",
      putri: "Women Only",
      putra: "Men Only",
    },
    explorer: {
      backToAll: "Back to all properties",
      roomsAvailable: (available, total) =>
        `${available} of ${total} rooms available`,
      wholeHouseAvailable: "Available for rent",
      wholeHouseLeased: "Currently leased",
      viewOnMamikos: "View on Mamikos",
      walkInterior: "Walk Inside",
      whatsappOwner: "WhatsApp Owner",
      loading3DTitle: "Loading 3D building model…",
      loading3DSubtitle: "Preparing rooms, lighting, and interior walkthrough",
      inspectRoomHeader: (count) => `Select Room (${count})`,
      clickToFocus: "Click to focus",
      floorLabel: (floorNumber) => `Floor ${floorNumber}`,
      monthlyRent: "Monthly rent",
      securityDeposit: "Security deposit",
      wholeHouseRent: "Whole-unit rent",
      roomDimensionsLabel: "Room size",
      sharedSpaceNote: "Shared space · Included for all residents",
      featuresHeading: "Features & Dimensions",
      stepInsideRoom: (code) => `Walk Inside ${code}`,
      inquireRoomWa: (code) => `Inquire About ${code} on WhatsApp`,
      inquirePropertyWa: (name) => `Inquire About ${name} on WhatsApp`,
      directoryEyebrow: "Space Directory",
      directoryHeading: (name) => `All Spaces in ${name}`,
      allFloors: "All Floors",
      sharedBadge: "Shared",
      interiorBadge: "Interior",
      inspectBtn: "Inspect",
      walkInBtn: "Walk In",
      highlightsHeading: "Property Highlights",
      rulesHeading: "House Rules & Terms",
      locationHeading: "Location & Area",
      mapTitle: (name) => `${name} location map`,
    },
    viewer: {
      dollhouseMode: "3D Plan",
      walkthroughMode: "Walk Inside",
      exterior: "Exterior",
      floorCutaway: (floorNumber) => `Floor ${floorNumber}`,
      statusOverlay: "Status Tint",
      statusOverlayTitle: "Toggle room availability floor tint",
      day: "Day",
      evening: "Evening",
      lightingTitle: "Switch between daytime and evening light",
      resetCameraTitle: "Reset 3D camera view",
      dollhouseHint: "Drag to orbit · Scroll to zoom · Click any room",
      standingInside: (floorNumber) => `Inside room · Floor ${floorNumber}`,
      walkthroughFallback: "Interior Walkthrough",
      walkthroughHint:
        "Drag to look around · Click floor rings or press WASD to move",
    },
    admin: {
      loginHeading: "Owner Portal",
      loginSubtitle:
        "Update room availability, monthly rents, facilities, and WhatsApp contact numbers. Changes sync directly to the 3D models.",
      passcodeLabel: "Owner Passcode",
      passcodePlaceholder: "Enter passcode",
      signIn: "Sign In",
      signingIn: "Signing in…",
      invalidPasscode: "Invalid passcode.",
      signInError: "Could not sign in. Please try again.",
      demoPasscodePrefix: "Demo passcode:",
      demoPasscodeSuffix: "(change anytime via ADMIN_PASSCODE in .env.local).",
      consoleEyebrow: "Owner Console",
      consoleHeading: "Bambang Group Portfolio",
      signOut: "Sign Out",
      kpiProperties: "Properties",
      kpiUnits: "Rentable Units",
      kpiAvailable: "Open Today",
      kpiOccupancy: "Occupancy",
      openLive3D: "Open 3D View",
      settingsHeading: "Property Settings",
      settingsSubtitle:
        "Updates WhatsApp inquiry links and listing details immediately.",
      whatsappLabel: "WhatsApp Number (country code without +)",
      districtLabel: "District / Area",
      addressLabel: "Full Address",
      leaseStatusLabel: "Whole-Unit Lease Status",
      monthlyRentIdr: "Monthly Rent (IDR)",
      depositIdr: "Deposit (IDR)",
      saving: "Saving…",
      saveSettings: "Save Settings",
      roomsHeading: (count) => `Rooms & Availability (${count} spaces)`,
      roomsSubtitle:
        "Toggle room availability in one click to update 3D floorplan indicators.",
      rentSummary: (rent, deposit) => `${rent} / mo · Deposit ${deposit}`,
      sharedSpaceLabel: "Shared / interior space",
      spaceBadge: "Space",
      editBtn: "Edit",
      editingPrefix: (code) => `Editing ${code}`,
      roomDisplayName: "Room Display Name",
      statusLabel: "Status",
      areaLabel: "Area (m²)",
      descriptionLabel: "Description",
      facilitiesLabel: "Facilities (comma-separated)",
      cancel: "Cancel",
      saveChanges: "Save Changes",
      toastRoomStatus: "Room status updated in the 3D viewer.",
      toastRoomStatusErr: "Failed to update room status.",
      toastRoomSaved: (name) => `Saved changes for ${name}.`,
      toastRoomSaveErr: "Failed to save room details.",
      toastPropSaved: "Property settings updated.",
      toastPropSaveErr: "Failed to save property settings.",
    },
    notFound: {
      code: "404 · Not Found",
      heading: "We could not find that property",
      body: "The listing URL may have moved or is no longer active. Return to the main directory to browse all Surabaya boarding houses and rentals.",
      cta: "Back to All Properties",
    },
    whatsapp: {
      boardingRoom: (propertyName, roomName, rent) =>
        `Hello Bambang Group, I checked the 3D floorplan for ${propertyName} and I am interested in ${roomName} (${rent}/month). Is it available for a viewing?`,
      rentedHouse: (propertyName, pricePart) =>
        `Hello Bambang Group, I checked the 3D floorplan for ${propertyName}${pricePart}. Could we arrange a viewing?`,
      general: (propertyName) =>
        `Hello Bambang Group, I would like to ask about room availability at ${propertyName}.`,
    },
  },
};
