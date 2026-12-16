document.addEventListener('DOMContentLoaded', () => {
    const marketWorld = document.getElementById('market-world');
    const playerCharacter = document.getElementById('player-character');
    const walletAmountEl = document.getElementById('wallet-amount');
    const playerToast = document.getElementById('player-toast');
    const playerChat = document.getElementById('player-chat');
    const crowdLayer = document.getElementById('crowd-layer');
    const marketHud = document.getElementById('market-hud');
    const hudZone = document.getElementById('hud-zone');
    const hudTime = document.getElementById('hud-time');
    const bagCountEl = document.getElementById('bag-count');
    const bagBtn = document.getElementById('bag-btn');
    const infoBtn = document.getElementById('info-btn');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalBgPhoto = document.getElementById('modal-bg-photo');
    const modalCard = document.getElementById('modal-card');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const sections = document.querySelectorAll('.road-section');

    // Price Comparison (2016 vs 2026) DOM refs
    const comparisonModeBadge = document.getElementById('comparison-mode-badge');
    const comparePastTotal = document.getElementById('compare-past-total');
    const compareNowTotal = document.getElementById('compare-now-total');
    const comparePastNote = document.getElementById('compare-past-note');
    const comparePastBar = document.getElementById('compare-past-bar');
    const compareNowBar = document.getElementById('compare-now-bar');
    const comparePastBalance = document.getElementById('compare-past-balance');
    const compareNowBalance = document.getElementById('compare-now-balance');
    const savingsBanner = document.getElementById('savings-banner');
    const breakdownHint = document.getElementById('breakdown-hint');
    const comparisonTableBody = document.getElementById('comparison-table-body');
    const openReceiptFromCompare = document.getElementById('open-receipt-from-compare');

    // Top Floating Controls (Quick Mode Switch + Real Audio Mixer + 4-Language Switcher)
    const quickModeBtn = document.getElementById('quick-mode-btn');
    const quickModeIcon = document.getElementById('quick-mode-icon');
    const quickModeLabel = document.getElementById('quick-mode-label');
    const ambientSoundBtn = document.getElementById('ambient-sound-btn');
    const soundLabelEl = document.getElementById('sound-label');
    const langSwitcher = document.getElementById('lang-switcher');
    const langToggleBtn = document.getElementById('lang-toggle-btn');
    const langMenu = document.getElementById('lang-menu');
    const langCurrentFlag = document.getElementById('lang-current-flag');
    const langCurrentLabel = document.getElementById('lang-current-label');
    const heroFairyWrap = document.getElementById('hero-fairy-wrap');
    const heroTitleEl = document.getElementById('hero-title');
    const heroTextEl = document.getElementById('hero-text');
    const heroStampEl = document.getElementById('hero-pixel-stamp');
    const hudTitleEl = document.getElementById('hud-title');
    const footerLogoEl = document.getElementById('footer-logo');
    const marketTabBtns = document.querySelectorAll('.market-tab');
    const horizonLeft1 = document.getElementById('horizon-left-1');
    const horizonLeft2 = document.getElementById('horizon-left-2');
    const horizonRight1 = document.getElementById('horizon-right-1');
    const horizonRight2 = document.getElementById('horizon-right-2');
    const heroMarqueeTrack = document.getElementById('hero-marquee-track');
    const heroBubble1 = document.getElementById('hero-bubble-1');
    const heroBubble2 = document.getElementById('hero-bubble-2');

    // ==========================================
    // 0A. MARKET MODE (PASAR MALAM vs BAZAAR RAMADHAN) & 4-LANGUAGE STATE
    // ==========================================
    const I18N = window.PASAR_I18N;
    const RAMADHAN = window.BAZAAR_RAMADHAN_DATA;

    let currentLang = localStorage.getItem('pasarMalamLang') || 'original';
    if (!I18N || !I18N.ui[currentLang]) currentLang = 'original';

    let currentMarket = localStorage.getItem('pasarMalamMarket') || 'pasar';
    if (currentMarket !== 'pasar' && currentMarket !== 'ramadhan') currentMarket = 'pasar';

    let currentZoneNum = 1;
    let minutes = 30;
    let ambienceEngine = null;
    let smokeEmitters = [];

    function getUI() {
        const base = I18N.ui[currentLang] || I18N.ui.original;
        if (currentMarket === 'ramadhan' && RAMADHAN?.modeUI?.[currentLang]) {
            return { ...base, ...RAMADHAN.modeUI[currentLang] };
        }
        return base;
    }

    function getActiveStalls() {
        return currentMarket === 'ramadhan' && RAMADHAN ? RAMADHAN.stalls : STALLS;
    }

    function getLocalizedStall(stall) {
        if (currentLang === 'original') {
            return {
                name: stall.name,
                category: stall.category,
                unit: stall.unit,
                photoCaption: stall.photoCaption,
                desc: stall.desc,
                options: stall.options
            };
        }
        const dict = stall.id.startsWith('bz-')
            ? RAMADHAN?.translations?.[stall.id]?.[currentLang]
            : I18N.stalls[stall.id]?.[currentLang];

        if (!dict) {
            return {
                name: stall.name,
                category: stall.category,
                unit: stall.unit,
                photoCaption: stall.photoCaption,
                desc: stall.desc,
                options: stall.options
            };
        }
        return {
            name: dict.name,
            category: dict.category,
            unit: dict.unit,
            photoCaption: dict.photoCaption,
            desc: dict.desc,
            options: stall.options.map((opt, idx) => ({
                label: dict.options[idx] || opt.label,
                price: opt.price
            }))
        };
    }

    function getLocalizedItem(item) {
        const allStalls = [...STALLS, ...(RAMADHAN ? RAMADHAN.stalls : [])];
        const stall = allStalls.find((s) => s.id === item.stallId);
        if (!stall) return item;
        const loc = getLocalizedStall(stall);
        const optIdx = typeof item.optionIndex === 'number' ? item.optionIndex : 0;
        const locOpt = loc.options[optIdx] || { label: item.flavor, price: item.unitPrice };
        return {
            ...item,
            stallName: loc.name,
            flavor: locOpt.label,
            unit: loc.unit
        };
    }

    function updateClockText() {
        const ui = getUI();
        const hour = ui.startHour || '19';
        const padded = minutes < 10 ? `0${minutes}` : minutes;
        hudTime.textContent = `${ui.dayName} | ${hour}:${padded}`;
    }

    function updateZoneText(zoneNum) {
        currentZoneNum = zoneNum;
        const ui = getUI();
        const zoneMap = { 1: ui.zone1, 2: ui.zone2, 3: ui.zone3 };
        const text = zoneMap[zoneNum] || ui.zone1;
        if (hudZone.textContent !== text) {
            hudZone.textContent = text;
        }
    }

    // ==========================================
    // 0. HELPERS & CATALOG (26 SINGLE-ITEM STALLS)
    // ==========================================
    const wm = (file) =>
        `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=640`;

    function roundMoney(num) {
        return Math.round(num * 100) / 100;
    }

    function formatRM(amount, alwaysDecimals = false) {
        const val = roundMoney(amount);
        if (!alwaysDecimals && Number.isInteger(val)) {
            return `RM${val}`;
        }
        return `RM${val.toFixed(2)}`;
    }

    function formatPriceNumber(amount) {
        return roundMoney(amount).toFixed(2);
    }

    // Strict 1 Stall = 1 Signature Item (with multiple authentic flavors/options + unit & quantity support)
    const STALLS = [
        // ================= ZONE 1: STREET FOOD & AIR BALANG (10 Stalls) =================
        {
            id: 'satay-kajang',
            zone: 1,
            side: 'left',
            name: 'Satay Kajang',
            emoji: '🍢',
            category: 'Street Food • Grill',
            svg: 'assets/stall-satay.svg',
            smoke: { x: '72%', y: '60%' },
            photo: wm('Sate_ayam.jpg'),
            photoCaption: 'Satay Kajang arang dengan kuah kacang',
            desc: 'Marinated skewers grilled over glowing coconut-shell charcoal and fanned by hand. Sold per stick (cucuk) with rich kuah kacang, cucumber & onions.',
            unit: 'cucuk',
            defaultQty: 5,
            quickQtys: [5, 10, 15, 20],
            options: [
                { label: 'Satay Ayam', price: 1.50 },
                { label: 'Satay Daging', price: 1.80 },
                { label: 'Satay Kambing', price: 2.50 },
                { label: 'Satay Perut', price: 1.60 }
            ]
        },
        {
            id: 'air-balang',
            zone: 1,
            side: 'right',
            name: 'Air Balang',
            emoji: '🥤',
            category: 'Pasar Malam Drinks',
            svg: 'assets/stall-air-balang.svg',
            photo: wm('Bandung_Drinks.jpg'),
            photoCaption: 'Air Balang ikat tepi sejuk berais',
            desc: 'Towering acrylic drink tanks brimming with ice-cold Malaysian favourites, ladled fresh into iconic ikat tepi plastic bags.',
            unit: 'ikat tepi',
            defaultQty: 1,
            quickQtys: [1, 2, 3, 5],
            options: [
                { label: 'Sirap Bandung Cincau', price: 4.00 },
                { label: 'Air Jagung Klebang', price: 4.00 },
                { label: 'Air Katira Pandan', price: 5.00 },
                { label: 'Air Mangga Susu', price: 5.00 },
                { label: 'Air Mata Kucing', price: 4.00 }
            ]
        },
        {
            id: 'apam-balik',
            zone: 1,
            side: 'left',
            name: 'Apam Balik',
            emoji: '🥞',
            category: 'Street Food • Kuih',
            svg: 'assets/stall-apam-balik.svg',
            smoke: { x: '58%', y: '56%' },
            photo: wm('Apam_Balik.jpg'),
            photoCaption: 'Apam Balik panas berinti kacang & jagung',
            desc: 'Crispy-edged golden turnover pancake cooked on heavy cast-iron pans and generously loaded with your choice of classic or modern toppings.',
            unit: 'keping',
            defaultQty: 1,
            quickQtys: [1, 2, 3, 5],
            options: [
                { label: 'Klasik Kacang & Jagung', price: 5.00 },
                { label: 'Apam Balik Cheese', price: 7.00 },
                { label: 'Coklat Rice & Kacang', price: 6.00 },
                { label: 'Nestum & Susu Pekat', price: 6.00 },
                { label: 'Crispy Nipis', price: 5.00 }
            ]
        },
        {
            id: 'burger-ramly',
            zone: 1,
            side: 'right',
            name: 'Burger Ramly',
            emoji: '🍔',
            category: 'Street Food • Griddle',
            svg: 'assets/stall-ramly.svg',
            smoke: { x: '36%', y: '58%' },
            photo: wm('RamlyBeefBurger.jpg'),
            photoCaption: 'Burger Ramly Special balut telur',
            desc: 'Sizzling roadside Ramly patty seasoned with Maggi seasoning, Worcestershire sauce, black pepper gravy, chili mayo & shredded cabbage.',
            unit: 'biji',
            defaultQty: 1,
            quickQtys: [1, 2, 3, 4],
            options: [
                { label: 'Daging Biasa', price: 5.00 },
                { label: 'Daging Special (Telur)', price: 7.00 },
                { label: 'Ayam Special (Telur)', price: 7.00 },
                { label: 'Double Cheese Special', price: 10.00 },
                { label: 'Oblong Daging Blackpepper', price: 9.00 }
            ]
        },
        {
            id: 'keropok-lekor',
            zone: 1,
            side: 'left',
            name: 'Keropok Lekor',
            emoji: '🍤',
            category: 'Street Food • Terengganu',
            svg: 'assets/stall-ramly.svg',
            smoke: { x: '68%', y: '58%' },
            photo: wm('Keropok_lekor_in_Terengganu,_Malaysia.jpg'),
            photoCaption: 'Keropok Lekor Terengganu rangup panas',
            desc: 'Authentic Terengganu fish-paste sticks fried piping hot until crispy outside and chewy inside, served with sweet-spicy sos pencicah.',
            unit: 'pek',
            defaultQty: 1,
            quickQtys: [1, 2, 3, 5],
            options: [
                { label: 'Lekor Goreng Crispy', price: 5.00 },
                { label: 'Lekor Rebus Lembut', price: 5.00 },
                { label: 'Lekor Cheese Leleh', price: 7.00 },
                { label: 'Lekor Losong Mini', price: 6.00 }
            ]
        },
        {
            id: 'ayam-percik',
            zone: 1,
            side: 'right',
            name: 'Ayam Percik',
            emoji: '🍗',
            category: 'Street Food • Grill',
            svg: 'assets/stall-satay.svg',
            smoke: { x: '64%', y: '60%' },
            photo: wm('Ayam_Percik.jpg'),
            photoCaption: 'Ayam Percik bakar berkuah santan berempah',
            desc: 'Smoky charcoal-roasted chicken basted repeatedly in rich spiced coconut milk gravy until caramelized at the edges.',
            unit: 'ketul',
            defaultQty: 1,
            quickQtys: [1, 2, 3, 4],
            options: [
                { label: 'Percik Merah Pedas Manis', price: 8.00 },
                { label: 'Percik Kelantan Kuah Putih', price: 8.00 },
                { label: 'Kepak Ayam Madu', price: 4.00 },
                { label: 'Peha Ayam Percik Besar', price: 9.00 }
            ]
        },
        {
            id: 'char-kuey-teow',
            zone: 1,
            side: 'left',
            name: 'Char Kuey Teow',
            emoji: '🍜',
            category: 'Street Food • Wok',
            svg: 'assets/stall-apam-balik.svg',
            smoke: { x: '52%', y: '55%' },
            photo: wm('Charkwayteow.JPG'),
            photoCaption: 'Char Kuey Teow wok berapi dengan udang & kerang',
            desc: 'Flat rice noodles flash-fried over roaring wok flame with prawns, cockles, chives, bean sprouts, and smoky soy-chili gravy.',
            unit: 'bungkus',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Biasa Udang', price: 7.00 },
                { label: 'Special Telur Mata', price: 8.00 },
                { label: 'Kerang Extra Padu', price: 9.00 },
                { label: 'Basah Berkuah', price: 8.00 }
            ]
        },
        {
            id: 'murtabak',
            zone: 1,
            side: 'right',
            name: 'Murtabak',
            emoji: '🥙',
            category: 'Street Food • Griddle',
            svg: 'assets/stall-ramly.svg',
            smoke: { x: '44%', y: '56%' },
            photo: wm('Murtabak_Raja_Kelantan.jpg'),
            photoCaption: 'Murtabak panas dengan bawang jeruk merah',
            desc: 'Flaky hand-flipped roti folded around spiced minced meat, eggs, and onions, served hot with tangy pickled pink onions and curry.',
            unit: 'keping',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Murtabak Ayam', price: 7.00 },
                { label: 'Murtabak Daging', price: 8.00 },
                { label: 'Murtabak Cheese Tarik', price: 10.00 },
                { label: 'Murtabak Sardin', price: 7.00 }
            ]
        },
        {
            id: 'putu-piring',
            zone: 1,
            side: 'left',
            name: 'Putu Piring',
            emoji: '🍡',
            category: 'Traditional Kuih',
            svg: 'assets/stall-kuih.svg',
            smoke: { x: '56%', y: '54%' },
            photo: wm('Putu_Piring_Melaka_1.jpg'),
            photoCaption: 'Putu Piring kukus berinti gula Melaka cair',
            desc: 'Soft steamed rice-flour cakes filled with molten gula Melaka, served warm on banana leaf squares with salted grated coconut.',
            unit: 'biji',
            defaultQty: 5,
            quickQtys: [3, 5, 8, 10],
            options: [
                { label: 'Gula Melaka Asli', price: 1.00 },
                { label: 'Pandan Gula Melaka', price: 1.20 },
                { label: 'Putu Piring Durian', price: 1.50 }
            ]
        },
        {
            id: 'cendol',
            zone: 1,
            side: 'right',
            name: 'Cendol',
            emoji: '🍧',
            category: 'Malaysian Dessert',
            svg: 'assets/stall-cendol.svg',
            photo: wm('Chendol_in_a_bowl.JPG'),
            photoCaption: 'Cendol santan segar & gula Melaka',
            desc: 'Freshly shaved ice drenched in creamy santan, fragrant dark palm sugar syrup, and pandan green rice-flour jelly droplets.',
            unit: 'mangkuk',
            defaultQty: 1,
            quickQtys: [1, 2, 3, 4],
            options: [
                { label: 'Cendol Biasa', price: 4.00 },
                { label: 'Cendol Pulut', price: 5.00 },
                { label: 'Cendol Kacang Merah', price: 5.00 },
                { label: 'Cendol Durian', price: 9.00 }
            ]
        },

        // ================= ZONE 2: FASHION, BATIK & LOCAL GOODS (8 Stalls) =================
        {
            id: 'batik-terengganu',
            zone: 2,
            side: 'left',
            name: 'Batik Terengganu',
            emoji: '👘',
            category: 'Malaysian Textile',
            svg: 'assets/stall-batik.svg',
            photo: wm('Malaysian_Batik.jpg'),
            photoCaption: 'Kain & pakaian Batik Malaysia bercorak flora',
            desc: 'Vibrant hand-drawn and block-printed Malaysian Batik crafted with breezy cotton and floral motifs.',
            unit: 'helai',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Kain Batik Sarung', price: 18.00 },
                { label: 'Kaftan Batik Kelawar', price: 20.00 },
                { label: 'Kemeja Batik Floral', price: 25.00 }
            ]
        },
        {
            id: 'tudung-bawal',
            zone: 2,
            side: 'right',
            name: 'Tudung Bawal',
            emoji: '🧣',
            category: 'Modest Fashion',
            svg: 'assets/stall-kuih.svg',
            photo: wm('Muslim_girl_in_a_white_tudung_-_20100718.jpg'),
            photoCaption: 'Pelbagai pilihan Tudung Bawal & Shawl',
            desc: 'Rows of pastel and jewel-toned scarves clipped neatly across pasar malam racks—easy to shape and breathable for Malaysian nights.',
            unit: 'helai',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Bawal Cotton Voile', price: 10.00 },
                { label: 'Shawl Chiffon Pleated', price: 12.00 },
                { label: 'Bawal Satin Silk', price: 15.00 },
                { label: 'Tudung Sarung Express', price: 10.00 }
            ]
        },
        {
            id: 'kain-pelikat',
            zone: 2,
            side: 'left',
            name: 'Kain Pelikat',
            emoji: '🧵',
            category: 'Traditional Wear',
            svg: 'assets/stall-batik.svg',
            photo: wm('Sarungan.jpg'),
            photoCaption: 'Kain Pelikat tenun petak klasik',
            desc: 'Soft woven checkered sarong loved in every Malaysian home for evening prayers, relaxing at home, or casual night-market strolls.',
            unit: 'helai',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Pelikat Petak Tradisi', price: 15.00 },
                { label: 'Gajah Duduk Klasik', price: 18.00 },
                { label: 'Mangga Gold Tenun', price: 20.00 }
            ]
        },
        {
            id: 'jersi-bola',
            zone: 2,
            side: 'right',
            name: 'Jersi Bola',
            emoji: '⚽',
            category: 'Sportswear',
            svg: 'assets/stall-bundle.svg',
            photo: wm('MalaysiaNational.jpg'),
            photoCaption: 'Jersi Harimau Malaya kuning hitam',
            desc: 'Lightweight microfibre football jerseys hung bright under stall lamps—show off your Harimau Malaya pride on match night.',
            unit: 'helai',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Harimau Malaya Home (Kuning)', price: 20.00 },
                { label: 'Harimau Malaya Away (Hitam)', price: 20.00 },
                { label: 'Jersi Retro 90-an', price: 22.00 }
            ]
        },
        {
            id: 'bundle-vintage',
            zone: 2,
            side: 'left',
            name: 'Bundle Vintage',
            emoji: '👕',
            category: 'Street Thrift',
            svg: 'assets/stall-bundle.svg',
            photo: wm('Clothing_racks_in_second_hand_shop,_Prague.jpg'),
            photoCaption: 'Rak pakaian Bundle Vintage & thrift',
            desc: 'Dig through tightly packed hangers of curated vintage graphic tees, 90s windbreakers, and rugged cargo pants at pasar malam bargains.',
            unit: 'helai',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Graphic Tee RM10', price: 10.00 },
                { label: 'Seluar Cargo Vintage', price: 15.00 },
                { label: 'Windbreaker 90s', price: 18.00 },
                { label: 'Denim Jacket Classic', price: 25.00 }
            ]
        },
        {
            id: 'capal-kulit',
            zone: 2,
            side: 'right',
            name: 'Capal Kulit',
            emoji: '👞',
            category: 'Traditional Footwear',
            svg: 'assets/stall-footwear.svg',
            photo: wm('Traditional_chappals_in_Bur_Dubai.jpg'),
            photoCaption: 'Capal kulit buatan tangan klasik',
            desc: 'Sturdy traditional leather capal sandals stitched for comfort—pairs effortlessly with Baju Melayu, kain pelikat, or everyday jeans.',
            unit: 'pasang',
            defaultQty: 1,
            quickQtys: [1, 2],
            options: [
                { label: 'Capal Hitam Klasik', price: 22.00 },
                { label: 'Capal Coklat Tradisi', price: 22.00 },
                { label: 'Capal Sulam Raya', price: 28.00 }
            ]
        },
        {
            id: 'songkok-baldu',
            zone: 2,
            side: 'left',
            name: 'Songkok Baldu',
            emoji: '🎩',
            category: 'Traditional Headwear',
            svg: 'assets/stall-batik.svg',
            photo: wm('Songkok_Recca.jpg'),
            photoCaption: 'Songkok baldu hitam tradisi',
            desc: 'Crisp black velvet songkok crafted neatly in assorted sizes, complete with breathable eyelets for Raya, weddings, and Friday prayers.',
            unit: 'unit',
            defaultQty: 1,
            quickQtys: [1, 2],
            options: [
                { label: 'Songkok Baldu Biasa', price: 15.00 },
                { label: 'Songkok Lipat Travel', price: 18.00 },
                { label: 'Songkok Tinggi Mahkota', price: 22.00 }
            ]
        },
        {
            id: 'selipar-jepun',
            zone: 2,
            side: 'right',
            name: 'Selipar Jepun',
            emoji: '🩴',
            category: 'Everyday Footwear',
            svg: 'assets/stall-footwear.svg',
            photo: wm('Havaianas.jpg'),
            photoCaption: 'Selipar getah pasar malam berwarna-warni',
            desc: 'Indestructible Malaysian rubber flip-flops stacked in rainbow towers—essential gear for rainy evenings and quick trips to the kedai.',
            unit: 'pasang',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Selipar Biru/Putih Klasik', price: 6.00 },
                { label: 'Selipar Warna Neon', price: 8.00 },
                { label: 'Selipar Tebal Anti-Licin', price: 10.00 }
            ]
        },

        // ================= ZONE 3: FRUITS, GAMES & HERITAGE (8 Stalls) =================
        {
            id: 'durian',
            zone: 3,
            side: 'left',
            name: 'Durian',
            emoji: '🌳',
            category: 'Tropical Fruit • Raja Buah',
            svg: 'assets/stall-durian.svg',
            photo: wm('Durian.jpg'),
            photoCaption: 'Isi Durian emas berkrim segar dikopek',
            desc: 'Freshly pried open on the spot with a heavy parang! Pick your favourite Malaysian durian cultivar packed fresh in takeaway containers.',
            unit: 'bekas',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Durian Kampung', price: 12.00 },
                { label: 'D24 Sultan', price: 18.00 },
                { label: 'Udang Merah', price: 20.00 },
                { label: 'Musang King Pahang', price: 25.00 }
            ]
        },
        {
            id: 'rambutan',
            zone: 3,
            side: 'right',
            name: 'Rambutan',
            emoji: '🍒',
            category: 'Tropical Fruit',
            svg: 'assets/stall-cendol.svg',
            photo: wm('Rambutan_fruit.jpg'),
            photoCaption: 'Rambutan merah manis berikat segar',
            desc: 'Juicy, hairy crimson bunches straight from local dusun orchards—sweet, crisp flesh that peels right off the seed.',
            unit: 'ikat',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Rambutan Anak Sekolah', price: 6.00 },
                { label: 'Rambutan Gading Kuning', price: 7.00 },
                { label: 'Rambutan Jarum Emas', price: 6.00 }
            ]
        },
        {
            id: 'tangkap-ikan',
            zone: 3,
            side: 'left',
            name: 'Tangkap Ikan',
            emoji: '🐠',
            category: 'Pasar Malam Game',
            svg: 'assets/stall-games.svg',
            neon: true,
            photo: wm('Goldfish_Scooping_金魚すくい_(169719613).jpeg'),
            photoCaption: 'Permainan Tangkap Ikan dengan tangguk kertas',
            desc: 'Classic childhood pasar malam challenge! Gently scoop darting colourful guppies and goldfish using fragile paper scoopers before they tear.',
            unit: 'tangguk',
            defaultQty: 2,
            quickQtys: [1, 2, 3, 5],
            options: [
                { label: 'Tangguk Kertas Biasa', price: 2.00 },
                { label: 'Tangguk Kertas Tebal', price: 3.00 },
                { label: 'Set 3 Tangguk + Bekas', price: 8.00 }
            ]
        },
        {
            id: 'tikam-gelang',
            zone: 3,
            side: 'right',
            name: 'Tikam Gelang',
            emoji: '🎯',
            category: 'Carnival Game',
            svg: 'assets/stall-games.svg',
            neon: true,
            photo: wm("Canada's_Wonderland_ring_toss.jpg"),
            photoCaption: 'Permainan baling gelang ke botol kaca',
            desc: 'Step up to the neon-lit booth, aim carefully, and toss plastic rings onto rows of glass bottles to win plush toys and nostalgic snacks!',
            unit: 'set',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: '5 Gelang Percubaan', price: 3.00 },
                { label: '10 Gelang Standard', price: 5.00 },
                { label: '25 Gelang Pro Pack', price: 10.00 }
            ]
        },
        {
            id: 'wau-bulan',
            zone: 3,
            side: 'left',
            name: 'Wau Bulan',
            emoji: '🪁',
            category: 'Malaysian Heritage',
            svg: 'assets/stall-malaysia-culture.svg',
            photo: wm('Wau_bulan_Pasir_Gudang.JPG'),
            photoCaption: 'Wau Bulan tradisional bercorak sobek',
            desc: 'Iconic Kelantan crescent-moon kites adorned with intricate hand-cut floral paper patterns and split bamboo frames.',
            unit: 'unit',
            defaultQty: 1,
            quickQtys: [1, 2],
            options: [
                { label: 'Wau Bulan Mini Hiasan', price: 10.00 },
                { label: 'Wau Kucing Kelantan', price: 16.00 },
                { label: 'Wau Bulan Standard Terbang', price: 18.00 }
            ]
        },
        {
            id: 'congkak',
            zone: 3,
            side: 'right',
            name: 'Congkak',
            emoji: '🪵',
            category: 'Traditional Game',
            svg: 'assets/stall-malaysia-culture.svg',
            photo: wm('Malaysia_traditional_game,_Congkak.jpg'),
            photoCaption: 'Papan Congkak tradisional bersama biji guli',
            desc: 'Timeless Malaysian mancala strategy game played with glittering glass guli marbles—bring family game night home.',
            unit: 'set',
            defaultQty: 1,
            quickQtys: [1, 2],
            options: [
                { label: 'Pek Guli Kaca (100 biji)', price: 4.00 },
                { label: 'Congkak Plastik + Guli', price: 12.00 },
                { label: 'Congkak Kayu Klasik', price: 28.00 }
            ]
        },
        {
            id: 'gasing-pangkah',
            zone: 3,
            side: 'left',
            name: 'Gasing Pangkah',
            emoji: '🌀',
            category: 'Heritage Toy',
            svg: 'assets/stall-malaysia-culture.svg',
            photo: wm('Gasing.jpg'),
            photoCaption: 'Gasing kayu tradisional Melayu',
            desc: 'Traditional Malaysian wooden spinning tops wound tight with cotton string—spin it smoothly on the ground or challenge a friend.',
            unit: 'unit',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Gasing Kayu + Tali', price: 8.00 },
                { label: 'Gasing Berpusing LED', price: 10.00 },
                { label: 'Gasing Tradisi Warisan', price: 15.00 }
            ]
        },
        {
            id: 'mainan-led',
            zone: 3,
            side: 'right',
            name: 'Mainan LED & Buih',
            emoji: '✨',
            category: 'Night Market Toys',
            svg: 'assets/stall-games.svg',
            neon: true,
            photo: wm('Bubble_Trumpet_By_Tangent_Toys.jpg'),
            photoCaption: 'Mainan buih sabun & berlampu pasar malam',
            desc: 'Flashing LED slingshot helicopters spinning high into the dark night sky, rainbow bubble blasters, and glowing party wands.',
            unit: 'unit',
            defaultQty: 1,
            quickQtys: [1, 2, 3],
            options: [
                { label: 'Helikopter Lastik LED', price: 5.00 },
                { label: 'Belon Kartun Foil', price: 8.00 },
                { label: 'Pedang Lampu Berkelip', price: 9.00 },
                { label: 'Pistol Buih Sabun', price: 10.00 }
            ]
        }
    ];

    // ==========================================
    // 1. RENDER BLINKING PIXEL-ART LAMPS & 26 PACKED STALLS
    // ==========================================
    const LAMP_BULBS = [
        { idx: 1, x: 15, y: 6, left: '9.4%', top: '31%' },
        { idx: 2, x: 37, y: 8, left: '21.7%', top: '39%' },
        { idx: 3, x: 63, y: 10, left: '36.1%', top: '46%' },
        { idx: 4, x: 89, y: 11, left: '50.6%', top: '50%' },
        { idx: 5, x: 115, y: 10, left: '65.0%', top: '46%' },
        { idx: 6, x: 141, y: 8, left: '79.4%', top: '39%' },
        { idx: 7, x: 163, y: 6, left: '91.7%', top: '31%' }
    ];

    function buildPasarLampMarkup() {
        const glows = LAMP_BULBS.map(
            (b) => `<span class="lamp-glow glow-${b.idx}" style="left: ${b.left}; top: ${b.top};"></span>`
        ).join('');

        const sockets = LAMP_BULBS.map(
            (b) => `<rect x="${b.x}" y="${b.y - 2}" width="4" height="1"/><rect x="${b.x - 1}" y="${b.y - 1}" width="6" height="1"/>`
        ).join('');

        const bulbs = LAMP_BULBS.map(
            (b) => `
                <g class="pixel-bulb bulb-${b.idx}">
                    <rect x="${b.x - 2}" y="${b.y}" width="8" height="6" fill="#f59e0b" fill-opacity="0.24"/>
                    <rect x="${b.x - 1}" y="${b.y}" width="6" height="5" fill="#facc15" fill-opacity="0.45"/>
                    <rect x="${b.x}" y="${b.y}" width="4" height="3" fill="#fde047"/>
                    <rect x="${b.x + 1}" y="${b.y + 3}" width="2" height="1" fill="#fde047"/>
                    <rect x="${b.x + 1}" y="${b.y + 1}" width="2" height="2" fill="#fef9c3"/>
                </g>`
        ).join('');

        return `
            <div class="fairy-glow-layer" aria-hidden="true">${glows}</div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 26" class="fairy-svg" shape-rendering="crispEdges" aria-hidden="true">
                <g fill="#0f172a">
                    <rect x="0" y="3" width="22" height="1"/>
                    <rect x="22" y="5" width="24" height="1"/>
                    <rect x="46" y="7" width="28" height="1"/>
                    <rect x="74" y="8" width="32" height="1"/>
                    <rect x="106" y="7" width="28" height="1"/>
                    <rect x="134" y="5" width="24" height="1"/>
                    <rect x="158" y="3" width="22" height="1"/>
                </g>
                <g fill="#1e293b">${sockets}</g>
                ${bulbs}
            </svg>
        `;
    }

    // Festive Bazaar Ramadhan Lights: Alternating Blinking Pixel Ketupat Lanterns & Golden Eid Stars!
    function buildRamadhanLampMarkup() {
        const glows = LAMP_BULBS.map((b) => {
            const isKetupat = b.idx % 2 === 0;
            const kindClass = isKetupat ? 'ketupat-glow' : 'star-glow';
            return `<span class="lamp-glow ${kindClass} glow-${b.idx}" style="left: ${b.left}; top: ${b.top};"></span>`;
        }).join('');

        const charms = LAMP_BULBS.map((b) => {
            const isKetupat = b.idx % 2 === 0;
            const cx = b.x + 1; // center x
            const cy = b.y;     // top y under cord

            if (isKetupat) {
                // Crisp Pixel Woven Ketupat Lantern (Diamond green/gold + hanging palm tails)
                return `
                    <rect x="${cx}" y="${cy - 2}" width="1" height="2" fill="#facc15"/>
                    <g class="pixel-bulb bulb-${b.idx}">
                        <!-- Soft stepped emerald-gold halo -->
                        <rect x="${cx - 4}" y="${cy}" width="9" height="9" fill="#22c55e" fill-opacity="0.22"/>
                        <!-- Dark pixel outline -->
                        <rect x="${cx - 1}" y="${cy}" width="3" height="1" fill="#07090e"/>
                        <rect x="${cx - 2}" y="${cy + 1}" width="5" height="1" fill="#07090e"/>
                        <rect x="${cx - 3}" y="${cy + 2}" width="7" height="3" fill="#07090e"/>
                        <rect x="${cx - 2}" y="${cy + 5}" width="5" height="1" fill="#07090e"/>
                        <rect x="${cx - 1}" y="${cy + 6}" width="3" height="1" fill="#07090e"/>
                        <!-- Woven Ketupat Emerald & Gold Fill -->
                        <rect x="${cx - 1}" y="${cy + 1}" width="3" height="1" fill="#22c55e"/>
                        <rect x="${cx - 2}" y="${cy + 2}" width="5" height="3" fill="#16a34a"/>
                        <rect x="${cx - 1}" y="${cy + 5}" width="3" height="1" fill="#15803d"/>
                        <!-- Glowing Diamond Lattice Center -->
                        <rect x="${cx - 1}" y="${cy + 2}" width="1" height="1" fill="#86efac"/>
                        <rect x="${cx + 1}" y="${cy + 2}" width="1" height="1" fill="#86efac"/>
                        <rect x="${cx}" y="${cy + 3}" width="1" height="1" fill="#fef9c3"/>
                        <rect x="${cx - 1}" y="${cy + 4}" width="1" height="1" fill="#facc15"/>
                        <rect x="${cx + 1}" y="${cy + 4}" width="1" height="1" fill="#facc15"/>
                        <!-- Hanging Ketupat Ribbons -->
                        <rect x="${cx - 1}" y="${cy + 7}" width="1" height="2" fill="#4ade80"/>
                        <rect x="${cx + 1}" y="${cy + 7}" width="1" height="2" fill="#22c55e"/>
                    </g>`;
            }

            // Crisp Pixel 8-Point Golden Eid Star Light
            return `
                <rect x="${cx}" y="${cy - 2}" width="1" height="2" fill="#94a3b8"/>
                <g class="pixel-bulb bulb-${b.idx}">
                    <!-- Stepped star glow halo -->
                    <rect x="${cx - 3}" y="${cy}" width="7" height="7" fill="#facc15" fill-opacity="0.26"/>
                    <!-- Crisp Pixel Star Points -->
                    <rect x="${cx}" y="${cy}" width="1" height="7" fill="#fde047"/>
                    <rect x="${cx - 3}" y="${cy + 3}" width="7" height="1" fill="#fde047"/>
                    <rect x="${cx - 2}" y="${cy + 1}" width="5" height="1" fill="#facc15"/>
                    <rect x="${cx - 2}" y="${cy + 5}" width="5" height="1" fill="#facc15"/>
                    <rect x="${cx - 1}" y="${cy + 2}" width="3" height="3" fill="#fde047"/>
                    <rect x="${cx}" y="${cy + 3}" width="1" height="1" fill="#ffffff"/>
                </g>`;
        }).join('');

        return `
            <div class="fairy-glow-layer" aria-hidden="true">${glows}</div>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 28" class="fairy-svg" shape-rendering="crispEdges" aria-hidden="true">
                <g fill="#064e3b">
                    <rect x="0" y="3" width="22" height="1"/>
                    <rect x="22" y="5" width="24" height="1"/>
                    <rect x="46" y="7" width="28" height="1"/>
                    <rect x="74" y="8" width="32" height="1"/>
                    <rect x="106" y="7" width="28" height="1"/>
                    <rect x="134" y="5" width="24" height="1"/>
                    <rect x="158" y="3" width="22" height="1"/>
                </g>
                <!-- Tiny Twinkling Mini Pixel Stars Along Wire -->
                <g fill="#fef9c3" fill-opacity="0.8">
                    <rect x="28" y="6" width="1" height="1"/>
                    <rect x="52" y="8" width="1" height="1"/>
                    <rect x="78" y="9" width="1" height="1"/>
                    <rect x="103" y="8" width="1" height="1"/>
                    <rect x="129" y="6" width="1" height="1"/>
                    <rect x="152" y="5" width="1" height="1"/>
                </g>
                ${charms}
            </svg>
        `;
    }

    function renderOverheadLights() {
        const markup = currentMarket === 'ramadhan'
            ? buildRamadhanLampMarkup()
            : buildPasarLampMarkup();

        if (heroFairyWrap) {
            heroFairyWrap.innerHTML = markup;
        }
        document.querySelectorAll('.fairy-light-row').forEach((row) => {
            row.innerHTML = markup;
        });
    }

    renderOverheadLights();

    // Populate active market's 26 single-item stalls into their packed street columns
    const stallElements = new Map();

    function renderMarketStalls() {
        stallElements.clear();
        document.querySelectorAll('[data-zone-col]').forEach((col) => {
            col.innerHTML = '';
        });

        const activeStalls = getActiveStalls();
        activeStalls.forEach((stall) => {
            const col = document.querySelector(`[data-zone-col="${stall.zone}-${stall.side}"]`);
            if (!col) return;

            const article = document.createElement('article');
            article.className = `stall-unit stall-${stall.side}`;
            article.dataset.stallId = stall.id;
            article.setAttribute('role', 'button');
            article.setAttribute('tabindex', '0');

            const smokeHtml = stall.smoke
                ? `<div class="smoke-emitter" data-smoke-x="${stall.smoke.x}" data-smoke-y="${stall.smoke.y}"></div>`
                : '';

            article.innerHTML = `
                ${smokeHtml}
                <div class="stall-glow${stall.neon ? ' neon-glow' : ''}"></div>
                <img src="${stall.svg}" alt="${stall.name} Stall" class="stall-img">
                <div class="stall-badge">
                    <span class="stall-name"></span>
                    <span class="stall-tag"></span>
                </div>
            `;

            article.addEventListener('click', () => openStallModal(stall));
            article.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openStallModal(stall);
                }
            });

            col.appendChild(article);
            stallElements.set(stall.id, article);
        });

        // Rebind smoke emitter positions for the newly rendered stalls
        smokeEmitters = Array.from(document.querySelectorAll('.smoke-emitter'));
        smokeEmitters.forEach((emitter) => {
            emitter.style.left = emitter.getAttribute('data-smoke-x') || '50%';
            emitter.style.top = emitter.getAttribute('data-smoke-y') || '50%';
        });

        refreshStallBadges();
    }

    function refreshStallBadges() {
        const ui = getUI();
        getActiveStalls().forEach((stall) => {
            const article = stallElements.get(stall.id);
            if (!article) return;
            const loc = getLocalizedStall(stall);
            const minPrice = Math.min(...stall.options.map((o) => o.price));
            const priceLabel = stall.options.length > 1
                ? `${ui.fromPrefix} ${formatRM(minPrice)}`
                : formatRM(minPrice);
            article.querySelector('.stall-name').textContent = `${stall.emoji} ${loc.name}`;
            article.querySelector('.stall-tag').textContent = priceLabel;
            article.setAttribute('aria-label', `${loc.name} — ${priceLabel}`);
        });
    }

    // ==========================================
    // 2. WALLET (STRICT RM50 PER MARKET) & RECEIPT CART STATE
    // ==========================================
    const INITIAL_BUDGET = 50;
    const marketState = {
        pasar: { walletRM: INITIAL_BUDGET, bagItems: [] },
        ramadhan: { walletRM: INITIAL_BUDGET, bagItems: [] }
    };
    let walletRM = marketState[currentMarket].walletRM;
    let bagItems = marketState[currentMarket].bagItems;
    const receiptNo = `PM-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    function syncActiveMarketStateRef() {
        walletRM = marketState[currentMarket].walletRM;
        bagItems = marketState[currentMarket].bagItems;
    }

    function saveActiveWallet(newVal) {
        walletRM = roundMoney(newVal);
        marketState[currentMarket].walletRM = walletRM;
    }

    let toastTimer = null;
    let playerChatHideTimer = null;
    function showPlayerToast(message) {
        if (!playerToast) return;
        if (playerChat) {
            playerChat.classList.remove('visible');
        }
        playerToast.textContent = message;
        playerToast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            playerToast.classList.remove('show');
        }, 2300);
    }

    function updateWalletUI() {
        walletAmountEl.textContent = formatRM(walletRM);
        const totalQty = bagItems.reduce((sum, item) => sum + item.qty, 0);
        bagCountEl.textContent = totalQty;
        updatePriceComparison();
    }

    // ==========================================
    // 2B. 2016 VS 2026 PRICE COMPARISON ENGINE (10%-30% CHEAPER IN 2016)
    // ==========================================
    // Realistic category-based 10-year price reduction rates (between 12% and 30%)
    const DISCOUNT_2016_BY_STALL = {
        'satay-kajang': 0.28,
        'air-balang': 0.25,
        'apam-balik': 0.25,
        'burger-ramly': 0.28,
        'keropok-lekor': 0.24,
        'ayam-percik': 0.27,
        'char-kuey-teow': 0.26,
        'murtabak': 0.25,
        'putu-piring': 0.22,
        'cendol': 0.25,
        'batik-terengganu': 0.18,
        'tudung-bawal': 0.16,
        'kain-pelikat': 0.18,
        'jersi-bola': 0.15,
        'bundle-vintage': 0.20,
        'capal-kulit': 0.18,
        'songkok-baldu': 0.16,
        'selipar-jepun': 0.14,
        'durian': 0.30,
        'rambutan': 0.22,
        'tangkap-ikan': 0.20,
        'tikam-gelang': 0.18,
        'wau-bulan': 0.15,
        'congkak': 0.16,
        'gasing-pangkah': 0.14,
        'mainan-led': 0.15
    };

    // Sample RM50 Pasar Malam basket shown if user hasn't purchased anything yet
    const SAMPLE_RM50_BASKET = [
        { stallId: 'satay-kajang', optionIndex: 0, stallName: 'Satay Kajang', flavor: 'Satay Ayam', unit: 'cucuk', unitPrice: 1.50, qty: 10 },
        { stallId: 'apam-balik', optionIndex: 1, stallName: 'Apam Balik', flavor: 'Apam Balik Cheese', unit: 'keping', unitPrice: 7.00, qty: 1 },
        { stallId: 'air-balang', optionIndex: 1, stallName: 'Air Balang', flavor: 'Air Jagung Klebang', unit: 'ikat tepi', unitPrice: 4.00, qty: 2 },
        { stallId: 'burger-ramly', optionIndex: 1, stallName: 'Burger Ramly', flavor: 'Daging Special (Telur)', unit: 'biji', unitPrice: 7.00, qty: 1 },
        { stallId: 'keropok-lekor', optionIndex: 0, stallName: 'Keropok Lekor', flavor: 'Lekor Goreng Crispy', unit: 'pek', unitPrice: 5.00, qty: 1 },
        { stallId: 'cendol', optionIndex: 1, stallName: 'Cendol', flavor: 'Cendol Pulut', unit: 'mangkuk', unitPrice: 5.00, qty: 1 }
    ];

    function updatePriceComparison() {
        if (!comparisonTableBody) return;

        const ui = getUI();
        const isPersonal = bagItems.length > 0;
        const sampleBasket = currentMarket === 'ramadhan' && RAMADHAN
            ? RAMADHAN.sampleBasket
            : SAMPLE_RM50_BASKET;
        const discounts = currentMarket === 'ramadhan' && RAMADHAN
            ? RAMADHAN.discounts2016
            : DISCOUNT_2016_BY_STALL;
        const activeItems = isPersonal ? bagItems : sampleBasket;

        let nowTotal = 0;
        let pastTotal = 0;

        const rowsHtml = activeItems
            .map((rawItem) => {
                const item = getLocalizedItem(rawItem);
                const discountRate = discounts[item.stallId] ?? 0.22;
                const itemNowTotal = roundMoney(item.unitPrice * item.qty);
                const itemPastTotal = roundMoney(itemNowTotal * (1 - discountRate));
                const saved = roundMoney(itemNowTotal - itemPastTotal);
                const pct = Math.round(discountRate * 100);

                nowTotal = roundMoney(nowTotal + itemNowTotal);
                pastTotal = roundMoney(pastTotal + itemPastTotal);

                return `
                    <tr>
                        <td>
                            <span class="breakdown-item-title">${item.stallName}</span>
                            <span class="breakdown-item-sub">${item.flavor} (${formatRM(item.unitPrice, true)}/${item.unit})</span>
                        </td>
                        <td>${item.qty} ${item.unit}</td>
                        <td>RM${formatPriceNumber(itemPastTotal)}</td>
                        <td><strong>RM${formatPriceNumber(itemNowTotal)}</strong></td>
                        <td><span class="diff-pill">-${pct}% (RM${formatPriceNumber(saved)})</span></td>
                    </tr>`;
            })
            .join('');

        const totalSaved = roundMoney(nowTotal - pastTotal);
        const avgPct = nowTotal > 0 ? Math.round((totalSaved / nowTotal) * 100) : 0;
        const pastBalance = roundMoney(Math.max(0, INITIAL_BUDGET - pastTotal));
        const nowBalance = roundMoney(Math.max(0, INITIAL_BUDGET - nowTotal));

        const pastBarPct = Math.min(100, (pastTotal / INITIAL_BUDGET) * 100);
        const nowBarPct = Math.min(100, (nowTotal / INITIAL_BUDGET) * 100);

        comparisonModeBadge.classList.toggle('is-personal', isPersonal);
        comparisonModeBadge.textContent = isPersonal
            ? ui.compBadgePersonal(activeItems.length)
            : ui.compBadgeSample;

        comparePastTotal.textContent = `RM${formatPriceNumber(pastTotal)}`;
        compareNowTotal.textContent = `RM${formatPriceNumber(nowTotal)}`;
        comparePastNote.textContent = ui.compPastSub(avgPct);
        comparePastBar.style.width = `${pastBarPct.toFixed(1)}%`;
        compareNowBar.style.width = `${nowBarPct.toFixed(1)}%`;
        comparePastBalance.textContent = `${ui.compBalancePrefix} RM${formatPriceNumber(pastBalance)}`;
        compareNowBalance.textContent = `${ui.compBalancePrefix} RM${formatPriceNumber(nowBalance)}`;

        const extraAirBalang = Math.floor(totalSaved / 3);
        savingsBanner.innerHTML = ui.compSavings(`RM${formatPriceNumber(totalSaved)}`, avgPct, extraAirBalang);

        breakdownHint.textContent = isPersonal ? ui.compHintPersonal : ui.compHintSample;

        comparisonTableBody.innerHTML = rowsHtml;
    }

    if (openReceiptFromCompare) {
        openReceiptFromCompare.addEventListener('click', openReceiptModal);
    }

    updateWalletUI();

    // ==========================================
    // 3. SCROLL-DRIVEN CHARACTER (FACE DOWN / FACE UP)
    // ==========================================
    let lastScrollY = window.scrollY;
    let walkStopTimer = null;

    function handleScroll() {
        const currentScrollY = window.scrollY;
        const deltaY = currentScrollY - lastScrollY;
        const worldRect = marketWorld.getBoundingClientRect();
        const viewportH = window.innerHeight;

        const inMarket = worldRect.top <= viewportH * 0.45 && worldRect.bottom >= viewportH * 0.35;
        marketHud.classList.toggle('visible', inMarket);

        if (Math.abs(deltaY) > 1) {
            playerCharacter.classList.add('is-walking');

            if (deltaY > 0) {
                // Scrolling down -> character faces DOWN (front view)
                playerCharacter.classList.add('facing-down');
                playerCharacter.classList.remove('facing-up');
            } else {
                // Scrolling up -> character faces UP (back view)
                playerCharacter.classList.add('facing-up');
                playerCharacter.classList.remove('facing-down');
            }

            // Subtle weave along the narrow crowded lane
            const progress = Math.max(0, currentScrollY - marketWorld.offsetTop);
            const weaveX = Math.sin(progress * 0.011) * 18;
            const verticalNudge = Math.cos(progress * 0.008) * 8;
            playerCharacter.style.transform = `translate(calc(-50% + ${weaveX.toFixed(1)}px), calc(-50% + ${verticalNudge.toFixed(1)}px))`;

            clearTimeout(walkStopTimer);
            walkStopTimer = setTimeout(() => {
                playerCharacter.classList.remove('is-walking');
            }, 160);
        }

        sections.forEach((sec, idx) => {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= viewportH * 0.5 && rect.bottom >= viewportH * 0.5) {
                updateZoneText(idx + 1);
            }
        });

        lastScrollY = currentScrollY;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // ==========================================
    // 4. LIVE SMOKE ANIMATION FROM GRILL & WOK STALLS
    // ==========================================
    function spawnSmokePuffs() {
        smokeEmitters.forEach((emitter) => {
            const rect = emitter.getBoundingClientRect();
            if (rect.top < window.innerHeight + 200 && rect.bottom > -200) {
                const puff = document.createElement('div');
                puff.className = 'smoke-puff';
                const driftX = (Math.random() * 34 - 17).toFixed(1);
                puff.style.setProperty('--drift-x', `${driftX}px`);
                puff.style.left = `${(Math.random() * 14 - 7).toFixed(1)}px`;
                puff.style.top = `${(Math.random() * 10 - 5).toFixed(1)}px`;
                emitter.appendChild(puff);

                setTimeout(() => puff.remove(), 2800);
            }
        });
    }

    setInterval(spawnSmokePuffs, 520);

    // ==========================================
    // 5. DENSE CROWDED PASAR MALAM SHOPPERS (56 NPCs)
    // ==========================================
    const npcSprites = [
        'assets/npc-1.svg',
        'assets/npc-2.svg',
        'assets/npc-3.svg',
        'assets/npc-4.svg',
        'assets/npc-5.svg',
        'assets/npc-6.svg'
    ];

    function getNpcPhrases() {
        if (currentMarket === 'ramadhan' && RAMADHAN?.npcPhrases) {
            return RAMADHAN.npcPhrases[currentLang] || RAMADHAN.npcPhrases.original;
        }
        return I18N.npcPhrases[currentLang] || I18N.npcPhrases.original;
    }

    const npcCount = 56;
    const npcs = [];

    // Centered pixel offset from walkway centerline so crowd stays tightly packed on big projectors too
    function randomCorridorOffsetPx() {
        const isNarrow = window.innerWidth < 900;
        const maxOffset = isNarrow ? 70 : 122;
        const r = Math.random();
        // Mix of stall-front browsers (near edges of walkway) and busy middle-lane walkers
        if (r < 0.35) {
            return -(maxOffset * 0.55 + Math.random() * maxOffset * 0.45);
        }
        if (r < 0.70) {
            return maxOffset * 0.55 + Math.random() * maxOffset * 0.45;
        }
        return (Math.random() * 2 - 1) * (maxOffset * 0.65);
    }

    for (let i = 0; i < npcCount; i++) {
        const el = document.createElement('div');
        el.className = 'npc-walker is-moving';

        const phrases = getNpcPhrases();
        const chat = document.createElement('div');
        chat.className = 'npc-chat';
        chat.textContent = phrases[i % phrases.length];

        const img = document.createElement('img');
        img.className = 'npc-sprite';
        img.src = npcSprites[i % npcSprites.length];
        img.alt = '';

        el.appendChild(chat);
        el.appendChild(img);
        crowdLayer.appendChild(el);

        const startX = randomCorridorOffsetPx();
        const startY = 2 + (i / npcCount) * 95;

        el.style.left = `calc(50% + ${startX.toFixed(1)}px)`;
        el.style.top = `${startY.toFixed(2)}%`;

        npcs.push({
            el,
            chat,
            x: startX,
            y: startY,
            targetX: randomCorridorOffsetPx(),
            targetY: Math.max(2, Math.min(97, startY + (Math.random() * 12 - 6))),
            speedX: 0.35 + Math.random() * 0.45,
            speedY: 0.008 + Math.random() * 0.012,
            pauseTicks: Math.floor(Math.random() * 60)
        });
    }

    function updateCrowd() {
        const phrases = getNpcPhrases();
        npcs.forEach((npc) => {
            if (npc.pauseTicks > 0) {
                npc.pauseTicks--;
                if (npc.pauseTicks === 0) {
                    npc.el.classList.add('is-moving');
                    npc.chat.classList.remove('visible');
                }
                return;
            }

            const dx = npc.targetX - npc.x;
            const dy = npc.targetY - npc.y;
            const reachedX = Math.abs(dx) < 3;
            const reachedY = Math.abs(dy) < 0.35;

            if (reachedX && reachedY) {
                npc.el.classList.remove('is-moving');
                npc.pauseTicks = 40 + Math.floor(Math.random() * 100);

                if (Math.random() < 0.28) {
                    npc.chat.textContent = phrases[Math.floor(Math.random() * phrases.length)];
                    npc.chat.classList.add('visible');
                }

                npc.targetX = randomCorridorOffsetPx();
                npc.targetY = Math.max(2, Math.min(97, npc.y + (Math.random() * 14 - 7)));
            } else {
                if (!reachedX) {
                    npc.x += Math.sign(dx) * Math.min(Math.abs(dx), npc.speedX);
                }
                if (!reachedY) {
                    npc.y += Math.sign(dy) * Math.min(Math.abs(dy), npc.speedY);
                }
                npc.el.style.left = `calc(50% + ${npc.x.toFixed(1)}px)`;
                npc.el.style.top = `${npc.y.toFixed(2)}%`;
            }
        });

        requestAnimationFrame(updateCrowd);
    }

    requestAnimationFrame(updateCrowd);

    // ==========================================
    // 6. STALL MODAL (BIGGER MULTI-PHOTO CAROUSEL + DIMMED FULL-SCREEN BACKDROP + FLAVOR + QTY)
    // ==========================================
    const wmBig = (file) =>
        `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=960`;

    // Additional verified real-life related Wikimedia Commons photos per stall (3-photo carousel!)
    const STALL_GALLERY_EXTRAS = {
        // Pasar Malam (26)
        'satay-kajang': ['CHICKEN_SATAY.jpg', 'Sate_Ponorogo.jpg'],
        'air-balang': ['Cendol_in_Penang.jpg', 'Sweet_Cendol.jpg'],
        'apam-balik': ['Giant_Apam_Balik.jpg', 'MartabakManis.JPG'],
        'burger-ramly': ['Roti_John_-_served.jpg', 'Murtabak_Raja_Kelantan.jpg'],
        'keropok-lekor': ['Keropok_Lekor.jpg', 'Keropok_Lekor_Perhentians.jpg'],
        'ayam-percik': ['Ayam_Bakar_Percik.jpg', 'Nasi_putih_dengan_ayam_percik_dan_sambal.jpg'],
        'char-kuey-teow': ['Char_kway_teow.jpg', 'Char_Kway_Teow,_Georgetown,_Penang,_Malaysia.JPG'],
        'murtabak': ['Martabak_manis.JPG', 'Roti_John_-_served.jpg'],
        'putu-piring': ['Tepung_Pelita.jpg', 'Kuih_lapis.png'],
        'cendol': ['Cendol.jpg', 'Cendol_in_Penang.jpg'],
        'batik-terengganu': ['Batik_Terengganu_Kaftan_01.jpg', 'Baju_kurung_Melayu.JPG'],
        'tudung-bawal': ['Baju_kurung_Melayu.JPG', 'Malaysian_Batik.jpg'],
        'kain-pelikat': ['Baju_Melayu.jpg', 'Malay_songket_pattern_-_Delatar.svg'],
        'jersi-bola': ['Kit_shorts_mysyellow.png', 'Kit_body_MAS12h.png'],
        'bundle-vintage': ['Second_hand_clothes_stable_at_the_flea_market_Waterlooplein;_free_photo_14-10-2021.jpg', 'Malaysian_Batik.jpg'],
        'capal-kulit': ['Egyptian_-_Pair_of_Leather_Sandals_-_Walters_73110.jpg', 'Baju_Melayu.jpg'],
        'songkok-baldu': ['Semporna_Sabah_Malay-Boy-with-Songkok-01.jpg', 'Songkok_Guru.jpg'],
        'selipar-jepun': ['Flip-flops_(worn).jpg', 'Traditional_chappals_in_Bur_Dubai.jpg'],
        'durian': ['Durian_tree_in_malaysia.jpg', 'Durian_Farm.jpg'],
        'rambutan': ['Ripe_rambutan_fruit_(Buche).jpg', 'Durian.jpg'],
        'tangkap-ikan': ["Canada's_Wonderland_ring_toss.jpg", 'Bubble_Trumpet_By_Tangent_Toys.jpg'],
        'tikam-gelang': ['Ring_Toss_Game_Sonoma_2026.jpg', 'Goldfish_Scooping_金魚すくい_(169719613).jpeg'],
        'wau-bulan': ['Finished_wau_and_wau_frame.JPG', 'Wau-maker_cutting_details_into_a_wau.JPG'],
        'congkak': ['Congkak.jpg', "Congkak_board_at_D'Lagoon_chalet_in_Perhentian_Islands.jpg"],
        'gasing-pangkah': ['Gasing_Melayu,_Riau.jpg', 'Malaysia_traditional_game,_Congkak.jpg'],
        'mainan-led': ['Pustefix_Bear_03.jpg', 'Sparkler.JPG'],

        // Bazaar Ramadhan (26)
        'bz-murtabak': ['Martabak_manis.JPG', 'Roti_John_-_served.jpg'],
        'bz-air-katira': ['Cendol_in_Penang.jpg', 'Sweet_Cendol.jpg'],
        'bz-roti-john': ['RamlyBeefBurger.jpg', 'Murtabak_Raja_Kelantan.jpg'],
        'bz-ayam-percik': ['Ayam_Bakar_Percik.jpg', 'Nasi_putih_dengan_ayam_percik_dan_sambal.jpg'],
        'bz-tepung-pelita': ['Kuih_lapis.png', 'Putu_Piring_Melaka_1.jpg'],
        'bz-nasi-kerabu': ['Ayam_Bakar_Percik.jpg', 'Nasi_putih_dengan_ayam_percik_dan_sambal.jpg'],
        'bz-bubur-lambuk': ['Ketupat_Nasi.jpg', 'Dates.JPG'],
        'bz-popia': ['Kuih_lapis.png', 'Tepung_Pelita.jpg'],
        'bz-kuih-lapis': ['Tepung_Pelita.jpg', 'Putu_Piring_Melaka_1.jpg'],
        'bz-kurma': ['Ketupat_Raya_6.jpg', 'Buburlambuk.jpg'],
        'bz-baju-melayu': ['Songkok_Recca.jpg', 'Malay_songket_pattern_-_Delatar.svg'],
        'bz-baju-kurung': ['Muslim_girl_in_a_white_tudung_-_20100718.jpg', 'Malaysian_Batik.jpg'],
        'bz-sampin': ['Baju_Melayu.jpg', 'Sarungan.jpg'],
        'bz-tudung-raya': ['Baju_kurung_Melayu.JPG', 'Malaysian_Batik.jpg'],
        'bz-songkok-butang': ['Semporna_Sabah_Malay-Boy-with-Songkok-01.jpg', 'Baju_Melayu.jpg'],
        'bz-capal-raya': ['Egyptian_-_Pair_of_Leather_Sandals_-_Walters_73110.jpg', 'Baju_Melayu.jpg'],
        'bz-sampul-raya': ['Ketupat_Nasi.jpg', 'Malay_songket_pattern_-_Delatar.svg'],
        'bz-pelita': ['Sparkler.JPG', 'Piece_of_Lemang.jpg'],
        'bz-mercun': ['Sparkler.JPG', 'Bakar_lemang.jpg'],
        'bz-bunga-api': ['Firecracker_String.jpg', 'Bakar_lemang.jpg'],
        'bz-lemang': ['Lemang.jpg', 'Bakar_lemang.jpg'],
        'bz-rendang': ['Rendang.JPG', 'Memasak_Rendang.jpg'],
        'bz-ketupat': ['Ketupat_Raya_6.jpg', 'Rendang_Tok_&_Ketupat_Palas.jpg'],
        'bz-tart-nenas': ['Kuih_lapis.png', 'Dodol.jpg'],
        'bz-biskut-raya': ['Dodol.jpg', 'Kuih_lapis.png'],
        'bz-dodol': ['Dodol_Side_View.jpg', 'Pembuatan_Dodol_Betawi.jpg']
    };

    function getStallPhotos(stall) {
        const primary = stall.photo.replace('?width=640', '?width=960');
        const extras = (STALL_GALLERY_EXTRAS[stall.id] || []).map(wmBig);
        return [primary, ...extras];
    }

    let carouselTimer = null;
    let activeCarouselKeyHandler = null;

    function stopCarousel() {
        if (carouselTimer) {
            clearInterval(carouselTimer);
            carouselTimer = null;
        }
        if (activeCarouselKeyHandler) {
            document.removeEventListener('keydown', activeCarouselKeyHandler);
            activeCarouselKeyHandler = null;
        }
    }

    function openModal(htmlContent, { isReceipt = false, isStall = false, bgPhotoUrl = '' } = {}) {
        stopCarousel();
        modalCard.classList.toggle('receipt-mode', isReceipt);
        modalCard.classList.toggle('stall-modal-mode', isStall);

        if (modalBgPhoto) {
            if (bgPhotoUrl) {
                modalBgPhoto.style.backgroundImage = `url("${bgPhotoUrl}")`;
                modalBackdrop.classList.add('has-bg-photo');
            } else {
                modalBgPhoto.style.backgroundImage = '';
                modalBackdrop.classList.remove('has-bg-photo');
            }
        }

        modalBody.innerHTML = htmlContent;
        modalBackdrop.hidden = false;
    }

    function closeModal() {
        stopCarousel();
        modalBackdrop.hidden = true;
        modalCard.classList.remove('receipt-mode', 'stall-modal-mode');
        modalBackdrop.classList.remove('has-bg-photo');
        if (modalBgPhoto) {
            modalBgPhoto.style.backgroundImage = '';
        }
    }

    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop || e.target === modalBgPhoto) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modalBackdrop.hidden) closeModal();
    });

    function openStallModal(stall) {
        const ui = getUI();
        const loc = getLocalizedStall(stall);
        const photos = getStallPhotos(stall);
        let slideIndex = 0;
        let selectedOptionIndex = 0;
        let qty = stall.defaultQty || 1;

        const slidesHtml = photos
            .map(
                (src, idx) => `
                <div class="carousel-slide${idx === 0 ? ' active' : ''}" data-slide-idx="${idx}">
                    <img
                        src="${src}"
                        alt="${loc.name} (${idx + 1}/${photos.length})"
                        class="modal-photo"
                        referrerpolicy="no-referrer"
                        loading="${idx === 0 ? 'eager' : 'lazy'}"
                    >
                </div>`
            )
            .join('');

        const dotsHtml = photos
            .map(
                (_, idx) => `
                <button type="button" class="carousel-dot${idx === 0 ? ' active' : ''}" data-dot-idx="${idx}" aria-label="Photo ${idx + 1}"></button>`
            )
            .join('');

        const optionsHtml = loc.options
            .map(
                (opt, idx) => `
                <button type="button" class="option-btn${idx === 0 ? ' selected' : ''}" data-opt-idx="${idx}">
                    <span class="option-label">${opt.label}</span>
                    <span class="option-price">${formatRM(opt.price, true)} / ${loc.unit}</span>
                </button>`
            )
            .join('');

        const quickChipsHtml = (stall.quickQtys || [1, 2, 3, 5])
            .map(
                (q) => `
                <button type="button" class="qty-chip${q === qty ? ' active' : ''}" data-quick-qty="${q}">
                    ${q} ${loc.unit}
                </button>`
            )
            .join('');

        openModal(
            `
            <div class="modal-photo-wrap" id="modal-carousel">
                <div class="carousel-track">${slidesHtml}</div>
                <span class="carousel-counter" id="carousel-counter">1 / ${photos.length}</span>
                <button type="button" class="carousel-nav carousel-prev" id="carousel-prev" aria-label="Previous photo">◀</button>
                <button type="button" class="carousel-nav carousel-next" id="carousel-next" aria-label="Next photo">▶</button>
                <div class="carousel-dots" id="carousel-dots">${dotsHtml}</div>
                <span class="modal-photo-caption">📷 ${loc.photoCaption}</span>
            </div>
            <span class="modal-category">${loc.category}</span>
            <h2 class="modal-title">${stall.emoji} ${loc.name}</h2>
            <p class="modal-desc">${loc.desc}</p>

            <div class="modal-section-label">
                <span>${ui.chooseFlavor}</span>
                <span id="modal-unit-hint">${ui.pricePerUnit(loc.unit)}</span>
            </div>
            <div class="option-grid" id="option-grid">${optionsHtml}</div>

            <div class="modal-section-label">
                <span>${ui.qtyLabel(loc.unit)}</span>
            </div>
            <div class="qty-row">
                <div class="qty-stepper">
                    <button type="button" class="qty-btn" id="qty-minus" aria-label="Decrease quantity">−</button>
                    <span class="qty-value" id="qty-value">${qty} ${loc.unit}</span>
                    <button type="button" class="qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
                </div>
                <div class="qty-subtotal">
                    <span id="qty-calc-line"></span>
                    <strong id="qty-total-price"></strong>
                </div>
            </div>
            <div class="qty-quick-chips" id="qty-quick-chips">${quickChipsHtml}</div>

            <div class="wallet-preview">
                <span>${ui.walletNow} <strong>${formatRM(walletRM, true)}</strong></span>
                <span id="wallet-after-label"></span>
            </div>

            <button type="button" class="modal-buy-btn" id="buy-item-btn"></button>
        `,
            { isStall: true, bgPhotoUrl: photos[0] }
        );

        // Fallback gracefully to pixel-art stall graphic if offline or any photo fails
        modalBody.querySelectorAll('.modal-photo').forEach((imgEl) => {
            imgEl.addEventListener('error', () => {
                imgEl.src = stall.svg;
                imgEl.classList.add('is-fallback');
            });
        });

        // Wire up multi-photo carousel controls & smooth auto-rotation
        const carouselEl = document.getElementById('modal-carousel');
        const slides = modalBody.querySelectorAll('.carousel-slide');
        const dots = modalBody.querySelectorAll('.carousel-dot');
        const counterEl = document.getElementById('carousel-counter');
        const prevBtn = document.getElementById('carousel-prev');
        const nextBtn = document.getElementById('carousel-next');

        function goToSlide(nextIdx) {
            slideIndex = (nextIdx + photos.length) % photos.length;
            slides.forEach((s, i) => s.classList.toggle('active', i === slideIndex));
            dots.forEach((d, i) => d.classList.toggle('active', i === slideIndex));
            if (counterEl) counterEl.textContent = `${slideIndex + 1} / ${photos.length}`;
        }

        function resetCarouselTimer() {
            if (carouselTimer) clearInterval(carouselTimer);
            carouselTimer = setInterval(() => goToSlide(slideIndex + 1), 3500);
        }

        prevBtn.addEventListener('click', () => {
            goToSlide(slideIndex - 1);
            resetCarouselTimer();
        });

        nextBtn.addEventListener('click', () => {
            goToSlide(slideIndex + 1);
            resetCarouselTimer();
        });

        dots.forEach((dot) => {
            dot.addEventListener('click', () => {
                goToSlide(Number(dot.dataset.dotIdx));
                resetCarouselTimer();
            });
        });

        carouselEl.addEventListener('mouseenter', () => {
            if (carouselTimer) {
                clearInterval(carouselTimer);
                carouselTimer = null;
            }
        });
        carouselEl.addEventListener('mouseleave', resetCarouselTimer);

        activeCarouselKeyHandler = (e) => {
            if (modalBackdrop.hidden) return;
            if (e.key === 'ArrowLeft') {
                goToSlide(slideIndex - 1);
                resetCarouselTimer();
            } else if (e.key === 'ArrowRight') {
                goToSlide(slideIndex + 1);
                resetCarouselTimer();
            }
        };
        document.addEventListener('keydown', activeCarouselKeyHandler);
        resetCarouselTimer();

        const optionBtns = modalBody.querySelectorAll('.option-btn');
        const quickChips = modalBody.querySelectorAll('.qty-chip');
        const qtyMinus = document.getElementById('qty-minus');
        const qtyPlus = document.getElementById('qty-plus');
        const qtyValueEl = document.getElementById('qty-value');
        const qtyCalcLine = document.getElementById('qty-calc-line');
        const qtyTotalPrice = document.getElementById('qty-total-price');
        const walletAfterLabel = document.getElementById('wallet-after-label');
        const buyBtn = document.getElementById('buy-item-btn');

        function syncOrderUI() {
            const opt = loc.options[selectedOptionIndex];
            const total = roundMoney(opt.price * qty);
            const remaining = roundMoney(walletRM - total);
            const canAfford = remaining >= 0;

            qtyValueEl.textContent = `${qty} ${loc.unit}`;
            qtyCalcLine.textContent = `${qty} × ${formatRM(opt.price, true)}`;
            qtyTotalPrice.textContent = formatRM(total, true);

            quickChips.forEach((chip) => {
                chip.classList.toggle('active', Number(chip.dataset.quickQty) === qty);
            });

            if (canAfford) {
                walletAfterLabel.innerHTML = `${ui.afterBuy} <span class="wallet-ok">${formatRM(remaining, true)}</span>`;
                buyBtn.disabled = false;
                buyBtn.textContent = ui.buyNowBtn(formatRM(total, true));
            } else {
                walletAfterLabel.innerHTML = `<span class="wallet-low">${ui.shortBy(formatRM(Math.abs(remaining), true))}</span>`;
                buyBtn.disabled = true;
                buyBtn.textContent = ui.notEnoughBtn(formatRM(walletRM, true));
            }
        }

        optionBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                selectedOptionIndex = Number(btn.dataset.optIdx);
                optionBtns.forEach((b) => b.classList.remove('selected'));
                btn.classList.add('selected');
                syncOrderUI();
            });
        });

        quickChips.forEach((chip) => {
            chip.addEventListener('click', () => {
                qty = Number(chip.dataset.quickQty);
                syncOrderUI();
            });
        });

        qtyMinus.addEventListener('click', () => {
            if (qty > 1) {
                qty--;
                syncOrderUI();
            }
        });

        qtyPlus.addEventListener('click', () => {
            if (qty < 50) {
                qty++;
                syncOrderUI();
            }
        });

        buyBtn.addEventListener('click', () => {
            const opt = loc.options[selectedOptionIndex];
            const total = roundMoney(opt.price * qty);
            if (walletRM < total) return;

            saveActiveWallet(walletRM - total);

            // Merge if exact same stall + optionIndex already in receipt
            const existing = bagItems.find(
                (item) => item.stallId === stall.id && item.optionIndex === selectedOptionIndex
            );
            if (existing) {
                existing.qty += qty;
            } else {
                bagItems.push({
                    stallId: stall.id,
                    optionIndex: selectedOptionIndex,
                    stallName: stall.name,
                    emoji: stall.emoji,
                    flavor: stall.options[selectedOptionIndex].label,
                    unit: stall.unit,
                    unitPrice: opt.price,
                    qty
                });
            }

            updateWalletUI();
            closeModal();
            showPlayerToast(ui.toastBuy(qty, loc.unit, opt.label, formatRM(total)));
        });

        syncOrderUI();
    }

    // ==========================================
    // 7. OLD-SCHOOL THERMAL RECEIPT CART
    // ==========================================
    function openReceiptModal() {
        const ui = getUI();
        const totalSpent = roundMoney(
            bagItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0)
        );
        const totalUnits = bagItems.reduce((sum, item) => sum + item.qty, 0);
        const currentTimeText = hudTime.textContent || `${ui.dayName} | 19:30`;

        const itemsHtml = bagItems.length
            ? `
                <div class="receipt-col-head">
                    <span>${ui.receiptColItem}</span>
                    <span>${ui.receiptColQty}</span>
                    <span>${ui.receiptColPrice}</span>
                    <span></span>
                </div>
                <hr class="receipt-divider">
                <ul class="receipt-items">
                    ${bagItems
                        .map((rawItem, idx) => {
                            const item = getLocalizedItem(rawItem);
                            const lineTotal = roundMoney(item.unitPrice * item.qty);
                            return `
                                <li class="receipt-item">
                                    <div>
                                        <span class="receipt-item-name">${item.stallName.toUpperCase()}</span>
                                        <span class="receipt-item-flavor">- ${item.flavor} (@${formatPriceNumber(item.unitPrice)}/${item.unit})</span>
                                    </div>
                                    <span class="receipt-item-qty">x${item.qty}</span>
                                    <span class="receipt-item-price">${formatPriceNumber(lineTotal)}</span>
                                    <button type="button" class="receipt-remove-btn" data-remove-idx="${idx}" title="Remove &amp; Refund">×</button>
                                </li>`;
                        })
                        .join('')}
                </ul>`
            : `<div class="receipt-empty">${ui.receiptEmpty}</div>`;

        const stampHtml = bagItems.length
            ? `<div class="receipt-stamp">${ui.receiptStamp}</div>`
            : '';

        openModal(
            `
            <div class="receipt-wrap">
                <div class="receipt-edge-top"></div>
                <div class="receipt-paper">
                    ${stampHtml}
                    <div class="receipt-header">
                        <div class="receipt-store">${ui.receiptStore}</div>
                        <div class="receipt-sub">${ui.receiptSub}</div>
                    </div>

                    <hr class="receipt-divider double">

                    <div class="receipt-meta">
                        <div class="receipt-meta-row">
                            <span>${ui.receiptNoLabel}</span>
                            <span>#${receiptNo}</span>
                        </div>
                        <div class="receipt-meta-row">
                            <span>${ui.receiptTimeLabel}</span>
                            <span>${currentTimeText.toUpperCase()}</span>
                        </div>
                        <div class="receipt-meta-row">
                            <span>${ui.receiptCashierLabel}</span>
                            <span>${ui.receiptCashierVal}</span>
                        </div>
                    </div>

                    <hr class="receipt-divider">

                    ${itemsHtml}

                    <hr class="receipt-divider double">

                    <div class="receipt-totals">
                        <div class="receipt-total-row">
                            <span>${ui.receiptTotalQty}</span>
                            <span>${totalUnits} ${ui.receiptQtyUnit}</span>
                        </div>
                        <div class="receipt-total-row grand">
                            <span>${ui.receiptTotalSpent}</span>
                            <span>RM ${formatPriceNumber(totalSpent)}</span>
                        </div>
                        <div class="receipt-total-row">
                            <span>${ui.receiptBudget}</span>
                            <span>RM ${formatPriceNumber(INITIAL_BUDGET)}</span>
                        </div>
                        <div class="receipt-total-row balance">
                            <span>${ui.receiptBalance}</span>
                            <span>RM ${formatPriceNumber(walletRM)}</span>
                        </div>
                    </div>

                    <hr class="receipt-divider">

                    <div class="receipt-footer">
                        ${ui.receiptFooter}
                        <div class="receipt-barcode" aria-hidden="true"></div>
                        <div class="receipt-code-text">* ${receiptNo} *</div>
                    </div>

                    <button type="button" class="receipt-close-btn" id="close-receipt-btn">
                        ${ui.receiptClose}
                    </button>
                </div>
                <div class="receipt-edge-bottom"></div>
            </div>
            `,
            { isReceipt: true }
        );

        modalBody.querySelectorAll('.receipt-remove-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.dataset.removeIdx);
                const removed = bagItems[idx];
                if (!removed) return;
                const locRemoved = getLocalizedItem(removed);
                const refund = roundMoney(removed.unitPrice * removed.qty);
                saveActiveWallet(Math.min(INITIAL_BUDGET, walletRM + refund));
                bagItems.splice(idx, 1);
                updateWalletUI();
                showPlayerToast(ui.toastRefund(locRemoved.flavor, formatRM(refund)));
                openReceiptModal();
            });
        });

        document.getElementById('close-receipt-btn').addEventListener('click', closeModal);
    }

    bagBtn.addEventListener('click', openReceiptModal);

    // Info Modal (How to Use Instructions + Market Zones Overview)
    infoBtn.addEventListener('click', () => {
        const ui = getUI();
        const stepsHtml = (ui.howToUseSteps || [])
            .map(
                (stepText, i) => `
                <li class="guide-step">
                    <span class="guide-step-num">${i + 1}</span>
                    <span>${stepText}</span>
                </li>`
            )
            .join('');

        openModal(`
            <span class="modal-category">${ui.infoEyebrow}</span>
            <h2 class="modal-title">${ui.infoTitleModal}</h2>

            <div class="guide-block">
                <div class="guide-heading">📖 ${ui.howToUseTitle}</div>
                <ol class="guide-steps">${stepsHtml}</ol>
            </div>

            <hr class="guide-zones-divider">
            <div class="guide-heading">🗺️ ${ui.infoZonesTitle}</div>
            <p class="modal-desc">${ui.infoBody}</p>
            <button type="button" class="modal-buy-btn" id="close-info-btn">${ui.infoClose}</button>
        `);

        document.getElementById('close-info-btn').addEventListener('click', closeModal);
    });

    // ==========================================
    // 8. REAL MP3 AUDIO MIXER
    // - Pasar Malam: "Pasar Malam Noise.mp3" only (normal speed, clear market bustle)
    // - Bazaar Ramadhan: slower/softer "Pasar Malam Noise.mp3" + gentle "Hari Raya Song.mp3"
    // ==========================================
    class MarketAudioMixer {
        constructor() {
            this.noise = new Audio(encodeURI('assets/Pasar Malam Noise.mp3'));
            this.noise.loop = true;
            this.noise.preload = 'auto';
            this.noise.volume = 0;

            this.raya = new Audio(encodeURI('assets/Hari Raya Song.mp3'));
            this.raya.loop = true;
            this.raya.preload = 'auto';
            this.raya.volume = 0;

            this.isPlaying = false;
            this._fadeTimers = new Map();
        }

        _fadeTo(audioEl, targetVol, durationMs = 550, pauseAtZero = false) {
            if (this._fadeTimers.has(audioEl)) {
                clearInterval(this._fadeTimers.get(audioEl));
            }
            const startVol = audioEl.volume;
            const steps = Math.max(1, Math.round(durationMs / 30));
            let step = 0;

            const timer = setInterval(() => {
                step++;
                const t = Math.min(1, step / steps);
                audioEl.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * t));
                if (t >= 1) {
                    clearInterval(timer);
                    this._fadeTimers.delete(audioEl);
                    if (pauseAtZero && targetVol <= 0.001) {
                        audioEl.pause();
                    }
                }
            }, 30);

            this._fadeTimers.set(audioEl, timer);
        }

        applyModeMix(mode) {
            if (!this.isPlaying) return;

            if (mode === 'ramadhan') {
                // Slower & softer Pasar Malam background noise + gentle Hari Raya song (non-overpowering)
                this.noise.playbackRate = 0.92;
                this.noise.play().catch(() => {});
                this._fadeTo(this.noise, 0.24, 600, false);

                this.raya.playbackRate = 1.0;
                this.raya.play().catch(() => {});
                this._fadeTo(this.raya, 0.34, 700, false);
            } else {
                // Pure authentic Pasar Malam bustle
                this.noise.playbackRate = 1.0;
                this.noise.play().catch(() => {});
                this._fadeTo(this.noise, 0.65, 550, false);

                this._fadeTo(this.raya, 0, 450, true);
            }
        }

        start(mode) {
            this.isPlaying = true;
            this.applyModeMix(mode);
        }

        stop() {
            this.isPlaying = false;
            this._fadeTo(this.noise, 0, 350, true);
            this._fadeTo(this.raya, 0, 350, true);
        }

        toggle(mode) {
            if (this.isPlaying) {
                this.stop();
                return false;
            }
            this.start(mode);
            return true;
        }
    }

    ambienceEngine = new MarketAudioMixer();

    function syncSoundButtonUI() {
        const ui = getUI();
        const playing = ambienceEngine.isPlaying;
        ambientSoundBtn.classList.toggle('is-playing', playing);
        ambientSoundBtn.setAttribute('aria-pressed', String(playing));
        ambientSoundBtn.setAttribute('title', ui.soundTooltip);
        soundLabelEl.textContent = playing ? ui.soundOn : ui.soundOff;
    }

    ambientSoundBtn.addEventListener('click', () => {
        const ui = getUI();
        const playing = ambienceEngine.toggle(currentMarket);
        syncSoundButtonUI();
        showPlayerToast(playing ? ui.toastSoundOn : ui.toastSoundOff);
    });

    // ==========================================
    // 9. MARKET MODE SWITCHER (PASAR MALAM <-> BAZAAR RAMADHAN) & 4-LANGUAGE SWITCHER
    // ==========================================
    function syncMarketChrome() {
        const ui = getUI();
        const isRamadhan = currentMarket === 'ramadhan';

        document.body.classList.toggle('mode-ramadhan', isRamadhan);
        document.body.classList.toggle('mode-pasar', !isRamadhan);

        // Hero title, stamp & horizon silhouettes
        if (heroTitleEl) heroTitleEl.textContent = ui.heroTitle;
        if (heroTextEl) heroTextEl.innerHTML = ui.heroText;
        if (heroStampEl) {
            heroStampEl.textContent = isRamadhan
                ? 'RAMADHAN • RM50 • 26 STALLS'
                : 'RM50 CHALLENGE • 26 STALLS';
        }
        if (hudTitleEl) hudTitleEl.textContent = ui.hudTitle || ui.heroTitle;
        if (footerLogoEl) footerLogoEl.textContent = ui.hudTitle || ui.heroTitle;

        if (horizonLeft1 && horizonLeft2 && horizonRight1 && horizonRight2) {
            if (isRamadhan) {
                horizonLeft1.src = 'assets/stall-lemang.svg';
                horizonLeft2.src = 'assets/stall-baju-raya.svg';
                horizonRight2.src = 'assets/stall-air-balang.svg';
                horizonRight1.src = 'assets/stall-mercun.svg';
            } else {
                horizonLeft1.src = 'assets/stall-satay.svg';
                horizonLeft2.src = 'assets/stall-apam-balik.svg';
                horizonRight2.src = 'assets/stall-air-balang.svg';
                horizonRight1.src = 'assets/stall-durian.svg';
            }
        }

        // Update hero tabs & top quick-switch button
        marketTabBtns.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.market === currentMarket);
        });

        if (quickModeIcon && quickModeLabel) {
            if (isRamadhan) {
                quickModeIcon.textContent = '🏮';
                quickModeLabel.textContent = ui.pillPasarMalam.replace(/^[^\s]+\s*/, '');
            } else {
                quickModeIcon.textContent = '🌙';
                quickModeLabel.textContent = ui.pillRamadhan.replace(/^[^\s]+\s*/, '');
            }
        }

        // Update Hero Marquee Ticker & Animated Horizon Walker Bubbles
        if (heroMarqueeTrack) {
            const featured = getActiveStalls().slice(0, 10).map((s) => {
                const loc = getLocalizedStall(s);
                return `<span>${s.emoji} ${loc.name.toUpperCase()}</span>`;
            }).join('<span>•</span>');
            heroMarqueeTrack.innerHTML = `${featured}<span>•</span>${featured}`;
        }

        const phrases = getNpcPhrases();
        if (heroBubble1) heroBubble1.textContent = phrases[0] || 'Satay 10 cucuk!';
        if (heroBubble2) heroBubble2.textContent = phrases[1] || 'RM50 cukup tak?';
    }

    function applyMarketMode(mode, notify = false) {
        if (mode !== 'pasar' && mode !== 'ramadhan') mode = 'pasar';
        currentMarket = mode;
        localStorage.setItem('pasarMalamMarket', mode);
        minutes = mode === 'ramadhan' ? 45 : 30;

        syncActiveMarketStateRef();
        renderOverheadLights();
        renderMarketStalls();
        syncMarketChrome();
        updateWalletUI();
        updateClockText();
        updateZoneText(currentZoneNum);
        syncSoundButtonUI();

        // Update NPC chatter for active market
        const phrases = getNpcPhrases();
        npcs.forEach((npc, idx) => {
            npc.chat.textContent = phrases[idx % phrases.length];
        });

        // Crossfade MP3 audio mix automatically if ambience is playing
        if (ambienceEngine) {
            ambienceEngine.applyModeMix(mode);
        }

        if (notify) {
            const ui = getUI();
            showPlayerToast(mode === 'ramadhan' ? `🌙 ${ui.heroTitle}` : `🏮 ${ui.heroTitle}`);
        }
    }

    marketTabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const chosen = btn.dataset.market;
            if (chosen && chosen !== currentMarket) {
                applyMarketMode(chosen, true);
            }
        });
    });

    if (quickModeBtn) {
        quickModeBtn.addEventListener('click', () => {
            const next = currentMarket === 'pasar' ? 'ramadhan' : 'pasar';
            applyMarketMode(next, true);
        });
    }

    function applyLanguage(lang, notify = false) {
        if (!I18N.ui[lang]) lang = 'original';
        currentLang = lang;
        localStorage.setItem('pasarMalamLang', lang);

        const ui = getUI();
        const meta = I18N.langMeta[lang];

        document.documentElement.lang = lang === 'original' ? 'ms' : lang;
        document.title = ui.pageTitle;

        langCurrentFlag.textContent = meta.flag;
        langCurrentLabel.textContent = meta.label;
        langMenu.querySelectorAll('.lang-option').forEach((optBtn) => {
            const isActive = optBtn.dataset.lang === lang;
            optBtn.classList.toggle('active', isActive);
            optBtn.setAttribute('aria-selected', String(isActive));
        });

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (typeof ui[key] === 'string') {
                el.textContent = ui[key];
            }
        });
        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (typeof ui[key] === 'string') {
                el.innerHTML = ui[key];
            }
        });

        bagBtn.setAttribute('title', ui.bagTitle);
        infoBtn.setAttribute('title', ui.infoTitle);

        syncMarketChrome();
        syncSoundButtonUI();
        refreshStallBadges();
        updateClockText();
        updateZoneText(currentZoneNum);
        updatePriceComparison();

        const phrases = getNpcPhrases();
        npcs.forEach((npc, idx) => {
            npc.chat.textContent = phrases[idx % phrases.length];
        });

        if (notify) {
            showPlayerToast(ui.toastLang);
        }
    }

    langToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = !langMenu.hidden;
        langMenu.hidden = isOpen;
        langToggleBtn.setAttribute('aria-expanded', String(!isOpen));
    });

    langMenu.querySelectorAll('.lang-option').forEach((btn) => {
        btn.addEventListener('click', () => {
            const chosen = btn.dataset.lang;
            langMenu.hidden = true;
            langToggleBtn.setAttribute('aria-expanded', 'false');
            applyLanguage(chosen, true);
        });
    });

    document.addEventListener('click', (e) => {
        if (!langMenu.hidden && !langSwitcher.contains(e.target)) {
            langMenu.hidden = true;
            langToggleBtn.setAttribute('aria-expanded', 'false');
        }
    });

    // Boot initial market & language cleanly
    applyMarketMode(currentMarket, false);
    applyLanguage(currentLang, false);
    spawnSmokePuffs();

    // ==========================================
    // 10. BOTTOM SECTION SCROLL-REVEAL ANIMATIONS & LIVE CLOCK
    // ==========================================
    const revealEls = document.querySelectorAll('.reveal-el');
    if ('IntersectionObserver' in window) {
        const revealObs = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        revealObs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.14 }
        );
        revealEls.forEach((el) => revealObs.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    setInterval(() => {
        minutes = (minutes + 1) % 60;
        updateClockText();
    }, 15000);

    // ==========================================
    // 11. RANDOM AUTONOMOUS MESSAGES ON MAIN CHARACTER (LIKE NPCs)
    // ==========================================
    const PLAYER_CHAT_PHRASES = {
        pasar: {
            original: [
                'Bau satay sedapnya...',
                'RM50 cukup tak malam ni?',
                'Air Jagung ke Sirap Bandung?',
                'Eh, Apam Balik crispy!',
                'Ramainya orang malam ni!',
                'Nak tapau Burger Ramly la...',
                'Dulu RM50 penuh dua beg!',
                'Jom tengok gerai depan tu!',
                'Sedapnya bau Char Kuey Teow!',
                'Main Tangkap Ikan kejap?',
                'Durian ni wangi betul!'
            ],
            ms: [
                'Harumnya bau satay bakar...',
                'Cukupkah RM50 malam ini?',
                'Nak beli Air Jagung atau Bandung?',
                'Eh, ada Apam Balik rangup!',
                'Meriahnya suasana malam ini!',
                'Teringin Burger Ramly pula...',
                'Dulu RM50 dapat banyak lagi!',
                'Mari jenguk gerai di hadapan!',
                'Sedapnya bau Char Kuey Teow!',
                'Cuba main Tangkap Ikan sekejap?'
            ],
            en: [
                'That grilled satay smells amazing...',
                'Will RM50 survive tonight?',
                'Corn drink or Rose Bandung?',
                'Ooh, crispy Apam Balik!',
                'So lively here tonight!',
                'Craving a Ramly Burger now...',
                'RM50 used to fill two whole bags!',
                'Let’s check out the next stall!',
                'That wok hei smell is unreal!',
                'Maybe one round of fish-scooping?'
            ],
            ko: [
                '사테 굽는 냄새 진짜 좋다...',
                '오늘 RM50으로 버틸 수 있을까?',
                '옥수수 음료 마실까, 반둥 마실까?',
                '오, 바삭한 아팜 발릭이다!',
                '오늘 밤 야시장 활기 넘치네!',
                '람리 버거 하나 포장할까...',
                '10년 전엔 RM50이면 양손 가득이었는데!',
                '저 앞 노점도 구경해 볼까?',
                '불향 냄새가 장난 아니야!'
            ]
        },
        ramadhan: {
            original: [
                'Fuh, dugaan puasa tengok ni...',
                'Beli untuk berbuka nanti!',
                'Ayam Percik ni nampak padu!',
                'RM50 cukup tak untuk semua?',
                'Nak tapau Murtabak & Kuih!',
                'Sabar, sikit lagi nak azan!',
                'Air Katira sejuk sedapnya...',
                'Jangan membazir, beli ikut perlu!',
                'Bau Lemang & Rendang wangi!'
            ],
            ms: [
                'Fuh, menguji kesabaran puasa...',
                'Beli lauk berbuka puasa nanti!',
                'Ayam Percik ini nampak menyelerakan!',
                'Cukupkah bajet RM50 hari ini?',
                'Nak bungkus Murtabak dan kuih!',
                'Sabar, hampir waktu berbuka!',
                'Air Katira sejuk memang nikmat...',
                'Berjimat, jangan membazir!'
            ],
            en: [
                'Testing my fasting willpower here...',
                'Picking up dinner for Iftar!',
                'That Ayam Percik looks incredible!',
                'Stretching RM50 for the whole meal...',
                'Gotta grab Murtabak & Kuih!',
                'Almost time for Maghrib!',
                'Ice-cold Air Katira sounds heavenly...',
                'Buy only what we can finish!'
            ],
            ko: [
                '단식 중이라 다 맛있어 보여...',
                '오늘 이프타르 저녁 골라야지!',
                '아얌 페르칙 진짜 맛있겠다!',
                'RM50 예산으로 충분할까?',
                '무르타박이랑 전통 쿠이 포장해야지!',
                '곧 해 질 시간이다!',
                '시원한 아이르 카티라 먹고 싶다...',
                '남기지 않게 딱 먹을 만큼만!'
            ]
        }
    };

    let lastPlayerPhraseIdx = -1;

    function triggerPlayerRandomChat() {
        if (!playerChat || !marketHud) return;
        // Only speak when user is inside the market road & no action toast or modal is blocking
        const inMarketNow = marketHud.classList.contains('visible');
        const toastShowing = playerToast && playerToast.classList.contains('show');
        const modalOpen = modalBackdrop && !modalBackdrop.hidden;

        if (!inMarketNow || toastShowing || modalOpen) return;

        const modePack = PLAYER_CHAT_PHRASES[currentMarket] || PLAYER_CHAT_PHRASES.pasar;
        const list = modePack[currentLang] || modePack.original;
        if (!list || !list.length) return;

        let idx = Math.floor(Math.random() * list.length);
        if (idx === lastPlayerPhraseIdx && list.length > 1) {
            idx = (idx + 1) % list.length;
        }
        lastPlayerPhraseIdx = idx;

        playerChat.textContent = list[idx];
        playerChat.classList.add('visible');

        clearTimeout(playerChatHideTimer);
        playerChatHideTimer = setTimeout(() => {
            playerChat.classList.remove('visible');
        }, 3100);
    }

    function schedulePlayerChatter() {
        const nextDelay = 4200 + Math.floor(Math.random() * 3400);
        setTimeout(() => {
            triggerPlayerRandomChat();
            schedulePlayerChatter();
        }, nextDelay);
    }

    // Trigger first thought soon after entering the market, then keep chatting randomly
    setTimeout(triggerPlayerRandomChat, 2400);
    schedulePlayerChatter();

    // ==========================================
    // 12. INTERACTIVE STACKED CARD CAROUSEL ("WHY CHEAPER 10 YEARS AGO?")
    // ==========================================
    const whyDeck = document.getElementById('why-deck');
    const whyCards = whyDeck ? Array.from(whyDeck.querySelectorAll('.why-card')) : [];
    const whyTabs = Array.from(document.querySelectorAll('.why-tab'));
    const whyPrevBtn = document.getElementById('why-prev');
    const whyNextBtn = document.getElementById('why-next');
    const whyCounterEl = document.getElementById('why-counter');

    if (whyDeck && whyCards.length > 0) {
        let activeWhyIdx = 0;
        const totalWhy = whyCards.length;

        function renderWhyDeck() {
            whyCards.forEach((card, i) => {
                card.classList.remove('is-active', 'is-next', 'is-back', 'is-far');
                const offset = (i - activeWhyIdx + totalWhy) % totalWhy;
                if (offset === 0) card.classList.add('is-active');
                else if (offset === 1) card.classList.add('is-next');
                else if (offset === 2) card.classList.add('is-back');
                else card.classList.add('is-far');
            });

            whyTabs.forEach((tab, i) => {
                const isSel = i === activeWhyIdx;
                tab.classList.toggle('active', isSel);
                tab.setAttribute('aria-selected', String(isSel));
            });

            if (whyCounterEl) {
                whyCounterEl.textContent = `0${activeWhyIdx + 1} / 0${totalWhy}`;
            }
        }

        function goWhySlide(nextIndex) {
            activeWhyIdx = (nextIndex + totalWhy) % totalWhy;
            renderWhyDeck();
        }

        if (whyPrevBtn) {
            whyPrevBtn.addEventListener('click', () => goWhySlide(activeWhyIdx - 1));
        }
        if (whyNextBtn) {
            whyNextBtn.addEventListener('click', () => goWhySlide(activeWhyIdx + 1));
        }

        whyTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const idx = parseInt(tab.dataset.slide, 10);
                if (!Number.isNaN(idx)) goWhySlide(idx);
            });
        });

        whyCards.forEach((card) => {
            card.addEventListener('click', () => {
                const idx = parseInt(card.dataset.index, 10);
                if (idx === activeWhyIdx) {
                    goWhySlide(activeWhyIdx + 1);
                } else if (!Number.isNaN(idx)) {
                    goWhySlide(idx);
                }
            });
        });

        // Touch swipe support for mobile/trackpad
        let swipeStartX = 0;
        whyDeck.addEventListener('touchstart', (e) => {
            swipeStartX = e.changedTouches[0].clientX;
        }, { passive: true });

        whyDeck.addEventListener('touchend', (e) => {
            const deltaX = e.changedTouches[0].clientX - swipeStartX;
            if (Math.abs(deltaX) > 40) {
                goWhySlide(deltaX < 0 ? activeWhyIdx + 1 : activeWhyIdx - 1);
            }
        }, { passive: true });

        renderWhyDeck();
    }
});
