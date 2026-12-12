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
  editor: {
    workspaceOverview: string;
    workspace3DEditor: string;
    edit3DRoomBtn: string;
    loadingStudio: string;
    studioEyebrow: string;
    unsavedBadge: string;
    roomsUnit: string;
    furnitureUnit: string;
    floorsUnit: string;
    discardBtn: string;
    saveModelBtn: string;
    previewPublicBtn: string;
    tabFurniture: string;
    tabRooms: string;
    tabBuilding: string;
    topPlan: string;
    walkPreview: string;
    snapLabel: string;
    snapOff: string;
    toggleGrid: string;
    toggleLabels: string;
    focusRoom: string;
    placingBanner: (itemName: string) => string;
    placingHint: string;
    viewportHint: string;
    searchFurniture: string;
    allCategories: string;
    catalogTip: string;
    noFurnitureMatch: string;
    quickDropTitle: string;
    quickAddBtn: string;
    addRoomHeading: (floorNumber: number) => string;
    noRoomsOnFloor: string;
    itemCount: (count: number) => string;
    duplicateBtn: string;
    deleteBtn: string;
    structureSection: string;
    floorCountLabel: string;
    floorHeightLabel: string;
    lotWidthLabel: string;
    lotDepthLabel: string;
    exteriorWallColor: string;
    accentWoodColor: string;
    compoundNotice: string;
    switchStandardLot: string;
    roofSection: string;
    autoFitRoof: string;
    roofStyleLabel: string;
    colorLabel: string;
    widthLabel: string;
    depthLabel: string;
    stairsSection: string;
    addStairBtn: string;
    noStairs: string;
    directionLabel: string;
    styleLabel: string;
    blueprintActions: string;
    blankBlueprintBtn: string;
    resetSeedBtn: string;
    confirmBlankMsg: string;
    confirmResetMsg: string;
    confirmYes: string;
    emptyInspectorTitle: string;
    emptyInspectorBody: string;
    backToRoom: (code: string) => string;
    positionLabel: string;
    centerBtn: string;
    rotationLabel: string;
    scaleLabel: string;
    assignedRoomLabel: string;
    roomItemsHeading: (count: number) => string;
    roomCodeLabel: string;
    categoryLabel: string;
    floorLabel: string;
    rentableRoomLabel: string;
    dimensionsSection: string;
    floorMaterialLabel: string;
    wallColorLabel: string;
    openCeilingLabel: string;
    wallsSection: string;
    wallSolid: string;
    wallOpen: string;
    wallRail: string;
    railingStyleLabel: string;
    railGlass: string;
    railWhiteBars: string;
    railHorizontal: string;
    openingsSection: string;
    doorShort: string;
    windowShort: string;
    noOpenings: string;
    sideLabel: string;
    widthShort: string;
    noFurnitureInRoom: string;
    toastSaved: string;
    toastSaveErr: string;
    toastResetDone: string;
    toastResetErr: string;
    toastRoofFitted: string;
    toastBlankReady: string;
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
    editor: {
      workspaceOverview: "Unit & Pengaturan",
      workspace3DEditor: "Editor Bangunan 3D",
      edit3DRoomBtn: "3D",
      loadingStudio: "Menyiapkan studio desain 3D & katalog furnitur rumah tangga",
      studioEyebrow: "Studio Desain 3D",
      unsavedBadge: "Belum Tersimpan",
      roomsUnit: "ruang",
      furnitureUnit: "furnitur",
      floorsUnit: "lantai",
      discardBtn: "Batal Ubah",
      saveModelBtn: "Simpan Model 3D",
      previewPublicBtn: "Lihat Publik",
      tabFurniture: "Furnitur",
      tabRooms: "Ruang",
      tabBuilding: "Gedung",
      topPlan: "Denah Atas",
      walkPreview: "Jelajah",
      snapLabel: "Snap",
      snapOff: "Bebas",
      toggleGrid: "Tampilkan / sembunyikan grid lantai",
      toggleLabels: "Tampilkan / sembunyikan label ruang",
      focusRoom: "Fokus kamera ke ruang terpilih",
      placingBanner: (itemName) => `Menempatkan: ${itemName} · Klik lantai ruang`,
      placingHint: "Klik lantai ruang untuk meletakkan · Tahan Shift untuk beberapa kali · R putar · Esc batal",
      viewportHint: "Klik & seret furnitur untuk memindah · R putar 90° · Del hapus · Ctrl+Z undo",
      searchFurniture: "Cari furnitur rumah tangga…",
      allCategories: "Semua",
      catalogTip: "Klik item untuk menempatkan di 3D, atau tekan + Tambah ke tengah ruang aktif.",
      noFurnitureMatch: "Furnitur tidak ditemukan.",
      quickDropTitle: "Langsung tambah ke tengah ruang terpilih",
      quickAddBtn: "Tambah",
      addRoomHeading: (floorNumber) => `Tambah Ruang (Lantai ${floorNumber})`,
      noRoomsOnFloor: "Belum ada ruang di lantai ini.",
      itemCount: (count) => `${count} furnitur terpasang`,
      duplicateBtn: "Duplikat",
      deleteBtn: "Hapus",
      structureSection: "Struktur & Lahan",
      floorCountLabel: "Jumlah Lantai",
      floorHeightLabel: "Tinggi Lantai (m)",
      lotWidthLabel: "Lebar Lahan (m)",
      lotDepthLabel: "Panjang Lahan (m)",
      exteriorWallColor: "Dinding Luar",
      accentWoodColor: "Aksen Kayu",
      compoundNotice: "Bangunan ini menggunakan fasad kompleks khusus. Beralih ke lahan standar jika ingin merancang bentuk bangunan bebas.",
      switchStandardLot: "Gunakan Lahan Standar",
      roofSection: "Atap Bangunan",
      autoFitRoof: "Sesuaikan Ruang",
      roofStyleLabel: "Model Atap",
      colorLabel: "Warna",
      widthLabel: "Lebar (m)",
      depthLabel: "Panjang (m)",
      stairsSection: "Tangga",
      addStairBtn: "Tambah",
      noStairs: "Belum ada tangga antar lantai.",
      directionLabel: "Arah",
      styleLabel: "Model",
      blueprintActions: "Reset Denah",
      blankBlueprintBtn: "Mulai dari Denah Kosong",
      resetSeedBtn: "Kembalikan Model Awal",
      confirmBlankMsg: "Ganti seluruh ruang menjadi 1 ruang kosong baru? (Belum tersimpan hingga Anda klik Simpan)",
      confirmResetMsg: "Kembalikan model 3D properti ini ke denah bawaan awal?",
      confirmYes: "Ya, Lanjutkan",
      emptyInspectorTitle: "Pilih Ruang atau Furnitur",
      emptyInspectorBody: "Klik ruang atau furnitur pada tampilan 3D untuk mengatur posisi, ukuran, warna, pintu, dan jendela.",
      backToRoom: (code) => `Kembali ke ruang ${code}`,
      positionLabel: "Posisi di Ruang",
      centerBtn: "Tengah",
      rotationLabel: "Rotasi",
      scaleLabel: "Skala",
      assignedRoomLabel: "Pindahkan ke Ruang",
      roomItemsHeading: (count) => `Furnitur di Ruang Ini (${count})`,
      roomCodeLabel: "Kode",
      categoryLabel: "Kategori",
      floorLabel: "Lantai",
      rentableRoomLabel: "Unit dapat disewakan",
      dimensionsSection: "Ukuran & Koordinat",
      floorMaterialLabel: "Material Lantai",
      wallColorLabel: "Warna Dinding",
      openCeilingLabel: "Tanpa Plafon",
      wallsSection: "Dinding & Railing",
      wallSolid: "Dinding",
      wallOpen: "Terbuka",
      wallRail: "Railing",
      railingStyleLabel: "Model Railing",
      railGlass: "Kaca & Kayu",
      railWhiteBars: "Besi Putih Vertikal",
      railHorizontal: "Besi Horizontal",
      openingsSection: "Pintu & Jendela",
      doorShort: "Pintu",
      windowShort: "Jendela",
      noOpenings: "Belum ada pintu atau jendela di ruang ini.",
      sideLabel: "Sisi",
      widthShort: "Lebar",
      noFurnitureInRoom: "Belum ada furnitur. Pilih furnitur rumah tangga di panel kiri.",
      toastSaved: "Model bangunan 3D berhasil disimpan ke situs.",
      toastSaveErr: "Gagal menyimpan model bangunan 3D.",
      toastResetDone: "Model 3D dikembalikan ke desain awal.",
      toastResetErr: "Gagal mereset model bangunan 3D.",
      toastRoofFitted: "Ukuran atap disesuaikan dengan seluruh ruang.",
      toastBlankReady: "Denah kosong siap dirancang. Klik Simpan setelah selesai.",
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
    editor: {
      workspaceOverview: "Units & Settings",
      workspace3DEditor: "3D Building Editor",
      edit3DRoomBtn: "3D",
      loadingStudio: "Preparing interactive 3D studio & household furniture catalog",
      studioEyebrow: "3D Building Studio",
      unsavedBadge: "Unsaved",
      roomsUnit: "rooms",
      furnitureUnit: "furniture",
      floorsUnit: "floors",
      discardBtn: "Discard",
      saveModelBtn: "Save 3D Model",
      previewPublicBtn: "Live View",
      tabFurniture: "Furniture",
      tabRooms: "Rooms",
      tabBuilding: "Building",
      topPlan: "Top Plan",
      walkPreview: "Walk",
      snapLabel: "Snap",
      snapOff: "Free",
      toggleGrid: "Toggle architectural floor grid",
      toggleLabels: "Toggle room labels",
      focusRoom: "Focus camera on selected room",
      placingBanner: (itemName) => `Placing: ${itemName} · Click any room floor`,
      placingHint: "Click room floor to place · Hold Shift to place multiple · R rotate · Esc cancel",
      viewportHint: "Click & drag furniture to move · R rotate 90° · Del remove · Ctrl+Z undo",
      searchFurniture: "Search household furniture…",
      allCategories: "All",
      catalogTip: "Click an item to place it interactively in 3D, or press + Add to drop into the selected room.",
      noFurnitureMatch: "No matching household furniture.",
      quickDropTitle: "Add directly to center of selected room",
      quickAddBtn: "Add",
      addRoomHeading: (floorNumber) => `Add Room (Floor ${floorNumber})`,
      noRoomsOnFloor: "No rooms on this floor yet.",
      itemCount: (count) => `${count} furniture items`,
      duplicateBtn: "Duplicate",
      deleteBtn: "Delete",
      structureSection: "Structure & Lot",
      floorCountLabel: "Floors",
      floorHeightLabel: "Floor Height (m)",
      lotWidthLabel: "Lot Width (m)",
      lotDepthLabel: "Lot Depth (m)",
      exteriorWallColor: "Exterior Wall",
      accentWoodColor: "Wood Trim",
      compoundNotice: "This property uses a photo-matched compound facade. Switch to a standard lot to freely redesign the outer footprint.",
      switchStandardLot: "Use Standard Lot",
      roofSection: "Roof",
      autoFitRoof: "Auto-Fit Rooms",
      roofStyleLabel: "Roof Style",
      colorLabel: "Color",
      widthLabel: "Width (m)",
      depthLabel: "Depth (m)",
      stairsSection: "Staircases",
      addStairBtn: "Add",
      noStairs: "No staircases added yet.",
      directionLabel: "Direction",
      styleLabel: "Style",
      blueprintActions: "Blueprint Actions",
      blankBlueprintBtn: "Start Blank Blueprint",
      resetSeedBtn: "Reset to Original Model",
      confirmBlankMsg: "Replace all rooms with 1 starter blank room? (Not saved until you click Save)",
      confirmResetMsg: "Restore this property's 3D building to its original blueprint?",
      confirmYes: "Confirm",
      emptyInspectorTitle: "Select a Room or Furniture",
      emptyInspectorBody: "Click any room or household furniture piece in the 3D canvas to adjust layout, dimensions, walls, openings, or styling.",
      backToRoom: (code) => `Back to room ${code}`,
      positionLabel: "Position in Room",
      centerBtn: "Center",
      rotationLabel: "Rotation",
      scaleLabel: "Scale",
      assignedRoomLabel: "Move to Room",
      roomItemsHeading: (count) => `Furniture in Room (${count})`,
      roomCodeLabel: "Code",
      categoryLabel: "Category",
      floorLabel: "Floor",
      rentableRoomLabel: "Rentable unit",
      dimensionsSection: "Dimensions & Position",
      floorMaterialLabel: "Floor Material",
      wallColorLabel: "Wall Color",
      openCeilingLabel: "Open Ceiling",
      wallsSection: "Walls & Railings",
      wallSolid: "Wall",
      wallOpen: "Open",
      wallRail: "Rail",
      railingStyleLabel: "Railing Style",
      railGlass: "Glass & Wood",
      railWhiteBars: "White Vertical Bars",
      railHorizontal: "Horizontal Bars",
      openingsSection: "Doors & Windows",
      doorShort: "Door",
      windowShort: "Window",
      noOpenings: "No doors or windows on this room yet.",
      sideLabel: "Side",
      widthShort: "Width",
      noFurnitureInRoom: "No furniture placed yet. Pick household furniture from the left panel.",
      toastSaved: "3D building model saved to the live site.",
      toastSaveErr: "Failed to save 3D building model.",
      toastResetDone: "3D model restored to its original blueprint.",
      toastResetErr: "Failed to reset 3D building model.",
      toastRoofFitted: "Roof bounds fitted to rooms.",
      toastBlankReady: "Blank blueprint ready. Click Save 3D Model when done.",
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
