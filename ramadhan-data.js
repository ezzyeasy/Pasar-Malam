// ==========================================
// BAZAAR RAMADHAN & HARI RAYA — FULL 26-STALL CATALOG + 4-LANG I18N
// ==========================================
(function () {
    const wm = (file) =>
        `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=640`;

    window.BAZAAR_RAMADHAN_DATA = {
        modeUI: {
            original: {
                heroTitle: 'Bazaar Ramadhan',
                heroText: 'RM50 in your pocket before Maghrib — 26 stalls of iftar favourites, Baju Raya &amp; Mercun ahead!',
                hudTitle: 'Bazaar Ramadhan',
                dayName: 'Ramadhan',
                startHour: '17',
                zone1: 'Zone 1 • Juadah Berbuka & Air Katira',
                zone2: 'Zone 2 • Baju Raya, Sampin & Persiapan Aidilfitri',
                zone3: 'Zone 3 • Mercun, Lemang & Kuih Raya',
                receiptStore: '★ BAZAAR RAMADHAN ★',
                receiptSub: 'TAPAK BAZAAR RAMADHAN MALAYSIA<br>BUKA: SETIAP HARI 3:30PTG - 8:00MLM<br>SELAMAT MENYAMBUT HARI RAYA',
                receiptCashierVal: 'ABANG BAZAAR',
                soundOn: 'Bazaar + Raya Song',
                infoTitleModal: 'Selamat Datang ke Bazaar Ramadhan!',
                infoBody: 'Scroll through <strong>26 packed Bazaar Ramadhan &amp; Hari Raya stalls</strong> with your <strong>RM50 budget</strong>:<br><br>• <strong>Zone 1 (Juadah Berbuka — 10 Stalls):</strong> Murtabak Bazaar, Air Katira, Roti John, Ayam Percik, Tepung Pelita, Nasi Kerabu, Bubur Lambuk, Popia Basah, Kuih Tradisi &amp; Kurma Ajwa.<br>• <strong>Zone 2 (Persiapan Raya — 8 Stalls):</strong> Baju Melayu, Baju Kurung, Sampin Songket, Tudung Raya, Songkok &amp; Butang, Capal Raya, Sampul Duit Raya &amp; Pelita Buluh.<br>• <strong>Zone 3 (Malam Raya — 8 Stalls):</strong> Mercun Pop-Pop, Bunga Api Sparklers, Lemang Buluh, Rendang Tok, Ketupat Palas, Tart Nenas, Kuih Semperit &amp; Dodol Asli.'
            },
            ms: {
                heroTitle: 'Bazar Ramadan',
                heroText: 'RM50 di tangan sebelum azan Maghrib — 26 gerai juadah berbuka, Baju Raya &amp; mercun menanti!',
                hudTitle: 'Bazar Ramadan',
                dayName: 'Ramadan',
                startHour: '17',
                zone1: 'Zon 1 • Juadah Berbuka & Air Katira',
                zone2: 'Zon 2 • Baju Raya, Sampin & Persiapan Aidilfitri',
                zone3: 'Zon 3 • Mercun, Lemang & Kuih Raya',
                receiptStore: '★ BAZAR RAMADAN ★',
                receiptSub: 'TAPAK BAZAR RAMADAN MALAYSIA<br>BUKA: SETIAP HARI 3:30PTG - 8:00MLM<br>SELAMAT HARI RAYA AIDILFITRI',
                receiptCashierVal: 'ABANG BAZAR',
                soundOn: 'Bazar + Lagu Raya',
                infoTitleModal: 'Selamat Datang ke Bazar Ramadan!',
                infoBody: 'Tatal merentasi <strong>26 gerai Bazar Ramadan &amp; Hari Raya</strong> dengan bajet tetap <strong>RM50</strong>:<br><br>• <strong>Zon 1 (Juadah Berbuka — 10 Gerai):</strong> Murtabak Bazar, Air Katira, Roti John, Ayam Percik, Tepung Pelita, Nasi Kerabu, Bubur Lambuk, Popia Basah, Kuih Tradisi &amp; Kurma Ajwa.<br>• <strong>Zon 2 (Persiapan Raya — 8 Gerai):</strong> Baju Melayu, Baju Kurung, Sampin Songket, Tudung Raya, Songkok &amp; Butang, Capal Raya, Sampul Duit Raya &amp; Pelita Buluh.<br>• <strong>Zon 3 (Malam Raya — 8 Gerai):</strong> Mercun Pop-Pop, Bunga Api, Lemang Buluh, Rendang Tok, Ketupat Palas, Tart Nenas, Biskut Semperit &amp; Dodol Asli.'
            },
            en: {
                heroTitle: 'Bazaar Ramadhan',
                heroText: 'RM50 before sunset iftar — 26 stalls of festive Ramadhan bites, Eid outfits &amp; sparklers ahead!',
                hudTitle: 'Bazaar Ramadhan',
                dayName: 'Ramadhan',
                startHour: '17',
                zone1: 'Zone 1 • Iftar Street Food & Drinks',
                zone2: 'Zone 2 • Eid Attire, Sampin & Raya Prep',
                zone3: 'Zone 3 • Sparklers, Lemang & Eid Cookies',
                receiptStore: '★ BAZAAR RAMADHAN ★',
                receiptSub: 'MALAYSIAN RAMADHAN BAZAAR GROUNDS<br>OPEN: DAILY 3:30PM - 8:00PM<br>SELAMAT HARI RAYA AIDILFITRI',
                receiptCashierVal: 'BAZAAR VENDOR',
                soundOn: 'Bazaar + Raya Song',
                infoTitleModal: 'Welcome to Bazaar Ramadhan!',
                infoBody: 'Explore <strong>26 festive Bazaar Ramadhan &amp; Hari Raya stalls</strong> on a fixed <strong>RM50 budget</strong>:<br><br>• <strong>Zone 1 (Iftar Food &amp; Drinks — 10 Stalls):</strong> Murtabak, Air Katira, Roti John, Ayam Percik, Tepung Pelita, Nasi Kerabu, Bubur Lambuk, Popiah, Traditional Kuih &amp; Ajwa Dates.<br>• <strong>Zone 2 (Eid Fashion &amp; Prep — 8 Stalls):</strong> Baju Melayu, Baju Kurung, Songket Sampin, Eid Scarves, Velvet Songkok, Raya Sandals, Green Money Packets &amp; Bamboo Oil Lamps.<br>• <strong>Zone 3 (Eid Eve &amp; Treats — 8 Stalls):</strong> Pop-Pop Firecrackers, Sparklers, Bamboo Lemang, Beef Rendang, Ketupat Palas, Pineapple Tarts, Raya Cookies &amp; Dodol.'
            },
            ko: {
                heroTitle: 'Bazaar Ramadhan',
                heroText: '해 질 녘 이프타르 전 단 RM50! 라마단 별미, 하리 라야 전통의상, 불꽃놀이 노점 26곳을 만나보세요.',
                hudTitle: '라마단 바자르',
                dayName: '라마단',
                startHour: '17',
                zone1: '구역 1 • 라마단 이프타르 음식 & 음료',
                zone2: '구역 2 • 하리 라야 전통 의상 & 명절 준비',
                zone3: '구역 3 • 폭죽·불꽃놀이, 르망 & 라야 쿠키',
                receiptStore: '★ 라마단 바자르 ★',
                receiptSub: '말레이시아 라마단 야시장 바자르<br>영업: 매일 15:30 - 20:00<br>셀라맛 하리 라야 (즐거운 명절)',
                receiptCashierVal: '바자르 상인',
                soundOn: '바자르 + 라야 음악',
                infoTitleModal: '라마단 바자르에 오신 것을 환영합니다!',
                infoBody: '<strong>RM50 고정 예산</strong>으로 하리 라야 명절 분위기가 가득한 <strong>26개 라마단 바자르 노점</strong>을 탐험해 보세요:<br><br>• <strong>구역 1 (이프타르 음식 — 10곳):</strong> 무르타박, 아이르 카티라, 로티 존, 아얌 페르칙, 트풍 펠리타, 나시 케라부, 부부르 람북, 포피아, 전통 쿠이, 아즈와 대추야자.<br>• <strong>구역 2 (라야 명절 준비 — 8곳):</strong> 바주 믈라유, 바주 쿠룽, 송켓 삼핀, 라야 스카프, 송콕, 가죽 샌들, 라야 용돈 봉투, 대나무 등불 펠리타.<br>• <strong>구역 3 (명절 전야 & 간식 — 8곳):</strong> 팝팝 폭죽, 스파클러 불꽃, 대나무 르망, 른당, 케투팟 팔라스, 파인애플 타르트, 라야 쿠키, 도돌.'
            }
        },

        stalls: [
            // ================= ZONE 1: FAMOUS BAZAAR RAMADHAN FOOD & DRINKS (10) =================
            {
                id: 'bz-murtabak',
                zone: 1,
                side: 'left',
                name: 'Murtabak Bazaar',
                emoji: '🥙',
                category: 'Juadah Berbuka • Griddle',
                svg: 'assets/stall-ramly.svg',
                smoke: { x: '44%', y: '56%' },
                photo: wm('Murtabak_Raja_Kelantan.jpg'),
                photoCaption: 'Murtabak Bazaar tebal panas dengan bawang jeruk',
                desc: 'Thick, crispy Ramadhan Bazaar murtabak packed with spiced minced meat & eggs, served piping hot with sweet pink pickled onions and dhal curry.',
                unit: 'keping',
                defaultQty: 1,
                quickQtys: [1, 2, 3],
                options: [
                    { label: 'Murtabak Ayam', price: 7.00 },
                    { label: 'Murtabak Daging', price: 8.00 },
                    { label: 'Murtabak Cheese Tarik', price: 10.00 },
                    { label: 'Murtabak Kambing Special', price: 12.00 }
                ]
            },
            {
                id: 'bz-air-katira',
                zone: 1,
                side: 'right',
                name: 'Air Katira & Balang',
                emoji: '🥤',
                category: 'Minuman Berbuka',
                svg: 'assets/stall-air-balang.svg',
                photo: wm('Bandung_Drinks.jpg'),
                photoCaption: 'Air Katira Johor & Air Tebu sejuk berbuka',
                desc: 'Chilled Ramadhan bazaar thirst-quenchers: legendary creamy emerald Air Katira with basil seeds, fresh sugarcane juice, and coconut water.',
                unit: 'ikat tepi',
                defaultQty: 1,
                quickQtys: [1, 2, 3, 4],
                options: [
                    { label: 'Air Katira Johor Asli', price: 5.00 },
                    { label: 'Air Tebu Segar', price: 4.00 },
                    { label: 'Air Kelapa Muda', price: 5.00 },
                    { label: 'Air Bandung Cincau', price: 4.00 }
                ]
            },
            {
                id: 'bz-roti-john',
                zone: 1,
                side: 'left',
                name: 'Roti John',
                emoji: '🥖',
                category: 'Juadah Berbuka • Griddle',
                svg: 'assets/stall-apam-balik.svg',
                smoke: { x: '56%', y: '55%' },
                photo: wm('Roti_John_-_served.jpg'),
                photoCaption: 'Roti John panjang bersos keju & daging cincang',
                desc: 'Foot-long toasted baguette pressed onto sizzling spiced minced-meat omelette, drizzled generously with melted cheese sauce, chili & mayo.',
                unit: 'set',
                defaultQty: 1,
                quickQtys: [1, 2, 3],
                options: [
                    { label: 'Roti John Ayam', price: 8.00 },
                    { label: 'Roti John Daging', price: 9.00 },
                    { label: 'Roti John Cheese Leleh', price: 11.00 },
                    { label: 'Roti John Kambing', price: 13.00 }
                ]
            },
            {
                id: 'bz-ayam-percik',
                zone: 1,
                side: 'right',
                name: 'Ayam Percik Bazaar',
                emoji: '🍗',
                category: 'Juadah Berbuka • Grill',
                svg: 'assets/stall-satay.svg',
                smoke: { x: '70%', y: '60%' },
                photo: wm('Ayam_Percik.jpg'),
                photoCaption: 'Ayam Percik bakar berkuah santan pekat',
                desc: 'The unmistakable smoky aroma of Bazaar Ramadhan! Charcoal-grilled chicken glazed in thick lemongrass coconut percik gravy.',
                unit: 'ketul',
                defaultQty: 1,
                quickQtys: [1, 2, 3, 4],
                options: [
                    { label: 'Percik Merah Pedas Manis', price: 8.00 },
                    { label: 'Percik Kelantan Kuah Putih', price: 8.00 },
                    { label: 'Kepak Ayam Madu', price: 4.00 },
                    { label: 'Peha Percik Jumbo', price: 10.00 }
                ]
            },
            {
                id: 'bz-tepung-pelita',
                zone: 1,
                side: 'left',
                name: 'Tepung Pelita',
                emoji: '🍮',
                category: 'Kuih Ramadhan',
                svg: 'assets/stall-kuih.svg',
                photo: wm('Tepung_Pelita.jpg'),
                photoCaption: 'Tepung Pelita daun pandan berlemak manis',
                desc: 'Silky two-layered pandan & salted coconut cream pudding nestled in folded banana-leaf boats — the undisputed king of Ramadhan kuih!',
                unit: 'biji',
                defaultQty: 4,
                quickQtys: [2, 4, 6, 10],
                options: [
                    { label: 'Tepung Pelita Pandan Asli', price: 1.20 },
                    { label: 'Tepung Pelita Jagung', price: 1.50 },
                    { label: 'Tepung Pelita Gula Melaka', price: 1.50 }
                ]
            },
            {
                id: 'bz-nasi-kerabu',
                zone: 1,
                side: 'right',
                name: 'Nasi Kerabu',
                emoji: '🍛',
                category: 'Juadah Berbuka • Kelantan',
                svg: 'assets/stall-cendol.svg',
                photo: wm('Nasi_kerabu.jpg'),
                photoCaption: 'Nasi Kerabu biru bunga telang bersama ulam & solok lada',
                desc: 'Fragrant butterfly-pea blue rice topped with fresh herbs, toasted coconut sambal, fish crackers, budu, and your favourite grilled protein.',
                unit: 'bungkus',
                defaultQty: 1,
                quickQtys: [1, 2, 3],
                options: [
                    { label: 'Nasi Kerabu Ayam Percik', price: 10.00 },
                    { label: 'Nasi Kerabu Daging Bakar', price: 11.00 },
                    { label: 'Nasi Kerabu Ikan Celup Tepung', price: 9.00 },
                    { label: 'Nasi Kerabu Solok Lada', price: 8.00 }
                ]
            },
            {
                id: 'bz-bubur-lambuk',
                zone: 1,
                side: 'left',
                name: 'Bubur Lambuk',
                emoji: '🥣',
                category: 'Juadah Tradisi Ramadhan',
                svg: 'assets/stall-kuih.svg',
                smoke: { x: '52%', y: '56%' },
                photo: wm('Buburlambuk.jpg'),
                photoCaption: 'Bubur Lambuk berempah wangi daun sup & bawang goreng',
                desc: 'Hearty spiced rice porridge slow-simmered with coconut milk, aromatic spices, tender beef or chicken, crispy shallots, and scallions.',
                unit: 'bekas',
                defaultQty: 1,
                quickQtys: [1, 2, 3],
                options: [
                    { label: 'Bubur Lambuk Daging Kampung Baru', price: 5.00 },
                    { label: 'Bubur Lambuk Ayam', price: 4.50 },
                    { label: 'Bubur Lambuk Udang Kering', price: 5.00 }
                ]
            },
            {
                id: 'bz-popia',
                zone: 1,
                side: 'right',
                name: 'Popia Basah & Sira',
                emoji: '🌯',
                category: 'Kuih Ramadhan',
                svg: 'assets/stall-apam-balik.svg',
                photo: wm('FRESH_SPRING_ROLLS_(POPIAH).jpg'),
                photoCaption: 'Popia Basah & Popia Sira Sambal rangup pedas manis',
                desc: 'Hand-rolled turnip & crispy-shallot spring rolls — choose soft Popia Basah with sweet red chili glaze or crunchy caramelized Popia Sira!',
                unit: 'biji',
                defaultQty: 5,
                quickQtys: [3, 5, 8, 10],
                options: [
                    { label: 'Popia Basah Sos Merah', price: 1.20 },
                    { label: 'Popia Sira Sambal Pedas', price: 1.20 },
                    { label: 'Popia Seaweed Rangup', price: 1.50 }
                ]
            },
            {
                id: 'bz-kuih-lapis',
                zone: 1,
                side: 'left',
                name: 'Kuih-Muih Ramadhan',
                emoji: '🍡',
                category: 'Kuih Tradisional',
                svg: 'assets/stall-kuih.svg',
                photo: wm('Kuih_lapis.png'),
                photoCaption: 'Aneka kuih tradisi berwarna-warni untuk berbuka',
                desc: 'Colourful trays of freshly steamed heritage Malay kuih — Kuih Lapis, Seri Muka Pandan, Karipap Pusing, and Kelantan Kuih Akok.',
                unit: 'biji',
                defaultQty: 4,
                quickQtys: [2, 4, 6, 10],
                options: [
                    { label: 'Kuih Lapis Ros', price: 1.00 },
                    { label: 'Seri Muka Pandan', price: 1.20 },
                    { label: 'Kuih Akok Kedut', price: 1.50 },
                    { label: 'Karipap Pusing Kentang', price: 1.00 }
                ]
            },
            {
                id: 'bz-kurma',
                zone: 1,
                side: 'right',
                name: 'Kurma Ajwa & Mariami',
                emoji: '🌴',
                category: 'Sunnah Berbuka',
                svg: 'assets/stall-durian.svg',
                photo: wm('Dates.JPG'),
                photoCaption: 'Buah Kurma Ajwa & Medjool manis semula jadi',
                desc: 'Essential sweet dates to break fast at Maghrib — soft dark Ajwa from Madinah, chewy Mariami, and plump honeyed Medjool dates.',
                unit: 'kotak',
                defaultQty: 1,
                quickQtys: [1, 2, 3],
                options: [
                    { label: 'Kurma Mariami (250g)', price: 10.00 },
                    { label: 'Kurma Safawi (250g)', price: 12.00 },
                    { label: 'Kurma Ajwa Madinah (200g)', price: 18.00 },
                    { label: 'Kurma Medjool Jumbo (200g)', price: 20.00 }
                ]
            },

            // ================= ZONE 2: PERSIAPAN RAYA — BAJU RAYA & EID GOODS (8) =================
            {
                id: 'bz-baju-melayu',
                zone: 2,
                side: 'left',
                name: 'Baju Melayu Raya',
                emoji: '👔',
                category: 'Persiapan Aidilfitri',
                svg: 'assets/stall-baju-raya.svg',
                photo: wm('Baju_Melayu.jpg'),
                photoCaption: 'Baju Melayu Cekak Musang & Teluk Belanga warna sedondon',
                desc: 'Crisp emerald, royal blue, and pastel satin-cotton Baju Melayu sets tailored for Syawal morning prayers and open-house visits.',
                unit: 'pasang',
                defaultQty: 1,
                quickQtys: [1, 2],
                options: [
                    { label: 'Teluk Belanga Cotton', price: 38.00 },
                    { label: 'Cekak Musang Klasik', price: 42.00 },
                    { label: 'Baju Melayu Slim Fit Pastel', price: 45.00 }
                ]
            },
            {
                id: 'bz-baju-kurung',
                zone: 2,
                side: 'right',
                name: 'Baju Kurung Raya',
                emoji: '👗',
                category: 'Persiapan Aidilfitri',
                svg: 'assets/stall-baju-raya.svg',
                photo: wm('Baju_kurung_Melayu.JPG'),
                photoCaption: 'Baju Kurung Pahang & Kurung Moden Hari Raya',
                desc: 'Graceful Baju Kurung Moden lace, classic Kurung Pahang songket motifs, and breezy Kurung Kedah cotton for Raya morning.',
                unit: 'pasang',
                defaultQty: 1,
                quickQtys: [1, 2],
                options: [
                    { label: 'Kurung Kedah Cotton', price: 35.00 },
                    { label: 'Kurung Pahang Songket', price: 42.00 },
                    { label: 'Kurung Moden Lace Pastel', price: 48.00 }
                ]
            },
            {
                id: 'bz-sampin',
                zone: 2,
                side: 'left',
                name: 'Sampin Songket',
                emoji: '🧵',
                category: 'Tenunan Warisan Raya',
                svg: 'assets/stall-batik.svg',
                photo: wm('Malay_songket_pattern_-_Delatar.svg'),
                photoCaption: 'Sampin Songket tenun benang emas & perak',
                desc: 'Shimmering woven Songket sampin with gold and silver floral threads that complete any Baju Melayu look on Hari Raya morning.',
                unit: 'helai',
                defaultQty: 1,
                quickQtys: [1, 2],
                options: [
                    { label: 'Sampin Songket Pastel', price: 25.00 },
                    { label: 'Sampin Hitam Benang Perak', price: 30.00 },
                    { label: 'Sampin Tenun Emas Eksklusif', price: 38.00 }
                ]
            },
            {
                id: 'bz-tudung-raya',
                zone: 2,
                side: 'right',
                name: 'Tudung & Shawl Raya',
                emoji: '🧣',
                category: 'Fesyen Aidilfitri',
                svg: 'assets/stall-kuih.svg',
                photo: wm('Muslim_girl_in_a_white_tudung_-_20100718.jpg'),
                photoCaption: 'Tudung Bawal sulam & Shawl chiffon Raya',
                desc: 'Delicate embroidered sulam shawls and bead-trimmed Bawal scarves in matching family Raya palettes.',
                unit: 'helai',
                defaultQty: 1,
                quickQtys: [1, 2, 3],
                options: [
                    { label: 'Bawal Chiffon Sulam', price: 15.00 },
                    { label: 'Shawl Satin Ombre Raya', price: 18.00 },
                    { label: 'Bawal Manik Tabur', price: 22.00 }
                ]
            },
            {
                id: 'bz-songkok-butang',
                zone: 2,
                side: 'left',
                name: 'Songkok & Butang',
                emoji: '🎩',
                category: 'Aksesori Baju Melayu',
                svg: 'assets/stall-baju-raya.svg',
                photo: wm('Songkok_Recca.jpg'),
                photoCaption: 'Songkok baldu tinggi & set butang baju Melayu',
                desc: 'Velvet Songkok caps paired with gleaming keris & crystal Baju Melayu button sets — the essential finishing touch for Syawal.',
                unit: 'set',
                defaultQty: 1,
                quickQtys: [1, 2],
                options: [
                    { label: 'Set Butang Keris Emas (5 biji)', price: 10.00 },
                    { label: 'Songkok Baldu Biasa', price: 16.00 },
                    { label: 'Songkok Tinggi Mahkota', price: 24.00 }
                ]
            },
            {
                id: 'bz-capal-raya',
                zone: 2,
                side: 'right',
                name: 'Capal & Kasut Raya',
                emoji: '👞',
                category: 'Kasut Hari Raya',
                svg: 'assets/stall-footwear.svg',
                photo: wm('Traditional_chappals_in_Bur_Dubai.jpg'),
                photoCaption: 'Capal kulit tradisional untuk pagi Raya',
                desc: 'Fresh leather Capal sandals and sleek festive slip-ons built for a full day of visiting relatives from house to house.',
                unit: 'pasang',
                defaultQty: 1,
                quickQtys: [1, 2],
                options: [
                    { label: 'Capal Kulit Hitam Klasik', price: 24.00 },
                    { label: 'Capal Coklat Sulam Raya', price: 28.00 },
                    { label: 'Sandal Raya Minimalis', price: 22.00 }
                ]
            },
            {
                id: 'bz-sampul-raya',
                zone: 2,
                side: 'left',
                name: 'Sampul Duit Raya',
                emoji: '💌',
                category: 'Tradisi Duit Raya',
                svg: 'assets/stall-malaysia-culture.svg',
                photo: wm('Ketupat_Raya_6.jpg'),
                photoCaption: 'Sampul Duit Raya bercorak ketupat & songket',
                desc: 'Packs of 10 glossy emerald and gold Raya money packets with cute ketupat cartoons and ornate songket foil prints.',
                unit: 'pek',
                defaultQty: 2,
                quickQtys: [1, 2, 4, 6],
                options: [
                    { label: 'Sampul Kartun Comel (10 kpg)', price: 3.00 },
                    { label: 'Sampul Songket Emas (10 kpg)', price: 4.00 },
                    { label: 'Sampul Estetik Minimalis (10 kpg)', price: 4.50 }
                ]
            },
            {
                id: 'bz-pelita',
                zone: 2,
                side: 'right',
                name: 'Pelita Buluh & Minyak',
                emoji: '🪔',
                category: 'Lampu Malam Tujuh Likur',
                svg: 'assets/stall-lemang.svg',
                smoke: { x: '62%', y: '58%' },
                photo: wm('Bakar_lemang.jpg'),
                photoCaption: 'Pelita buluh menyala indah pada Malam Tujuh Likur',
                desc: 'Traditional bamboo & tin oil lamps to line the kampung pathway during the magical last ten nights of Ramadhan (Malam Tujuh Likur).',
                unit: 'batang',
                defaultQty: 2,
                quickQtys: [1, 2, 4, 6],
                options: [
                    { label: 'Pelita Tin Klasik', price: 3.00 },
                    { label: 'Pelita Buluh 5 Sumbu', price: 8.00 },
                    { label: 'Set Sumbu & Botol Minyak', price: 6.00 }
                ]
            },

            // ================= ZONE 3: MERCUN, BUNGA API, LEMANG & KUIH RAYA (8) =================
            {
                id: 'bz-mercun',
                zone: 3,
                side: 'left',
                name: 'Mercun Pop-Pop',
                emoji: '🧨',
                category: 'Meriah Malam Raya',
                svg: 'assets/stall-mercun.svg',
                neon: true,
                photo: wm('Firecracker_String.jpg'),
                photoCaption: 'Mercun Pop-Pop bawang nostalgia kanak-kanak',
                desc: 'Childhood Malam Raya favourite! Snap-and-pop onion crackers (Mercun Bawang) and pull-string party poppers safe for courtyard fun.',
                unit: 'kotak',
                defaultQty: 3,
                quickQtys: [1, 3, 5, 10],
                options: [
                    { label: 'Mercun Pop-Pop Bawang', price: 2.00 },
                    { label: 'Mercun Tarik Tali', price: 3.00 },
                    { label: 'Pek Keluarga (5 Kotak Pop-Pop)', price: 8.00 }
                ]
            },
            {
                id: 'bz-bunga-api',
                zone: 3,
                side: 'right',
                name: 'Bunga Api Sparklers',
                emoji: '🎇',
                category: 'Meriah Malam Raya',
                svg: 'assets/stall-mercun.svg',
                neon: true,
                photo: wm('Sparkler.JPG'),
                photoCaption: 'Bunga Api besi berkilau terang di malam Raya',
                desc: 'Crackling golden iron-wire sparklers, rainbow smoke sticks, and spinning ground wheels that light up kampung nights before Syawal!',
                unit: 'pek',
                defaultQty: 2,
                quickQtys: [1, 2, 4, 6],
                options: [
                    { label: 'Bunga Api Besi Klasik', price: 4.00 },
                    { label: 'Bunga Api Warna-Warni', price: 6.00 },
                    { label: 'Bunga Api Gasing Pusing', price: 5.00 },
                    { label: 'Bunga Api Naga Panjang', price: 8.00 }
                ]
            },
            {
                id: 'bz-lemang',
                zone: 3,
                side: 'left',
                name: 'Lemang Buluh',
                emoji: '🎋',
                category: 'Juadah Wajib Raya',
                svg: 'assets/stall-lemang.svg',
                smoke: { x: '62%', y: '56%' },
                photo: wm('Piece_of_Lemang.jpg'),
                photoCaption: 'Lemang buluh bakar panas berlemak santan',
                desc: 'Glutinous rice & creamy coconut milk lined with banana leaf inside green bamboo tubes and slow-roasted over open wood fire.',
                unit: 'batang',
                defaultQty: 1,
                quickQtys: [1, 2, 3],
                options: [
                    { label: 'Lemang Pulut Putih Asli', price: 15.00 },
                    { label: 'Lemang Pulut Hitam', price: 17.00 },
                    { label: 'Lemang Jagung Manis', price: 16.00 }
                ]
            },
            {
                id: 'bz-rendang',
                zone: 3,
                side: 'right',
                name: 'Rendang Tok & Ayam',
                emoji: '🍲',
                category: 'Juadah Wajib Raya',
                svg: 'assets/stall-satay.svg',
                smoke: { x: '64%', y: '60%' },
                photo: wm('Rendang_Tok_&_Ketupat_Palas.jpg'),
                photoCaption: 'Rendang Daging Tok pekat berempah kerisik',
                desc: 'Rich, aromatic caramelized Rendang slow-cooked for hours with kerisik toasted coconut, lemongrass, and kaffir lime leaves — made for Lemang!',
                unit: 'bekas',
                defaultQty: 1,
                quickQtys: [1, 2, 3],
                options: [
                    { label: 'Rendang Ayam Minang', price: 12.00 },
                    { label: 'Rendang Daging Tok Perak', price: 16.00 },
                    { label: 'Rendang Kerang Pedas', price: 14.00 }
                ]
            },
            {
                id: 'bz-ketupat',
                zone: 3,
                side: 'left',
                name: 'Ketupat Palas',
                emoji: '🍙',
                category: 'Juadah Wajib Raya',
                svg: 'assets/stall-lemang.svg',
                photo: wm('Ketupat_Nasi.jpg'),
                photoCaption: 'Ketupat Palas anyaman daun palas wangi',
                desc: 'Triangular woven fan-palm glutinous rice parcels steamed creamy with coconut milk — sold per piece so you can mix flavours!',
                unit: 'biji',
                defaultQty: 5,
                quickQtys: [3, 5, 10, 15],
                options: [
                    { label: 'Ketupat Palas Lemak Biasa', price: 1.50 },
                    { label: 'Ketupat Palas Kacang', price: 1.80 },
                    { label: 'Ketupat Palas Jagung', price: 1.80 },
                    { label: 'Ketupat Daun Kelapa', price: 1.50 }
                ]
            },
            {
                id: 'bz-tart-nenas',
                zone: 3,
                side: 'right',
                name: 'Tart Nenas Raya',
                emoji: '🍍',
                category: 'Kuih Raya Popular',
                svg: 'assets/stall-apam-balik.svg',
                photo: wm('5_pineapple_tarts.jpg'),
                photoCaption: 'Tart Nenas gulung mentega cair di mulut',
                desc: 'Melt-in-your-mouth golden butter pastry rolled around tangy homemade spiced pineapple jam — the first jar to empty at every Raya open house!',
                unit: 'balang',
                defaultQty: 1,
                quickQtys: [1, 2, 3],
                options: [
                    { label: 'Tart Nenas Gulung Butter (Mini)', price: 14.00 },
                    { label: 'Tart Nenas Gebu Klasik', price: 18.00 },
                    { label: 'Tart Nenas Keju Premium', price: 22.00 }
                ]
            },
            {
                id: 'bz-biskut-raya',
                zone: 3,
                side: 'left',
                name: 'Semperit & Almond',
                emoji: '🍪',
                category: 'Kuih Raya Popular',
                svg: 'assets/stall-kuih.svg',
                photo: wm('5_pineapple_tarts.jpg'),
                photoCaption: 'Biskut Semperit Dahlia & Almond London rangup',
                desc: 'Rows of clear red-lid Raya cookie jars — creamy Semperit Dahlia flowers, chocolate-dipped Almond London, and honey cornflake cups.',
                unit: 'balang',
                defaultQty: 1,
                quickQtys: [1, 2, 3],
                options: [
                    { label: 'Cornflakes Madu Rangup', price: 12.00 },
                    { label: 'Semperit Susu Dahlia', price: 15.00 },
                    { label: 'Biskut Mazola Kacang', price: 15.00 },
                    { label: 'Almond London Coklat', price: 20.00 }
                ]
            },
            {
                id: 'bz-dodol',
                zone: 3,
                side: 'right',
                name: 'Dodol Asli Melaka',
                emoji: '🍬',
                category: 'Manisan Warisan Raya',
                svg: 'assets/stall-durian.svg',
                photo: wm('Dodol.jpg'),
                photoCaption: 'Dodol gula Melaka kenyal dikacau dalam kawah',
                desc: 'Glossy, chewy palm-sugar & coconut milk toffee stirred patiently in giant iron woks — wrapped fresh in nostalgic pyramid packets.',
                unit: 'pek',
                defaultQty: 1,
                quickQtys: [1, 2, 3],
                options: [
                    { label: 'Dodol Gula Melaka Asli', price: 8.00 },
                    { label: 'Dodol Pandan Wangi', price: 9.00 },
                    { label: 'Dodol Durian D24', price: 11.00 }
                ]
            }
        ],

        discounts2016: {
            'bz-murtabak': 0.26,
            'bz-air-katira': 0.25,
            'bz-roti-john': 0.28,
            'bz-ayam-percik': 0.27,
            'bz-tepung-pelita': 0.25,
            'bz-nasi-kerabu': 0.26,
            'bz-bubur-lambuk': 0.24,
            'bz-popia': 0.25,
            'bz-kuih-lapis': 0.24,
            'bz-kurma': 0.20,
            'bz-baju-melayu': 0.22,
            'bz-baju-kurung': 0.22,
            'bz-sampin': 0.18,
            'bz-tudung-raya': 0.18,
            'bz-songkok-butang': 0.16,
            'bz-capal-raya': 0.18,
            'bz-sampul-raya': 0.20,
            'bz-pelita': 0.22,
            'bz-mercun': 0.20,
            'bz-bunga-api': 0.22,
            'bz-lemang': 0.28,
            'bz-rendang': 0.27,
            'bz-ketupat': 0.25,
            'bz-tart-nenas': 0.24,
            'bz-biskut-raya': 0.22,
            'bz-dodol': 0.20
        },

        sampleBasket: [
            { stallId: 'bz-roti-john', optionIndex: 1, stallName: 'Roti John', flavor: 'Roti John Daging', unit: 'set', unitPrice: 9.00, qty: 1 },
            { stallId: 'bz-air-katira', optionIndex: 0, stallName: 'Air Katira & Balang', flavor: 'Air Katira Johor Asli', unit: 'ikat tepi', unitPrice: 5.00, qty: 2 },
            { stallId: 'bz-tepung-pelita', optionIndex: 0, stallName: 'Tepung Pelita', flavor: 'Tepung Pelita Pandan Asli', unit: 'biji', unitPrice: 1.20, qty: 5 },
            { stallId: 'bz-murtabak', optionIndex: 1, stallName: 'Murtabak Bazaar', flavor: 'Murtabak Daging', unit: 'keping', unitPrice: 8.00, qty: 1 },
            { stallId: 'bz-mercun', optionIndex: 0, stallName: 'Mercun Pop-Pop', flavor: 'Mercun Pop-Pop Bawang', unit: 'kotak', unitPrice: 2.00, qty: 3 },
            { stallId: 'bz-lemang', optionIndex: 0, stallName: 'Lemang Buluh', flavor: 'Lemang Pulut Putih Asli', unit: 'batang', unitPrice: 15.00, qty: 1 }
        ],

        npcPhrases: {
            original: [
                'Buka puasa pukul berapa?', 'Air Katira Johor dua bungkus!', 'Roti John Cheese satu bang!',
                'Tepung Pelita 6 biji ya!', 'Mercun Pop-Pop 5 kotak!', 'Bunga api besi ada tak?',
                'Lawa warna Baju Melayu ni!', 'Lemang panas baru angkat!', 'Rendang Tok bau padu!',
                'Tart Nenas cepat habis!', 'Sampul duit raya comel!', 'Selamat Hari Raya!',
                'Murtabak daging satu!', 'Pelita buluh malam tujuh likur!', 'Kurma Ajwa sekotak!', 'Sabar ya, dah nak Maghrib!'
            ],
            ms: [
                'Berbuka puasa pukul berapa?', 'Air Katira Johor dua bungkus ya!', 'Roti John keju satu bang!',
                'Tepung Pelita enam biji!', 'Mercun Pop-Pop lima kotak!', 'Bunga api besi masih ada?',
                'Cantiknya warna Baju Melayu ini!', 'Lemang panas baru diangkat!', 'Harumnya bau Rendang Tok!',
                'Tart Nenas cepat benar habis!', 'Comelnya sampul duit raya!', 'Selamat Hari Raya Aidilfitri!',
                'Murtabak daging satu keping!', 'Pelita buluh untuk malam tujuh likur!', 'Kurma Ajwa sekotak!', 'Sabar ya, hampir azan Maghrib!'
            ],
            en: [
                'What time is sunset iftar?', 'Two bags of Air Katira please!', 'One cheesy Roti John!',
                'Six Pandan Tepung Pelita!', 'Five boxes of Pop-Pop crackers!', 'Got any iron sparklers left?',
                'Love this emerald Baju Melayu!', 'Hot bamboo Lemang fresh off fire!', 'That Beef Rendang smells unreal!',
                'Pineapple tarts selling fast!', 'Cute green Raya money packets!', 'Selamat Hari Raya!',
                'One beef Murtabak please!', 'Bamboo oil lamps for Eid eve!', 'One box of Ajwa dates!', 'Almost Maghrib, let\'s hurry!'
            ],
            ko: [
                '오늘 해 지는 시간이 몇 시예요?', '아이르 카티라 두 봉지 주세요!', '치즈 로티 존 하나요!',
                '판단 트풍 펠리타 6개 주세요!', '팝팝 폭죽 다섯 상자 주세요!', '불꽃놀이 스파클러 남았나요?',
                '에메랄드 바주 믈라유 너무 예쁘다!', '방금 구운 따끈한 대나무 르망!', '른당 소고기 향 진짜 좋다!',
                '파인애플 타르트 금방 품절되겠네!', '라야 용돈 봉투 너무 귀엽다!', '셀라맛 하리 라야!',
                '소고기 무르타박 하나 주세요!', '명절 대나무 등불 멋지다!', '아즈와 대추야자 한 상자요!', '곧 단식 끝나는 시간이에요!'
            ]
        },

        translations: {
            'bz-murtabak': {
                ms: { name: 'Murtabak Bazar', category: 'Juadah Berbuka • Kuali', unit: 'keping', photoCaption: 'Murtabak Bazar tebal panas dengan bawang jeruk', desc: 'Murtabak Bazar Ramadan tebal dan rangup berinti daging berempah serta telur, dihidang bersama bawang jeruk merah dan kuah kari.', options: ['Murtabak Ayam', 'Murtabak Daging', 'Murtabak Keju Tarik', 'Murtabak Kambing Istimewa'] },
                en: { name: 'Bazaar Murtabak', category: 'Iftar Favourite • Griddle', unit: 'piece', photoCaption: 'Thick crispy Ramadhan Murtabak with pickled onions', desc: 'Thick, flaky Ramadhan bazaar flatbread stuffed with spiced minced meat & eggs, served hot with tangy pink pickled onions and curry.', options: ['Chicken Murtabak', 'Beef Murtabak', 'Cheese Pull Murtabak', 'Special Lamb Murtabak'] },
                ko: { name: '바자르 무르타박', category: '이프타르 인기 메뉴', unit: '장', photoCaption: '양파 피클을 곁들인 두툼한 라마단 무르타박', desc: '향신료 다진 고기와 계란을 듬뿍 채워 바삭하게 구워낸 라마단 바자르 대표 납작빵입니다. 새콤한 양파 피클과 커리를 함께 드립니다.', options: ['치킨 무르타박', '소고기 무르타박', '치즈 듬뿍 무르타박', '스페셜 양고기 무르타박'] }
            },
            'bz-air-katira': {
                ms: { name: 'Air Katira & Balang', category: 'Minuman Berbuka', unit: 'ikat tepi', photoCaption: 'Air Katira Johor & Air Tebu sejuk berbuka', desc: 'Minuman sejuk penyegar tekak waktu berbuka — Air Katira Johor berlemak hijau, air tebu segar dan air kelapa muda.', options: ['Air Katira Johor Asli', 'Air Tebu Segar', 'Air Kelapa Muda', 'Air Bandung Cincau'] },
                en: { name: 'Air Katira & Iftar Drinks', category: 'Iftar Beverages', unit: 'bag', photoCaption: 'Chilled green Air Katira & fresh sugarcane juice', desc: 'Refreshing Ramadhan bazaar drinks to break fast: creamy emerald Air Katira with basil seeds, fresh sugarcane, and young coconut.', options: ['Johor Air Katira', 'Fresh Sugarcane Juice', 'Young Coconut Water', 'Rose Milk & Grass Jelly'] },
                ko: { name: '아이르 카티라 음료', category: '이프타르 시원한 음료', unit: '봉지', photoCaption: '시원한 에메랄드빛 아이르 카티라와 사탕수수 주스', desc: '단식을 마친 뒤 갈증을 해소해 주는 라마단 명물 음료! 고소한 초록빛 카티라 음료, 생 사탕수수 주스, 어린 코코넛 워터가 준비되어 있습니다.', options: ['조호르 오리지널 카티라', '생 사탕수수 주스', '어린 코코넛 워터', '장미 우유 & 젤리'] }
            },
            'bz-roti-john': {
                ms: { name: 'Roti John', category: 'Juadah Berbuka • Kuali', unit: 'set', photoCaption: 'Roti John panjang bersos keju & daging cincang', desc: 'Roti panjang dibakar rangup atas telur daging cincang berempah, disiram limpahan sos keju, sos cili dan mayonis.', options: ['Roti John Ayam', 'Roti John Daging', 'Roti John Keju Leleh', 'Roti John Kambing'] },
                en: { name: 'Roti John Omelette Sub', category: 'Iftar Favourite • Griddle', unit: 'sub', photoCaption: 'Toasted long baguette omelette sandwich with cheese sauce', desc: 'Foot-long baguette pressed onto sizzling spiced minced-meat omelette and generously drizzled with melted cheese, chili, and mayo.', options: ['Chicken Roti John', 'Beef Roti John', 'Extra Melted Cheese', 'Spiced Lamb Roti John'] },
                ko: { name: '로티 존 오믈렛 샌드위치', category: '이프타르 철판 요리', unit: '개', photoCaption: '치즈 소스가 듬뿍 뿌려진 길쭉한 로티 존', desc: '철판에 양념 다진 고기 오믈렛을 부쳐 길쭉한 바게트 빵에 얹고 치즈 소스, 칠리, 마요네즈를 듬뿍 뿌린 라마단 필수 메뉴입니다.', options: ['치킨 로티 존', '소고기 로티 존', '멜팅 치즈 폭탄', '양고기 로티 존'] }
            },
            'bz-ayam-percik': {
                ms: { name: 'Ayam Percik Bazar', category: 'Juadah Berbuka • Bakar', unit: 'ketul', photoCaption: 'Ayam Percik bakar berkuah santan pekat', desc: 'Aroma asap arang paling ikonik di Bazar Ramadan! Ayam panggang disalut kuah santan serai yang pekat berlemak.', options: ['Percik Merah Pedas Manis', 'Percik Kelantan Kuah Putih', 'Kepak Ayam Madu', 'Peha Percik Jumbo'] },
                en: { name: 'Bazaar Ayam Percik', category: 'Iftar Grill', unit: 'piece', photoCaption: 'Smoky charcoal-grilled chicken in rich spiced coconut gravy', desc: 'The unmistakable smoky scent of Bazaar Ramadhan! Charcoal-roasted chicken basted in rich lemongrass coconut percik sauce.', options: ['Spicy-Sweet Red Percik', 'Kelantan White Gravy', 'Honey Glazed Wing', 'Jumbo Percik Drumstick'] },
                ko: { name: '바자르 아얌 페르칙', category: '이프타르 숯불구이', unit: '조각', photoCaption: '레몬그라스 코코넛 소스를 입힌 숯불 치킨', desc: '라마단 바자르 거리를 가득 채우는 고소한 숯불 향! 진한 코코넛 향신료 소스를 발라 구워낸 촉촉한 바비큐 치킨입니다.', options: ['매콤달콤 레드 페르칙', '클란탄 화이트 소스', '허니 글레이즈 닭날개', '특대 점보 닭다리'] }
            },
            'bz-tepung-pelita': {
                ms: { name: 'Tepung Pelita', category: 'Kuih Ramadan', unit: 'biji', photoCaption: 'Tepung Pelita daun pandan berlemak manis', desc: 'Kuih dua lapisan pandan dan santan lemak manis dalam bekas daun pisang — raja kuih setiap kali bulan Ramadan!', options: ['Tepung Pelita Pandan Asli', 'Tepung Pelita Jagung', 'Tepung Pelita Gula Melaka'] },
                en: { name: 'Tepung Pelita Pudding', category: 'Ramadhan Kuih', unit: 'piece', photoCaption: 'Silky pandan & coconut cream pudding in banana-leaf boats', desc: 'Delicate two-layered pandan jelly and salted coconut cream served in folded leaf cups — the undisputed star of Ramadhan!', options: ['Original Pandan', 'Sweet Corn Layer', 'Palm Sugar Gula Melaka'] },
                ko: { name: '트풍 펠리타 푸딩', category: '라마단 전통 쿠이', unit: '개', photoCaption: '바나나잎 그릇에 담긴 부드러운 판단 코코넛 푸딩', desc: '초록빛 판단 젤리 위에 짭조름하고 고소한 코코넛 크림을 얹어 잎사귀 그릇에 담아낸 라마단 최고 인기 디저트입니다.', options: ['오리지널 판단', '스위트콘 토핑', '야자 흑설탕'] }
            },
            'bz-nasi-kerabu': {
                ms: { name: 'Nasi Kerabu', category: 'Juadah Berbuka • Kelantan', unit: 'bungkus', photoCaption: 'Nasi Kerabu biru bunga telang bersama ulam & solok lada', desc: 'Nasi biru bunga telang harum bersama ulam segar, sambal kelapa, keropok ikan, budu dan lauk bakar pilihan.', options: ['Nasi Kerabu Ayam Percik', 'Nasi Kerabu Daging Bakar', 'Nasi Kerabu Ikan Celup Tepung', 'Nasi Kerabu Solok Lada'] },
                en: { name: 'Nasi Kerabu Blue Rice', category: 'Kelantanese Specialty', unit: 'pack', photoCaption: 'Butterfly-pea blue herb rice with grilled sides', desc: 'Aromatic butterfly-pea blue rice paired with fresh herbs, toasted coconut floss, fish crackers, and grilled meat.', options: ['With Ayam Percik', 'With Grilled Beef', 'With Crispy Fried Fish', 'With Stuffed Chili (Solok)'] },
                ko: { name: '나시 케라부 블루 라이스', category: '클란탄 전통 요리', unit: '인분', photoCaption: '나비콩 꽃으로 물들인 푸른 허브 밥과 구운 고기', desc: '천연 나비콩 꽃으로 푸르게 지은 밥에 신선한 허브, 볶은 코코넛, 생선 과자, 숯불 구이를 곁들여 비벼 먹는 별미입니다.', options: ['아얌 페르칙 세트', '숯불 소고기 세트', '바삭 생선튀김 세트', '고추속채움(솔록) 세트'] }
            },
            'bz-bubur-lambuk': {
                ms: { name: 'Bubur Lambuk', category: 'Juadah Tradisi Ramadan', unit: 'bekas', photoCaption: 'Bubur Lambuk berempah wangi daun sup & bawang goreng', desc: 'Bubur nasi berempah dimasak perlahan bersama santan, rempah ratus, daging atau ayam lembut serta taburan bawang goreng.', options: ['Bubur Lambuk Daging Kampung Baru', 'Bubur Lambuk Ayam', 'Bubur Lambuk Udang Kering'] },
                en: { name: 'Bubur Lambuk Porridge', category: 'Traditional Iftar Dish', unit: 'bowl', photoCaption: 'Aromatic spiced Ramadhan rice porridge', desc: 'Comforting spiced rice porridge slow-simmered with coconut milk, tender beef or chicken, crispy shallots, and fresh herbs.', options: ['Kampung Baru Spiced Beef', 'Tender Chicken', 'Dried Shrimp Traditional'] },
                ko: { name: '부부르 람북 라마단 죽', category: '라마단 전통 보양식', unit: '그릇', photoCaption: '향신료와 코코넛 밀크로 푹 끓인 말레이시아 전통 죽', desc: '라마단 기간 단식 후 속을 편안하게 달래주는 전통 향신료 쌀죽으로, 부드러운 고기와 바삭한 샬롯 튀김이 올라갑니다.', options: ['캄풍 바루 소고기 죽', '부드러운 닭고기 죽', '건새우 전통 죽'] }
            },
            'bz-popia': {
                ms: { name: 'Popia Basah & Sira', category: 'Kuih Ramadan', unit: 'biji', photoCaption: 'Popia Basah & Popia Sira Sambal rangup pedas manis', desc: 'Popia gulung tangan berinti sengkuang & bawang goreng — pilih Popia Basah lembut bersos merah atau Popia Sira sambal rangup!', options: ['Popia Basah Sos Merah', 'Popia Sira Sambal Pedas', 'Popia Rumpai Laut Rangup'] },
                en: { name: 'Popiah Spring Rolls', category: 'Ramadhan Snack', unit: 'piece', photoCaption: 'Fresh soft Popiah & spicy-sweet glazed crispy Popiah', desc: 'Hand-rolled turnip & crispy-shallot spring rolls — choose soft Popiah with sweet chili glaze or crunchy caramelized spicy Popiah!', options: ['Soft Popiah Red Sauce', 'Crispy Chili-Glazed Sira', 'Crispy Seaweed Popiah'] },
                ko: { name: '포피아 춘권 롤', category: '라마단 간식', unit: '개', photoCaption: '부드러운 생 포피아와 매콤달콤 바삭한 시라 포피아', desc: '아삭한 히카마와 샬롯을 손으로 직접 말아낸 말레이시아식 춘권! 촉촉한 생 포피아와 달콤매콤한 양념 튀김 중 선택하세요.', options: ['부드러운 생 포피아', '매콤달콤 양념 튀김', '바삭 김말이 포피아'] }
            },
            'bz-kuih-lapis': {
                ms: { name: 'Kuih-Muih Ramadan', category: 'Kuih Tradisional', unit: 'biji', photoCaption: 'Aneka kuih tradisi berwarna-warni untuk berbuka', desc: 'Dulang berwarna-warni penuh kuih Melayu kukus panas — Kuih Lapis, Seri Muka Pandan, Karipap Pusing dan Kuih Akok Kelantan.', options: ['Kuih Lapis Ros', 'Seri Muka Pandan', 'Kuih Akok Kedut', 'Karipap Pusing Kentang'] },
                en: { name: 'Assorted Ramadhan Kuih', category: 'Traditional Kuih', unit: 'piece', photoCaption: 'Colourful trays of steamed heritage Malay kuih', desc: 'Vibrant trays of freshly steamed Malaysian kuih — layered Kuih Lapis, Pandan custard Seri Muka, crispy curry puffs, and Kelantan Akok.', options: ['Rose Layered Kuih Lapis', 'Pandan Seri Muka', 'Kelantan Kuih Akok', 'Spiral Curry Puff'] },
                ko: { name: '전통 라마단 쿠이 모둠', category: '전통 떡·간식', unit: '개', photoCaption: '알록달록 갓 쪄낸 말레이시아 전통 떡 모둠', desc: '겹겹이 떼어 먹는 장미빛 쿠이 라피스, 판단 찰밥 떡 세리 무카, 바삭한 카레 퍼프 등 다채로운 전통 간식을 낱개로 담아보세요.', options: ['장미 겹떡 쿠이 라피스', '판단 찰밥 세리 무카', '클란탄 에그 쿠이 아콕', '바삭 나선형 카레 퍼프'] }
            },
            'bz-kurma': {
                ms: { name: 'Kurma Ajwa & Mariami', category: 'Sunnah Berbuka', unit: 'kotak', photoCaption: 'Buah Kurma Ajwa & Medjool manis semula jadi', desc: 'Buah kurma manis semula jadi untuk berbuka puasa — Kurma Ajwa lembut dari Madinah, Mariami dan Medjool bersaiz besar.', options: ['Kurma Mariami (250g)', 'Kurma Safawi (250g)', 'Kurma Ajwa Madinah (200g)', 'Kurma Medjool Jumbo (200g)'] },
                en: { name: 'Ajwa & Medjool Dates', category: 'Iftar Essential', unit: 'box', photoCaption: 'Naturally sweet Madinah Ajwa & Medjool dates', desc: 'Traditional sweet dates to break fast at sunset — soft dark Ajwa from Madinah, chewy Mariami, and plump honeyed Medjool.', options: ['Mariami Dates (250g)', 'Safawi Dates (250g)', 'Madinah Ajwa (200g)', 'Jumbo Medjool (200g)'] },
                ko: { name: '아즈와 & 메줄 대추야자', category: '이프타르 필수 과일', unit: '상자', photoCaption: '자연의 달콤함을 담은 프리미엄 대추야자', desc: '해가 지고 단식을 풀 때 가장 먼저 먹는 달콤한 대추야자(쿠르마)! 메디나산 프리미엄 아즈와부터 큼직한 메줄까지 다양합니다.', options: ['마리아미 대추야자 (250g)', '사파위 대추야자 (250g)', '메디나 아즈와 (200g)', '점보 메줄 (200g)'] }
            },
            'bz-baju-melayu': {
                ms: { name: 'Baju Melayu Raya', category: 'Persiapan Aidilfitri', unit: 'pasang', photoCaption: 'Baju Melayu Cekak Musang & Teluk Belanga warna sedondon', desc: 'Set Baju Melayu rona hijau zamrud, biru diraja dan pastel yang segak untuk solat sunat Aidilfitri serta ziarah rumah terbuka.', options: ['Teluk Belanga Kapas', 'Cekak Musang Klasik', 'Baju Melayu Slim Fit Pastel'] },
                en: { name: 'Baju Melayu Eid Suit', category: 'Eid Festive Attire', unit: 'set', photoCaption: 'Traditional Malaysian men\'s Baju Melayu festive attire', desc: 'Tailored emerald, royal blue, and pastel Baju Melayu sets crafted for Hari Raya morning prayers and open-house visiting.', options: ['Cotton Teluk Belanga', 'Classic Cekak Musang', 'Pastel Slim Fit Set'] },
                ko: { name: '바주 믈라유 (라야 남성복)', category: '하리 라야 전통 의상', unit: '벌', photoCaption: '명절 아침에 입는 우아한 말레이시아 전통 남성복', desc: '하리 라야 명절 예배와 가족 모임을 위해 곱게 재단된 에메랄드·파스텔 톤의 말레이시아 전통 남성 의상 세트입니다.', options: ['코튼 텔룩 블랑아', '클래식 체칵 무상', '파스텔 슬림핏 세트'] }
            },
            'bz-baju-kurung': {
                ms: { name: 'Baju Kurung Raya', category: 'Persiapan Aidilfitri', unit: 'pasang', photoCaption: 'Baju Kurung Pahang & Kurung Moden Hari Raya', desc: 'Baju Kurung Moden renda halus, Kurung Pahang bercorak songket dan Kurung Kedah kapas yang anggun di pagi Syawal.', options: ['Kurung Kedah Kapas', 'Kurung Pahang Songket', 'Kurung Moden Renda Pastel'] },
                en: { name: 'Baju Kurung Eid Dress', category: 'Eid Festive Attire', unit: 'set', photoCaption: 'Graceful Malaysian Baju Kurung traditional festive dress', desc: 'Elegant lace Baju Kurung Moden, classic Songket-motif Kurung Pahang, and breezy cotton Kurung Kedah for Syawal morning.', options: ['Cotton Kurung Kedah', 'Songket Kurung Pahang', 'Pastel Lace Modern Kurung'] },
                ko: { name: '바주 쿠룽 (라야 여성복)', category: '하리 라야 전통 의상', unit: '벌', photoCaption: '우아한 레이스와 송켓 문양의 전통 여성 명절복', desc: '하리 라야 명절에 가족과 색상을 맞춰 입는 화사하고 단아한 말레이시아 전통 여성 의상 바주 쿠룽입니다.', options: ['코튼 쿠룽 크다', '송켓 쿠룽 파항', '파스텔 레이스 모던 쿠룽'] }
            },
            'bz-sampin': {
                ms: { name: 'Sampin Songket', category: 'Tenunan Warisan Raya', unit: 'helai', photoCaption: 'Sampin Songket tenun benang emas & perak', desc: 'Sampin tenunan Songket berkilau benang emas dan perak yang melengkapkan gaya segak Baju Melayu di pagi Raya.', options: ['Sampin Songket Pastel', 'Sampin Hitam Benang Perak', 'Sampin Tenun Emas Eksklusif'] },
                en: { name: 'Songket Sampin Wrap', category: 'Woven Eid Heritage', unit: 'piece', photoCaption: 'Gold & silver metallic brocade Songket waist wrap', desc: 'Shimmering woven Songket brocade worn over Baju Melayu trousers — the unmistakable royal finish for Eid morning.', options: ['Pastel Woven Sampin', 'Black & Silver Thread', 'Exclusive Gold Brocade'] },
                ko: { name: '송켓 삼핀 (전통 허리천)', category: '명절 전통 직조', unit: '장', photoCaption: '금실·은실로 화려하게 짠 말레이시아 송켓 직물', desc: '바주 믈라유 허리에 둘러 입는 화려한 금실·은실 전통 비단 직물 삼핀으로 명절 격식을 완성해 줍니다.', options: ['파스텔 직조 삼핀', '블랙 & 실버 송켓', '프리미엄 골드 송켓'] }
            },
            'bz-tudung-raya': {
                ms: { name: 'Tudung & Shawl Raya', category: 'Fesyen Aidilfitri', unit: 'helai', photoCaption: 'Tudung Bawal sulam & Shawl chiffon Raya', desc: 'Selendang sulam halus dan Tudung Bawal bermanik berkilau dalam rona sedondon keluarga Hari Raya.', options: ['Bawal Sifon Sulam', 'Selendang Satin Ombre Raya', 'Bawal Manik Tabur'] },
                en: { name: 'Eid Scarves & Shawls', category: 'Festive Modest Wear', unit: 'piece', photoCaption: 'Embroidered festive shawls & beaded headscarves', desc: 'Delicate embroidered sulam shawls and shimmering bead-trimmed scarves in family-coordinated Raya shades.', options: ['Embroidered Chiffon Square', 'Satin Ombre Eid Shawl', 'Crystal Beaded Scarf'] },
                ko: { name: '라야 자수 스카프 & 숄', category: '명절 패션 소품', unit: '장', photoCaption: '섬세한 자수와 비즈로 장식된 명절 스카프', desc: '가족 의상 컬러에 맞춰 코디하기 좋은 섬세한 자수 쉬폰 스카프와 고급 새틴 숄입니다.', options: ['자수 쉬폰 스카프', '새틴 옴브레 라야 숄', '크리스탈 비즈 스카프'] }
            },
            'bz-songkok-butang': {
                ms: { name: 'Songkok & Butang', category: 'Aksesori Baju Melayu', unit: 'set', photoCaption: 'Songkok baldu tinggi & set butang baju Melayu', desc: 'Songkok baldu hitam kemas bersama set butang Baju Melayu keris & permata untuk melengkapkan persalinan Syawal.', options: ['Set Butang Keris Emas (5 biji)', 'Songkok Baldu Biasa', 'Songkok Tinggi Mahkota'] },
                en: { name: 'Songkok & Eid Buttons', category: 'Baju Melayu Accessories', unit: 'set', photoCaption: 'Velvet Songkok cap & ornamental Baju Melayu buttons', desc: 'Crisp velvet Songkok caps and gleaming gold keris button sets — the signature finishing detail for Hari Raya.', options: ['Gold Keris Button Set (5 pcs)', 'Classic Velvet Songkok', 'Tall Crown Songkok'] },
                ko: { name: '송콕 모자 & 전통 단추', category: '명절 액세서리', unit: '세트', photoCaption: '단정한 벨벳 송콕과 전통 황금 단추 세트', desc: '말레이시아 전통 벨벳 모자 송콕과 바주 믈라유 깃에 다는 화려한 전통 단추(부탕) 세트입니다.', options: ['황금 크리스 단추 (5개입)', '기본 벨벳 송콕', '하이 크라운 송콕'] }
            },
            'bz-capal-raya': {
                ms: { name: 'Capal & Kasut Raya', category: 'Kasut Hari Raya', unit: 'pasang', photoCaption: 'Capal kulit tradisional untuk pagi Raya', desc: 'Capal kulit buatan tangan dan kasut sarung selesa untuk seharian beraya menziarahi sanak saudara.', options: ['Capal Kulit Hitam Klasik', 'Capal Coklat Sulam Raya', 'Sandal Raya Minimalis'] },
                en: { name: 'Raya Leather Capal', category: 'Festive Footwear', unit: 'pair', photoCaption: 'Handcrafted traditional leather sandals for Eid', desc: 'Fresh leather Capal sandals and comfortable festive slip-ons made for all-day Eid open-house visiting.', options: ['Classic Black Leather Capal', 'Embroidered Brown Capal', 'Minimalist Eid Sandals'] },
                ko: { name: '라야 전통 가죽 차팔', category: '명절 신발', unit: '켤레', photoCaption: '하리 라야 명절 방문에 어울리는 수제 가죽 샌들', desc: '명절날 친척 집을 오가며 하루 종일 신어도 편안한 말레이시아 전통 수제 가죽 샌들 차팔입니다.', options: ['클래식 블랙 차팔', '명절 자수 브라운 차팔', '미니멀 라야 샌들'] }
            },
            'bz-sampul-raya': {
                ms: { name: 'Sampul Duit Raya', category: 'Tradisi Duit Raya', unit: 'pek', photoCaption: 'Sampul Duit Raya bercorak ketupat & songket', desc: 'Pek 10 keping sampul duit raya berwarna hijau zamrud & emas bercorak ketupat comel serta motif songket.', options: ['Sampul Kartun Comel (10 kpg)', 'Sampul Songket Emas (10 kpg)', 'Sampul Estetik Minimalis (10 kpg)'] },
                en: { name: 'Duit Raya Money Packets', category: 'Eid Gift Tradition', unit: 'pack', photoCaption: 'Green & gold festive Eid money packets (10 pcs/pack)', desc: 'Packs of 10 glossy emerald and gold Raya gift envelopes featuring playful ketupat illustrations and gold songket foil.', options: ['Cute Ketupat Cartoon (10 pcs)', 'Gold Songket Foil (10 pcs)', 'Minimalist Aesthetic (10 pcs)'] },
                ko: { name: '라야 용돈 봉투 (삼풀)', category: '명절 세뱃돈 전통', unit: '팩', photoCaption: '케투팟과 송켓 문양의 에메랄드빛 명절 용돈 봉투', desc: '하리 라야에 아이들과 어른들께 마음을 담아 건네는 초록·금빛 전통 용돈 봉투(1팩 10매입)입니다.', options: ['귀여운 케투팟 일러스트 (10매)', '황금 송켓 호일 (10매)', '감성 미니멀 디자인 (10매)'] }
            },
            'bz-pelita': {
                ms: { name: 'Pelita Buluh & Minyak', category: 'Lampu Malam Tujuh Likur', unit: 'batang', photoCaption: 'Pelita buluh menyala indah pada Malam Tujuh Likur', desc: 'Pelita buluh dan pelita tin klasik untuk menerangi halaman kampung menjelang Malam Tujuh Likur sebelum Syawal.', options: ['Pelita Tin Klasik', 'Pelita Buluh 5 Sumbu', 'Set Sumbu & Botol Minyak'] },
                en: { name: 'Bamboo Pelita Oil Lamps', category: 'Festive Night Lamps', unit: 'lamp', photoCaption: 'Traditional bamboo oil lamps lighting up Eid eve', desc: 'Handcrafted bamboo and tin oil lamps used to illuminate village pathways during the magical final ten nights of Ramadhan.', options: ['Classic Tin Oil Lamp', '5-Wick Bamboo Pelita', 'Wicks & Lamp Oil Refill'] },
                ko: { name: '대나무 펠리타 전통 등불', category: '명절 야간 전통 조명', unit: '개', photoCaption: '라마단 마지막 밤 마을을 밝히는 전통 대나무 등불', desc: '하리 라야를 앞둔 밤 마을 마당을 따뜻하게 밝히는 말레이시아 전통 대나무·양철 기름 등불입니다.', options: ['클래식 양철 펠리타', '5구 대나무 펠리타', '심지 & 등불 오일 세트'] }
            },
            'bz-mercun': {
                ms: { name: 'Mercun Pop-Pop', category: 'Meriah Malam Raya', unit: 'kotak', photoCaption: 'Mercun Pop-Pop bawang nostalgia kanak-kanak', desc: 'Kegemaran nostalgia malam raya! Mercun Pop-Pop bawang dan mercun tarik tali yang meriah untuk dimainkan di halaman rumah.', options: ['Mercun Pop-Pop Bawang', 'Mercun Tarik Tali', 'Pek Keluarga (5 Kotak Pop-Pop)'] },
                en: { name: 'Pop-Pop Firecrackers', category: 'Eid Eve Fun', unit: 'box', photoCaption: 'Classic snapping Pop-Pop novelty crackers for Eid night', desc: 'Nostalgic Malam Raya childhood favourite! Snapping onion Pop-Pop throwdowns and pull-string party poppers.', options: ['Onion Pop-Pop Box', 'Pull-String Poppers', 'Family Value Pack (5 Boxes)'] },
                ko: { name: '팝팝 콩알탄 폭죽 (머르춘)', category: '라야 전야 놀이', unit: '상자', photoCaption: '하리 라야 전야의 추억을 살리는 콩알탄 폭죽', desc: '명절 전날 밤 마당에서 아이들이 즐겨 놀던 추억의 바닥 콩알탄(머르춘 팝팝)과 줄 당기기 폭죽입니다.', options: ['콩알탄 팝팝 1상자', '줄 당기기 파티 폭죽', '가족용 대용량 (5상자)'] }
            },
            'bz-bunga-api': {
                ms: { name: 'Bunga Api Sparklers', category: 'Meriah Malam Raya', unit: 'pek', photoCaption: 'Bunga Api besi berkilau terang di malam Raya', desc: 'Bunga api besi klasik, bunga api warna-warni dan bunga api gasing yang menerangi langit malam bersama keluarga.', options: ['Bunga Api Besi Klasik', 'Bunga Api Warna-Warni', 'Bunga Api Gasing Pusing', 'Bunga Api Naga Panjang'] },
                en: { name: 'Eid Sparklers (Bunga Api)', category: 'Eid Eve Fun', unit: 'pack', photoCaption: 'Glowing golden iron-wire sparklers on Hari Raya eve', desc: 'Crackling golden handheld sparklers, colourful rainbow sticks, and spinning ground wheels lighting up festive village nights.', options: ['Classic Iron Sparklers', 'Rainbow Colour Sparklers', 'Spinning Ground Wheels', 'Long Dragon Sparklers'] },
                ko: { name: '스파클러 불꽃놀이 (붕아 아피)', category: '라야 전야 불꽃', unit: '팩', photoCaption: '라야 전야 밤하늘을 수놓는 황금빛 스파클러 불꽃', desc: '명절 전날 밤 온 가족이 마당에 모여 손에 들고 흔드는 황금빛 철사 스파클러와 회전 불꽃놀이입니다.', options: ['클래식 황금 스파클러', '무지개 컬러 스파클러', '회전 팽이 불꽃', '롱 드래곤 스파클러'] }
            },
            'bz-lemang': {
                ms: { name: 'Lemang Buluh', category: 'Juadah Wajib Raya', unit: 'batang', photoCaption: 'Lemang buluh bakar panas berlemak santan', desc: 'Beras pulut dan santan pekat beralas daun pisang dibakar perlahan dalam buluh hijau atas bara api kayu.', options: ['Lemang Pulut Putih Asli', 'Lemang Pulut Hitam', 'Lemang Jagung Manis'] },
                en: { name: 'Bamboo Lemang', category: 'Essential Eid Dish', unit: 'tube', photoCaption: 'Fire-roasted glutinous rice cooked in green bamboo', desc: 'Creamy coconut glutinous rice wrapped in banana leaf inside green bamboo tubes and roasted over glowing wood embers.', options: ['Classic White Glutinous', 'Black Glutinous Lemang', 'Sweet Corn Lemang'] },
                ko: { name: '대나무 르망 (전통 찰밥)', category: '하리 라야 필수 음식', unit: '통', photoCaption: '대나무 통에 찹쌀과 코코넛 밀크를 넣고 구운 르망', desc: '바나나잎을 깐 푸른 대나무 통 속에 찹쌀과 진한 코코넛 밀크를 채워 장작불에 천천히 구워낸 명절 대표 요리입니다.', options: ['오리지널 백미 르망', '흑미 찰밥 르망', '달콤 옥수수 르망'] }
            },
            'bz-rendang': {
                ms: { name: 'Rendang Tok & Ayam', category: 'Juadah Wajib Raya', unit: 'bekas', photoCaption: 'Rendang Daging Tok pekat berempah kerisik', desc: 'Rendang pekat harum dimasak berjam-jam bersama kerisik, serai dan daun limau purut — pasangan sempurna untuk Lemang!', options: ['Rendang Ayam Minang', 'Rendang Daging Tok Perak', 'Rendang Kerang Pedas'] },
                en: { name: 'Beef Rendang Tok & Chicken', category: 'Essential Eid Dish', unit: 'tub', photoCaption: 'Slow-braised caramelized Malaysian Beef Rendang', desc: 'Rich, aromatic Rendang slow-cooked for hours with toasted coconut kerisik, lemongrass, and spices — the soul mate of Lemang!', options: ['Minang Chicken Rendang', 'Perak Beef Rendang Tok', 'Spicy Cockles Rendang'] },
                ko: { name: '른당 톡 & 치킨 른당', category: '하리 라야 필수 요리', unit: '팩', photoCaption: '향신료와 코코넛으로 진하게 조린 전통 른당', desc: '볶은 코코넛(케리식)과 레몬그라스 향신료에 고기를 몇 시간 동안 푹 조려낸 진한 명절 요리로, 르망과 환상의 궁합을 자랑합니다.', options: ['미낭 치킨 른당', '페락 소고기 른당 톡', '매콤 꼬막 른당'] }
            },
            'bz-ketupat': {
                ms: { name: 'Ketupat Palas', category: 'Juadah Wajib Raya', unit: 'biji', photoCaption: 'Ketupat Palas anyaman daun palas wangi', desc: 'Ketupat pulut berlemak santan yang dianyam rapi menggunakan daun palas berbentuk segi tiga — dijual ikut biji!', options: ['Ketupat Palas Lemak Biasa', 'Ketupat Palas Kacang', 'Ketupat Palas Jagung', 'Ketupat Daun Kelapa'] },
                en: { name: 'Ketupat Palas Rice Cakes', category: 'Essential Eid Dish', unit: 'piece', photoCaption: 'Woven palm-leaf glutinous rice parcels', desc: 'Triangular hand-woven fan-palm glutinous rice parcels steamed rich with coconut milk — mix and match per piece!', options: ['Classic Creamy Plain', 'Black-Eyed Pea Filling', 'Sweet Corn Ketupat', 'Coconut-Leaf Rice Cube'] },
                ko: { name: '케투팟 팔라스 (야자잎 찰밥)', category: '하리 라야 필수 음식', unit: '개', photoCaption: '야자잎을 삼각형으로 엮어 쪄낸 전통 찰밥', desc: '부채야자 잎을 정성스레 엮어 코코넛 찹쌀을 넣고 쪄낸 하리 라야 상징 음식입니다. 낱개로 골라 담아 보세요!', options: ['오리지널 플레인', '콩 토핑 케투팟', '스위트콘 케투팟', '코코넛잎 사각 케투팟'] }
            },
            'bz-tart-nenas': {
                ms: { name: 'Tart Nenas Raya', category: 'Kuih Raya Popular', unit: 'balang', photoCaption: 'Tart Nenas gulung mentega cair di mulut', desc: 'Pastri mentega gebu yang cair di mulut membaluti jem nenas masam manis buatan sendiri — balang paling cepat habis di pagi Raya!', options: ['Tart Nenas Gulung Mentega (Mini)', 'Tart Nenas Gebu Klasik', 'Tart Nenas Keju Premium'] },
                en: { name: 'Pineapple Tarts (Tart Nenas)', category: 'Popular Eid Cookies', unit: 'jar', photoCaption: 'Buttery melt-in-your-mouth Malaysian pineapple tarts', desc: 'Flaky golden butter pastry rolled around tangy homemade spiced pineapple jam — the #1 cookie jar at every Hari Raya open house!', options: ['Mini Butter Roll Jar', 'Classic Fluffy Tarts', 'Premium Cheese Tarts'] },
                ko: { name: '파인애플 타르트 (타르트 느나스)', category: '인기 라야 쿠키', unit: '병', photoCaption: '입안에서 사르르 녹는 버터 파인애플 타르트', desc: '고소한 버터 반죽 안에 직접 졸인 새콤달콤 파인애플 잼을 말아 구운 말레이시아 명절 부동의 1위 인기 쿠키입니다.', options: ['미니 버터 롤 (소병)', '클래식 소프트 타르트', '프리미엄 치즈 타르트'] }
            },
            'bz-biskut-raya': {
                ms: { name: 'Semperit & Almond', category: 'Kuih Raya Popular', unit: 'balang', photoCaption: 'Biskut Semperit Dahlia & Almond London rangup', desc: 'Deretan balang kuih raya bertutup merah — Semperit Susu Dahlia, Almond London bersalut coklat dan Cornflakes Madu rangup.', options: ['Cornflakes Madu Rangup', 'Semperit Susu Dahlia', 'Biskut Mazola Kacang', 'Almond London Coklat'] },
                en: { name: 'Semperit & Raya Cookies', category: 'Popular Eid Cookies', unit: 'jar', photoCaption: 'Classic Semperit butter flowers & chocolate Almond London', desc: 'Iconic red-lid Raya cookie jars packed with milky Semperit Dahlia cookies, chocolate-coated Almond London, and honey cornflakes.', options: ['Honey Cornflake Cups', 'Milky Semperit Dahlia', 'Peanut Mazola Cookies', 'Chocolate Almond London'] },
                ko: { name: '슴페릿 & 아몬드 런던 쿠키', category: '인기 라야 쿠키', unit: '병', photoCaption: '명절 손님맞이용 말레이시아 전통 수제 쿠키 통', desc: '빨간 뚜껑 통에 가득 담긴 명절 쿠키! 꽃 모양 버터 쿠키 슴페릿, 초콜릿 아몬드 런던, 바삭한 허니 콘플레이크를 만나보세요.', options: ['바삭 허니 콘플레이크', '밀키 슴페릿 꽃 쿠키', '고소한 땅콩 마졸라', '초콜릿 아몬드 런던'] }
            },
            'bz-dodol': {
                ms: { name: 'Dodol Asli Melaka', category: 'Manisan Warisan Raya', unit: 'pek', photoCaption: 'Dodol gula Melaka kenyal dikacau dalam kawah', desc: 'Manisan gula Melaka & santan kenyal yang dikacau berjam-jam dalam kawah besar — dibungkus segar bentuk piramid nostalgia.', options: ['Dodol Gula Melaka Asli', 'Dodol Pandan Wangi', 'Dodol Durian D24'] },
                en: { name: 'Traditional Melaka Dodol', category: 'Heritage Eid Sweet', unit: 'pack', photoCaption: 'Chewy slow-stirred palm sugar & coconut milk toffee', desc: 'Rich, chewy palm-sugar and coconut milk toffee stirred for hours in giant woks — packed in nostalgic triangular bites.', options: ['Original Palm Sugar', 'Fragrant Pandan Dodol', 'D24 Durian Dodol'] },
                ko: { name: '멜라카 전통 도돌 떡', category: '명절 전통 디저트', unit: '팩', photoCaption: '가마솥에서 정성스레 저어 만든 쫀득한 흑설탕 도돌', desc: '야자 흑설탕과 코코넛 밀크를 커다란 솥에서 몇 시간씩 저어 만든 진하고 쫀득한 말레이시아 전통 명절 캐러멜 떡입니다.', options: ['오리지널 야자 흑설탕', '향긋한 판단 도돌', 'D24 두리안 도돌'] }
            }
        }
    };
})();
