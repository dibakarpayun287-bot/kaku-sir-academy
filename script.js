const BACKEND_URL = 'http://localhost:3000/api';
let currentActiveView = 'class9'; 
let currentLang = 'en'; 

// Localized Content Dictionary
const localizationDictionary = {
    en: {
        navSirPortal: "Sir Portal",
        heroPill: "Smart Distribution Matrix Active",
        heroTitle: 'Kaku Sir\'s <br><span class="clip-gradient">Maths Academy</span>',
        heroDesc: "Access structured mathematical documentation, batch schedules, and specialized premium home-tuition service allocations.",
        tagAcademic: "Tuition Infrastructure", titleAcademic: "Batch Console Layout",
        tagBroadcast: "Broadcast Feed", titleBroadcast: "Live Announcements",
        btnSyncLive: "Sync Data",
        tabC9: "Class 9th", tabC10: "Class 10th", tabHome: "Home Service",
        headingC9: "Class 9th - Active Tuition Groups (Kaku Sir)", 
        headingC10: "Class 10th - Board Preparation Batches", 
        headingHome: "Premium Home-Service Route Allocations",
        footerCopy: "© 2026 MathsMatrix Terminal. All Rights Reserved.",
        serverError: "CRITICAL: Failed to link with node port 3000. Displaying static memory logs.",
        tagContact: "Direct Information", titleContact: "Contact Details",
        phoneLabel: "Call Directly (Kaku Sir)", addressLabel: "Offline Center Location",
        bookBtnText: "Book Slot Now",
        modalTitle: "Secure Home Tuition Slot",
        modalDesc: "Message or Call Kaku Sir directly to block this exclusive location shift route."
    },
    as: {
        navSirPortal: "ছাৰৰ প’ৰ্টেল",
        heroPill: "স্মাৰ্ট বেচ বিতৰণ সক্ৰিয় হৈ আছে",
        heroTitle: 'কাকু ছাৰৰ <br><span class="clip-gradient">গণিত একাডেমী</span>',
        heroDesc: "সহজ বুজাবুজিৰ বাবে প্ৰস্তুত কৰা নৱম আৰু দশম শ্ৰেণীৰ বেচ সময়সূচী আৰু ঘৰুৱা টিউচন সেৱাৰ বিৱৰণ ইয়াত লাভ কৰক।",
        tagAcademic: "টিউচন আন্তঃগাঁথনি", titleAcademic: "বেচ কন্সোল তালিকা",
        tagBroadcast: "লাইভ প্ৰসাৰণ", titleBroadcast: "জৰুৰী জাননীসমূহ",
        btnSyncLive: "তথ্য মিলাওক",
        tabC9: "নৱম শ্ৰেণী", tabC10: "দশম শ্ৰেণী", tabHome: "ঘৰুৱা সেৱা",
        headingC9: "নৱম শ্ৰেণী - সক্ৰিয় টিউচন গ্ৰুপসমূহ (কাকু ছাৰ)", 
        headingC10: "দশম শ্ৰেণী - বোৰ্ড পৰীক্ষাৰ প্ৰস্তুতি বেচ", 
        headingHome: "প্ৰিমিয়াম ঘৰুৱা টিউচন সেৱা বিতৰণ",
        footerCopy: "© 2026 অংকমেট্ৰিক্স টাৰ্মিনেল। সৰ্বস্বত্ব সংৰক্ষিত।",
        serverError: "ভুল: চাৰ্ভাৰৰ সৈতে সংযোগ কৰাত ব্যৰ্থ হৈছে। অনুগ্ৰহ কৰি পৰীক্ষা কৰক।",
        tagContact: "পোনপটীয়া যোগাযোগ", titleContact: "যোগাযোগৰ ঠিকনা",
        phoneLabel: "োনপটীয়াকৈ কল কৰক (কাকু ছাৰ)", addressLabel: "অফলাইন কেন্দ্ৰৰ স্থান",
        bookBtnText: "এতিয়াই বুক কৰক",
        modalTitle: "ঘৰুৱা টিউচন শ্লট বুক কৰক",
        modalDesc: "এই বিশেষ সুবিধা লাভ কৰিবলৈ পোনপটীয়াকৈ কাকু ছাৰৰ সৈতে মেছেজ বা কল কৰি যোগাযোগ কৰক।"
    }
};

// Batches Content Map Data Matrix
const tuitionInfrastructureDB = {
    en: {
        class9: [
            { title: "Class 9th - Group Alpha", info: "Days: Mon, Wed, Fri", time: "04:00 PM - 05:30 PM", status: "2 Seats Left", meta: "Batch 01 • Offline Center", footerLeft: "Mentor: Kaku Sir", footerRight: "Tamulani", color: "#10b981", type: "class" },
            { title: "Class 9th - Group Beta", info: "Days: Tue, Thu, Sat", time: "03:30 PM - 05:00 PM", status: "Seats Available", meta: "Batch 02 • Offline Center", footerLeft: "Mentor: Kaku Sir", footerRight: "Tamulani", color: "#0ea5e9", type: "class" }
        ],
        class10: [
            { title: "Class 10th - Group Boards X", info: "Days: Mon, Wed, Fri", time: "05:45 PM - 07:15 PM", status: "Batch Full", meta: "Batch 01 • Target 100/100", footerLeft: "Mentor: Kaku Sir", footerRight: "Tamulani", color: "#ef4444", type: "class" },
            { title: "Class 10th - Group Boards Y", info: "Days: Tue, Thu, Sat", time: "05:15 PM - 06:45 PM", status: "1 Seat Left", meta: "Batch 02 • Weekend Intensive", footerLeft: "Mentor: Kaku Sir", footerRight: "Tamulani", color: "#f59e0b", type: "class" }
        ],
        home: [
            { title: "Premium Home Service (Slot A)", info: "Personal Mentorship at Residence", time: "07:30 PM - 08:30 PM", status: "Allocated", meta: "One-on-One VIP Route", footerLeft: "Location: Majuli Region", footerRight: "VIP Service", color: "#a855f7", type: "home" },
            { title: "Premium Home Service (Slot B)", info: "Personal Mentorship at Residence", time: "01:30 PM - 02:45 PM (Sun)", status: "Slot Vacant", meta: "One-on-One VIP Route", footerLeft: "Contact Kaku Sir Directly", footerRight: "Vacant", color: "#10b981", type: "home" }
        ]
    },
    as: {
        class9: [
            { title: "নৱম শ্ৰেণী - গ্ৰুপ আলফা", info: "বাৰ: সোম, বুধ, শুক্ৰ", time: "আবেলি ০৪:০০ - ০৫:৩০ বজাত", status: "২টা চিট বাকী আছে", meta: "বেচ ০১ • অফলাইন কেন্দ্ৰ", footerLeft: "শিক্ষক: কাকু ছাৰ", footerRight: "তামুলীয়া", color: "#10b981", type: "class" },
            { title: "নৱম শ্ৰেণী - গ্ৰুপ বিটা", info: "বাৰ: মঙল, বৃহ, شني", time: "আবেলি ০৩:৩০ - ০৫:০০ বজাত", status: "চিট খালী আছে", meta: "বেচ ০২ • অফলাইন কেন্দ্ৰ", footerLeft: "শিক্ষক: কাকু ছাৰ", footerRight: "তামুলীয়া", color: "#0ea5e9", type: "class" }
        ],
        class10: [
            { title: "দশম শ্ৰেণী - বোৰ্ড গ্ৰুপ X", info: "বাৰ: সোম, বুধ, শুক্ৰ", time: "সন্ধিয়া ০৫:৪৫ - ০৭:১৫ বজাত", status: "বেচ সম্পূৰ্ণ ভৰ্তি", meta: "বেচ ০১ • লক্ষ্য ১০০/১০০", footerLeft: "শিক্ষক: কাকু ছাৰ", footerRight: "তামুলীয়া", color: "#ef4444", type: "class" },
            { title: "দশম শ্ৰেণী - বোৰ্ড গ্ৰুপ Y", info: "বাৰ: মঙল, বৃহ, শনি", time: "সন্ধিয়া ০৫:১৫ - ০৬:৪৫ বজাত", status: "১টা চিট বাকী আছে", meta: "বেচ ০২ • বিশেষ সাপ্তাহিক বেচ", footerLeft: "শিক্ষক: কাকু ছাৰ", footerRight: "তামুলীয়া", color: "#f59e0b", type: "class" }
        ],
        home: [
            { title: "প্ৰিমিয়াম ঘৰুৱা সেৱা (শ্লট A)", info: "ছাত্ৰৰ ঘৰত গৈ ব্যক্তিগতভাৱে শিক্ষাদান", time: "নিশা ০৭:৩০ - ০৮:৩০ বজাত", status: "বুক হৈ আছে", meta: "VIP এজনীয়া বিশেষ বেচ", footerLeft: "স্থান: মাজুলী অঞ্চল", footerRight: "VIP সেৱา", color: "#a855f7", type: "home" },
            { title: "প্ৰিমিয়াম ঘৰুৱা সেৱা (শ্লট B)", info: "ছাত্ৰৰ ঘৰত গৈ ব্যক্তিগতভাৱে শিক্ষাদান", time: "দুপৰীয়া ০১:৩০ - ০২:৪৫ বজাত (দেওবাৰ)", status: "খালী আছে", meta: "VIP এজনীয়া বিশেষ বেচ", footerLeft: "ছাৰৰ সৈতে পোনপটীয়া যোগাযোগ", footerRight: "খালী শ্লট", color: "#10b981", type: "home" }
        ]
    }
};

function setLanguage(langCode) {
    currentLang = langCode;
    document.getElementById('language-modal').style.display = 'none';
    document.getElementById('nav-lang-picker').value = langCode;

    const lex = localizationDictionary[langCode];
    document.getElementById('hero-pill').innerHTML = `<span class="pulse-dot"></span> ${lex.heroPill}`;
    document.getElementById('hero-title').innerHTML = lex.heroTitle;
    document.getElementById('hero-desc').innerText = lex.heroDesc;
    document.getElementById('section-tag-academic').innerText = lex.tagAcademic;
    document.getElementById('section-title-academic').innerHTML = `<i class="fa-solid fa-network-wired text-cyan"></i> ${lex.titleAcademic}`;
    document.getElementById('section-tag-broadcast').innerText = lex.tagBroadcast;
    document.getElementById('section-title-broadcast').innerHTML = `<i class="fa-solid fa-bolt text-amber"></i> ${lex.titleBroadcast}`;
    document.getElementById('btn-sync-live').innerHTML = `<i class="fa-solid fa-rotate"></i> ${lex.btnSyncLive}`;
    document.getElementById('tab-c9').innerText = lex.tabC9;
    document.getElementById('tab-c10').innerText = lex.tabC10;
    document.getElementById('tab-home').innerText = lex.tabHome;
    document.getElementById('footer-copy').innerText = lex.footerCopy;
    
    document.getElementById('section-tag-contact').innerText = lex.tagContact;
    document.getElementById('section-title-contact').innerHTML = `<i class="fa-solid fa-address-card text-cyan"></i> ${lex.titleContact}`;
    document.getElementById('contact-phone-label').innerText = lex.phoneLabel;
    document.getElementById('contact-address-label').innerText = lex.addressLabel;
    
    document.getElementById('booking-modal-title').innerText = lex.modalTitle;
    document.getElementById('booking-modal-desc').innerText = lex.modalDesc;

    renderConsoleView(currentActiveView);
    fetchLiveNotice();
}

async function fetchLiveNotice() {
    const statusBox = document.getElementById('notice-status-box');
    const textNode = document.getElementById('notice-text');
    const dateNode = document.getElementById('notice-date');
    const lex = localizationDictionary[currentLang];
    
    try {
        statusBox.classList.remove('terminal-error-state');
        const response = await fetch(`${BACKEND_URL}/notice`);
        if(!response.ok) throw new Error();
        const data = await response.json();
        textNode.innerText = `[sir_broadcast]: "${data.text}"`;
        dateNode.innerText = `>> Sync: ${data.date} | Node: ONLINE`;
    } catch (err) {
        statusBox.classList.add('terminal-error-state');
        textNode.innerText = lex.serverError;
        dateNode.innerText = `>> Status: LOCAL_OFFLINE_MODE`;
    }
}

function renderConsoleView(viewKey) {
    const displayGrid = document.getElementById('dynamic-resource-grid');
    const headingText = document.getElementById('current-view-heading');
    const lex = localizationDictionary[currentLang];
    
    if(viewKey === 'class9') headingText.innerText = lex.headingC9;
    else if(viewKey === 'class10') headingText.innerText = lex.headingC10;
    else headingText.innerText = lex.headingHome;
    
    displayGrid.innerHTML = ''; 
    const dataset = tuitionInfrastructureDB[currentLang][viewKey];
    
    dataset.forEach(card => {
        const node = document.createElement('div');
        node.className = 'node-item-card';
        
        let actionButtonHTML = '';
        if(card.type === 'home') {
            actionButtonHTML = `<button class="card-booking-action-btn" onclick="openBookingModal()"><i class="fa-regular fa-calendar-check"></i> ${lex.bookBtnText}</button>`;
        }

        node.innerHTML = `
            <div>
                <span class="node-item-meta" style="color: ${card.color}; font-weight:bold; letter-spacing:0.05em;">[${card.status}]</span>
                <div class="node-item-title" style="font-size:1.2rem; margin-top:0.25rem;">${card.title}</div>
                <p style="font-size:0.85rem; color:var(--text-muted); margin-top:0.5rem;"><i class="fa-regular fa-calendar-days"></i> ${card.info}</p>
                <p style="font-size:1.05rem; color:var(--cyan-glow); font-weight:700; margin-top:0.5rem;"><i class="fa-regular fa-clock"></i> ${card.time}</p>
                <p style="font-size:0.75rem; color: #475569; margin-top:0.25rem; font-family:monospace;">${card.meta}</p>
                ${actionButtonHTML}
            </div>
            <div style="margin-top:1.5rem; padding-top:0.75rem; border-top:1px solid var(--border-smooth); display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-muted);">
                <span>${card.footerLeft}</span>
                <span style="background:rgba(255,255,255,0.05); padding:0.1rem 0.4rem; border-radius:4px;">${card.footerRight}</span>
            </div>
        `;
        displayGrid.appendChild(node);
    });
}

function openBookingModal() {
    document.getElementById('booking-modal').style.display = 'flex';
}

function closeBookingModal() {
    document.getElementById('booking-modal').style.display = 'none';
}

function switchControlView(selectedView) {
    currentActiveView = selectedView;
    document.getElementById('tab-c9').classList.toggle('active', selectedView === 'class9');
    document.getElementById('tab-c10').classList.toggle('active', selectedView === 'class10');
    document.getElementById('tab-home').classList.toggle('active', selectedView === 'home');
    renderConsoleView(selectedView);
}

function refreshCurrentResources() {
    renderConsoleView(currentActiveView);
}

window.onload = () => {
    renderConsoleView('class9');
};