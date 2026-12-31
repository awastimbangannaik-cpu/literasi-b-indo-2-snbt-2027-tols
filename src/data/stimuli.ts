import { StimulusGroup } from '../types';

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'teks-1',
    label: 'Teks 1',
    shortTitle: 'Kefir Susu Kambing & Enzim Pangan',
    domain: 'Sains Gizi & Kimia Pangan',
    competencyFocus: 'Informasi tersurat, pemahaman kimia dasar, dan penalaran akibat proses termal',
    stimulusType: 'text',
    title: 'Komposisi Gizi, Mineral, dan Enzim dalam Kefir Susu Kambing',
    sourceNote: 'Diadaptasi dari kajian gizi pangan dan teknologi fermentasi susu Nusantara',
    questionNumbers: [1, 2, 3, 4],
    paragraphs: [
      {
        text: 'Kefir berbahan dasar susu kambing murni merupakan pangan fermentasi bernilai gizi tinggi yang kian diminati karena ukuran butiran lemaknya lebih kecil dibandingkan susu sapi sehingga lebih mudah dicerna. Meski demikian, harga jual kefir susu kambing masih relatif tinggi karena produksi susu kambing segar terbatas serta memerlukan proses fermentasi dan penyimpanan berpendingin yang terkendali. Dalam produk komersial kemasan, produsen kerap menambahkan pemanis seperti sukrosa, sirup kurma, atau perisa alami untuk menyeimbangkan cita rasa asam yang dihasilkan selama fermentasi. Secara rata-rata, 100 mL susu kambing segar menyumbang energi sekitar 285 kJ bagi tubuh.',
      },
      {
        text: 'Berdasarkan bobotnya, susu kambing segar umumnya tersusun atas sekitar 87,2% air, 3,9% lemak, 3,4% protein, 4,7% laktosa, 0,08% mineral, serta sisanya berupa vitamin, enzim, dan senyawa bioaktif lain. Sejumlah mineral yang terkandung di dalamnya meliputi kalium, magnesium, kalsium, fosfor, zat besi, dan seng. Kalium dan magnesium berperan menjaga keseimbangan elektrolit serta fungsi otot, sedangkan kalsium dan fosfor mendukung pembentukan matriks tulang dan gigi yang kuat. Kandungan gizi tersebut dapat bervariasi bergantung pada ras kambing, jenis hijauan pakan, fase laktasi, dan kebersihan kandang.',
      },
      {
        text: 'Selain mineral, susu kambing mengandung vitamin larut lemak (A, D, E, dan K) serta vitamin larut air (kelompok vitamin B dan vitamin C). Di dalamnya juga ditemukan beragam enzim alami, antara lain laktase, peroksidase, katalase, fosfatase alkali, dan lipase. Enzim lipase bertugas menghidrolisis molekul trigliserida menjadi asam lemak bebas dan gliserol yang turut membentuk aroma khas produk fermentasi. Sementara itu, fosfatase alkali dan peroksidase lazim dipakai industri pengolahan sebagai indikator kecukupan pasteurisasi karena kedua enzim tersebut rusak pada ambang suhu pasteurisasi, sedangkan mineral serta sebagian besar vitamin utama relatif stabil pada perlakuan tersebut.',
      },
    ],
    motivation: 'Jangan takut bacaan panjang, takutlah kalau tidak dibaca!',
  },
  {
    id: 'teks-2',
    label: 'Teks 2',
    shortTitle: 'Reologi Fluida & Grafik Tegangan Geser',
    domain: 'Fisika Fluida & Literasi Kuantitatif',
    competencyFocus: 'Pembacaan grafik, interpretasi persamaan matematika, dan perbandingan konsep fluida',
    stimulusType: 'text_and_graph',
    title: 'Perilaku Fluida Newtonian dan Fluida Bertegangan Luluh dalam Aliran Pipa',
    sourceNote: 'Diadaptasi dari pengantar mekanika fluida medis dan industri',
    questionNumbers: [5, 6, 7, 8],
    paragraphs: [
      {
        text: 'Dalam aplikasi teknik dan biomedis, aliran zat cair di dalam pipa dianalisis melalui hubungan antara tegangan geser (τ) yang bekerja akibat gaya luar dan laju regangan geser (γ̇) yang menyatakan perubahan kecepatan aliran per satuan jarak. Untuk aliran laminar tunak di dalam pipa silinder berjari-jari R, kecepatan partikel fluida pada jarak radial r dari sumbu pusat pipa mengikuti profil parabolik berikut:',
        formula: {
          display: 'v(r) = vₘₐₓ (1 − r² / R²)',
          description: 'dengan vₘₐₓ adalah kecepatan maksimum tepat di sumbu pusat pipa (r = 0), dan R adalah jari-jari dalam pipa.',
        },
      },
      {
        text: 'Berdasarkan karakteristik perbandingan antara tegangan geser dan laju regangan geser, fluida dibedakan menjadi fluida Newtonian dan non-Newtonian. Pada fluida Newtonian seperti air atau larutan gliserol encer, rasio tegangan geser terhadap laju regangan geser selalu konstan dan disebut viskositas dinamis (μ). Sebaliknya, pada fluida non-Newtonian jenis bertegangan luluh (model Bingham industri seperti pasta gigi, tinta sablon, atau suspensi lumpur bor), fluida berperilaku menyerupai padatan kaku selama tegangan geser yang diberikan belum melampaui ambang tegangan luluh (τᵧ). Begitu tegangan geser melampaui τᵧ, fluida mulai mengalir dengan hubungan linear yang memiliki viskositas plastis konstan (μₚ). Grafik di bawah membandingkan kurva kedua jenis fluida tersebut.',
      },
    ],
    graph: {
      kind: 'rheology_yield_stress',
      title: 'Kurva Perbandingan Tegangan Geser terhadap Laju Regangan Geser',
      xLabel: 'Laju regangan geser γ̇ (s⁻¹)',
      yLabel: 'Tegangan geser τ (Pa)',
      yieldStressLabel: 'τᵧ',
      yieldStressValue: 40,
      maxShearRate: 100,
      plasticViscosity: 0.55,
      newtonianViscosity: 0.72,
      caption: 'Gambar 1. Hubungan tegangan geser (τ) dan laju regangan geser (γ̇) antara fluida bertegangan luluh (Bingham industri) dan fluida Newtonian.',
    },
    motivation: 'Otak boleh panas, tapi membaca grafik harus tetap dingin dan rasional!',
  },
  {
    id: 'teks-3',
    label: 'Teks 3',
    shortTitle: 'Siklus Hidup Schistosoma japonicum',
    domain: 'Biologi & Kesehatan Lingkungan',
    competencyFocus: 'Urutan proses biologis, taksonomi lintas paragraf, dan pemutusan rantai penularan',
    stimulusType: 'text',
    title: 'Siklus Hidup Trematoda Schistosoma japonicum dan Pencegahan Demam Keong',
    sourceNote: 'Diadaptasi dari laporan epidemiologi penyakit tropis terabaikan di Sulawesi Tengah',
    questionNumbers: [9, 10, 11, 12],
    paragraphs: [
      {
        text: 'Skistosomiasis atau penyakit demam keong merupakan infeksi parasit endemik di beberapa lembah dataran tinggi Sulawesi Tengah yang disebabkan oleh cacing Schistosoma japonicum. Parasit ini termasuk kelas Trematoda dalam filum cacing pipih (Platyhelminthes), sehingga satu kelompok besar dengan cacing hati dan cacing pita. Tidak seperti kebanyakan cacing usus lain yang berbentuk bulat panjang, cacing pipih memiliki tubuh pipih dorsoventral dan sebagian besar hidup sebagai parasit dengan melibatkan inang perantara dalam siklus hidupnya.',
      },
      {
        text: 'Penularan bermula ketika telur cacing dari tinja penderita atau hewan ternak yang terinfeksi mencemari saluran irigasi, rawa, atau genangan sawah. Di dalam air tawar, telur menetas menjadi larva berbulu getar yang disebut mirasidium. Mirasidium kemudian mencari dan masuk ke tubuh siput air kecil sebagai inang perantara untuk berkembang menjadi sporokista, lalu bertransformasi lebih lanjut menjadi larva berekor bernama serkaria. Larva serkaria meninggalkan tubuh siput, berenang bebas di permukaan air, dan mampu menembus kulit manusia atau mamalia yang beraktivitas langsung di air tercemar. Setelah berhasil menembus kulit, larva masuk ke peredaran darah, bermigrasi menuju pembuluh darah balik hati (vena porta) serta mesenterika usus, lalu tumbuh menjadi cacing dewasa dan menghasilkan telur baru.',
      },
    ],
    motivation: 'Baca dulu alurnya, pahami urutannya, baru tentukan jawaban paling logis!',
  },
  {
    id: 'teks-4',
    label: 'Teks 4',
    shortTitle: 'Deklarasi Djuanda & Negara Kepulauan',
    domain: 'Sejarah Diplomasi & Kebijakan Publik',
    competencyFocus: 'Analisis kausalitas sejarah, makna istilah kebijakan, dan evaluasi keputusan diplomatik',
    stimulusType: 'text',
    title: 'Deklarasi Djuanda 1957 dan Perjuangan Indonesia Meraih Pengakuan Negara Kepulauan',
    sourceNote: 'Diadaptasi dari literatur sejarah maritim dan diplomasi hukum laut Indonesia',
    questionNumbers: [13, 14, 15, 16, 17],
    paragraphs: [
      {
        text: 'Penerbitan Deklarasi Djuanda pada 13 Desember 1957 merupakan langkah strategis sekaligus berani oleh pemerintah Indonesia untuk mengakhiri warisan aturan kolonial Territoriale Zee en Maritieme Kringen Ordonantie tahun 1939. Berdasarkan aturan lama tersebut, setiap pulau hanya memiliki batas laut teritorial selebar tiga mil dari garis pantai masing-masing. Akibatnya, terdapat kantong-kantong perairan bebas di antara pulau-pulau Indonesia yang dapat dilayari kapal perang maupun armada asing secara bebas, sehingga memecah kesatuan wilayah kedaulatan nasional.',
      },
      {
        text: 'Melalui Deklarasi Djuanda, Indonesia menyatakan diri sebagai satu kesatuan negara kepulauan yang laut di antara pulau-pulaunya merupakan penghubung, bukan pemisah. Akan tetapi, gagasan ini segera menuai penolakan keras dari sejumlah kekuatan maritim besar dunia. Mereka melayangkan nota protes dan merujuk pada rezim laut bebas yang dikhawatirkan terganggu apabila Indonesia menutup jalur pelayaran internasional strategis. Selama lebih dari dua dekade, diplomasi maritim Indonesia menghadapi tekanan besar dalam berbagai resolusi hukum laut internasional.',
      },
      {
        text: 'Alih-alih mengambil jalan konfrontatif atau menutup diri dari masyarakat global, para diplomat Indonesia di bawah kepemimpinan tokoh hukum laut nasional menempuh perundingan panjang di forum Perserikatan Bangsa-Bangsa. Indonesia mengajukan kompromi terukur dengan mengakui hak lintas damai (innocent passage) serta menetapkan Alur Laut Kepulauan Indonesia bagi pelayaran komersial internasional. Pendekatan ini berhasil meredam kekhawatiran negara-negara maritim tanpa mengorbankan kedaulatan dasar atas sumber daya laut Nusantara.',
      },
      {
        text: 'Puncak perjuangan tersebut tercapai ketika Konvensi Hukum Laut PBB (UNCLOS) disahkan pada tahun 1982 dan resmi mengakui prinsip Archipelagic State. Pengakuan ini melipatgandakan luas wilayah yurisdiksi laut Indonesia sekaligus membuktikan bahwa keteguhan membela kepentingan nasional dapat berjalan seiring dengan penghormatan terhadap tata hukum internasional dan kerja sama damai antarbangsa.',
      },
    ],
    motivation: 'Jangan asal centang, masa depan bukan undian berhadiah!',
  },
  {
    id: 'teks-5',
    label: 'Teks 5',
    shortTitle: 'Strategi Mystery Drop & Ekonomi Perilaku',
    domain: 'Ekonomi Perilaku & Fenomena Sosial',
    competencyFocus: 'Verifikasi fakta bacaan, makna istilah pasar, dan analisis kurva permintaan-penawaran',
    stimulusType: 'text',
    title: 'Fenomena Mystery Drop Sepatu Kolaborasi Lokal dan Psikologi Kelangkaan',
    sourceNote: 'Diadaptasi dari artikel analisis tren ritel modern dan ekonomi perilaku konsumen',
    questionNumbers: [18, 19, 20, 21],
    paragraphs: [
      {
        text: 'Dalam dua tahun terakhir, jenama sepatu lokal fiktif bernama Rantau Kicks sukses menarik perhatian generasi muda lewat seri kolaborasi edisi Nusantara. Keunggulan utamanya terletak pada perpaduan siluet retro yang berani, material daur ulang, serta narasi desain yang terinspirasi dari jalur perdagangan rempah kuno di kepulauan timur. Di luar kualitas produk, lonjakan minat publik banyak dipicu oleh inovasi strategi pemasaran yang memanfaatkan rasa ingin tahu dan kebanggaan kolektor.',
      },
      {
        text: 'Salah satu taktik pemasaran andalan Rantau Kicks adalah mekanisme "mystery drop". Dalam skema ini, pembeli memesan sepatu dalam kotak tersegel tanpa mengetahui terlebih dahulu variasi warna atau emblem seri rahasia yang akan diterima hingga kemasan dibuka. Elemen ketidakpastian tersebut memicu sensasi kejutan dan mendorong konsumen untuk melakukan pembelian berulang demi melengkapi koleksi langka yang diincarnya.',
      },
      {
        text: 'Momentum penjualan memuncak setelah seorang atlet bulu tangkis nasional mengenakan salah satu seri langka tersebut dalam unggahan video pendek di media sosial. Dalam hitungan hari, gelombang permintaan melonjak tajam di berbagai kota besar. Fenomena ini diperkuat oleh efek fear of missing out (FOMO), yakni dorongan psikologis untuk segera memiliki suatu barang agar tidak merasa tertinggal dari tren pergaulan digital.',
      },
      {
        text: 'Di sisi produksi, produsen menerapkan strategi kelangkaan (scarcity marketing) dengan membatasi jumlah produksi setiap seri secara ketat dan tidak memproduksi ulang desain yang sudah habis terjual. Keterbatasan pasokan di tengah membeludaknya minat pasar mendorong antrean panjang serta melambungkan harga jual kembali di pasar sekunder jauh di atas harga eceran resmi.',
      },
    ],
    motivation: 'Kalau bisa dianalisis dengan jernih, mengapa harus ditebak?',
  },
  {
    id: 'teks-6',
    label: 'Teks 6',
    shortTitle: 'Konversi Mangrove & Penalaran SDGs',
    domain: 'Ekologi Pesisir & Evaluasi Argumen',
    competencyFocus: 'Keselarasan kebijakan SDGs, makna frasa ekologis, kekuatan argumen, dan prediksi dampak',
    stimulusType: 'text',
    title: 'Konversi Hutan Mangrove untuk Tambak Intensif dan Urgensi Pengelolaan Terpadu',
    sourceNote: 'Diadaptasi dari opini lingkungan hidup dan kajian tata ruang pesisir Indonesia',
    questionNumbers: [22, 23, 24, 25],
    paragraphs: [
      {
        text: 'Alih fungsi hutan mangrove secara masif menjadi tambak udang intensif dan kawasan industri pesisir kian mengancam keseimbangan garis pantai di sejumlah wilayah Indonesia. Hilangnya sabuk hijau ini mempercepat laju abrasi, meningkatkan frekuensi banjir pasang (rob), serta memicu intrusi air laut ke sumur warga. Sebagai negara maritim yang menaungi lumbung keanekaragaman hayati pesisir terbesar di dunia, pembiaran atas konversi hutan mangrove berisiko menimbulkan kerugian ekologis dan ekonomi jangka panjang yang jauh melampaui keuntungan sesaat.',
      },
      {
        text: 'Pengendalian kerusakan mangrove menuntut strategi terpadu yang sejalan dengan Tujuan Pembangunan Berkelanjutan atau Sustainable Development Goals (SDGs), khususnya dalam melindungi ekosistem laut dan daratan secara berkelanjutan. Pendekatan ini tidak semata-mata bertujuan memulihkan tutupan vegetasi pantai, tetapi juga menjamin keberlangsungan mata pencaharian masyarakat pesisir—termasuk nelayan kecil dan pengolah hasil laut—yang selama ini paling rentan terdampak krisis lingkungan.',
      },
      {
        text: 'Penyelesaian masalah harus memadukan aspek ekologi, ekonomi lokal, dan kepastian tata ruang secara menyeluruh. Salah satu praktik yang dinilai efektif adalah penerapan model silvofishery, yaitu integrasi budi daya perikanan ramah lingkungan di dalam kawasan mangrove terjaga, dibarengi penegakan Rencana Tata Ruang Wilayah (RTRW) pesisir yang tegas. Di samping itu, pemantauan limbah hulu sungai sangat diperlukan agar kualitas air tambak dan akar mangrove tetap sehat.',
      },
      {
        text: 'Edukasi publik dan pelibatan aktif komunitas lokal menjadi penentu keberhasilan rehabilitasi pesisir. Ketika warga pesisir memiliki ruang partisipasi nyata dalam menjaga dan memanfaatkan ekosistem secara lestari, tingkat keberhasilan penanaman serta perlindungan mangrove akan meningkat jauh lebih tinggi dibandingkan program satu arah yang hanya mengandalkan sanksi administratif.',
      },
    ],
    motivation: 'Literasi kuat membuat peluangmu menaklukkan SNBT makin melesat!',
  },
  {
    id: 'teks-7',
    label: 'Teks 7',
    shortTitle: 'Cerpen: Dilema Pulang ke Pulau Timur',
    domain: 'Sastra Indonesia & Apresiasi Cerpen',
    competencyFocus: 'Konflik batin tokoh, majas dalam konteks sastra, tujuan pengarang, dan penokohan',
    stimulusType: 'text',
    title: 'Dermaga Utara dan Kapal yang Menanti Pulang',
    sourceNote: 'Karya sastra fiksi orisinal untuk latihan literasi membaca SNBT 2027',
    questionNumbers: [26, 27, 28, 29, 30],
    paragraphs: [
      {
        text: 'Tinggal empat hari lagi masa tugasku di kota pesisir utara yang tertata rapi ini berakhir, namun dadaku justru terasa semakin sesak oleh dua perasaan yang saling bertarik. Aku sungguh merindukan aroma papeda panas, ikan kuah kuning, dan tawa akrab di beranda kayu kampung halamanku yang dikelilingi laut jernih. Akan tetapi, setiap kali teringat betapa sulitnya menyalakan lampu ketika solar terlambat datang dan betapa murungnya wajah ibu saat harga tangkapan ikan jatuh, muncul dorongan samar di sudut hatiku untuk menunda kepulangan. Pepatah lama berkata lebih baik memikul batu di negeri sendiri daripada memetik mutiara di negeri orang. Bagiku, kalimat itu terdengar indah hanya bagi mereka yang tidak pernah menghitung uang receh untuk membayar perahu penyeberangan ke sekolah.',
      },
      {
        text: 'Dua bulan lalu, aku dikirim oleh kantor kecamatan untuk mengikuti pelatihan penyulingan air laut bertenaga surya yang dibiayai sebuah yayasan maritim internasional. Semula namaku sama sekali tidak tercantum dalam daftar peserta. Kursi itu sudah disiapkan bagi Raka, keponakan kesayangan Pak Camat yang terkenal piawai berbasa-basi di rapat warga. Namun, Bu Sekretaris Kecamatan merasa tersinggung karena usulannya soal daftar peserta diabaikan, sehingga ia membocorkan riwayat ketidakdisiplinan Raka dalam proyek desa tahun lalu. Posisi itu lalu dialihkan kepada Hendra, teknisi senior di balai desa. Ajaibnya, sepekan sebelum keberangkatan, Hendra terpeleset di dermaga hingga tulang engkelnya retak. Sebagian warga berbisik bahwa peristiwa itu adalah karma atas sengketa tanah di belakang masjid, sementara sebagian lain menganggapnya sekadar kecerobohan biasa. Aku tak pernah percaya pada gunjingan itu. Yang jelas, waktu dan nasib seakan menggandeng tanganku menyeberangi samudra menuju dermaga ini, dan malam ini aku tetap merapikan koperku sambil mencatat cara merakit panel surya agar kelak terang di kampungku tak lagi padam.',
      },
    ],
    motivation: 'Jangan terkecoh opsi yang terdengar indah, kembalilah ke bukti di dalam teks!',
  },
];
