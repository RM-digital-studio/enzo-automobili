(function () {
    "use strict";

    const STORAGE_KEY = "auto_enzoo_inventory_v1";
    const ADMIN_PIN = "2026";

    const DEFAULT_CARS = [
        {
            id: "enzo-1",
            make: "Audi",
            model: "Q4 40 E-Tron RS",
            year: 2022,
            price: 38900,
            mileage: 110000,
            fuel: "Hybrid / Electric",
            power: "299ps · 460Nm",
            trans: "Automatic",
            status: "Featured",
            reg: "Reg: 23.12.2027 · 412km Range",
            desc: "Audi Q4 40 E-Tron RS in metallic gray. 299ps, 460Nm torque, up to 412km range, registered until 23.12.2027. Bank financing available via partner banks.",
            photos: ["assets/cars/audi-q4-etron.jpg"],
            igUrl: "https://www.instagram.com/autoplacenzo/p/DhamsqfCOHv/"
        },
        {
            id: "enzo-2",
            make: "Audi",
            model: "R8 4.2 FSI V8 Quattro Carbon",
            year: 2015,
            price: 75000,
            mileage: 83000,
            fuel: "Petrol",
            power: "4.2 V8 · 420ps",
            trans: "Automatic",
            status: "Featured",
            reg: "Tiffany Blue · Carbon Edition",
            desc: "Collector-grade Audi R8 4.2 FSI V8 Quattro in Tiffany Blue with Carbon Edition exterior blades and trim.",
            photos: ["assets/cars/audi-r8-tiffany.jpg"],
            igUrl: "https://www.instagram.com/autoplacenzo/p/Dgu6Ul6CJOJ/"
        },
        {
            id: "enzo-3",
            make: "BMW",
            model: "X5 3.0d xDrive M-Packet",
            year: 2020,
            price: 52900,
            mileage: 179000,
            fuel: "Diesel",
            power: "3.0d · 265ps",
            trans: "Automatic",
            status: "Available",
            reg: "2025 Facelift Kit · Reg 07.2027",
            desc: "BMW X5 3.0d xDrive with 2025 M-Packet Night Facelift bodykit, 8-speed automatic transmission, and registration until 03.07.2027.",
            photos: ["assets/cars/bmw-x5-m.jpg"],
            igUrl: "https://www.instagram.com/autoplacenzo/p/Dgup3maEUk_/"
        },
        {
            id: "enzo-4",
            make: "Volkswagen",
            model: "Golf 8 2.0 TDI DSG",
            year: 2021,
            price: 19900,
            mileage: 163000,
            fuel: "Diesel",
            power: "2.0 TDI · 150ps",
            trans: "Automatic",
            status: "Available",
            reg: "Nardo Gray · Reg 07.2027",
            desc: "VW Golf 8 2.0 TDI 150ps in Nardo Gray with DSG 8-speed automatic gearbox, registered until 17.07.2027.",
            photos: ["assets/cars/vw-golf-8.jpg"],
            igUrl: "https://www.instagram.com/autoplacenzo/p/Dgur33IkVuu/"
        },
        {
            id: "enzo-5",
            make: "Land Rover",
            model: "Range Rover Velar D300 HSE",
            year: 2019,
            price: 39500,
            mileage: 148000,
            fuel: "Diesel",
            power: "3.0d · 300ps",
            trans: "Automatic",
            status: "Available",
            reg: "R-Dynamic · Reg 05.2027",
            desc: "Range Rover Velar 3.0d D300 HSE R-Dynamic, 8-speed automatic, registered until 19.05.2027. Bank financing available via partner banks.",
            photos: ["assets/cars/range-rover-velar.jpg"],
            igUrl: "https://www.instagram.com/autoplacenzo/p/DgzhSI2iI9H/"
        },
        {
            id: "enzo-6",
            make: "Audi",
            model: "Q7 3.0 TDI E-Tron S-Line",
            year: 2017,
            price: 34900,
            mileage: 150000,
            fuel: "Diesel",
            power: "3.0 TDI · 374ps",
            trans: "Automatic",
            status: "Reserved",
            reg: "Quattro S-Line · 8g",
            desc: "Audi Q7 3.0 TDI 374ps E-Tron S-Line Quattro with 8-speed automatic gearbox and full service history.",
            photos: ["assets/cars/audi-q7-sline.jpg"],
            igUrl: "https://www.instagram.com/autoplacenzo/p/DhAu-zmkWeM/"
        }
    ];

    const I18N = {
        en: {
            "nav.inventory": "Inventory",
            "nav.leasing": "Bank Financing",
            "nav.tradein": "Trade-In & Import",
            "nav.social": "Instagram",
            "nav.contact": "Contact",
            "nav.compare": "Compare",
            "nav.admin": "Admin CRUD",
            "hero.badge": "AUTO ENZO 2018 LLC · VERIFIED SKOPJE DEALER",
            "hero.title": "Hand-Picked European Vehicles. Ready in Skopje.",
            "hero.subtitle": "Transparent specs, bank-arranged financing options, and direct Western European imports. Browse live stock or message us instantly.",
            "hero.searchBtn": "Show Vehicles",
            "filter.make": "Make",
            "filter.fuel": "Fuel",
            "filter.trans": "Gearbox",
            "filter.maxPrice": "Max Price (€)",
            "filter.allMakes": "All Makes",
            "inv.eyebrow": "LIVE DEALERSHIP STOCK",
            "inv.title": "Available Vehicles",
            "inv.hideSold": "Hide Sold",
            "inv.reset": "Reset",
            "lease.eyebrow": "BANK FINANCING & LEASING VIA PARTNER BANKS",
            "lease.title": "Indicative Bank Financing Calculator",
            "lease.subtitle": "Estimate monthly bank installments below—all auto loans and leasing are arranged exclusively through licensed partner banks.",
            "lease.price": "Vehicle Price (€)",
            "lease.down": "Down Payment",
            "lease.term": "Term",
            "lease.monthly": "Estimated Bank Monthly Payment",
            "lease.financed": "Financed Amount",
            "lease.disclaimer": "Indicative estimate only. Financing and leasing services are provided exclusively by licensed banks, subject to bank approval.",
            "trade.eyebrow": "СТАРО ЗА НОВО & EU IMPORTS",
            "trade.title": "Trade-In or Custom Order",
            "trade.subtitle": "Want to trade your current car or import a specific Audi, BMW, Mercedes, or Porsche from Germany? Send us the details.",
            "trade.btn": "Send Request via WhatsApp / Email →",
            "social.eyebrow": "VERIFIED INSTAGRAM · @AUTOPLACENZO",
            "social.title": "Fresh Arrivals Posted Daily on Instagram",
            "social.subtitle": "Follow 5,280+ buyers on @autoplacenzo for instant walkarounds, fresh arrivals, and partner-bank financing info—synced straight from our Admin Panel.",
            "contact.eyebrow": "VISIT OUR SHOWROOM",
            "contact.title": "Auto Plac Enzoo — Skopje"
        },
        mk: {
            "nav.inventory": "Возила",
            "nav.leasing": "Финансирање",
            "nav.tradein": "Старо за Ново",
            "nav.social": "Instagram",
            "nav.contact": "Контакт",
            "nav.compare": "Спореди",
            "nav.admin": "Админ CRUD",
            "hero.badge": "АУТО ЕНЗО 2018 ДОО · ПРОВЕРЕН АВТО ПЛАЦ ВО СКОПЈЕ",
            "hero.title": "Одбрани Европски Возила. Спремни во Скопје.",
            "hero.subtitle": "Транспарентни спецификации, финансирање преку партнерски банки и директен увоз од Западна Европа.",
            "hero.searchBtn": "Прикажи Возила",
            "filter.make": "Марка",
            "filter.fuel": "Гориво",
            "filter.trans": "Менувач",
            "filter.maxPrice": "Макс. Цена (€)",
            "filter.allMakes": "Сите Марки",
            "inv.eyebrow": "АКТУЕЛНА ПОНУДА",
            "inv.title": "Достапни Возила",
            "inv.hideSold": "Скриј Продадени",
            "inv.reset": "Ресетирај",
            "lease.eyebrow": "ФИНАНСИРАЊЕ И ЛИЗИНГ ПРЕКУ БАНКА",
            "lease.title": "Калкулатор за Банкарско Финансирање",
            "lease.subtitle": "Ориентациона пресметка на рата—сите кредити и лизинг услуги ги одобруваат и спроведуваат исклучиво овластени банки.",
            "lease.price": "Цена на возило (€)",
            "lease.down": "Учество",
            "lease.term": "Рок",
            "lease.monthly": "Ориентациона месечна рата",
            "lease.financed": "Износ за финансирање",
            "lease.disclaimer": "Информативна пресметка. Финансирањето и лизингот се вршат исклучиво преку овластени банки, согласно банкарските услови.",
            "trade.eyebrow": "СТАРО ЗА НОВО & УВОЗ ОД ЕУ",
            "trade.title": "Замена или Порачка по Желба",
            "trade.subtitle": "Сакате замена старо за ново или увоз на конкретен Audi, BMW, Mercedes или Porsche од Германија?",
            "trade.btn": "Испрати барање →",
            "social.eyebrow": "ВЕРИФИКУВАН INSTAGRAM · @AUTOPLACENZO",
            "social.title": "Нови пристигнувања секој ден на Instagram",
            "social.subtitle": "Следете нè на @autoplacenzo заедно со 5,280+ купувачи—директно поврзано со нашиот Админ Панел.",
            "contact.eyebrow": "ПОСЕТЕТЕ ГО НАШИОТ ПЛАЦ",
            "contact.title": "Auto Plac Enzoo — Скопје"
        },
        sq: {
            "nav.inventory": "Automjetet",
            "nav.leasing": "Financim Bankar",
            "nav.tradein": "Ndërrim & Import",
            "nav.social": "Instagram",
            "nav.contact": "Kontakt",
            "nav.compare": "Krahaso",
            "nav.admin": "Admin CRUD",
            "hero.badge": "AUTO ENZO 2018 LLC · TREGËTAR I VERIFIKUAR NË SHKUP",
            "hero.title": "Automjete Evropiane të Përzgjedhura. Gati në Shkup.",
            "hero.subtitle": "Specifika transparente, financim përmes bankave partnere dhe import direkt nga Evropa Perëndimore.",
            "hero.searchBtn": "Shfaq Automjetet",
            "filter.make": "Marka",
            "filter.fuel": "Karburanti",
            "filter.trans": "Marshi",
            "filter.maxPrice": "Çmimi Maks (€)",
            "filter.allMakes": "Të gjitha",
            "inv.eyebrow": "STOKU AKTUAL",
            "inv.title": "Automjete të Disponueshme",
            "inv.hideSold": "Fshih të Shiturat",
            "inv.reset": "Rivendos",
            "lease.eyebrow": "FINANCIM DHE LIZING PËRMES BANKËS",
            "lease.title": "Kalkulator Indikativ i Këstit Bankar",
            "lease.subtitle": "Vlerësoni këstin mujor—të gjitha kreditë dhe lizingu realizohen ekskluzivisht përmes bankave partnere të licencuara.",
            "lease.price": "Çmimi i automjetit (€)",
            "lease.down": "Parapagimi",
            "lease.term": "Afati",
            "lease.monthly": "Kësti mujor indikativ (bankë)",
            "lease.financed": "Shuma e financuar",
            "lease.disclaimer": "Vlerësim orientues. Financimi dhe lizingu ofrohen ekskluzivisht nga banka të licencuara, pas aprovimit bankar.",
            "trade.eyebrow": "NDËRRIM & IMPORT NGA BE",
            "trade.title": "Ndërrim ose Porosi e Personalizuar",
            "trade.subtitle": "Dëshironi ndërrim me veturën tuaj aktuale ose import të posaçëm nga Gjermania? Na shkruani.",
            "trade.btn": "Dërgo Kërkesën →",
            "social.eyebrow": "INSTAGRAM I VERIFIKUAR · @AUTOPLACENZO",
            "social.title": "Ardhje të reja çdo ditë në Instagram",
            "social.subtitle": "Ndiqni @autoplacenzo me mbi 5,280 ndjekës—e lidhur direkt me Panelin Admin.",
            "contact.eyebrow": "VIZITONI SALLONIN TONË",
            "contact.title": "Auto Plac Enzoo — Shkup"
        }
    };

    const state = {
        cars: [],
        compareIds: [],
        lang: localStorage.getItem("enzo_lang") || "en",
        adminUnlocked: sessionStorage.getItem("enzo_admin_ok") === "1",
        uploadedPhotos: [],
        shareCarId: null,
        sharePlatform: "instagram",
        downPct: 25,
        months: 48
    };

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

    function toast(msg) {
        const el = $("#toast");
        el.textContent = msg;
        el.hidden = false;
        clearTimeout(toast._t);
        toast._t = setTimeout(() => { el.hidden = true; }, 3000);
    }

    function loadCars() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length) return parsed;
            }
        } catch {
            // ignore storage errors
        }
        return JSON.parse(JSON.stringify(DEFAULT_CARS));
    }

    function saveCars() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cars));
        } catch {
            toast("Storage full—try fewer or smaller photos.");
        }
    }

    function calcMonthly(priceEur) {
        if (!priceEur || priceEur <= 0) return 0;
        const principal = priceEur * (1 - state.downPct / 100);
        const monthlyRate = 0.059 / 12;
        const n = state.months;
        const payment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -n));
        return Math.round(payment);
    }

    function formatEur(n) {
        if (!n || n <= 0) return "On Request";
        return `€${Number(n).toLocaleString("en-US")}`;
    }

    function populateMakeSelects() {
        const makes = [...new Set(state.cars.map((c) => c.make))].sort();
        [$("#heroMake"), $("#filterMake")].forEach((sel) => {
            const current = sel.value || "all";
            sel.innerHTML = `<option value="all">${I18N[state.lang]["filter.allMakes"]}</option>` +
                makes.map((m) => `<option value="${m}">${m}</option>`).join("");
            if (makes.includes(current)) sel.value = current;
        });
    }

    function getFilteredCars() {
        const q = $("#invSearchInput").value.trim().toLowerCase();
        const make = $("#filterMake").value;
        const fuel = $("#filterFuel").value;
        const trans = $("#filterTrans").value;
        const yearMin = Number($("#filterYear").value || 0);
        const maxPrice = Number($("#filterMaxPrice").value || 999999);
        const hideSold = $("#hideSoldCheck").checked;
        const sort = $("#invSort").value;

        const list = state.cars.filter((c) => {
            if (hideSold && c.status === "Sold") return false;
            if (make !== "all" && c.make !== make) return false;
            if (fuel !== "all" && c.fuel !== fuel) return false;
            if (trans !== "all" && c.trans !== trans) return false;
            if (c.year < yearMin) return false;
            if (c.price > 0 && c.price > maxPrice) return false;
            if (q && !`${c.make} ${c.model} ${c.power} ${c.reg} ${c.desc}`.toLowerCase().includes(q)) return false;
            return true;
        });

        if (sort === "price-asc") list.sort((a, b) => (a.price || 9e9) - (b.price || 9e9));
        if (sort === "price-desc") list.sort((a, b) => (b.price || 0) - (a.price || 0));
        if (sort === "km-asc") list.sort((a, b) => (a.mileage || 9e9) - (b.mileage || 9e9));
        return list;
    }

    function renderInventory() {
        const cars = getFilteredCars();
        const grid = $("#carGrid");
        $("#resultsCount").textContent = `${cars.length} vehicle${cars.length === 1 ? "" : "s"}`;

        if (!cars.length) {
            grid.innerHTML = `<div class="panel-card" style="grid-column:1/-1;text-align:center;">No vehicles match your filters. Click Reset to view all stock.</div>`;
            return;
        }

        grid.innerHTML = cars.map((c) => {
            const img = (c.photos && c.photos[0]) || "assets/cars/audi-q4-etron.jpg";
            const monthly = calcMonthly(c.price);
            const compared = state.compareIds.includes(c.id);
            return `
                <article class="car-card">
                    <div class="car-thumb">
                        <img src="${img}" alt="${c.make} ${c.model}">
                        <span class="status-tag ${c.status}">${c.status}</span>
                        <span class="photo-pill">📷 ${(c.photos || []).length || 1}</span>
                    </div>
                    <div class="car-body">
                        <h3 class="car-title">${c.make} ${c.model}</h3>
                        <div class="car-specs">
                            <span>📅 ${c.year}</span>
                            <span>🛣️ ${Number(c.mileage || 0).toLocaleString("en-US")} km</span>
                            <span>⛽ ${c.fuel} · ${c.power}</span>
                            <span>⚙️ ${c.trans}</span>
                        </div>
                        <div class="car-pricing">
                            <span class="price-eur">${formatEur(c.price)}</span>
                            <span class="price-lease">${monthly ? `~€${monthly}/mo (bank est.)` : "Bank Financing"}</span>
                        </div>
                        <div class="car-actions">
                            <button type="button" class="btn btn-primary btn-sm view-car-btn" data-id="${c.id}">View Details</button>
                            <button type="button" class="btn btn-outline btn-sm compare-toggle-btn" data-id="${c.id}">${compared ? "✓ Compared" : "+ Compare"}</button>
                            <a href="tel:+38978272720" class="btn btn-outline btn-sm" title="Call 078-272-720">📞</a>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        $$(".view-car-btn", grid).forEach((b) => b.addEventListener("click", () => openCarDetail(b.dataset.id)));
        $$(".compare-toggle-btn", grid).forEach((b) => b.addEventListener("click", () => toggleCompare(b.dataset.id)));
    }

    function openCarDetail(id) {
        const c = state.cars.find((x) => x.id === id);
        if (!c) return;
        const monthly = calcMonthly(c.price);
        $("#detailBadge").textContent = `${c.status.toUpperCase()} · ${c.reg || "SKOPJE STOCK"}`;
        $("#detailTitle").textContent = `${c.make} ${c.model} (${c.year})`;
        $("#detailBody").innerHTML = `
            <div class="detail-gallery">
                <img src="${(c.photos && c.photos[0]) || "assets/cars/audi-q4-etron.jpg"}" alt="${c.make} ${c.model}">
                ${(c.photos && c.photos.length > 1) ? `<div class="upload-thumbs">${c.photos.map((p) => `<img src="${p}" alt="thumb">`).join("")}</div>` : ""}
            </div>
            <div>
                <div style="font-size:1.75rem;font-weight:800;color:var(--accent-dark);">${formatEur(c.price)}</div>
                <div style="font-size:0.9rem;color:var(--muted);margin-bottom:0.8rem;">${monthly ? `Indicative Bank Financing: ~€${monthly}/mo (${state.downPct}% down, ${state.months} mo · via partner bank)` : "Bank Financing Available via Partner Banks"}</div>
                <p style="font-size:0.92rem;margin:0 0 1rem;">${c.desc || ""}</p>
                <table class="spec-table">
                    <tr><td>Year</td><td>${c.year}</td></tr>
                    <tr><td>Mileage</td><td>${Number(c.mileage || 0).toLocaleString("en-US")} km</td></tr>
                    <tr><td>Fuel &amp; Power</td><td>${c.fuel} · ${c.power}</td></tr>
                    <tr><td>Gearbox</td><td>${c.trans}</td></tr>
                    <tr><td>Note</td><td>${c.reg || "—"}</td></tr>
                </table>
                <div style="display:flex;gap:0.6rem;flex-wrap:wrap;margin-top:1rem;">
                    <a href="tel:+38978272720" class="btn btn-primary btn-sm">Call 078-272-720</a>
                    ${c.igUrl ? `<a href="${c.igUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">Instagram Post ↗</a>` : ""}
                    <button type="button" class="btn btn-dark btn-sm" id="detailShareBtn">Share to IG / FB</button>
                </div>
            </div>
        `;
        $("#carModal").hidden = false;
        $("#detailShareBtn").addEventListener("click", () => {
            $("#carModal").hidden = true;
            openShareModal(c.id);
        });
    }

    function toggleCompare(id) {
        const idx = state.compareIds.indexOf(id);
        if (idx >= 0) {
            state.compareIds.splice(idx, 1);
        } else {
            if (state.compareIds.length >= 3) {
                toast("Maximum 3 vehicles can be compared.");
                return;
            }
            state.compareIds.push(id);
        }
        $("#compareCount").textContent = String(state.compareIds.length);
        renderInventory();
    }

    function renderCompareModal() {
        const list = state.compareIds.map((id) => state.cars.find((c) => c.id === id)).filter(Boolean);
        if (!list.length) {
            $("#compareBody").innerHTML = `<p class="muted-p">Select up to 3 vehicles from the inventory using "+ Compare".</p>`;
            return;
        }
        const rows = [
            ["Price", (c) => formatEur(c.price)],
            ["Est. Bank Rate", (c) => calcMonthly(c.price) ? `~€${calcMonthly(c.price)}/mo` : "On Request"],
            ["Year", (c) => c.year],
            ["Mileage", (c) => `${Number(c.mileage || 0).toLocaleString("en-US")} km`],
            ["Fuel & Power", (c) => `${c.fuel} · ${c.power}`],
            ["Gearbox", (c) => c.trans],
            ["Status", (c) => c.status]
        ];
        $("#compareBody").innerHTML = `
            <table class="compare-table">
                <thead>
                    <tr>
                        <th>Spec</th>
                        ${list.map((c) => `<th>${c.make} ${c.model}</th>`).join("")}
                    </tr>
                </thead>
                <tbody>
                    ${rows.map(([label, fn]) => `<tr><td><strong>${label}</strong></td>${list.map((c) => `<td>${fn(c)}</td>`).join("")}</tr>`).join("")}
                </tbody>
            </table>
        `;
    }

    /* Admin CRUD */
    function renderAdminList() {
        $("#adminStockCount").textContent = String(state.cars.length);
        $("#adminStockList").innerHTML = state.cars.map((c) => `
            <div class="admin-stock-row">
                <img src="${(c.photos && c.photos[0]) || "assets/cars/audi-q4-etron.jpg"}" alt="${c.model}">
                <div>
                    <strong>${c.make} ${c.model} (${c.year})</strong>
                    <div style="font-size:0.78rem;color:var(--muted);">${formatEur(c.price)} · ${Number(c.mileage || 0).toLocaleString("en-US")} km · <b>${c.status}</b></div>
                    <div class="admin-row-actions">
                        <button type="button" class="btn btn-outline btn-xs admin-edit-btn" data-id="${c.id}">Edit</button>
                        <button type="button" class="btn btn-ig btn-xs admin-share-btn" data-id="${c.id}">Share IG / FB</button>
                        <button type="button" class="btn btn-danger btn-xs admin-del-btn" data-id="${c.id}">Delete</button>
                    </div>
                </div>
            </div>
        `).join("");

        $$(".admin-edit-btn").forEach((b) => b.addEventListener("click", () => startEditCar(b.dataset.id)));
        $$(".admin-share-btn").forEach((b) => b.addEventListener("click", () => openShareModal(b.dataset.id)));
        $$(".admin-del-btn").forEach((b) => b.addEventListener("click", () => deleteCar(b.dataset.id)));
    }

    function resetCrudForm() {
        $("#carCrudForm").reset();
        $("#crudId").value = "";
        $("#crudFormTitle").textContent = "Add New Vehicle";
        $("#cancelEditBtn").hidden = true;
        state.uploadedPhotos = [];
        $("#uploadThumbs").innerHTML = "";
    }

    function startEditCar(id) {
        const c = state.cars.find((x) => x.id === id);
        if (!c) return;
        $("#crudId").value = c.id;
        $("#crudMake").value = c.make;
        $("#crudModel").value = c.model;
        $("#crudYear").value = c.year;
        $("#crudPrice").value = c.price;
        $("#crudMileage").value = c.mileage;
        $("#crudFuel").value = c.fuel;
        $("#crudPower").value = c.power;
        $("#crudTrans").value = c.trans;
        $("#crudStatus").value = c.status;
        $("#crudReg").value = c.reg || "";
        $("#crudDesc").value = c.desc || "";
        state.uploadedPhotos = [...(c.photos || [])];
        renderUploadThumbs();
        $("#crudFormTitle").textContent = `Editing: ${c.make} ${c.model}`;
        $("#cancelEditBtn").hidden = false;
    }

    function deleteCar(id) {
        state.cars = state.cars.filter((c) => c.id !== id);
        state.compareIds = state.compareIds.filter((cid) => cid !== id);
        saveCars();
        populateMakeSelects();
        renderInventory();
        renderAdminList();
        toast("Vehicle removed from stock.");
    }

    function renderUploadThumbs() {
        $("#uploadThumbs").innerHTML = state.uploadedPhotos.map((src) => `<img src="${src}" alt="Upload preview">`).join("");
    }

    function compressImageFile(file) {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => {
                const img = new Image();
                img.onload = () => {
                    const maxW = 1400;
                    const scale = img.width > maxW ? maxW / img.width : 1;
                    const canvas = document.createElement("canvas");
                    canvas.width = Math.round(img.width * scale);
                    canvas.height = Math.round(img.height * scale);
                    canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
                    resolve(canvas.toDataURL("image/jpeg", 0.86));
                };
                img.onerror = () => resolve(reader.result);
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    async function handlePhotoFiles(fileList) {
        const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
        if (!files.length) return;
        const encoded = await Promise.all(files.map(compressImageFile));
        state.uploadedPhotos = state.uploadedPhotos.concat(encoded);
        renderUploadThumbs();
        toast(`${files.length} photo(s) ready for listing & Instagram import.`);
    }

    function saveCrudVehicle(openShareAfter) {
        const make = $("#crudMake").value.trim();
        const model = $("#crudModel").value.trim();
        if (!make || !model) {
            toast("Please enter both Make and Model.");
            return;
        }
        const editId = $("#crudId").value;
        const existing = editId ? state.cars.find((c) => c.id === editId) : null;
        const photos = state.uploadedPhotos.length
            ? [...state.uploadedPhotos]
            : (existing && existing.photos && existing.photos.length ? existing.photos : ["assets/cars/audi-q4-etron.jpg"]);

        const payload = {
            id: editId || `enzo-${Date.now()}`,
            make,
            model,
            year: Number($("#crudYear").value || 2021),
            price: Number($("#crudPrice").value || 0),
            mileage: Number($("#crudMileage").value || 0),
            fuel: $("#crudFuel").value,
            power: $("#crudPower").value.trim() || "2.0 TDI",
            trans: $("#crudTrans").value,
            status: $("#crudStatus").value,
            reg: $("#crudReg").value.trim(),
            desc: $("#crudDesc").value.trim(),
            photos
        };

        if (existing) {
            const idx = state.cars.findIndex((c) => c.id === editId);
            state.cars[idx] = payload;
            toast("Vehicle updated ✓");
        } else {
            state.cars.unshift(payload);
            toast("Vehicle added to stock ✓");
        }

        saveCars();
        populateMakeSelects();
        renderInventory();
        renderAdminList();
        resetCrudForm();

        if (openShareAfter) {
            openShareModal(payload.id);
        }
    }

    /* Social Share Studio (Instagram & Facebook Direct File Import) */
    function buildSocialCaption(car, platform) {
        const priceLine = car.price > 0 ? `💶 Цена: ${formatEur(car.price)}` : `💶 Цена: По договор / Инбокс`;
        const base = [
            `🚘 ${car.make.toUpperCase()} ${car.model} (${car.year})`,
            `⚙️ ${car.fuel} · ${car.power} · ${car.trans}`,
            `🛣️ ${Number(car.mileage || 0).toLocaleString("en-US")} km`,
            car.reg ? `📋 ${car.reg}` : "",
            priceLine,
            `🏦 МОЖНОСТ ЗА ФИНАНСИРАЊЕ ПРЕКУ БАНКА (според услови на банка)`,
            ``,
            car.desc ? `${car.desc}\n` : "",
            `📞 078-272-720 · 071-324-294`,
            `📍 Бул. Христијан Тодоровски Карпош 112, Скопје`,
            `⏱️ Пон–Саб 09:00–19:00`,
            ``,
            platform === "instagram"
                ? `#AutoEnzoo #AutoPlacEnzoo #Skopje #Automobili #KoliVoSkopje #${car.make.replace(/\s+/g, "")}`
                : `🌐 Повеќе возила на нашата веб-страница!`
        ];
        return base.filter((line, i, arr) => !(line === "" && arr[i - 1] === "")).join("\n");
    }

    async function photosToFiles(car, singleOnly) {
        let urls = (car.photos && car.photos.length) ? car.photos : ["assets/cars/audi-q4-etron.jpg"];
        if (singleOnly) urls = [urls[0]];
        const files = [];
        for (let i = 0; i < urls.length; i++) {
            const resp = await fetch(urls[i]);
            const blob = await resp.blob();
            const ext = (blob.type && blob.type.includes("png")) ? "png" : "jpg";
            const safeName = `${car.make}-${car.model}-${i + 1}.${ext}`.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
            files.push(new File([blob], safeName, { type: blob.type || "image/jpeg" }));
        }
        return files;
    }

    function updateShareDiagnostics(files) {
        const hasShare = typeof navigator.share === "function";
        const canShareFiles = hasShare && typeof navigator.canShare === "function" && navigator.canShare({ files });
        const secure = window.isSecureContext;
        const box = $("#shareDiagnostics");
        box.innerHTML = `
            <strong>Live App Import Status:</strong>
            <div>• Web Share API: <b>${hasShare ? "Available" : "Not available"}</b> · Secure Context: <b>${secure ? "Yes" : "No"}</b></div>
            <div>• Direct Photo File Import (<code>canShare({ files })</code>): <b>${canShareFiles ? "READY (opens native Share Sheet to Instagram/Facebook)" : "Desktop Fallback Active (downloads photos + copies caption + opens app)"}</b></div>
        `;
        return canShareFiles;
    }

    async function openShareModal(carId) {
        const car = state.cars.find((c) => c.id === carId);
        if (!car) return;
        state.shareCarId = carId;
        $("#shareCarTitle").textContent = `Share: ${car.make} ${car.model}`;
        $("#sharePreviewImg").src = (car.photos && car.photos[0]) || "assets/cars/audi-q4-etron.jpg";
        $("#sharePhotoCount").textContent = `${(car.photos || []).length || 1} photo(s) ready`;
        $("#shareSinglePhotoCheck").checked = false;
        $("#shareFeedback").hidden = true;
        $("#pcWebGuide").hidden = true;
        setSharePlatform(state.sharePlatform);
        $("#shareModal").hidden = false;

        try {
            const files = await photosToFiles(car, $("#shareSinglePhotoCheck").checked);
            updateShareDiagnostics(files);
        } catch {
            $("#shareDiagnostics").textContent = "Photo conversion fallback ready.";
        }
    }

    function setSharePlatform(platform) {
        state.sharePlatform = platform;
        $$(".plat-btn").forEach((b) => b.classList.toggle("active", b.dataset.platform === platform));
        const car = state.cars.find((c) => c.id === state.shareCarId);
        if (!car) return;
        const caption = buildSocialCaption(car, platform);
        $("#shareCaption").value = caption;
        $("#sharePreviewText").textContent = caption;
        $("#sharePreviewPlatform").textContent = platform === "instagram" ? "Instagram Preview" : "Facebook Preview";
        $("#triggerNativeShareBtn").textContent = platform === "instagram"
            ? "Import Photos & Open App Sheet (Mobile) →"
            : "Import Photos & Share via App Sheet (Mobile) →";
        $("#triggerPcWebBtn").textContent = platform === "instagram"
            ? "Open Instagram Web & Prepare Files (PC) ↗"
            : "Open Facebook Web & Prepare Files (PC) ↗";
    }

    function fileToPngBlob(file) {
        return new Promise((resolve, reject) => {
            const url = URL.createObjectURL(file);
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement("canvas");
                canvas.width = img.naturalWidth || img.width;
                canvas.height = img.naturalHeight || img.height;
                canvas.getContext("2d").drawImage(img, 0, 0);
                URL.revokeObjectURL(url);
                canvas.toBlob((blob) => {
                    if (blob) resolve(blob);
                    else reject(new Error("PNG conversion failed"));
                }, "image/png");
            };
            img.onerror = () => {
                URL.revokeObjectURL(url);
                reject(new Error("Image load failed"));
            };
            img.src = url;
        });
    }

    async function copyLeadImageToClipboard(file) {
        if (!navigator.clipboard || typeof ClipboardItem === "undefined") {
            return false;
        }
        try {
            const pngBlob = await fileToPngBlob(file);
            await navigator.clipboard.write([new ClipboardItem({ "image/png": pngBlob })]);
            return true;
        } catch {
            return false;
        }
    }

    async function executePcWebImport() {
        const car = state.cars.find((c) => c.id === state.shareCarId);
        if (!car) return;
        const caption = $("#shareCaption").value;
        const feedback = $("#shareFeedback");
        const guide = $("#pcWebGuide");

        try {
            await navigator.clipboard.writeText(caption);
        } catch {
            // ignore clipboard failure
        }

        const files = await photosToFiles(car, $("#shareSinglePhotoCheck").checked);
        triggerDownloadFiles(files);

        const isIg = state.sharePlatform === "instagram";
        const webUrl = isIg
            ? "https://www.instagram.com/"
            : "https://www.facebook.com/209899776227105";
        window.open(webUrl, "_blank", "noopener");

        feedback.className = "inline-feedback";
        feedback.innerHTML = `PC Web Export ready: <b>${files.length}</b> photo(s) downloaded, caption copied to clipboard, and <b>${isIg ? "Instagram Web" : "Facebook Web"}</b> opened.`;
        feedback.hidden = false;

        guide.innerHTML = isIg
            ? `<strong>Quick PC Upload Steps (Instagram Web):</strong>
               <ol>
                 <li>In the Instagram tab, click <b>+ Create</b> (left menu).</li>
                 <li>Drag the downloaded <code>${files[0].name}</code>${files.length > 1 ? ` (+${files.length - 1} more)` : ""} from your Downloads bar into the upload window.</li>
                 <li>Click Next → press <b>Ctrl+V</b> in the caption box (already copied) and publish!</li>
               </ol>`
            : `<strong>Quick PC Upload Steps (Facebook Web):</strong>
               <ol>
                 <li>In the Facebook tab, open <b>Create post</b> → <b>Photo/video</b>.</li>
                 <li>Drop the downloaded <code>${files[0].name}</code> or click <b>Copy Lead Photo (Ctrl+V)</b> above and press <b>Ctrl+V</b> directly inside the post box.</li>
                 <li>Paste the caption (already copied) and click <b>Post</b>!</li>
               </ol>`;
        guide.hidden = false;
    }

    function triggerDownloadFiles(files) {
        files.forEach((f) => {
            const url = URL.createObjectURL(f);
            const a = document.createElement("a");
            a.href = url;
            a.download = f.name;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 4000);
        });
    }

    async function executeSocialShare() {
        const car = state.cars.find((c) => c.id === state.shareCarId);
        if (!car) return;
        const caption = $("#shareCaption").value;
        const feedback = $("#shareFeedback");

        try {
            await navigator.clipboard.writeText(caption);
        } catch {
            // ignore clipboard failure
        }

        const files = await photosToFiles(car, $("#shareSinglePhotoCheck").checked);
        const canShareFiles = typeof navigator.share === "function"
            && typeof navigator.canShare === "function"
            && navigator.canShare({ files });

        if (canShareFiles) {
            try {
                await navigator.share({
                    files,
                    title: `${car.make} ${car.model} (${car.year}) — Auto Enzoo`,
                    text: caption
                });
                feedback.className = "inline-feedback";
                feedback.textContent = "Native Share Sheet opened with car photos attached and caption copied!";
                feedback.hidden = false;
                return;
            } catch (err) {
                if (err && err.name === "AbortError") return;
            }
        }

        // Desktop / unsupported Web Share Files fallback
        triggerDownloadFiles(files);
        const targetUrl = state.sharePlatform === "instagram"
            ? "https://www.instagram.com/"
            : `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(caption)}`;

        feedback.className = "inline-feedback";
        feedback.innerHTML = `Caption copied &amp; <b>${files.length}</b> photo(s) downloaded! Desktop browsers don't allow direct app file injection—<a href="${targetUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;">open ${state.sharePlatform === "instagram" ? "Instagram" : "Facebook"} now</a> and drop the downloaded photo(s) + paste. (Test on mobile Safari/Chrome over HTTPS for direct app share-sheet import.)`;
        feedback.hidden = false;
    }

    /* Language & Leasing Calc */
    function applyLang(lang) {
        if (!I18N[lang]) lang = "en";
        state.lang = lang;
        localStorage.setItem("enzo_lang", lang);
        const dict = I18N[lang];
        $$("[data-i18n]").forEach((el) => {
            const k = el.dataset.i18n;
            if (dict[k]) el.textContent = dict[k];
        });
        $$(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
        populateMakeSelects();
    }

    function updateLeaseCalc() {
        const price = Number($("#calcPrice").value || 0);
        state.downPct = Number($("#calcDown").value);
        state.months = Number($("#calcMonths").value);
        $("#calcDownLabel").textContent = `${state.downPct}%`;
        $("#calcMonthsLabel").textContent = `${state.months} mo`;
        const financed = Math.round(price * (1 - state.downPct / 100));
        $("#calcFinancedOut").textContent = formatEur(financed);
        $("#calcMonthlyOut").textContent = price > 0 ? `€${calcMonthly(price)} / mo` : "—";
        renderInventory();
    }

    document.addEventListener("DOMContentLoaded", () => {
        state.cars = loadCars();
        populateMakeSelects();
        applyLang(state.lang);
        updateLeaseCalc();

        /* Language */
        $$(".lang-btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));

        /* Hero Search + Brand Pills */
        $("#heroSearchForm").addEventListener("submit", (e) => {
            e.preventDefault();
            $("#filterMake").value = $("#heroMake").value;
            $("#filterFuel").value = $("#heroFuel").value;
            $("#filterTrans").value = $("#heroTrans").value;
            $("#filterMaxPrice").value = $("#heroMaxPrice").value;
            renderInventory();
            $("#inventory").scrollIntoView({ behavior: "smooth" });
        });

        $$(".brand-pill").forEach((pill) => {
            pill.addEventListener("click", () => {
                $$(".brand-pill").forEach((p) => p.classList.toggle("active", p === pill));
                $("#filterMake").value = pill.dataset.make;
                renderInventory();
                $("#inventory").scrollIntoView({ behavior: "smooth" });
            });
        });

        /* Inventory Filters */
        ["#invSearchInput", "#invSort", "#hideSoldCheck", "#filterMake", "#filterFuel", "#filterTrans", "#filterYear", "#filterMaxPrice"].forEach((sel) => {
            $(sel).addEventListener("input", renderInventory);
            $(sel).addEventListener("change", renderInventory);
        });

        $("#resetFiltersBtn").addEventListener("click", () => {
            $("#invSearchInput").value = "";
            $("#filterMake").value = "all";
            $("#filterFuel").value = "all";
            $("#filterTrans").value = "all";
            $("#filterYear").value = "0";
            $("#filterMaxPrice").value = "999999";
            $("#hideSoldCheck").checked = true;
            $$(".brand-pill").forEach((p) => p.classList.toggle("active", p.dataset.make === "all"));
            renderInventory();
        });

        /* Leasing Calc & Trade-In */
        ["#calcPrice", "#calcDown", "#calcMonths"].forEach((sel) => $(sel).addEventListener("input", updateLeaseCalc));

        $("#tradeInForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const fb = $("#tradeFeedback");
            const body = encodeURIComponent(`Name: ${$("#tradeName").value}\nPhone: ${$("#tradePhone").value}\nVehicle / Request: ${$("#tradeCar").value}`);
            fb.innerHTML = `Request ready! <a href="mailto:info@autoenzoo.com?subject=Trade-In%20/%20Import%20Inquiry&body=${body}" style="text-decoration:underline;font-weight:700;">Send via Email</a> or call <b>078-272-720</b>.`;
            fb.hidden = false;
        });

        /* Compare & Details Modals */
        $("#closeCarModal").addEventListener("click", () => { $("#carModal").hidden = true; });
        $("#openCompareBtn").addEventListener("click", () => {
            renderCompareModal();
            $("#compareModal").hidden = false;
        });
        $("#closeCompareModal").addEventListener("click", () => { $("#compareModal").hidden = true; });
        $("#clearCompareBtn").addEventListener("click", () => {
            state.compareIds = [];
            $("#compareCount").textContent = "0";
            renderInventory();
            renderCompareModal();
        });

        /* Admin Modal & Auth */
        function openAdmin() {
            $("#adminModal").hidden = false;
            $("#adminAuthBox").hidden = state.adminUnlocked;
            $("#adminWorkspace").hidden = !state.adminUnlocked;
            if (state.adminUnlocked) renderAdminList();
        }
        $("#openAdminBtn").addEventListener("click", openAdmin);
        $("#footerAdminBtn").addEventListener("click", openAdmin);
        $("#closeAdminModal").addEventListener("click", () => { $("#adminModal").hidden = true; });

        $("#adminPinForm").addEventListener("submit", (e) => {
            e.preventDefault();
            if ($("#adminPinInput").value.trim() === ADMIN_PIN) {
                state.adminUnlocked = true;
                sessionStorage.setItem("enzo_admin_ok", "1");
                $("#pinError").hidden = true;
                openAdmin();
            } else {
                $("#pinError").hidden = false;
            }
        });

        $("#resetDemoBtn").addEventListener("click", () => {
            state.cars = JSON.parse(JSON.stringify(DEFAULT_CARS));
            saveCars();
            populateMakeSelects();
            renderInventory();
            if (state.adminUnlocked) renderAdminList();
            toast("Demo inventory restored.");
        });

        /* Photo Upload & CRUD */
        $("#crudPhotos").addEventListener("change", (e) => handlePhotoFiles(e.target.files));
        const dz = $("#photoDropzone");
        dz.addEventListener("dragover", (e) => { e.preventDefault(); });
        dz.addEventListener("drop", (e) => {
            e.preventDefault();
            handlePhotoFiles(e.dataTransfer.files);
        });

        $("#carCrudForm").addEventListener("submit", (e) => {
            e.preventDefault();
            saveCrudVehicle(false);
        });
        $("#saveAndShareBtn").addEventListener("click", () => saveCrudVehicle(true));
        $("#cancelEditBtn").addEventListener("click", resetCrudForm);

        /* Share Studio Events */
        $("#closeShareModal").addEventListener("click", () => { $("#shareModal").hidden = true; });
        $$(".plat-btn").forEach((b) => b.addEventListener("click", () => setSharePlatform(b.dataset.platform)));
        $("#shareCaption").addEventListener("input", () => {
            $("#sharePreviewText").textContent = $("#shareCaption").value;
        });
        $("#triggerNativeShareBtn").addEventListener("click", executeSocialShare);
        $("#triggerPcWebBtn").addEventListener("click", executePcWebImport);
        $("#shareSinglePhotoCheck").addEventListener("change", async () => {
            const car = state.cars.find((c) => c.id === state.shareCarId);
            if (!car) return;
            const singleOnly = $("#shareSinglePhotoCheck").checked;
            const total = (car.photos && car.photos.length) ? car.photos.length : 1;
            $("#sharePhotoCount").textContent = singleOnly ? "1 lead photo selected" : `${total} photo(s) ready`;
            const files = await photosToFiles(car, singleOnly);
            updateShareDiagnostics(files);
        });
        $("#copyCaptionOnlyBtn").addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText($("#shareCaption").value);
                toast("Caption copied ✓");
            } catch {
                toast("Unable to access clipboard");
            }
        });
        $("#copyImageClipboardBtn").addEventListener("click", async () => {
            const car = state.cars.find((c) => c.id === state.shareCarId);
            if (!car) return;
            const files = await photosToFiles(car);
            const ok = await copyLeadImageToClipboard(files[0]);
            toast(ok ? "Lead photo copied to clipboard (press Ctrl+V in Facebook) ✓" : "Image clipboard unsupported in this browser—use Download Photo(s)");
        });
        $("#downloadPhotosOnlyBtn").addEventListener("click", async () => {
            const car = state.cars.find((c) => c.id === state.shareCarId);
            if (!car) return;
            const files = await photosToFiles(car);
            triggerDownloadFiles(files);
            toast(`Downloaded ${files.length} photo(s) ✓`);
        });
    });
})();
