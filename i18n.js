// ==========================================
// PASAR MALAM — 4-LANGUAGE DICTIONARY
// Modes: 'original' | 'ms' (Bahasa Melayu) | 'en' (English) | 'ko' (한국어)
// ==========================================
window.PASAR_I18N = {
    langMeta: {
        original: { label: 'Original', short: 'ORI', flag: '🇲🇾' },
        ms: { label: 'Bahasa Melayu', short: 'BM', flag: '🇲🇾' },
        en: { label: 'English', short: 'EN', flag: '🇬🇧' },
        ko: { label: '한국어', short: 'KO', flag: '🇰🇷' }
    },

    ui: {
        original: {
            pageTitle: 'Pasar Malam — Malaysian Night Market Experience',
            soundOff: 'Pasar Noise',
            soundOn: 'Live Ambience',
            soundTooltip: 'Toggle Realistic Pasar Malam Ambience',
            heroEyebrow: '🇲🇾 MALAYSIAN NIGHT MARKET INTERACTIVE EXPERIENCE',
            heroTitle: 'Pasar Malam',
            heroText: 'RM50 in your pocket. 26 packed stalls ahead. How far does it stretch today?',
            statBudget: 'Fixed Budget',
            statStalls: 'Single-Item Stalls',
            statCompare: 'Price Comparison',
            selectMarket: 'SELECT MARKET EXPERIENCE',
            pillPasarMalam: '🏮 Pasar Malam',
            pillRamadhan: '🌙 Bazaar Ramadhan',
            pillTani: '🌿 Pasar Tani',
            pillPagi: '☀️ Pasar Pagi',
            heroCta: 'Mula Jalan-Jalan ↓',
            scrollHint: 'or scroll down to walk your character into the market',
            dayName: 'Friday',
            zone1: 'Zone 1 • Street Food & Air Balang',
            zone2: 'Zone 2 • Fashion, Batik & Goods',
            zone3: 'Zone 3 • Fruits, Games & Heritage',
            bagTitle: 'Lihat Resit & Beg Tapau Pasar Malam',
            infoTitle: 'About Pasar Malam',
            fromPrefix: 'Dari',
            chooseFlavor: 'Pilih Perisa / Pilihan',
            pricePerUnit: (u) => `Harga per ${u}`,
            qtyLabel: (u) => `Kuantiti (${u})`,
            walletNow: 'Baki Dompet Sekarang:',
            afterBuy: 'Selepas beli:',
            shortBy: (amt) => `Kurang ${amt}!`,
            buyNowBtn: (amt) => `Tapau Sekarang • ${amt}`,
            notEnoughBtn: (bal) => `Tak cukup duit! (Baki ${bal})`,
            toastBuy: (qty, unit, flavor, total) => `Tapau ${qty} ${unit} ${flavor}! (-${total})`,
            toastRefund: (flavor, refund) => `Batal ${flavor} (+${refund})`,
            toastSoundOn: 'Suasana Pasar Malam: ON',
            toastSoundOff: 'Suasana Pasar Malam: OFF',
            toastLang: 'Bahasa: Original',
            // Receipt
            receiptStore: '★ PASAR MALAM ★',
            receiptSub: 'TAPAK PASAR MALAM MALAYSIA<br>BUKA: JUMAAT 6:00PM - 11:00PM<br>TEL: 03-PASAR-MLM',
            receiptNoLabel: 'NO. RESIT :',
            receiptTimeLabel: 'MASA      :',
            receiptCashierLabel: 'JURUWANG  :',
            receiptCashierVal: 'ABANG PASAR',
            receiptColItem: 'ITEM',
            receiptColQty: 'QTY',
            receiptColPrice: 'RM',
            receiptEmpty: '*** BELUM ADA BARANG TAPAU ***<br>Klik mana-mana gerai di tepi jalan<br>untuk mula membeli dengan bajet RM50!',
            receiptStamp: 'TUNAI • LUNAS',
            receiptTotalQty: 'JUMLAH KUANTITI :',
            receiptQtyUnit: 'ITEM',
            receiptTotalSpent: 'JUMLAH BELANJA  :',
            receiptBudget: 'BAJET TUNAI     :',
            receiptBalance: 'BAKI DOMPET     :',
            receiptFooter: '* TERIMA KASIH! DATANG LAGI *<br>Klik [×] jika mahu batal &amp; pulang baki',
            receiptClose: '[ SAMBUNG JALAN-JALAN ]',
            // Info Modal
            infoEyebrow: 'HOW TO USE • PANDUAN LAMAN WEB',
            infoTitleModal: 'Selamat Datang ke Pasar Malam!',
            howToUseTitle: 'Cara Menggunakan Laman Web Ini',
            howToUseSteps: [
                '<strong>Tatal (Scroll) Ke Bawah &amp; Atas:</strong> Gerakkan watak anda menyusuri jalan pasar — watak menghadap ke bawah semasa berjalan ke hadapan, dan ke atas bila berpatah balik.',
                '<strong>Klik Mana-Mana Gerai:</strong> Lihat galeri foto sebenar, pilih perisa/jenis, tetapkan kuantiti (contohnya bilangan cucuk satay), dan beli mengikut bajet <strong>RM50</strong>.',
                '<strong>Buka Beg Tapau (Resit):</strong> Klik butang beg di kanan bawah untuk melihat resit kertas lama atau tekan <strong>[×]</strong> untuk batal item &amp; pulang baki.',
                '<strong>Tukar Pasar, Bunyi &amp; Bahasa:</strong> Gunakan butang di kanan atas untuk bertukar antara <strong>Pasar Malam</strong> &amp; <strong>Bazaar Ramadhan</strong>, hidupkan bunyi suasana sebenar, atau tukar bahasa.',
                '<strong>Tatal Hingga ke Hujung Jalan:</strong> Lihat perbandingan harga <strong>2016 vs. 2026</strong> bagi hasil belian anda serta refleksi nilai murni.'
            ],
            infoZonesTitle: '3 Zon Pasar Ini',
            infoBody: '• <strong>Zone 1 (Food &amp; Drinks — 10 Stalls):</strong> Satay Kajang (per stick!), Air Balang, Apam Balik, Burger Ramly, Keropok Lekor, Ayam Percik, Char Kuey Teow, Murtabak, Putu Piring &amp; Cendol.<br>• <strong>Zone 2 (Fashion &amp; Goods — 8 Stalls):</strong> Batik Terengganu, Tudung Bawal, Kain Pelikat, Jersi Bola, Bundle Vintage, Capal Kulit, Songkok Baldu &amp; Selipar Jepun.<br>• <strong>Zone 3 (Fruits, Games &amp; Heritage — 8 Stalls):</strong> Durian, Rambutan, Tangkap Ikan, Tikam Gelang, Wau Bulan, Congkak, Gasing Pangkah &amp; Mainan LED.',
            infoClose: 'Jom Teroka!',
            // Comparison
            compEyebrow: 'TAMAT LALUAN PASAR MALAM • 10-YEAR REALITY CHECK',
            compTitle: 'RM50 Today vs. 10 Years Ago',
            compLead: 'In 2016, a single RM50 note felt like a feast at the Pasar Malam — typically <strong>10% to 30% cheaper</strong> than today\'s prices. Here\'s how your Pasar Malam haul compares across a decade.',
            compTagPast: '2016 • 10 YEARS AGO',
            compTagNow: '2026 • TODAY',
            compNowSub: 'Current Pasar Malam street price',
            compPastSub: (pct) => `Around ${pct}% cheaper than today's street prices`,
            compBalancePrefix: 'Change left from RM50:',
            compBadgePersonal: (n) => `✓ Comparing your personal Pasar Malam haul (${n} item types)`,
            compBadgeSample: '👀 Sample RM50 Pasar Malam Basket — Buy from stalls above to compare your own haul!',
            compSavings: (saved, pct, drinks) => `With the exact same <strong>RM50 note in 2016</strong>, this haul would have saved you <strong>${saved} (${pct}% cheaper)</strong>${drinks >= 1 ? ` — enough extra change to buy <strong>${drinks} more Air Balang</strong> back then!` : '!'}`,
            compTableTitle: 'Item-by-Item Price Comparison',
            compHintPersonal: 'Live calculation from your Tapau bag',
            compHintSample: 'Preview basket (scroll up & tap any stall to customise)',
            compThItem: 'Item & Flavour',
            compThQty: 'Qty',
            compThPast: '2016 Est.',
            compThNow: 'Today (2026)',
            compThDiff: 'Difference',
            compBtnReceipt: '🧾 View Old-School Receipt',
            compBtnBack: '↑ Walk Back Into Market',
            whyHeading: 'Why Was Pasar Malam Cheaper 10 Years Ago?',
            whyIntro: 'Behind every RM1–RM3 jump at your favourite stall is a chain of real economic shifts across Malaysia over the past decade:',
            r1Title: 'Rising Raw Ingredients',
            r1Body: 'Core hawker staples — chicken, beef, cooking oil, wheat flour, sugar, eggs, and fresh <em>santan</em> — have risen steadily due to global commodity spikes and subsidy adjustments.',
            r2Title: 'Fuel, Packaging & Logistics',
            r2Body: 'Running a night market stall requires lorry transport, generator fuel, gas cylinders, bamboo skewers, and food packaging — all costing noticeably more than in 2016.',
            r3Title: 'Wages & Cost of Living',
            r3Body: 'Malaysia\'s minimum wage rose from RM900–RM1,000 a decade ago to RM1,700 today. Stall helpers and family hawkers adjust prices to keep pace with household living costs.',
            r4Title: 'Imported Goods & Toppings',
            r4Body: 'Modern favourites like cheese sauces, imported chocolate rice, textile fabrics, and carnival toys are sensitive to Ringgit exchange rates and shipping costs.',
            // Moral Value
            moralEyebrow: 'NILAI MURNI • REFLEKSI PASAR MALAM',
            moralTitle: 'Spend Wisely, Keep Our Culture Alive',
            moralIntro: 'Walking through the Pasar Malam with RM50 is more than a nostalgic stroll — it reminds us of two timeless lessons we carry into everyday life:',
            m1Tag: '01 • MINDFUL SPENDING',
            m1Title: 'Purchase Items Wisely',
            m1Body: 'With rising prices over the last decade, every Ringgit matters. Compare portions, buy only what you truly need and will finish, avoid food waste, and appreciate the value behind a RM50 note before it disappears.',
            m2Tag: '02 • LIVING HERITAGE',
            m2Title: 'Preserve Local Culture',
            m2Body: 'The Pasar Malam is Malaysia\'s living cultural heartbeat — from charcoal-fanned Satay, Apam Balik, and Batik Terengganu to Wau Bulan and Congkak. Supporting local hawkers and artisans keeps our shared heritage alive for future generations.',
            moralQuote: '“Berjimat cermat hari ini, warisan bangsa kekal selamanya — Spend with wisdom, cherish our local roots.”',
            // Footer
            footerTagline: 'An interactive Malaysian night market walk & RM50 cost-of-living experience.',
            footTop: 'Top',
            footFood: 'Food & Drinks',
            footFashion: 'Fashion & Goods',
            footGames: 'Fruits & Games',
            footCompare: '2016 vs 2026',
            footMoral: 'Moral Value',
            footCredit1: 'UX Studio Project • Malaysian Night Market Interactive Experience',
            footCredit2: 'Real-life stall imagery sourced via Wikimedia Commons (CC)'
        },

        ms: {
            pageTitle: 'Pasar Malam — Pengalaman Interaktif Pasar Malam Malaysia',
            soundOff: 'Bunyi Pasar',
            soundOn: 'Suasana Hidup',
            soundTooltip: 'Hidupkan / Matikan Bunyi Suasana Pasar Malam',
            heroEyebrow: '🇲🇾 PENGALAMAN INTERAKTIF PASAR MALAM MALAYSIA',
            heroTitle: 'Pasar Malam',
            heroText: 'RM50 di tangan. 26 gerai padat menanti. Sejauh mana nilainya hari ini?',
            statBudget: 'Bajet Tetap',
            statStalls: 'Gerai Satu Item',
            statCompare: 'Bandingan Harga',
            selectMarket: 'PILIH PENGALAMAN PASAR',
            pillPasarMalam: '🏮 Pasar Malam',
            pillRamadhan: '🌙 Bazar Ramadan',
            pillTani: '🌿 Pasar Tani',
            pillPagi: '☀️ Pasar Pagi',
            heroCta: 'Mula Jalan-Jalan ↓',
            scrollHint: 'atau tatal ke bawah untuk menggerakkan watak anda ke pasar malam',
            dayName: 'Jumaat',
            zone1: 'Zon 1 • Makanan Jalanan & Air Balang',
            zone2: 'Zon 2 • Fesyen, Batik & Barangan',
            zone3: 'Zon 3 • Buah Tempatan, Permainan & Warisan',
            bagTitle: 'Lihat Resit & Beg Tapau Pasar Malam',
            infoTitle: 'Tentang Pasar Malam',
            fromPrefix: 'Dari',
            chooseFlavor: 'Pilih Perisa / Jenis',
            pricePerUnit: (u) => `Harga per ${u}`,
            qtyLabel: (u) => `Kuantiti (${u})`,
            walletNow: 'Baki Dompet Sekarang:',
            afterBuy: 'Baki selepas beli:',
            shortBy: (amt) => `Kurang ${amt}!`,
            buyNowBtn: (amt) => `Tapau Sekarang • ${amt}`,
            notEnoughBtn: (bal) => `Tak cukup duit! (Baki ${bal})`,
            toastBuy: (qty, unit, flavor, total) => `Tapau ${qty} ${unit} ${flavor}! (-${total})`,
            toastRefund: (flavor, refund) => `Batal ${flavor} (+${refund})`,
            toastSoundOn: 'Bunyi Pasar Malam: HIDUP',
            toastSoundOff: 'Bunyi Pasar Malam: SENYAP',
            toastLang: 'Bahasa: Bahasa Melayu',
            receiptStore: '★ PASAR MALAM ★',
            receiptSub: 'TAPAK PASAR MALAM MALAYSIA<br>BUKA: JUMAAT 6:00PTG - 11:00MLM<br>TEL: 03-PASAR-MLM',
            receiptNoLabel: 'NO. RESIT :',
            receiptTimeLabel: 'MASA      :',
            receiptCashierLabel: 'JURUWANG  :',
            receiptCashierVal: 'ABANG PASAR',
            receiptColItem: 'ITEM',
            receiptColQty: 'KTT',
            receiptColPrice: 'RM',
            receiptEmpty: '*** BELUM ADA BARANG TAPAU ***<br>Klik mana-mana gerai di tepi jalan<br>untuk mula membeli dengan bajet RM50!',
            receiptStamp: 'TUNAI • LUNAS',
            receiptTotalQty: 'JUMLAH KUANTITI :',
            receiptQtyUnit: 'UNIT',
            receiptTotalSpent: 'JUMLAH BELANJA  :',
            receiptBudget: 'BAJET TUNAI     :',
            receiptBalance: 'BAKI DOMPET     :',
            receiptFooter: '* TERIMA KASIH! DATANG LAGI *<br>Klik [×] jika mahu batal &amp; pulang baki',
            receiptClose: '[ SAMBUNG JALAN-JALAN ]',
            infoEyebrow: 'PANDUAN PENGGUNAAN',
            infoTitleModal: 'Selamat Datang ke Pasar Malam!',
            howToUseTitle: 'Cara Menggunakan Laman Web Ini',
            howToUseSteps: [
                '<strong>Tatal Ke Bawah &amp; Ke Atas:</strong> Gerakkan watak anda di sepanjang laluan pasar — watak menghadap ke bawah apabila berjalan ke hadapan, dan menghadap ke atas apabila berpatah balik.',
                '<strong>Klik Mana-Mana Gerai:</strong> Lihat karusel foto sebenar makanan atau barangan, pilih perisa, tentukan kuantiti, dan beli dalam bajet tetap <strong>RM50</strong>.',
                '<strong>Buka Beg Belian (Resit):</strong> Klik butang beg di penjuru kanan bawah untuk menyemak resit lama anda atau tekan <strong>[×]</strong> untuk membatalkan item.',
                '<strong>Tukar Mod Pasar, Bunyi &amp; Bahasa:</strong> Gunakan butang atas kanan untuk bertukar antara <strong>Pasar Malam</strong> dan <strong>Bazar Ramadan</strong>, pasang audio suasana, atau pilih bahasa pilihan anda.',
                '<strong>Tatal Hingga Hujung Jalan:</strong> Lihat perbandingan harga <strong>2016 vs. 2026</strong> untuk belian anda serta nilai murni di bahagian akhir.'
            ],
            infoZonesTitle: '3 Zon Utama',
            infoBody: '• <strong>Zon 1 (Makanan &amp; Minuman — 10 Gerai):</strong> Satay Kajang (ikut cucuk!), Air Balang, Apam Balik, Burger Ramly, Keropok Lekor, Ayam Percik, Char Kuey Teow, Murtabak, Putu Piring &amp; Cendol.<br>• <strong>Zon 2 (Fesyen &amp; Barangan — 8 Gerai):</strong> Batik Terengganu, Tudung Bawal, Kain Pelikat, Jersi Bola, Bundle Vintage, Capal Kulit, Songkok Baldu &amp; Selipar Jepun.<br>• <strong>Zon 3 (Buah, Permainan &amp; Warisan — 8 Gerai):</strong> Durian, Rambutan, Tangkap Ikan, Tikam Gelang, Wau Bulan, Congkak, Gasing Pangkah &amp; Mainan LED.',
            infoClose: 'Jom Teroka!',
            compEyebrow: 'TAMAT LALUAN PASAR MALAM • PERBANDINGAN 10 TAHUN',
            compTitle: 'RM50 Hari Ini vs. 10 Tahun Lalu',
            compLead: 'Pada tahun 2016, sekeping wang RM50 terasa cukup mewah di Pasar Malam — lazimnya <strong>10% hingga 30% lebih murah</strong> berbanding harga hari ini. Lihat perbandingan hasil belian anda merentasi sedekad.',
            compTagPast: '2016 • 10 TAHUN LALU',
            compTagNow: '2026 • HARI INI',
            compNowSub: 'Anggaran harga pasar malam semasa',
            compPastSub: (pct) => `Kira-kira ${pct}% lebih murah berbanding hari ini`,
            compBalancePrefix: 'Baki daripada RM50:',
            compBadgePersonal: (n) => `✓ Membandingkan belian peribadi anda (${n} jenis item)`,
            compBadgeSample: '👀 Contoh Bakul RM50 Pasar Malam — Beli di gerai atas untuk kiraan peribadi anda!',
            compSavings: (saved, pct, drinks) => `Dengan sekeping <strong>RM50 yang sama pada 2016</strong>, belian ini menjimatkan <strong>${saved} (${pct}% lebih murah)</strong>${drinks >= 1 ? ` — baki lebihan cukup untuk membeli <strong>${drinks} bungkus Air Balang</strong> lagi waktu itu!` : '!'}`,
            compTableTitle: 'Perbandingan Harga Mengikut Item',
            compHintPersonal: 'Kiraan langsung daripada beg tapau anda',
            compHintSample: 'Pratonton bakul (tatal ke atas & klik gerai untuk ubah)',
            compThItem: 'Item & Perisa',
            compThQty: 'Kuantiti',
            compThPast: 'Angg. 2016',
            compThNow: 'Hari Ini (2026)',
            compThDiff: 'Beza',
            compBtnReceipt: '🧾 Lihat Resit Lama',
            compBtnBack: '↑ Masuk Semula ke Pasar',
            whyHeading: 'Mengapa Pasar Malam Lebih Murah 10 Tahun Lalu?',
            whyIntro: 'Di sebalik setiap kenaikan RM1–RM3 di gerai kegemaran anda, terdapat beberapa faktor ekonomi sebenar di Malaysia sepanjang sedekad lalu:',
            r1Title: 'Kenaikan Harga Bahan Mentah',
            r1Body: 'Bahan asas peniaga seperti ayam, daging, minyak masak, tepung gandum, gula, telur, dan santan segar meningkat akibat kos komoditi global serta pelarasan subsidi.',
            r2Title: 'Kos Bahan Api, Pembungkusan & Logistik',
            r2Body: 'Berniaga di pasar malam memerlukan lori pengangkutan, minyak generator, tong gas, lidi sate, dan pembungkusan makanan — kesemuanya jauh lebih tinggi berbanding 2016.',
            r3Title: 'Gaji Minimum & Kos Sara Hidup',
            r3Body: 'Gaji minimum Malaysia meningkat daripada RM900–RM1,000 sedekad lalu kepada RM1,700 kini. Peniaga kecil dan pembantu gerai perlu melaras harga demi menampung sara hidup.',
            r4Title: 'Barangan Import & Bahan Tambahan',
            r4Body: 'Pilihan moden seperti sos keju, coklat urai import, kain tekstil, serta mainan lampu dipengaruhi kadar tukaran Ringgit dan kos penghantaran antarabangsa.',
            moralEyebrow: 'NILAI MURNI • PENGAJARAN PASAR MALAM',
            moralTitle: 'Berbelanja Secara Bijak, Pelihara Warisan Budaya',
            moralIntro: 'Menyusuri Pasar Malam dengan bajet RM50 bukan sekadar mengimbau nostalgia — ia mengingatkan kita tentang dua nilai murni penting dalam kehidupan seharian:',
            m1Tag: '01 • BERBELANJA BERHEMAH',
            m1Title: 'Beli Barangan Secara Bijak',
            m1Body: 'Dengan peningkatan kos sara hidup sejak sedekad lalu, setiap Ringgit amat bernilai. Bandingkan harga, beli mengikut keperluan, elakkan pembaziran makanan, dan urus bajet RM50 anda dengan penuh berhemah.',
            m2Tag: '02 • WARISAN HIDUP',
            m2Title: 'Memelihara Budaya Tempatan',
            m2Body: 'Pasar Malam ialah nadi budaya masyarakat Malaysia — daripada Satay arang, Apam Balik, dan Batik Terengganu hingga Wau Bulan serta Congkak. Menyokong peniaga kecil memastikan warisan kita terus hidup untuk generasi akan datang.',
            moralQuote: '“Berjimat cermat hari ini, warisan bangsa kekal selamanya — Bijak berbelanja, suburkan budaya kita.”',
            footerTagline: 'Pengalaman interaktif jalan-jalan Pasar Malam Malaysia & cabaran bajet RM50.',
            footTop: 'Atas',
            footFood: 'Makanan & Minuman',
            footFashion: 'Fesyen & Barangan',
            footGames: 'Buah & Permainan',
            footCompare: '2016 vs 2026',
            footMoral: 'Nilai Murni',
            footCredit1: 'Projek Studio UX • Pengalaman Interaktif Pasar Malam Malaysia',
            footCredit2: 'Foto sebenar gerai diperoleh melalui Wikimedia Commons (CC)'
        },

        en: {
            pageTitle: 'Pasar Malam — Malaysian Night Market Interactive Experience',
            soundOff: 'Market Audio',
            soundOn: 'Live Ambience',
            soundTooltip: 'Toggle Realistic Night Market Ambience',
            heroEyebrow: '🇲🇾 MALAYSIAN NIGHT MARKET INTERACTIVE EXPERIENCE',
            heroTitle: 'Pasar Malam',
            heroText: 'RM50 in your pocket. 26 packed stalls ahead. How far does it go today?',
            statBudget: 'Fixed Budget',
            statStalls: 'Single-Item Stalls',
            statCompare: 'Price Comparison',
            selectMarket: 'SELECT MARKET EXPERIENCE',
            pillPasarMalam: '🏮 Night Market',
            pillRamadhan: '🌙 Ramadan Bazaar',
            pillTani: '🌿 Farmers Market',
            pillPagi: '☀️ Morning Market',
            heroCta: 'Start Exploring ↓',
            scrollHint: 'or scroll down to walk your character into the night market',
            dayName: 'Friday',
            zone1: 'Zone 1 • Street Food & Drinks',
            zone2: 'Zone 2 • Fashion, Batik & Local Goods',
            zone3: 'Zone 3 • Tropical Fruits, Games & Heritage',
            bagTitle: 'View Night Market Receipt & Shopping Bag',
            infoTitle: 'About Pasar Malam',
            fromPrefix: 'From',
            chooseFlavor: 'Choose Flavour / Variant',
            pricePerUnit: (u) => `Price per ${u}`,
            qtyLabel: (u) => `Quantity (${u})`,
            walletNow: 'Current Wallet Balance:',
            afterBuy: 'After purchase:',
            shortBy: (amt) => `Short by ${amt}!`,
            buyNowBtn: (amt) => `Add to Bag • ${amt}`,
            notEnoughBtn: (bal) => `Not enough balance! (${bal} left)`,
            toastBuy: (qty, unit, flavor, total) => `Bought ${qty} ${unit} ${flavor}! (-${total})`,
            toastRefund: (flavor, refund) => `Removed ${flavor} (+${refund})`,
            toastSoundOn: 'Night Market Ambience: ON',
            toastSoundOff: 'Night Market Ambience: OFF',
            toastLang: 'Language: English',
            receiptStore: '★ PASAR MALAM ★',
            receiptSub: 'MALAYSIAN NIGHT MARKET GROUNDS<br>OPEN: FRIDAY 6:00PM - 11:00PM<br>TEL: 03-PASAR-MLM',
            receiptNoLabel: 'RECEIPT NO:',
            receiptTimeLabel: 'TIME      :',
            receiptCashierLabel: 'CASHIER   :',
            receiptCashierVal: 'MARKET VENDOR',
            receiptColItem: 'ITEM',
            receiptColQty: 'QTY',
            receiptColPrice: 'RM',
            receiptEmpty: '*** YOUR BAG IS STILL EMPTY ***<br>Click any roadside stall above<br>to start shopping with your RM50 budget!',
            receiptStamp: 'CASH • PAID',
            receiptTotalQty: 'TOTAL QUANTITY  :',
            receiptQtyUnit: 'ITEMS',
            receiptTotalSpent: 'TOTAL SPENT     :',
            receiptBudget: 'CASH BUDGET     :',
            receiptBalance: 'WALLET BALANCE  :',
            receiptFooter: '* THANK YOU! COME AGAIN *<br>Click [×] to remove an item &amp; refund balance',
            receiptClose: '[ CONTINUE EXPLORING ]',
            infoEyebrow: 'USER GUIDE • HOW TO PLAY',
            infoTitleModal: 'Welcome to Pasar Malam!',
            howToUseTitle: 'How to Use This Website',
            howToUseSteps: [
                '<strong>Scroll Down &amp; Up:</strong> Walk your pixel visitor down the market street — your character faces down as you walk forward and faces up when heading back.',
                '<strong>Click Any Stall:</strong> Browse real-life photo carousels, select your favourite flavour/option, pick a quantity (e.g. satay sticks), and spend wisely within your <strong>RM50</strong> budget.',
                '<strong>Open the Shopping Bag:</strong> Click the bottom-right bag icon to view your old-school thermal receipt, or click <strong>[×]</strong> on any item to cancel and refund your wallet.',
                '<strong>Switch Market, Audio &amp; Language:</strong> Use the top-right buttons anytime to toggle between <strong>Pasar Malam</strong> &amp; <strong>Bazaar Ramadhan</strong>, play authentic market audio, or switch languages.',
                '<strong>Reach the End of the Street:</strong> Scroll past Zone 3 to see your live <strong>2016 vs. 2026 price comparison</strong> and cultural takeaway.'
            ],
            infoZonesTitle: '3 Market Zones',
            infoBody: '• <strong>Zone 1 (Street Food &amp; Drinks — 10 Stalls):</strong> Charcoal Satay (per stick!), Iced Tank Drinks, Crispy Peanut Pancakes, Street Burgers, Fish Crackers, Spiced Grilled Chicken, Stir-Fried Noodles, Stuffed Flatbread, Steamed Palm-Sugar Cakes &amp; Shaved Ice Dessert.<br>• <strong>Zone 2 (Fashion &amp; Goods — 8 Stalls):</strong> Malaysian Batik, Headscarves, Woven Sarongs, Football Jerseys, Vintage Thrift, Leather Sandals, Velvet Caps &amp; Rubber Flip-Flops.<br>• <strong>Zone 3 (Fruits, Games &amp; Heritage — 8 Stalls):</strong> Durian, Rambutan, Goldfish Scooping, Ring Toss, Moon Kites, Congkak Board Game, Spinning Tops &amp; LED Toys.',
            infoClose: 'Let\'s Explore!',
            compEyebrow: 'END OF THE NIGHT MARKET • 10-YEAR REALITY CHECK',
            compTitle: 'RM50 Today vs. 10 Years Ago',
            compLead: 'Back in 2016, a single RM50 note went a remarkably long way at the night market — typically <strong>10% to 30% cheaper</strong> than today. See how your basket compares across a decade.',
            compTagPast: '2016 • 10 YEARS AGO',
            compTagNow: '2026 • TODAY',
            compNowSub: 'Current night market street price',
            compPastSub: (pct) => `Roughly ${pct}% cheaper than today's prices`,
            compBalancePrefix: 'Change left from RM50:',
            compBadgePersonal: (n) => `✓ Comparing your personal night market haul (${n} item types)`,
            compBadgeSample: '👀 Sample RM50 Night Market Basket — Buy from stalls above to compare your own haul!',
            compSavings: (saved, pct, drinks) => `With the exact same <strong>RM50 note in 2016</strong>, this basket would have saved you <strong>${saved} (${pct}% cheaper)</strong>${drinks >= 1 ? ` — leaving enough extra change for <strong>${drinks} more iced drinks</strong> back then!` : '!'}`,
            compTableTitle: 'Item-by-Item Price Comparison',
            compHintPersonal: 'Live calculation from your shopping bag',
            compHintSample: 'Preview basket (scroll up & click any stall to customise)',
            compThItem: 'Item & Flavour',
            compThQty: 'Qty',
            compThPast: '2016 Est.',
            compThNow: 'Today (2026)',
            compThDiff: 'Difference',
            compBtnReceipt: '🧾 View Old-School Receipt',
            compBtnBack: '↑ Walk Back Into Market',
            whyHeading: 'Why Was Pasar Malam Cheaper 10 Years Ago?',
            whyIntro: 'Behind every small price increase at your favourite stall is a decade of real economic changes across Malaysia:',
            r1Title: 'Rising Raw Ingredients',
            r1Body: 'Essential cooking staples — poultry, beef, cooking oil, flour, sugar, eggs, and fresh coconut milk — have climbed steadily due to global commodity shifts and subsidy reforms.',
            r2Title: 'Fuel, Packaging & Logistics',
            r2Body: 'Operating a mobile night market stall depends on delivery vans, generator fuel, gas tanks, skewers, and takeaway containers — all noticeably pricier than in 2016.',
            r3Title: 'Wages & Cost of Living',
            r3Body: 'Malaysia\'s minimum wage grew from RM900–RM1,000 a decade ago to RM1,700 today. Small family hawkers adjust menu prices to earn a sustainable living.',
            r4Title: 'Imported Goods & Toppings',
            r4Body: 'Popular extras like cheese sauces, imported chocolate toppings, garment fabrics, and toys are directly affected by currency exchange rates and freight costs.',
            moralEyebrow: 'MORAL VALUES • NIGHT MARKET REFLECTION',
            moralTitle: 'Purchase Wisely, Preserve Our Culture',
            moralIntro: 'Strolling through a night market with RM50 is more than a playful simulation — it leaves us with two enduring lessons for everyday life:',
            m1Tag: '01 • MINDFUL SPENDING',
            m1Title: 'Purchase Items Wisely',
            m1Body: 'As everyday prices rise over time, mindful spending becomes essential. Compare options, buy only what you truly need and will enjoy without waste, and make every Ringgit count.',
            m2Tag: '02 • LIVING HERITAGE',
            m2Title: 'Preserve Local Culture',
            m2Body: 'The Pasar Malam is a vibrant pillar of Malaysian heritage — uniting charcoal-grilled classics, hand-drawn Batik, traditional games, and community warmth. Supporting small local vendors keeps this culture alive for generations to come.',
            moralQuote: '“Spend thoughtfully today, and keep our community heritage thriving tomorrow.”',
            footerTagline: 'An interactive Malaysian night market walk & RM50 cost-of-living experience.',
            footTop: 'Top',
            footFood: 'Food & Drinks',
            footFashion: 'Fashion & Goods',
            footGames: 'Fruits & Games',
            footCompare: '2016 vs 2026',
            footMoral: 'Moral Value',
            footCredit1: 'UX Studio Project • Malaysian Night Market Interactive Experience',
            footCredit2: 'Real-life stall imagery sourced via Wikimedia Commons (CC)'
        },

        ko: {
            pageTitle: '파사르 말람 — 말레이시아 야시장 인터랙티브 체험',
            soundOff: '야시장 소리',
            soundOn: '현장 소음 재생 중',
            soundTooltip: '실감나는 야시장 배경 소음 켜기/끄기',
            heroEyebrow: '🇲🇾 말레이시아 야시장 인터랙티브 체험',
            heroTitle: 'Pasar Malam',
            heroText: '주머니 속 단 <strong>RM50</strong>, 눈앞에 펼쳐진 26개 야시장 노점. 오늘 얼마나 살 수 있을까요?',
            statBudget: '고정 예산',
            statStalls: '단일 품목 노점',
            statCompare: '10년 물가 비교',
            selectMarket: '야시장 테마 선택',
            pillPasarMalam: '🏮 파사르 말람 (야시장)',
            pillRamadhan: '🌙 라마단 바자르',
            pillTani: '🌿 파사르 타니 (농산물 시장)',
            pillPagi: '☀️ 파사르 파기 (아침 시장)',
            heroCta: '야시장 구경 시작 ↓',
            scrollHint: '아래로 스크롤하여 캐릭터와 함께 야시장을 걸어보세요',
            dayName: '금요일',
            zone1: '구역 1 • 길거리 음식 & 아이르 발랑',
            zone2: '구역 2 • 패션, 바틱 & 로컬 잡화',
            zone3: '구역 3 • 열대 과일, 전통 놀이 & 문화',
            bagTitle: '야시장 옛날 영수증 및 장바구니 보기',
            infoTitle: '파사르 말람 소개',
            fromPrefix: '최저',
            chooseFlavor: '맛 / 옵션 선택',
            pricePerUnit: (u) => `${u}당 가격`,
            qtyLabel: (u) => `수량 (${u})`,
            walletNow: '현재 지갑 잔액:',
            afterBuy: '구매 후 잔액:',
            shortBy: (amt) => `${amt} 부족합니다!`,
            buyNowBtn: (amt) => `장바구니 담기 • ${amt}`,
            notEnoughBtn: (bal) => `잔액이 부족합니다! (잔액 ${bal})`,
            toastBuy: (qty, unit, flavor, total) => `${flavor} ${qty}${unit} 구매! (-${total})`,
            toastRefund: (flavor, refund) => `${flavor} 취소 (+${refund} 환불)`,
            toastSoundOn: '야시장 현장 소리: 켜짐',
            toastSoundOff: '야시장 현장 소리: 꺼짐',
            toastLang: '언어: 한국어',
            receiptStore: '★ 파사르 말람 ★',
            receiptSub: '말레이시아 전통 야시장 거리<br>영업: 매주 금요일 18:00 - 23:00<br>문의: 03-PASAR-MLM',
            receiptNoLabel: '영수증 번호:',
            receiptTimeLabel: '방문 시간  :',
            receiptCashierLabel: '판매원     :',
            receiptCashierVal: '야시장 상인',
            receiptColItem: '품목',
            receiptColQty: '수량',
            receiptColPrice: 'RM',
            receiptEmpty: '*** 아직 구매한 물건이 없습니다 ***<br>위 야시장 거리의 노점을 클릭해<br>RM50 예산으로 쇼핑을 시작해 보세요!',
            receiptStamp: '현금 • 결제완료',
            receiptTotalQty: '총 구매 수량    :',
            receiptQtyUnit: '개',
            receiptTotalSpent: '총 결제 금액    :',
            receiptBudget: '초기 현금 예산  :',
            receiptBalance: '남은 지갑 잔액  :',
            receiptFooter: '* 감사합니다! 또 방문해 주세요 *<br>항목 취소 및 환불은 [×] 버튼을 누르세요',
            receiptClose: '[ 야시장 계속 둘러보기 ]',
            infoEyebrow: '이용 안내 • 사용 방법',
            infoTitleModal: '파사르 말람에 오신 것을 환영합니다!',
            howToUseTitle: '웹사이트 이용 방법',
            howToUseSteps: [
                '<strong>위아래로 스크롤하기:</strong> 스크롤에 맞춰 캐릭터가 야시장 거리를 걸어갑니다 (아래로 스크롤 시 앞모습, 위로 스크롤 시 뒷모습).',
                '<strong>노점 클릭해 주문하기:</strong> 마음에 드는 노점을 클릭해 실제 사진 캐러셀을 둘러보고, 맛/옵션과 수량(예: 사테 꼬치 수)을 골라 <strong>RM50</strong> 예산 안에서 구매해 보세요.',
                '<strong>장바구니 영수증 확인:</strong> 오른쪽 하단 가방 아이콘을 누르면 옛날 감성 영수증이 열리며, <strong>[×]</strong> 버튼으로 품목을 취소하고 잔액을 환불받을 수 있습니다.',
                '<strong>테마·소리·언어 전환:</strong> 오른쪽 상단 버튼으로 <strong>파사르 말람</strong>과 <strong>라마단 바자르</strong>를 오가고, 현장 오디오와 언어(원본/말레이어/영어/한국어)를 자유롭게 바꿀 수 있습니다.',
                '<strong>거리 끝에서 물가 비교 보기:</strong> 끝까지 스크롤해 내 장바구니의 <strong>2016년 vs. 2026년 가격 비교</strong>와 문화적 교훈을 확인해 보세요.'
            ],
            infoZonesTitle: '3개 야시장 구역',
            infoBody: '• <strong>구역 1 (길거리 음식 &amp; 음료 — 10곳):</strong> 사테 카장(꼬치 단위 구매!), 아이르 발랑, 아팜 발릭, 람리 버거, 케로폭 레코르, 아얌 페르칙, 차퀘이테오, 무르타박, 푸투 피링, 첸돌.<br>• <strong>구역 2 (패션 &amp; 로컬 잡화 — 8곳):</strong> 바틱 트렝가누, 투둥 바왈, 카인 펠리캇, 축구 유니폼, 빈티지 구제, 전통 가죽 차팔, 송콕 모자, 고무 슬리퍼.<br>• <strong>구역 3 (과일, 놀이 &amp; 전통문화 — 8곳):</strong> 두리안, 람부탄, 금붕어 건지기, 링 던지기, 와우 불란 연, 총칵 보드게임, 전통 팽이 가싱, LED 장난감.',
            infoClose: '구경하러 가기!',
            compEyebrow: '야시장 거리 끝 • 10년 물가 체감 비교',
            compTitle: '오늘의 RM50 vs. 10년 전 RM50',
            compLead: '불과 10년 전인 2016년, 야시장에서의 RM50 지폐 한 장은 지금보다 <strong>평균 10%~30% 저렴한 가격</strong>으로 훨씬 푸짐하게 즐길 수 있었습니다. 내가 담은 장바구니의 10년 전 가격을 비교해 보세요.',
            compTagPast: '2016년 • 10년 전 추정가',
            compTagNow: '2026년 • 현재 야시장 가격',
            compNowSub: '현재 말레이시아 야시장 판매가',
            compPastSub: (pct) => `오늘보다 약 ${pct}% 더 저렴했던 시절`,
            compBalancePrefix: 'RM50 결제 후 남는 잔돈:',
            compBadgePersonal: (n) => `✓ 내가 직접 구매한 야시장 장바구니 기준 (${n}종)`,
            compBadgeSample: '👀 대표 RM50 야시장 예시 장바구니 — 위 노점에서 직접 구매하면 내 영수증으로 비교됩니다!',
            compSavings: (saved, pct, drinks) => `2016년에 똑같은 <strong>RM50</strong>을 썼다면 <strong>${saved}(${pct}% 절약)</strong>을 아낄 수 있었습니다${drinks >= 1 ? ` — 남는 돈으로 시원한 <strong>아이르 발랑 음료 ${drinks}잔</strong>을 더 살 수 있는 금액입니다!` : '!'}`,
            compTableTitle: '품목별 2016년 vs. 2026년 가격 비교',
            compHintPersonal: '내 장바구니 기준 실시간 계산',
            compHintSample: '미리보기 예시 (위로 스크롤해 노점을 눌러 직접 담아보세요)',
            compThItem: '품목 및 맛',
            compThQty: '수량',
            compThPast: '2016년 추정',
            compThNow: '현재 (2026)',
            compThDiff: '가격 차이',
            compBtnReceipt: '🧾 옛날 영수증 보기',
            compBtnBack: '↑ 야시장으로 돌아가기',
            whyHeading: '왜 10년 전 파사르 말람은 더 저렴했을까요?',
            whyIntro: '노점 음식 한 접시의 RM1~RM3 상승 뒤에는 지난 10년간 말레이시아가 겪은 현실적인 경제 변화가 담겨 있습니다:',
            r1Title: '식자재 원가 상승',
            r1Body: '닭고기, 소고기, 식용유, 밀가루, 설탕, 계란, 코코넛 밀크(산탄) 등 핵심 길거리 식자재 가격이 글로벌 원자재 상승과 보조금 조정으로 꾸준히 올랐습니다.',
            r2Title: '물류·연료·포장 비용 증가',
            r2Body: '이동식 야시장 노점 운영에 꼭 필요한 트럭 운송비, 발전기 연료, 가스통, 꼬치, 일회용 포장재 비용이 2016년 대비 크게 상승했습니다.',
            r3Title: '최저임금 및 생활비 인플레이션',
            r3Body: '말레이시아 최저임금이 10년 전 RM900~1,000에서 현재 RM1,700으로 인상되었으며, 영세 상인들도 기본 생계를 유지하기 위해 가격을 조정할 수밖에 없습니다.',
            r4Title: '환율 및 수입 재료 비용',
            r4Body: '치즈 소스, 수입 초콜릿 토핑, 의류 원단, 야시장 장난감 등은 링깃 환율 변동과 국제 운송비의 직접적인 영향을 받습니다.',
            moralEyebrow: '교훈과 가치 • 파사르 말람이 전하는 메시지',
            moralTitle: '현명한 소비, 그리고 살아있는 문화의 보존',
            moralIntro: 'RM50을 쥐고 야시장을 걷는 작은 여정은 단순한 추억을 넘어 우리 일상에 두 가지 소중한 가치를 일깨워 줍니다:',
            m1Tag: '01 • 현명한 소비 습관',
            m1Title: '현명하게 구매하고 소비하기',
            m1Body: '지난 10년간 물가가 오르면서 한 링깃의 무게가 더욱 커졌습니다. 가격과 양을 꼼꼼히 비교하고, 꼭 필요하고 다 먹을 수 있는 만큼만 구매하여 낭비를 줄이는 지혜로운 소비가 중요합니다.',
            m2Tag: '02 • 살아있는 전통 문화',
            m2Title: '지역 전통과 문화 보존하기',
            m2Body: '파사르 말람은 숯불 사테와 아팜 발릭, 바틱 공예부터 와우 불란 연과 총칵 놀이까지 말레이시아 서민 문화가 숨 쉬는 공간입니다. 지역 소상공인과 장인을 응원하는 일이 다음 세대로 문화를 잇는 힘입니다.',
            moralQuote: '“오늘의 현명한 소비가 내일의 소중한 전통과 지역 문화를 지킵니다.”',
            footerTagline: '말레이시아 야시장 인터랙티브 산책 & RM50 물가 체감 프로젝트.',
            footTop: '맨 위로',
            footFood: '음식 & 음료',
            footFashion: '패션 & 잡화',
            footGames: '과일 & 전통놀이',
            footCompare: '2016 vs 2026',
            footMoral: '교훈 & 가치',
            footCredit1: 'UX 스튜디오 프로젝트 • 말레이시아 야시장 인터랙티브 체험',
            footCredit2: '실제 음식·품목 사진 출처: Wikimedia Commons (CC)'
        }
    },

    // NPC crowd speech bubbles per language
    npcPhrases: {
        original: [
            'Satay ayam 10 cucuk!', 'Air jagung ikat tepi!', 'Apam balik cheese satu!',
            'Burger Ramly Special!', 'Keropok lekor panas!', 'Murtabak daging satu!',
            'Cendol pulut sedap!', 'Cantik Batik ni!', 'Bundle RM10 je?!',
            'Ramai gila malam ni!', 'Jom main Tangkap Ikan!', 'Wau Bulan lawa!',
            'Musang King padu!', 'Putu Piring wangi!', 'Char Kuey Teow kerang!', 'Tumpang lalu bang!'
        ],
        ms: [
            'Satay ayam 10 cucuk ya!', 'Air jagung ikat tepi satu!', 'Apam balik keju satu!',
            'Burger Ramly istimewa!', 'Keropok lekor masih panas!', 'Murtabak daging satu!',
            'Cendol pulut sedapnya!', 'Cantiknya corak Batik ini!', 'Baju bundle RM10 sahaja?!',
            'Meriah sungguh malam ini!', 'Jom main tangkap ikan!', 'Wau Bulan cantiknya!',
            'Durian Musang King padu!', 'Harumnya bau Putu Piring!', 'Char Kuey Teow kerang lebih!', 'Tumpang lalu ya bang!'
        ],
        en: [
            '10 chicken satay sticks please!', 'One iced corn drink to go!', 'Cheese pancake looks amazing!',
            'Egg-wrapped Ramly burger!', 'Crispy hot fish crackers!', 'One beef murtabak please!',
            'Cendol hits the spot!', 'Love this Batik pattern!', 'Vintage tees for RM10?!',
            'So packed tonight!', 'Let\'s try goldfish scooping!', 'Look at that moon kite!',
            'Musang King smells rich!', 'Warm gula Melaka cakes!', 'Smoky wok noodles!', 'Excuse me, coming through!'
        ],
        ko: [
            '닭고기 사테 10꼬치 주세요!', '옥수수 음료 한 봉지 주세요!', '치즈 아팜 발릭 하나요!',
            '계란 람리 버거 최고야!', '갓 튀긴 어묵 과자 바삭해!', '소고기 무르타박 하나 주세요!',
            '시원한 첸돌 빙수 맛있다!', '이 바틱 무늬 진짜 예쁘다!', '빈티지 티셔츠가 RM10?!',
            '오늘 밤 사람 엄청 많네!', '금붕어 건지기 해보자!', '전통 달 연 진짜 멋지다!',
            '무상킹 두리안 향 대박!', '따끈한 흑설탕 떡 냄새!', '불향 가득 볶음국수!', '잠시만 지나갈게요!'
        ]
    },

    // Per-stall translations for ms, en, ko (original falls back to STALLS base fields)
    stalls: {
        'satay-kajang': {
            ms: {
                name: 'Satay Kajang', category: 'Makanan Jalanan • Bakar', unit: 'cucuk',
                photoCaption: 'Satay Kajang arang bersama kuah kacang',
                desc: 'Daging berempah dicucuk lidi dan dibakar atas bara arang tempurung kelapa, dihidang bersama kuah kacang pekat, timun dan bawang.',
                options: ['Satay Ayam', 'Satay Daging', 'Satay Kambing', 'Satay Perut']
            },
            en: {
                name: 'Kajang Satay', category: 'Street Food • Charcoal Grill', unit: 'stick',
                photoCaption: 'Charcoal-grilled Malaysian Satay with peanut sauce',
                desc: 'Spiced skewered meats fanned over glowing coconut charcoal embers, served per stick with rich peanut sauce, cucumber, and onions.',
                options: ['Chicken Satay', 'Beef Satay', 'Lamb Satay', 'Beef Tripe Satay']
            },
            ko: {
                name: '사테 카장', category: '길거리 음식 • 숯불구이', unit: '꼬치',
                photoCaption: '땅콩 소스를 곁들인 숯불 사테 꼬치',
                desc: '코코넛 껍질 숯불 위에서 부채질하며 구워낸 말레이시아 대표 양념 꼬치구이입니다. 진한 땅콩 소스, 오이, 양파와 함께 꼬치 단위로 판매합니다.',
                options: ['닭고기 사테', '소고기 사테', '양고기 사테', '소양(내장) 사테']
            }
        },
        'air-balang': {
            ms: {
                name: 'Air Balang', category: 'Minuman Pasar Malam', unit: 'ikat tepi',
                photoCaption: 'Air Balang ikat tepi sejuk berais',
                desc: 'Balang minuman berwarna-warni penuh dengan minuman kegemaran rakyat Malaysia yang disejukkan berais dan diikat tepi.',
                options: ['Sirap Bandung Cincau', 'Air Jagung Klebang', 'Air Katira Pandan', 'Air Mangga Susu', 'Air Mata Kucing']
            },
            en: {
                name: 'Air Balang Drinks', category: 'Night Market Drinks', unit: 'bag',
                photoCaption: 'Chilled Malaysian street drinks served in tied bags',
                desc: 'Towering colourful drink dispensers filled with ice-cold local favourites, ladled fresh into iconic side-tied takeaway bags.',
                options: ['Rose Milk & Grass Jelly', 'Creamy Sweet Corn', 'Pandan Katira', 'Mango Milkshake', 'Longan Iced Tea']
            },
            ko: {
                name: '아이르 발랑 음료', category: '야시장 시원한 음료', unit: '봉지',
                photoCaption: '얼음 가득 말레이시아 전통 봉지 음료',
                desc: '커다란 투명 통에 담긴 다채로운 말레이시아 길거리 음료를 얼음과 함께 특유의 손잡이 비닐봉지에 담아 드립니다.',
                options: ['장미 우유 & 젤리', '달콤 옥수수 음료', '판단 카티라', '망고 밀크', '용안 아이스티']
            }
        },
        'apam-balik': {
            ms: {
                name: 'Apam Balik', category: 'Makanan Jalanan • Kuih', unit: 'keping',
                photoCaption: 'Apam Balik panas berinti kacang & jagung',
                desc: 'Kuih lipat rangup di tepi dan gebu di tengah yang dimasak atas kuali besi panas bersama taburan inti pilihan anda.',
                options: ['Klasik Kacang & Jagung', 'Apam Balik Keju', 'Coklat Rice & Kacang', 'Nestum & Susu Pekat', 'Rangup Nipis']
            },
            en: {
                name: 'Apam Balik Pancake', category: 'Street Food • Sweet Snack', unit: 'piece',
                photoCaption: 'Crispy folded peanut & sweet corn turnover pancake',
                desc: 'Golden griddle pancake with crisp caramelized edges and fluffy center, generously stuffed with roasted peanuts, corn, or cheese.',
                options: ['Classic Peanut & Corn', 'Melted Cheese', 'Chocolate Rice & Peanut', 'Nestum & Condensed Milk', 'Extra Thin Crispy']
            },
            ko: {
                name: '아팜 발릭 팬케이크', category: '길거리 음식 • 간식', unit: '개',
                photoCaption: '땅콩과 스위트콘이 듬뿍 든 바삭한 팬케이크',
                desc: '무쇠 팬에 노릇하게 구워 겉은 바삭하고 속은 촉촉한 말레이시아식 반달 팬케이크입니다. 원하는 토핑을 골라 보세요.',
                options: ['클래식 땅콩 & 옥수수', '체다 치즈 듬뿍', '초코 스프레드 & 땅콩', '네스텀 & 연유', '얇고 바삭한 크런치']
            }
        },
        'burger-ramly': {
            ms: {
                name: 'Burger Ramly', category: 'Makanan Jalanan • Kuali', unit: 'biji',
                photoCaption: 'Burger Ramly Istimewa balut telur',
                desc: 'Daging burger jalanan ikonik diperap sos lada hitam, kicap perasa, mayonis cili serta kubis rangup di dalam roti bakar lembut.',
                options: ['Daging Biasa', 'Daging Istimewa (Telur)', 'Ayam Istimewa (Telur)', 'Daging Berganda Keju', 'Oblong Daging Lada Hitam']
            },
            en: {
                name: 'Ramly Street Burger', category: 'Street Food • Griddle', unit: 'burger',
                photoCaption: 'Iconic egg-wrapped Malaysian Ramly burger',
                desc: 'Sizzling roadside patty seasoned with savory sauces, black pepper gravy, chili mayo, and shredded cabbage on toasted buns.',
                options: ['Classic Beef', 'Beef Special (Egg Wrap)', 'Chicken Special (Egg Wrap)', 'Double Cheese Special', 'Oblong Black Pepper Beef']
            },
            ko: {
                name: '람리 길거리 버거', category: '길거리 음식 • 철판구이', unit: '개',
                photoCaption: '계란 옷을 입힌 말레이시아 명물 람리 버거',
                desc: '철판에서 갓 구운 패티에 말레이시아 특제 간장, 후추 소스, 칠리 마요네즈, 아삭한 양배추를 듬뿍 넣은 대표 야시장 버거입니다.',
                options: ['기본 소고기 버거', '소고기 스페셜 (계란말이)', '치킨 스페셜 (계란말이)', '더블 치즈 스페셜', '오블롱 흑후추 소고기']
            }
        },
        'keropok-lekor': {
            ms: {
                name: 'Keropok Lekor', category: 'Makanan Jalanan • Terengganu', unit: 'pek',
                photoCaption: 'Keropok Lekor Terengganu rangup panas',
                desc: 'Keropok isi ikan asli Terengganu digoreng rangup panas-panas dan dinikmati bersama sos pencicah manis pedas.',
                options: ['Lekor Goreng Rangup', 'Lekor Rebus Lembut', 'Lekor Keju Leleh', 'Lekor Losong Mini']
            },
            en: {
                name: 'Keropok Lekor', category: 'Street Food • Fish Cracker', unit: 'pack',
                photoCaption: 'Crispy fried Terengganu fish-paste sticks',
                desc: 'Authentic East Coast Malaysian fish-paste sticks fried piping hot until crispy outside and chewy inside, paired with chili dipping sauce.',
                options: ['Crispy Fried Sticks', 'Soft Boiled Lekor', 'Melted Cheese Sauce', 'Mini Losong Bites']
            },
            ko: {
                name: '케로폭 레코르', category: '길거리 음식 • 생선 어묵 튀김', unit: '팩',
                photoCaption: '겉바속쫀 트렝가누식 생선 어묵 스틱',
                desc: '말레이시아 트렝가누 지역 명물로, 생선살 반죽을 갓 튀겨 겉은 바삭하고 속은 쫄깃하며 달콤매콤한 칠리소스에 찍어 먹습니다.',
                options: ['바삭한 튀김 스틱', '부드러운 찐 레코르', '치즈 소스 토핑', '미니 한입 레코르']
            }
        },
        'ayam-percik': {
            ms: {
                name: 'Ayam Percik', category: 'Makanan Jalanan • Bakar', unit: 'ketul',
                photoCaption: 'Ayam Percik bakar berkuah santan berempah',
                desc: 'Ayam bakar arang yang disapu kuah santan berempah berulang kali sehingga harum berasap dan bersalut pekat.',
                options: ['Percik Merah Pedas Manis', 'Percik Kelantan Kuah Putih', 'Kepak Ayam Madu', 'Peha Ayam Percik Besar']
            },
            en: {
                name: 'Ayam Percik Chicken', category: 'Street Food • Spiced Grill', unit: 'piece',
                photoCaption: 'Charcoal-roasted chicken glazed in spiced coconut gravy',
                desc: 'Smoky grilled chicken repeatedly basted with fragrant spiced coconut milk sauce until richly caramelized.',
                options: ['Spicy-Sweet Red Gravy', 'Kelantan White Coconut Gravy', 'Honey Glazed Chicken Wing', 'Jumbo Drumstick Percik']
            },
            ko: {
                name: '아얌 페르칙 치킨', category: '길거리 음식 • 숯불 치킨', unit: '조각',
                photoCaption: '향신료 코코넛 소스를 발라 구운 숯불 치킨',
                desc: '숯불 위에서 향긋한 코코넛 밀크 향신료 소스를 여러 번 덧발라 촉촉하고 진하게 구워낸 말레이시아식 바비큐 치킨입니다.',
                options: ['매콤달콤 레드 소스', '클란탄 화이트 코코넛 소스', '허니 글레이즈 닭날개', '특대 닭다리 페르칙']
            }
        },
        'char-kuey-teow': {
            ms: {
                name: 'Char Kuey Teow', category: 'Makanan Jalanan • Kuali Besar', unit: 'bungkus',
                photoCaption: 'Char Kuey Teow kuali berapi dengan udang & kerang',
                desc: 'Kuey teow digoreng pantas atas api marak bersama udang segar, kerang, kucai, tauge dan kuah kicap pedas berasap.',
                options: ['Biasa Udang', 'Istimewa Telur Mata', 'Kerang Lebih Padu', 'Basah Berkuah']
            },
            en: {
                name: 'Char Kuey Teow', category: 'Street Food • Wok Fried', unit: 'pack',
                photoCaption: 'Wok-charred flat rice noodles with prawns & cockles',
                desc: 'Flat rice noodles stir-fried over roaring wok flames with prawns, cockles, chives, bean sprouts, and smoky soy-chili sauce.',
                options: ['Classic Prawns', 'Special Fried Egg', 'Extra Cockles', 'Saucy Wet Style']
            },
            ko: {
                name: '차퀘이테오 볶음면', category: '길거리 음식 • 웍 볶음', unit: '인분',
                photoCaption: '센 불에 새우와 꼬막을 넣어 볶은 쌀국수',
                desc: '강한 웍 불향에 납작한 쌀국수, 새우, 꼬막, 부추, 숙주를 특제 간장 칠리소스로 빠르게 볶아낸 인기 야시장 메뉴입니다.',
                options: ['기본 새우 볶음면', '계란후라이 스페셜', '꼬막 듬뿍 추가', '촉촉한 국물 스타일']
            }
        },
        'murtabak': {
            ms: {
                name: 'Murtabak', category: 'Makanan Jalanan • Kuali Leper', unit: 'keping',
                photoCaption: 'Murtabak panas dengan bawang jeruk merah',
                desc: 'Roti canai nipis berlipat penuh inti daging cincang berempah, telur dan bawang, dihidang panas bersama kuah kari serta bawang jeruk.',
                options: ['Murtabak Ayam', 'Murtabak Daging', 'Murtabak Keju Tarik', 'Murtabak Sardin']
            },
            en: {
                name: 'Murtabak Flatbread', category: 'Street Food • Griddle', unit: 'piece',
                photoCaption: 'Stuffed pan-fried roti with spiced meat & pickled onions',
                desc: 'Flaky hand-stretched flatbread stuffed with spiced minced meat, egg, and onions, served hot with curry and sweet pink pickled onions.',
                options: ['Chicken Murtabak', 'Beef Murtabak', 'Cheese Pull Murtabak', 'Sardine Murtabak']
            },
            ko: {
                name: '무르타박 납작빵', category: '길거리 음식 • 철판 요리', unit: '장',
                photoCaption: '양념 고기와 계란을 채워 구운 바삭한 빵',
                desc: '얇게 편 반죽 속에 향신료 다진 고기, 계란, 양파를 채워 노릇하게 구운 뒤 새콤한 양파 피클과 커리를 곁들여 먹는 요리입니다.',
                options: ['치킨 무르타박', '소고기 무르타박', '치즈 듬뿍 무르타박', '정어리 무르타박']
            }
        },
        'putu-piring': {
            ms: {
                name: 'Putu Piring', category: 'Kuih Tradisional', unit: 'biji',
                photoCaption: 'Putu Piring kukus berinti gula Melaka cair',
                desc: 'Kuih tepung beras lembut dikukus panas berinti gula Melaka cair, dihidang atas daun pisang bersama kelapa parut bergaram.',
                options: ['Gula Melaka Asli', 'Pandan Gula Melaka', 'Putu Piring Durian']
            },
            en: {
                name: 'Putu Piring Cakes', category: 'Traditional Kuih', unit: 'piece',
                photoCaption: 'Steamed rice-flour cakes filled with molten palm sugar',
                desc: 'Pillow-soft steamed rice cakes filled with warm liquid palm sugar, served on banana leaf squares with lightly salted grated coconut.',
                options: ['Original Palm Sugar', 'Pandan Palm Sugar', 'Durian Filling']
            },
            ko: {
                name: '푸투 피링 전통떡', category: '전통 간식 • 찜떡', unit: '개',
                photoCaption: '달콤한 흑설탕이 녹아있는 바나나잎 찜떡',
                desc: '부드러운 쌀가루 반죽 안에 야자 흑설탕(굴라 멜라카)을 넣어 갓 쪄낸 뒤, 고소한 코코넛 채와 함께 바나나잎 위에 담아줍니다.',
                options: ['오리지널 흑설탕', '판단 잎 흑설탕', '두리안 앙금']
            }
        },
        'cendol': {
            ms: {
                name: 'Cendol', category: 'Pencuci Mulut Malaysia', unit: 'mangkuk',
                photoCaption: 'Cendol santan segar & gula Melaka',
                desc: 'Ais kisar halus disiram santan lemak manis, air gula Melaka wangi serta jeli cendol pandan hijau yang menyegarkan.',
                options: ['Cendol Biasa', 'Cendol Pulut', 'Cendol Kacang Merah', 'Cendol Durian']
            },
            en: {
                name: 'Cendol Shaved Ice', category: 'Malaysian Dessert', unit: 'bowl',
                photoCaption: 'Iced green pandan jelly with coconut milk & palm sugar',
                desc: 'Refreshing shaved ice drenched in rich coconut milk, fragrant dark palm sugar syrup, and pandan rice-flour jelly droplets.',
                options: ['Classic Cendol', 'Glutinous Rice Cendol', 'Red Bean Cendol', 'Durian Cendol']
            },
            ko: {
                name: '첸돌 빙수', category: '말레이시아 디저트', unit: '그릇',
                photoCaption: '코코넛 밀크와 흑설탕 시럽을 얹은 전통 빙수',
                desc: '곱게 간 얼음 위에 고소한 코코넛 밀크, 진한 야자 흑설탕 시럽, 판단 잎 초록 젤리를 올린 시원한 디저트입니다.',
                options: ['오리지널 첸돌', '찰밥 토핑 첸돌', '단팥 첸돌', '두리안 첸돌']
            }
        },
        'batik-terengganu': {
            ms: {
                name: 'Batik Terengganu', category: 'Tekstil Warisan Malaysia', unit: 'helai',
                photoCaption: 'Kain & pakaian Batik Malaysia bercorak flora',
                desc: 'Batik lukis tangan dan terap bercorak bunga warisan Pantai Timur daripada kain kapas sejuk dan selesa.',
                options: ['Kain Batik Sarung', 'Kaftan Batik Kelawar', 'Kemeja Batik Flora']
            },
            en: {
                name: 'Terengganu Batik', category: 'Malaysian Textile', unit: 'piece',
                photoCaption: 'Hand-drawn floral Malaysian Batik fabric',
                desc: 'Vibrant hand-drawn and block-printed Malaysian Batik crafted on breathable cotton with intricate floral motifs.',
                options: ['Batik Sarong Wrap', 'Batik Lounge Kaftan', 'Floral Batik Shirt']
            },
            ko: {
                name: '바틱 트렝가누', category: '말레이시아 전통 직물', unit: '벌',
                photoCaption: '화려한 꽃무늬 말레이시아 전통 바틱 원단',
                desc: '통기성 좋은 면 소재에 손으로 직접 밀랍 염색한 말레이시아 동부 해안의 전통 꽃무늬 바틱 의류입니다.',
                options: ['바틱 사롱 치마', '바틱 홈웨어 카프탄', '플로럴 바틱 셔츠']
            }
        },
        'tudung-bawal': {
            ms: {
                name: 'Tudung Bawal', category: 'Fesyen Muslimah', unit: 'helai',
                photoCaption: 'Pelbagai pilihan Tudung Bawal & Selendang',
                desc: 'Deretan tudung rona pastel dan ceria yang mudah dibentuk serta sejuk dipakai pada waktu malam.',
                options: ['Bawal Kapas Voile', 'Selendang Sifon Berlipat', 'Bawal Satin Sutera', 'Tudung Sarung Pantas']
            },
            en: {
                name: 'Tudung Scarves', category: 'Modest Fashion', unit: 'piece',
                photoCaption: 'Assorted Malaysian headscarves & shawls',
                desc: 'Rows of pastel and jewel-toned scarves clipped across night market racks — lightweight, easy to drape, and breathable.',
                options: ['Cotton Voile Square', 'Pleated Chiffon Shawl', 'Satin Silk Square', 'Instant Slip-On Scarf']
            },
            ko: {
                name: '투둥 스카프', category: '로컬 패션', unit: '장',
                photoCaption: '다양한 색상의 말레이시아 전통 스카프',
                desc: '파스텔 톤부터 선명한 색상까지 가볍고 시원한 소재로 제작된 말레이시아 여성용 스카프와 숄을 만나보세요.',
                options: ['코튼 보일 스카프', '플리츠 쉬폰 숄', '새틴 실크 스카프', '간편 슬립온 스카프']
            }
        },
        'kain-pelikat': {
            ms: {
                name: 'Kain Pelikat', category: 'Pakaian Tradisi', unit: 'helai',
                photoCaption: 'Kain Pelikat tenun petak klasik',
                desc: 'Kain sarung tenun petak lembut yang digemari setiap isi rumah Malaysia untuk bersolat dan bersantai di rumah.',
                options: ['Pelikat Petak Tradisi', 'Gajah Duduk Klasik', 'Mangga Gold Tenun']
            },
            en: {
                name: 'Kain Pelikat Sarong', category: 'Traditional Wear', unit: 'piece',
                photoCaption: 'Woven checkered Malaysian men\'s sarong',
                desc: 'Soft woven plaid tube sarong cherished across Malaysian homes for evening prayers, lounging, or casual night-market walks.',
                options: ['Classic Checkered Plaid', 'Gajah Duduk Heritage', 'Mangga Gold Woven']
            },
            ko: {
                name: '카인 펠리캇 사롱', category: '전통 의복', unit: '벌',
                photoCaption: '부드러운 체크 무늬 전통 남성용 사롱',
                desc: '말레이시아 가정에서 예배나 편안한 일상복으로 두루 즐겨 입는 부드러운 직조 체크 무늬 전통 사롱입니다.',
                options: ['클래식 체크 사롱', '가자 두둑 전통 브랜드', '망가 골드 직조 사롱']
            }
        },
        'jersi-bola': {
            ms: {
                name: 'Jersi Bola', category: 'Pakaian Sukan', unit: 'helai',
                photoCaption: 'Jersi Harimau Malaya kuning hitam',
                desc: 'Jersi bola sepak mikrofiber ringan yang menyerlah di bawah lampu gerai — tunjukkan sokongan Harimau Malaya anda.',
                options: ['Harimau Malaya Utama (Kuning)', 'Harimau Malaya Pelawat (Hitam)', 'Jersi Retro 90-an']
            },
            en: {
                name: 'Football Jerseys', category: 'Sportswear', unit: 'shirt',
                photoCaption: 'Yellow-and-black Harimau Malaya football jersey',
                desc: 'Lightweight breathable football shirts hung brightly under stall lamps — rep the iconic yellow-and-black tiger stripes.',
                options: ['Malaysia Home (Yellow)', 'Malaysia Away (Black)', '90s Retro Jersey']
            },
            ko: {
                name: '축구 유니폼', category: '스포츠 의류', unit: '벌',
                photoCaption: '노란색·검정색 말레이시아 축구 대표팀 유니폼',
                desc: '가볍고 통풍이 잘되는 기능성 축구 유니폼! 말레이시아 대표팀 "하리마우 말라야"의 상징적인 호랑이 무늬 셔츠입니다.',
                options: ['말레이시아 홈 (노랑)', '말레이시아 어웨이 (검정)', '90년대 레트로 유니폼']
            }
        },
        'bundle-vintage': {
            ms: {
                name: 'Bundle Vintage', category: 'Fesyen Terpakai', unit: 'helai',
                photoCaption: 'Rak pakaian Bundle Vintage & terpakai',
                desc: 'Selongkar penyangkut padat penuh baju grafik vintaj, jaket angin 90-an, dan seluar kargo pada harga berbaloi.',
                options: ['Baju Grafik RM10', 'Seluar Kargo Vintaj', 'Jaket Angin 90-an', 'Jaket Denim Klasik']
            },
            en: {
                name: 'Vintage Bundle Thrift', category: 'Street Thrift', unit: 'piece',
                photoCaption: 'Packed racks of curated secondhand vintage apparel',
                desc: 'Dig through tightly packed hangers of retro graphic tees, 90s windbreakers, and sturdy cargo pants at night market bargains.',
                options: ['RM10 Graphic Tee', 'Vintage Cargo Pants', '90s Windbreaker', 'Classic Denim Jacket']
            },
            ko: {
                name: '빈티지 구제 의류', category: '스트리트 빈티지', unit: '벌',
                photoCaption: '야시장 빈티지 구제 의류 행거',
                desc: '빼곡한 옷걸이 사이에서 보물찾기하듯 고르는 90년대 레트로 그래픽 티셔츠, 바람막이, 데님 재킷 구제 노점입니다.',
                options: ['RM10 그래픽 티셔츠', '빈티지 카고 팬츠', '90년대 바람막이', '클래식 데님 재킷']
            }
        },
        'capal-kulit': {
            ms: {
                name: 'Capal Kulit', category: 'Kasut Tradisional', unit: 'pasang',
                photoCaption: 'Capal kulit buatan tangan klasik',
                desc: 'Capal kulit tradisional yang kukuh dan selesa — sesuai digayakan bersama Baju Melayu, kain pelikat atau pakaian kasual.',
                options: ['Capal Hitam Klasik', 'Capal Coklat Tradisi', 'Capal Sulam Raya']
            },
            en: {
                name: 'Leather Capal Sandals', category: 'Traditional Footwear', unit: 'pair',
                photoCaption: 'Hand-stitched traditional leather sandals',
                desc: 'Sturdy traditional leather sandals stitched for everyday comfort — pairs effortlessly with festive wear or casual jeans.',
                options: ['Classic Black Leather', 'Heritage Brown Leather', 'Embroidered Festive Capal']
            },
            ko: {
                name: '전통 가죽 차팔 샌들', category: '전통 신발', unit: '켤레',
                photoCaption: '수제 스티치 말레이시아 전통 가죽 샌들',
                desc: '튼튼하고 편안하게 손바느질된 말레이시아 전통 가죽 샌들로, 명절 전통 의상은 물론 평소 캐주얼에도 잘 어울립니다.',
                options: ['클래식 블랙 가죽', '트래디셔널 브라운 가죽', '명절 자수 차팔']
            }
        },
        'songkok-baldu': {
            ms: {
                name: 'Songkok Baldu', category: 'Penutup Kepala Tradisi', unit: 'unit',
                photoCaption: 'Songkok baldu hitam tradisi',
                desc: 'Songkok baldu hitam kemas dengan lubang udara selesa untuk hari raya, kenduri dan solat Jumaat.',
                options: ['Songkok Baldu Biasa', 'Songkok Lipat Kembara', 'Songkok Tinggi Mahkota']
            },
            en: {
                name: 'Velvet Songkok Cap', category: 'Traditional Headwear', unit: 'cap',
                photoCaption: 'Classic black velvet Malay songkok cap',
                desc: 'Crisp black velvet oval cap tailored in assorted sizes with ventilation eyelets for festive celebrations and formal occasions.',
                options: ['Standard Velvet Cap', 'Foldable Travel Songkok', 'Tall Crown Songkok']
            },
            ko: {
                name: '송콕 벨벳 모자', category: '전통 모자', unit: '개',
                photoCaption: '말레이시아 전통 검은 벨벳 송콕 모자',
                desc: '명절이나 격식 있는 자리에서 착용하는 단정한 검은색 벨벳 전통 모자로, 통풍 구멍이 있어 쾌적합니다.',
                options: ['기본 벨벳 송콕', '접이식 여행용 송콕', '하이 크라운 송콕']
            }
        },
        'selipar-jepun': {
            ms: {
                name: 'Selipar Jepun', category: 'Kasut Harian', unit: 'pasang',
                photoCaption: 'Selipar getah pasar malam berwarna-warni',
                desc: 'Selipar getah tahan lasak pelbagai warna — teman setia rakyat Malaysia untuk ke kedai dan malam hujan.',
                options: ['Selipar Biru/Putih Klasik', 'Selipar Warna Neon', 'Selipar Tebal Anti-Licin']
            },
            en: {
                name: 'Rubber Flip-Flops', category: 'Everyday Footwear', unit: 'pair',
                photoCaption: 'Colourful stacked night market rubber flip-flops',
                desc: 'Indestructible Malaysian rubber flip-flops stacked in rainbow towers — everyday essentials for tropical rain and quick errands.',
                options: ['Classic Blue/White', 'Bright Neon Colours', 'Thick Anti-Slip Sole']
            },
            ko: {
                name: '고무 쪼리 슬리퍼', category: '일상 신발', unit: '켤레',
                photoCaption: '형형색색 야시장 고무 슬리퍼',
                desc: '비 오는 열대 밤에도 끄떡없는 튼튼하고 가벼운 말레이시아 국민 고무 슬리퍼입니다.',
                options: ['클래식 블루/화이트', '비비드 네온 컬러', '두툼한 미끄럼 방지']
            }
        },
        'durian': {
            ms: {
                name: 'Durian', category: 'Buah Tempatan • Raja Buah', unit: 'bekas',
                photoCaption: 'Isi Durian emas berkrim segar dikopek',
                desc: 'Dikopek segar di hadapan anda! Pilih varieti durian Malaysia kegemaran anda yang berkrim lemak manis.',
                options: ['Durian Kampung', 'D24 Sultan', 'Udang Merah', 'Musang King Pahang']
            },
            en: {
                name: 'Durian King of Fruits', category: 'Tropical Fruit', unit: 'box',
                photoCaption: 'Freshly opened golden creamy Malaysian Durian',
                desc: 'Pried open fresh on the spot! Pick your favourite Malaysian durian cultivar packed into ready-to-eat takeaway boxes.',
                options: ['Village Durian Kampung', 'D24 Sultan', 'Red Prawn (Udang Merah)', 'Pahang Musang King']
            },
            ko: {
                name: '두리안 (과일의 왕)', category: '열대 과일', unit: '팩',
                photoCaption: '갓 까서 담은 황금빛 크리미한 말레이시아 두리안',
                desc: '그 자리에서 바로 쪼개 신선하게 담아주는 말레이시아 대표 열대 과일! 부드럽고 진한 품종을 골라 보세요.',
                options: ['두리안 캄풍 (토종)', 'D24 술탄', '레드 프론 (우당 메라)', '파항 무상킹']
            }
        },
        'rambutan': {
            ms: {
                name: 'Rambutan', category: 'Buah Tempatan', unit: 'ikat',
                photoCaption: 'Rambutan merah manis berikat segar',
                desc: 'Rambutan merah segar berikat terus dari dusun tempatan — isinya manis, rangup dan lekang dari biji.',
                options: ['Rambutan Anak Sekolah', 'Rambutan Gading Kuning', 'Rambutan Jarum Emas']
            },
            en: {
                name: 'Fresh Rambutan', category: 'Tropical Fruit', unit: 'bunch',
                photoCaption: 'Sweet crimson bunches of Malaysian Rambutan',
                desc: 'Juicy, hairy red orchard bunches straight from local farms — crisp translucent flesh that peels cleanly off the seed.',
                options: ['Anak Sekolah (Red)', 'Yellow Gading', 'Golden Needle Variety']
            },
            ko: {
                name: '신선한 람부탄', category: '열대 과일', unit: '묶음',
                photoCaption: '과수원에서 갓 딴 달콤한 붉은 람부탄 묶음',
                desc: '말레이시아 농장에서 직송된 싱싱한 람부탄 한 묶음! 과즙이 풍부하고 아삭하며 껍질이 쉽게 까집니다.',
                options: ['아낙 스콜라 (레드)', '옐로우 가딩', '골든 니들 품종']
            }
        },
        'tangkap-ikan': {
            ms: {
                name: 'Tangkap Ikan', category: 'Permainan Pasar Malam', unit: 'tangguk',
                photoCaption: 'Permainan Tangkap Ikan dengan tangguk kertas',
                desc: 'Cabaran nostalgia zaman kanak-kanak! Cedok ikan gapi dan ikan emas berwarna-warni menggunakan tangguk kertas nipis sebelum koyak.',
                options: ['Tangguk Kertas Biasa', 'Tangguk Kertas Tebal', 'Set 3 Tangguk + Bekas']
            },
            en: {
                name: 'Goldfish Scooping', category: 'Night Market Game', unit: 'scoop',
                photoCaption: 'Classic paper-net goldfish scooping game',
                desc: 'Nostalgic childhood carnival challenge! Gently scoop darting colourful guppies using delicate paper nets before they tear.',
                options: ['Standard Paper Scoop', 'Reinforced Paper Scoop', '3 Scoops + Fish Cup']
            },
            ko: {
                name: '금붕어 건지기 놀이', category: '야시장 전통 게임', unit: '개',
                photoCaption: '얇은 종이 뜰채로 즐기는 금붕어 건지기',
                desc: '어린 시절의 추억을 소환하는 인기 야시장 게임! 얇은 종이 뜰채가 찢어지기 전에 재빠르게 물고기를 건져 올려 보세요.',
                options: ['기본 종이 뜰채', '두꺼운 종이 뜰채', '뜰채 3개 + 어항 컵']
            }
        },
        'tikam-gelang': {
            ms: {
                name: 'Tikam Gelang', category: 'Permainan Karnival', unit: 'set',
                photoCaption: 'Permainan baling gelang ke botol kaca',
                desc: 'Bidik tepat dan baling gelang plastik ke arah barisan botol kaca bercahaya neon untuk memenangi hadiah nostalgia!',
                options: ['5 Gelang Percubaan', '10 Gelang Biasa', '25 Gelang Pek Pro']
            },
            en: {
                name: 'Bottle Ring Toss', category: 'Carnival Game', unit: 'set',
                photoCaption: 'Neon-lit night market ring toss booth',
                desc: 'Step up to the glowing booth, aim carefully, and toss plastic rings onto rows of glass bottles to win nostalgic prizes!',
                options: ['5 Practice Rings', '10 Standard Rings', '25 Pro Ring Pack']
            },
            ko: {
                name: '병 링 던지기', category: '카니발 게임', unit: '세트',
                photoCaption: '네온 불빛 아래 즐기는 야시장 링 던지기',
                desc: '반짝이는 네온 부스 앞에서 유리병 목을 향해 플라스틱 링을 던져 추억의 경품에 도전해 보세요!',
                options: ['연습용 링 5개', '기본 링 10개', '프로 팩 링 25개']
            }
        },
        'wau-bulan': {
            ms: {
                name: 'Wau Bulan', category: 'Warisan Malaysia', unit: 'unit',
                photoCaption: 'Wau Bulan tradisional bercorak sobek',
                desc: 'Layang-layang bulan sabit ikonik Kelantan dengan corak kertas sobek halus dan rangka buluh tradisional.',
                options: ['Wau Bulan Mini Hiasan', 'Wau Kucing Kelantan', 'Wau Bulan Standard Terbang']
            },
            en: {
                name: 'Wau Bulan Moon Kite', category: 'Malaysian Heritage', unit: 'kite',
                photoCaption: 'Intricately patterned traditional Malaysian moon kite',
                desc: 'Iconic Kelantan crescent-moon kite decorated with hand-cut floral paper patterns over a lightweight bamboo frame.',
                options: ['Mini Decorative Kite', 'Kelantan Cat Kite (Wau Kucing)', 'Full-Size Flying Wau Bulan']
            },
            ko: {
                name: '와우 불란 (전통 달 연)', category: '말레이시아 문화유산', unit: '개',
                photoCaption: '정교한 전통 문양이 새겨진 말레이시아 달 연',
                desc: '클란탄 지방의 상징적인 초승달 모양 전통 연으로, 대나무 뼈대 위에 섬세한 종이 꽃무늬 공예가 돋보입니다.',
                options: ['미니 장식용 연', '와우 쿠칭 (고양이 연)', '비행용 정품 와우 불란']
            }
        },
        'congkak': {
            ms: {
                name: 'Congkak', category: 'Permainan Tradisional', unit: 'set',
                photoCaption: 'Papan Congkak tradisional bersama biji guli',
                desc: 'Permainan strategi warisan Melayu yang dimainkan bersama biji guli kaca berkilau — meriahkan malam bersama keluarga.',
                options: ['Pek Guli Kaca (100 biji)', 'Congkak Plastik + Guli', 'Congkak Kayu Klasik']
            },
            en: {
                name: 'Congkak Board Game', category: 'Traditional Game', unit: 'set',
                photoCaption: 'Traditional Malaysian wooden Congkak board & marbles',
                desc: 'Timeless Malaysian mancala strategy game played with glittering glass marbles — bring family heritage night home.',
                options: ['100 Glass Marbles Pack', 'Plastic Board + Marbles', 'Classic Carved Wood Board']
            },
            ko: {
                name: '총칵 전통 보드게임', category: '전통 놀이', unit: '세트',
                photoCaption: '유리 구슬과 함께 즐기는 말레이시아 전통 총칵',
                desc: '반짝이는 유리 구슬을 홈에 옮기며 두뇌 싸움을 펼치는 말레이시아의 유서 깊은 가족 전략 보드게임입니다.',
                options: ['유리 구슬 100알 팩', '플라스틱 보드 + 구슬', '클래식 원목 총칵 보드']
            }
        },
        'gasing-pangkah': {
            ms: {
                name: 'Gasing Pangkah', category: 'Mainan Warisan', unit: 'unit',
                photoCaption: 'Gasing kayu tradisional Melayu',
                desc: 'Gasing kayu tradisional yang dililit tali kapas — pusingkan dengan kemahiran untuk perlawanan gasing bersama rakan.',
                options: ['Gasing Kayu + Tali', 'Gasing Berpusing LED', 'Gasing Tradisi Warisan']
            },
            en: {
                name: 'Gasing Spinning Top', category: 'Heritage Toy', unit: 'top',
                photoCaption: 'Traditional Malaysian wooden spinning top',
                desc: 'Classic hardwood spinning top wound tight with cotton string — launch it cleanly and challenge friends to a spin-off.',
                options: ['Wooden Top + String', 'Light-Up LED Top', 'Artisan Heritage Top']
            },
            ko: {
                name: '가싱 전통 팽이', category: '전통 장난감', unit: '개',
                photoCaption: '줄을 감아 돌리는 말레이시아 전통 나무 팽이',
                desc: '면 끈을 단단히 감아 힘차게 던져 돌리는 말레이시아 전통 나무 팽이로, 친구들과 오래 돌리기 대결을 즐길 수 있습니다.',
                options: ['나무 팽이 + 끈', '반짝이는 LED 팽이', '장인 수제 전통 팽이']
            }
        },
        'mainan-led': {
            ms: {
                name: 'Mainan LED & Buih', category: 'Mainan Pasar Malam', unit: 'unit',
                photoCaption: 'Mainan buih sabun & berlampu pasar malam',
                desc: 'Helikopter lastik LED yang berpusing tinggi ke langit malam, pistol buih sabun dan belon foil berwarna-warni.',
                options: ['Helikopter Lastik LED', 'Belon Kartun Foil', 'Pedang Lampu Berkelip', 'Pistol Buih Sabun']
            },
            en: {
                name: 'LED Toys & Bubbles', category: 'Night Market Toys', unit: 'item',
                photoCaption: 'Glowing night market bubble toys & LED novelties',
                desc: 'Flashing LED slingshot helicopters spinning into the night sky, automatic bubble blasters, and bright foil balloons.',
                options: ['LED Slingshot Helicopter', 'Cartoon Foil Balloon', 'Flashing Light Sword', 'Bubble Blaster Gun']
            },
            ko: {
                name: 'LED 장난감 & 비눗방울', category: '야시장 완구', unit: '개',
                photoCaption: '밤하늘을 수놓는 야시장 LED 완구와 비눗방울',
                desc: '밤하늘로 빙글빙글 날아오르는 LED 새총 헬리콥터, 자동 비눗방울 총, 반짝이는 풍선 등 야시장의 즐거움이 가득합니다.',
                options: ['LED 새총 헬리콥터', '캐릭터 호일 풍선', '반짝이는 불빛 칼', '자동 비눗방울 총']
            }
        }
    }
};
