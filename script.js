// Language translations
const translations = {
    en: {
        appTitle: "G-Pulse",
        profileTitle: "Emergency Profile",
        fullName: "Full Name*",
        selectBloodType: "Select Blood Type*",
        allergies: "Allergies",
        medicalConditions: "Medical Conditions",
        emergencyContact: "Emergency Contact*",
        saveProfile: "Save Profile",
        locationTitle: "Location",
        selectDistrict: "-- Select District --",
        servicesTitle: "Emergency Services",
        voiceCommand: "Voice Command",
        voiceInstructions: 'Say "Help", "Police" or "Ambulance"',
        police: "Police",
        ambulance: "Ambulance",
        fire: "Fire",
        emergency: "EMERGENCY",
        emergencyID: "Emergency ID",
        profileSaved: "Profile saved!",
        usingDefaultNumber: "Using general emergency number",
        serviceContacted: "{{service}} contacted!",
        voiceNotSupported: "Voice commands not supported",
        listening: "Listening..."
    },
    zh: {
        appTitle: "G-Pulse 紧急应用",
        profileTitle: "紧急资料",
        fullName: "全名*",
        selectBloodType: "选择血型*",
        allergies: "过敏",
        medicalConditions: "医疗状况",
        emergencyContact: "紧急联系人*",
        saveProfile: "保存资料",
        locationTitle: "位置",
        selectDistrict: "-- 选择地区 --",
        servicesTitle: "紧急服务",
        voiceCommand: "语音指令",
        voiceInstructions: '说"帮助"、"警察"或"救护车"',
        police: "警察",
        ambulance: "救护车",
        fire: "消防",
        emergency: "紧急情况",
        emergencyID: "紧急身份证",
        profileSaved: "资料已保存！",
        usingDefaultNumber: "使用通用紧急号码",
        serviceContacted: "已联系{{service}}！",
        voiceNotSupported: "不支持语音指令",
        listening: "正在聆听..."
    },
    ms: {
        appTitle: "G-Pulse",
        profileTitle: "Profil Kecemasan",
        fullName: "Nama Penuh*",
        selectBloodType: "Pilih Jenis Darah*",
        allergies: "Alahan",
        medicalConditions: "Masalah Kesihatan",
        emergencyContact: "Kontak Kecemasan*",
        saveProfile: "Simpan Profil",
        locationTitle: "Lokasi",
        selectDistrict: "-- Pilih Daerah --",
        servicesTitle: "Perkhidmatan Kecemasan",
        voiceCommand: "Arahan Suara",
        voiceInstructions: 'Kata "Tolong", "Polis" atau "Ambulan"',
        police: "Polis",
        ambulance: "Ambulan",
        fire: "Bomba",
        emergency: "KEADAAN KEAMANAN",
        emergencyID: "ID Kecemasan",
        profileSaved: "Profil disimpan!",
        usingDefaultNumber: "Menggunakan nombor kecemasan umum",
        serviceContacted: "{{service}} dihubungi!",
        voiceNotSupported: "Arahan suara tidak disokong",
        listening: "Mendengar..."
    }
};

// Set language
function setLanguage(lang) {
    document.documentElement.lang = lang;
    localStorage.setItem('language', lang);
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        el.textContent = translations[lang][key] || translations['en'][key];
    });
    
    // Update all placeholder texts
    document.querySelectorAll('[data-placeholder]').forEach(el => {
        const key = el.getAttribute('data-placeholder');
        el.placeholder = translations[lang][key] || translations['en'][key];
    });
}

// Initialize language
const savedLang = localStorage.getItem('language') || 'en';
setLanguage(savedLang);

// Language selector
document.querySelectorAll('.language-selector button').forEach(btn => {
    btn.addEventListener('click', () => {
        setLanguage(btn.dataset.lang);
    });
});

// Emergency numbers and core functionality
const emergencyNumbers = {
    police: {
        kota_bharu: '097485522', bachok: '097788222', machang: '09751222',
        pasir_mas: '097908222', pasir_puteh: '097867222', tanah_merah: '099556222',
        tumpat: '097257222', gua_musang: '099121222', kuala_krai: '099660675',
        jeli: '099440204', default: '999'
    },
    ambulance: {
        kota_bharu: '097474000', bachok: '097788999', machang: '09741300',
        pasir_mas: '097908333', pasir_puteh: '099557333', tanah_merah: '099440092',
        tumpat: '097257533', gua_musang: '099121133', kuala_krai: '099663333',
        jeli: '099443300', default: '999'
    },
    fire: {
        kota_bharu: '097484444', bachok: '097788444', machang: '09752444',
        pasir_mas: '097909444', pasir_puteh: '097867444', tanah_merah: '099556444',
        tumpat: '097257444', gua_musang: '099121444', kuala_krai: '099666444',
        jeli: '099440444', default: '994'
    }
};

document.getElementById('emergencyForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const profile = {
        name: document.getElementById('name').value,
        bloodType: document.getElementById('bloodType').value,
        allergies: document.getElementById('allergies').value || translations[localStorage.getItem('language') || 'en']['none'],
        conditions: document.getElementById('conditions').value || translations[localStorage.getItem('language') || 'en']['none'],
        contact: document.getElementById('emergencyContact').value,
        lastUpdated: new Date().toLocaleString()
    };
    localStorage.setItem('emergencyProfile', JSON.stringify(profile));
    showStatus('profileStatus', translations[localStorage.getItem('language') || 'en']['profileSaved'], 'success');
    generateQRCode();
});

function generateQRCode() {
    const profile = JSON.parse(localStorage.getItem('emergencyProfile'));
    const lang = localStorage.getItem('language') || 'en';
    document.getElementById('qrcode').innerHTML = '';
    new QRCode(document.getElementById('qrcode'), {
        text: `${translations[lang]['appTitle']}\n\n${translations[lang]['fullName']}: ${profile.name}\n${translations[lang]['selectBloodType']}: ${profile.bloodType}\n${translations[lang]['allergies']}: ${profile.allergies}\n${translations[lang]['medicalConditions']}: ${profile.conditions}\n${translations[lang]['emergencyContact']}: ${profile.contact}`,
        width: 180, height: 180, colorDark: "#e74c3c", colorLight: "#ffffff"
    });
}

function triggerEmergency(type) {
    const district = document.getElementById('districtSelect').value;
    const profile = JSON.parse(localStorage.getItem('emergencyProfile')) || {};
    const lang = localStorage.getItem('language') || 'en';
    const number = emergencyNumbers[type][district] || emergencyNumbers[type].default;
    const service = translations[lang][type] || type;

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            window.open(`tel:${number}`);
            if (profile.contact) {
                const message = `[G-Pulse] ${service} ${translations[lang]['calledFor'] || 'called for'} ${profile.name || translations[lang]['user'] || 'user'}.\n${translations[lang]['location'] || 'Location'}: https://maps.google.com/?q=${position.coords.latitude},${position.coords.longitude}`;
                window.open(`sms:${profile.contact}?body=${encodeURIComponent(message)}`);
            }
            showStatus('alertStatus', translations[lang]['serviceContacted'].replace('{{service}}', service), 'success');
        }, () => {
            window.open(`tel:${number}`);
            showStatus('alertStatus', translations[lang]['serviceContacted'].replace('{{service}}', service), 'success');
        });
    } else {
        window.open(`tel:${number}`);
        showStatus('alertStatus', translations[lang]['serviceContacted'].replace('{{service}}', service), 'success');
    }
}

document.getElementById('voiceBtn').addEventListener('click', function() {
    if (!('webkitSpeechRecognition' in window)) {
        document.getElementById('voiceStatus').textContent = translations[localStorage.getItem('language') || 'en']['voiceNotSupported'];
        return;
    }
    const recognition = new webkitSpeechRecognition();
    recognition.lang = localStorage.getItem('language') === 'zh' ? 'zh-CN' : 
                      localStorage.getItem('language') === 'ms' ? 'ms-MY' : 'en-US';
    recognition.onresult = function(e) {
        const cmd = e.results[0][0].transcript.toLowerCase();
        if (cmd.includes('help') || cmd.includes('帮助') || cmd.includes('tolong')) triggerEmergency('general');
        else if (cmd.includes('police') || cmd.includes('警察') || cmd.includes('polis')) triggerEmergency('police');
        else if (cmd.includes('ambulance') || cmd.includes('救护车') || cmd.includes('ambulan')) triggerEmergency('ambulance');
        else if (cmd.includes('fire') || cmd.includes('消防') || cmd.includes('bomba')) triggerEmergency('fire');
    };
    recognition.start();
    document.getElementById('voiceStatus').textContent = translations[localStorage.getItem('language') || 'en']['listening'];
});

document.getElementById('policeBtn').addEventListener('click', () => triggerEmergency('police'));
document.getElementById('ambulanceBtn').addEventListener('click', () => triggerEmergency('ambulance'));
document.getElementById('fireBtn').addEventListener('click', () => triggerEmergency('fire'));
document.getElementById('manualBtn').addEventListener('click', () => triggerEmergency('general'));

function showStatus(id, msg, type) {
    const el = document.getElementById(id);
    el.textContent = msg;
    el.className = `status ${type}`;
    el.classList.remove('hidden');
    setTimeout(() => el.classList.add('hidden'), 5000);
}

// Load saved profile and set language
if (localStorage.getItem('emergencyProfile')) {
    const profile = JSON.parse(localStorage.getItem('emergencyProfile'));
    document.getElementById('name').value = profile.name || '';
    document.getElementById('bloodType').value = profile.bloodType || '';
    document.getElementById('allergies').value = profile.allergies || '';
    document.getElementById('conditions').value = profile.conditions || '';
    document.getElementById('emergencyContact').value = profile.contact || '';
    if (profile.name) generateQRCode();
}

// Add "none" translations
translations.en.none = "None";
translations.zh.none = "无";
translations.ms.none = "Tiada";
translations.en.calledFor = "called for";
translations.zh.calledFor = "呼叫";
translations.ms.calledFor = "dipanggil untuk";
translations.en.user = "user";
translations.zh.user = "用户";
translations.ms.user = "pengguna";
translations.en.location = "Location";
translations.zh.location = "位置";
translations.ms.location = "Lokasi";
