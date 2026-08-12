// ========== DATA STRUKTUR LENGKAP DENGAN FOTO ==========
const dataStruktur = [
    // ========== PEMBINA & PEMBIMBING ==========
    { 
        nama: "Selly Septiani", 
        jabatan: "Pembina", 
        gelar: "S.Si., M.Kom", 
        divisi: "Dosen Pembina", 
        ttl: "", 
        hobi: "", 
        medsos: "@owlselly", 
        quote: "Be better yourself, the spirit of the process.",
        foto: "images/anggota/Kaprodi.webp"
    },
    { 
        nama: "Sefta Tri Wahyuni", 
        jabatan: "Pembimbing", 
        gelar: "S.Kom., M.Kom", 
        divisi: "Dosen Pembimbing", 
        ttl: "", 
        hobi: "", 
        medsos: "@seftatri12", 
        quote: "",
        foto: "images/anggota/Pembimbing.webp"
    },
    
    // ========== BPH ==========
    { 
        nama: "Mas Aldy Fathamubina", 
        jabatan: "Ketua Umum", 
        divisi: "BPH", 
        ttl: "Serang, 30 Agustus 2003", 
        hobi: "Traveling", 
        medsos: "@fthmbn", 
        quote: "Less talk, more action.",
        foto: "images/anggota/Abin.webp"
    },
    { 
        nama: "Nabila Husna Aulia", 
        jabatan: "Wakil Ketua", 
        divisi: "BPH", 
        ttl: "Serang, 14 April 2005", 
        hobi: "Watching Movie or Series & Listening to Music", 
        medsos: "@husnabilaulia", 
        quote: "Do the best if u want to be the best.",
        foto: "images/anggota/Nabila.webp"
    },
    { 
        nama: "Tri Nuraeni", 
        jabatan: "Sekretaris Umum 1", 
        divisi: "BPH", 
        ttl: "Serang, 5 Agutsus 2005", 
        hobi: "", 
        medsos: "@initigaaaaa", 
        quote: "",
        foto: "images/anggota/Tri.webp"
    },
    { 
        nama: "Tebriyanti Marinton", 
        jabatan: "Sekretaris Umum 2", 
        divisi: "BPH", 
        ttl: "Lampung, 24 Februari 2006", 
        hobi: "", 
        medsos: "@irbtmy_", 
        quote: "",
        foto: "images/anggota/Arin.webp"
    },
    { 
        nama: "Fajrah Saidah Mu'Minah", 
        jabatan: "Bendahara 1", 
        divisi: "BPH", 
        ttl: "Serang, 26 April 2003", 
        hobi: "Memasak & Basket", 
        medsos: "@fajrah_sidh", 
        quote: "Running on iced coffee and a dream.",
        foto: "images/anggota/Fajrah.webp"
    },
    { 
        nama: "Neng Ikmaliyatussa'adiah", 
        jabatan: "Bendahara 2", 
        divisi: "BPH", 
        ttl: "Pandeglang, 22 Maret 2005", 
        hobi: "Traveling", 
        medsos: "@_ikmaliyaa", 
        quote: "Dream it, do it.",
        foto: "images/anggota/Ikma.webp"
    },
    
    // ========== KADIV & ANGGOTA PAO ==========
    { 
        nama: "Lidyawati Hasugian", 
        jabatan: "Ketua Divisi", 
        divisi: "Pengembangan Aparatur Organisasi", 
        ttl: "Bekasi, 03 Agustus 2006", 
        hobi: "Tidur", 
        medsos: "@lidya_hsgn_", 
        quote: "God did.",
        foto: "images/anggota/Lidya.webp"
    },
    { 
        nama: "Ibnu Azis", 
        jabatan: "Anggota", 
        divisi: "Pengembangan Aparatur Organisasi", 
        ttl: "Serang, 04 Desember 2003", 
        hobi: "", 
        medsos: "@ibnuazis63", 
        quote: ".",
        foto: "images/anggota/Ibnu.webp"
    },
    { 
        nama: "Mechanicco El Turbinest", 
        jabatan: "Anggota", 
        divisi: "Pengembangan Aparatur Organisasi", 
        ttl: "Serang, 25 Januari 2007", 
        hobi: "Lari & Basket", 
        medsos: "@hey_im_mecha", 
        quote: "Miskin doa-doa, kaya foya-foya.",
        foto: "images/anggota/Nicco.webp"
    },
    { 
        nama: "Muhamad Fachri Albar", 
        jabatan: "Anggota", 
        divisi: "Pengembangan Aparatur Organisasi", 
        ttl: "Serang, 20 April 2006", 
        hobi: "Nonton Film", 
        medsos: "@____riii.a", 
        quote: "Hidup seperti Larry.",
        foto: "images/anggota/Fachri.webp"
    },
    { 
        nama: "Melita Anisa Putri", 
        jabatan: "Anggota", 
        divisi: "Pengembangan Aparatur Organisasi", 
        ttl: "Pandeglang, 14 Mei 2007", 
        hobi: "Cooking & Healing.", 
        medsos: "@mlyyy_a1", 
        quote: "Menjadi baik tanpa harus terlihat.",
        foto: "images/anggota/Tata.webp"
    },
    
    // ========== KADIV & ANGGOTA PMDB ==========
    { 
        nama: "Muhammad Faruq Shalahudin", 
        jabatan: "Ketua Divisi", 
        divisi: "Pengembangan Minat dan Bakat", 
        ttl: "Serang, 06 Mei 2003", 
        hobi: "Futsal", 
        medsos: "@praharsaa_", 
        quote: "Ikan lele ikan hiu, itulah nama-nama ikan.",
        foto: "images/anggota/Faruq.webp"
    },
    { 
        nama: "Alya Bintang Rhamadienia", 
        jabatan: "Anggota", 
        divisi: "Pengembangan Minat dan Bakat", 
        ttl: "Serang, 19 Oktober 2005", 
        hobi: "Mengurung Diri", 
        medsos: "@4lystr", 
        quote: "Kicau sampe kacau.",
        foto: "images/anggota/Alya.webp"
    },
    { 
        nama: "Ahmad Mahesa Sumarno", 
        jabatan: "Anggota", 
        divisi: "Pengembangan Minat dan Bakat", 
        ttl: "Serang, 14 Mei 2005", 
        hobi: "Futsal", 
        medsos: "@ahmadmahesa.14", 
        quote: "Jalani harimu dengan proses, tanpa harus adanya protes.",
        foto: "images/anggota/Mahesa.webp"
    },
    { 
        nama: "Amelia Putri", 
        jabatan: "Anggota", 
        divisi: "Pengembangan Minat dan Bakat", 
        ttl: "Serang, 30 April 2007", 
        hobi: "Menulis & Jajan", 
        medsos: "@ameliaaaa'", 
        quote: "Gagal berasal dari rasa takut yang tidak dilawan.",
        foto: "images/anggota/Amel.webp"
    },
    { 
        nama: "Divia Simanjuntak", 
        jabatan: "Anggota", 
        divisi: "Pengembangan Minat dan Bakat", 
        ttl: "Serang, 18 Maret 2006", 
        hobi: "Menyanyi", 
        medsos: "@dviaptrr_", 
        quote: "Nilai diri tidak di tentukan oleh sorotan orang lain.",
        foto: "images/anggota/Divia.webp"
    },
    { 
        nama: "Zainet Maisne Wardah", 
        jabatan: "Anggota", 
        divisi: "Pengembangan Minat dan Bakat", 
        ttl: "Serang, 06 September 2005", 
        hobi: "Masak", 
        medsos: "@zainetmaisne", 
        quote: "Doa, usaha, percaya.",
        foto: "images/anggota/Zainet.webp"
    },
    
    // ========== KADIV & ANGGOTA HUMAS ==========
    { 
        nama: "Nazwa Sevina Inayah", 
        jabatan: "Ketua Divisi", 
        divisi: "Hubungan Masyarakat", 
        ttl: "Serang, 09 September 2004", 
        hobi: "Nonton Film", 
        medsos: "@nanananananananananananananna14", 
        quote: "Just don't overthinking too much, just live happily. This is your own life, if you're happy that's enough.",
        foto: "images/anggota/Nana.webp"
    },
    { 
        nama: "Nur Ubaydillah", 
        jabatan: "Anggota", 
        divisi: "Hubungan Masyarakat", 
        ttl: "Serang, 10 Februari 2007", 
        hobi: "Dreaming", 
        medsos: "@natthiefe_", 
        quote: "Kalo buat salah, harus bertanggung jawab.",
        foto: "images/anggota/Ubay.webp"
    },
    { 
        nama: "Muhamad Davin Ferdinand Hakim", 
        jabatan: "Anggota", 
        divisi: "Hubungan Masyarakat", 
        ttl: "Serang, 24 Oktober 2004", 
        hobi: "Melakukan Hal Positif dan Bermanfaat", 
        medsos: "@davin_fer", 
        quote: "Langkah yang dimulai harus berakhir pada tujuan, karena waktu tak pernah diam dan hidup terus melaju.",
        foto: "images/anggota/Davin.webp"
    },
    { 
        nama: "Asrul Supriatna", 
        jabatan: "Anggota", 
        divisi: "Hubungan Masyarakat", 
        ttl: "Pandeglang, 17 Agustus 2006", 
        hobi: "Game", 
        medsos: "@asruljuliandaa", 
        quote: "Hidup seperti Larry.",
        foto: "images/anggota/Asrul.webp"
    },
    { 
        nama: "Sherly Rosiana Puspita Sari", 
        jabatan: "Anggota", 
        divisi: "Hubungan Masyarakat", 
        ttl: "Serang, 16 Juli 2005", 
        hobi: "Reading Books & Painting", 
        medsos: "@shezzrly", 
        quote: "Tetap santai walau jiwa terbantai.",
        foto: "images/anggota/Sherly.webp"
    },
    { 
        nama: "Ibnu Hamdun", 
        jabatan: "Anggota", 
        divisi: "Hubungan Masyarakat", 
        ttl: "Pandeglang, 15 Desember 2006", 
        hobi: "Mengulik Hal yang Menarik", 
        medsos: "@ibnuhamdz", 
        quote: "I got loyalty, got royalty inside my DNA (K.).",
        foto: "images/anggota/Dudun.webp"
    },
    
    // ========== KADIV & ANGGOTA MEDFO ==========
    { 
        nama: "Silvia Nurul Hasanah", 
        jabatan: "Ketua Divisi", 
        divisi: "Media dan Informasi", 
        ttl: "Serang, 08 Januari 2005", 
        hobi: "Tidur", 
        medsos: "@slvinhh", 
        quote: "Work or die.",
        foto: "images/anggota/Silvi.webp"
    },
    { 
        nama: "Muhamad Luthfi Ardiansyah", 
        jabatan: "Anggota", 
        divisi: "Media dan Informasi", 
        ttl: "Pandeglang, 30 Agustus 2005", 
        hobi: "Music Enthusiast ", 
        medsos: "@_luwtfi", 
        quote: "“Shine quietly, let your success make the noise.” — Antonia Porsild.",
        foto: "images/anggota/Luthfi.webp"
    },
    { 
        nama: "Muhammad Adhiet Handika", 
        jabatan: "Anggota", 
        divisi: "Media dan Informasi", 
        ttl: "Pandeglang, 26 Juni 2005", 
        hobi: "Badminton", 
        medsos: "@adithndka_", 
        quote: "Bermimpilah setinggi langit, sampe kita nabrak satelit.",
        foto: "images/anggota/Adhiet.webp"
    },
    { 
        nama: "Adel Maharani Justisia", 
        jabatan: "Anggota", 
        divisi: "Media dan Informasi", 
        ttl: "Serang, 24 Juli 2005", 
        hobi: "Trying Something New", 
        medsos: "@aaaaaaadel._", 
        quote: "Life is meant to be lived.",
        foto: "images/anggota/Adel.webp"
    },
    { 
        nama: "Muhamad Pikri", 
        jabatan: "Anggota", 
        divisi: "Media dan Informasi", 
        ttl: "Pandeglang, 28 April 2007", 
        hobi: "Game Epep", 
        medsos: "@pikriii_28", 
        quote: "Apayaaaa… ahhh… pokonya itudeh :).",
        foto: "images/anggota/Pikri.webp"
    },
    { 
        nama: "Zuleika Azarina Razulhizah", 
        jabatan: "Anggota", 
        divisi: "Media dan Informasi", 
        ttl: "Lampung, 13 Desember 2006", 
        hobi: "Traveling", 
        medsos: "@maliikaaae", 
        quote: "Ada duit kita jalan, ngga ada duit kita rebahan.",
        foto: "images/anggota/Lika.webp"
    },
    
    // ========== KADIV & ANGGOTA KWU ==========
    { 
        nama: "Muhammad Zaki Waliudin", 
        jabatan: "Ketua Divisi", 
        divisi: "Kewirausahaan", 
        ttl: "Pandeglang, 17 April 2004", 
        hobi: "Game", 
        medsos: "@_zota_z", 
        quote: "Kebutuhan diatas keinginan.",
        foto: "images/anggota/Zaki.webp"
    },
    { 
        nama: "Ratna Agustin", 
        jabatan: "Anggota", 
        divisi: "Kewirausahaan", 
        ttl: "Tangerang, 17 September 2005", 
        hobi: "Watching Film", 
        medsos: "@_ratnaagstn", 
        quote: "Terbentur + terbentur = terbentuk",
        foto: "images/anggota/Ratna.webp"
    },
    { 
        nama: "Muhammad Abdi Habibilah", 
        jabatan: "Anggota", 
        divisi: "Kewirausahaan", 
        ttl: "Pandeglang, 14 April 2006", 
        hobi: "Sepak Bola", 
        medsos: "@habib_0145", 
        quote: "Selelah apapun itu, jalani hari mu dengan penuh senyuman.",
        foto: "images/anggota/Habib.webp"
    },
    { 
        nama: "Yulia Ningsih", 
        jabatan: "Anggota", 
        divisi: "Kewirausahaan", 
        ttl: "Serang, 01 Juni 2006", 
        hobi: "Memasak", 
        medsos: "@yulliaa166", 
        quote: "Jangan menyerah.",
        foto: "images/anggota/Yuli.webp"
    },
    { 
        nama: "Muhammad Fhadil Syafrial", 
        jabatan: "Anggota", 
        divisi: "Kewirausahaan", 
        ttl: "Serang, 28 Agustus 2005", 
        hobi: "Olahraga", 
        medsos: "@mfhdlsyfrl_28", 
        quote: "Jalanin hidup walaupun tidak sesuai rencana.",
        foto: "images/anggota/Fhadil.webp"
    }
];