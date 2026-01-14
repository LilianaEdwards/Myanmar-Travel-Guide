let lang = "en";
let visibleCount = 5;

const places = [

/* ===================== YANGON ===================== */
{
  id: 1,
  cityKey: "Yangon",
  city: { en: "Yangon", mm: "ရန်ကုန်" },
  category: "Temple",
  name: { en: "Shwedagon Pagoda", mm: "ရွှေတိဂုံစေတီတော်" },
  location: {
    en: "Dagon Township, Singuttara Hill",
    mm: "ဒဂုံမြို့နယ်၊ စင်္ဂုတ္တရာတောင်"
  },
  description: {
    en: "Most sacred Buddhist pagoda in Myanmar.",
    mm: "မြန်မာနိုင်ငံ၏ အထင်ရှားဆုံး စေတီတော်ဖြစ်သည်။"
  }
},
{
  id: 2,
  cityKey: "Yangon",
  city: { en: "Yangon", mm: "ရန်ကုန်" },
  category: "Nature",
  name: { en: "Kandawgyi Lake", mm: "ကန်တော်ကြီးကန်" },
  location: {
    en: "Bahan Township",
    mm: "ဗဟန်းမြို့နယ်"
  },
  description: {
    en: "Scenic lake with Shwedagon Pagoda views.",
    mm: "ရွှေတိဂုံစေတီမြင်ကွင်းပါရှိသော သာယာလှပသည့် ကန်"
  }
},
{
  id: 3,
  cityKey: "Yangon",
  city: { en: "Yangon", mm: "ရန်ကုန်" },
  category: "Historical",
  name: { en: "Bogyoke Aung San Market", mm: "ဗိုလ်ချုပ်အောင်ဆန်းစျေး" },
  location: {
    en: "Pabedan Township",
    mm: "ပန်းဘဲတန်းမြို့နယ်"
  },
  description: {
    en: "Major market for handicrafts and souvenirs.",
    mm: "လက်မှုပစ္စည်းများနှင့် အမှတ်တရပစ္စည်းများ ဝယ်ယူနိုင်သော စျေးကြီး"
  }
},

/* ===================== BAGAN ===================== */
{
  id: 4,
  cityKey: "Bagan",
  city: { en: "Bagan", mm: "ပုဂံ" },
  category: "Temple",
  name: { en: "Bagan Archaeological Zone", mm: "ပုဂံရှေးဟောင်းဒေသ" },
  location: {
    en: "Nyaung-U Township",
    mm: "ညောင်ဦးမြို့နယ်"
  },
  description: {
    en: "Ancient city with thousands of temples.",
    mm: "ဘုရားပေါင်းထောင်ချီ တည်ရှိသော ရှေးဟောင်းမြို့တော်"
  }
},
{
  id: 5,
  cityKey: "Bagan",
  city: { en: "Bagan", mm: "ပုဂံ" },
  category: "Nature",
  name: { en: "Mount Popa", mm: "ပုပ္ပါးတောင်" },
  location: {
    en: "Popa Township",
    mm: "ပုပ္ပါးမြို့နယ်"
  },
  description: {
    en: "Extinct volcano and spiritual site.",
    mm: "နတ်ကိုးကွယ်ရာအဖြစ် အထင်ရှားသော မီးတောင်ဟောင်း"
  }
},

/* ===================== MANDALAY ===================== */
{
  id: 6,
  cityKey: "Mandalay",
  city: { en: "Mandalay", mm: "မန္တလေး" },
  category: "Historical",
  name: { en: "Mandalay Palace", mm: "မန္တလေးနန်းတော်" },
  location: {
    en: "City Center",
    mm: "မန္တလေးမြို့အလယ်ပိုင်း"
  },
  description: {
    en: "Last royal palace of Myanmar kings.",
    mm: "မြန်မာဘုရင်တို့၏ နောက်ဆုံး နန်းတော်"
  }
},
{
  id: 7,
  cityKey: "Mandalay",
  city: { en: "Mandalay", mm: "မန္တလေး" },
  category: "Historical",
  name: { en: "U Bein Bridge", mm: "ဦးဘိန်းတံတား" },
  location: {
    en: "Amarapura Township",
    mm: "အမရပူရမြို့နယ်"
  },
  description: {
    en: "World’s longest teakwood bridge.",
    mm: "ကမ္ဘာ့အရှည်ဆုံး ကျွန်းသစ်တံတား"
  }
},

/* ===================== INLE LAKE ===================== */
{
  id: 8,
  cityKey: "Inle",
  city: { en: "Inle Lake", mm: "အင်းလေးကန်" },
  category: "Nature",
  name: { en: "Inle Lake", mm: "အင်းလေးကန်" },
  location: {
    en: "Nyaung Shwe Township, Shan State",
    mm: "ညောင်ရွှေမြို့နယ်၊ ရှမ်းပြည်နယ်"
  },
  description: {
    en: "Floating villages and leg-rowing fishermen.",
    mm: "ရေပေါ်ရွာများနှင့် ခြေဖြင့်လှော်သော ငါးဖမ်းသမားများ"
  }
},

/* ===================== NGAPALI ===================== */
{
  id: 9,
  cityKey: "Ngapali",
  city: { en: "Ngapali", mm: "ငပလီ" },
  category: "Beach",
  name: { en: "Ngapali Beach", mm: "ငပလီကမ်းခြေ" },
  location: {
    en: "Thandwe Township, Rakhine State",
    mm: "သံတွဲမြို့နယ်၊ ရခိုင်ပြည်နယ်"
  },
  description: {
    en: "Myanmar’s most famous beach.",
    mm: "မြန်မာနိုင်ငံ၏ အကျော်ကြားဆုံး ကမ်းခြေ"
  }
},

/* ===================== KYAIKTIYO ===================== */
{
  id: 10,
  cityKey: "Kyaiktiyo",
  city: { en: "Kyaiktiyo", mm: "ကျိုက်ထီးရိုး" },
  category: "Temple",
  name: { en: "Golden Rock Pagoda", mm: "ကျိုက်ထီးရိုးစေတီ" },
  location: {
    en: "Kyaikto Township, Mon State",
    mm: "ကျိုက်ထိုမြို့နယ်၊ မွန်ပြည်နယ်"
  },
  description: {
    en: "Gravity-defying golden boulder pagoda.",
    mm: "အံ့ဖွယ် လှဲကျမသွားသော ကျောက်တုံးပေါ်ရှိ စေတီ"
  }
},

/* ===================== HPA-AN ===================== */
{
  id: 11,
  cityKey: "HpaAn",
  city: { en: "Hpa-An", mm: "ဘားအံ" },
  category: "Nature",
  name: { en: "Mount Zwegabin", mm: "ဇွဲကပင်တောင်" },
  location: {
    en: "Hpa-An, Kayin State",
    mm: "ဘားအံမြို့၊ ကရင်ပြည်နယ်"
  },
  description: {
    en: "Limestone mountain popular for hiking.",
    mm: "တောင်တက်ခရီးများအတွက် လူကြိုက်များသော တောင်တစ်ခု"
  }
},
/* ===================== NAYPYIDAW ===================== */
{
  id: 12,
  cityKey: "Naypyidaw",
  city: { en: "Naypyidaw", mm: "နေပြည်တော်" },
  category: "Historical",
  name: { en: "Uppatasanti Pagoda", mm: "ဥပ္ပတသန္တီစေတီတော်" },
  location: { en: "Zeyar Thiri Township", mm: "ဇေယျာသီရိမြို့နယ်" },
  description: {
    en: "Peace Pagoda modeled after Shwedagon Pagoda.",
    mm: "ရွှေတိဂုံစေတီတော်နှင့်ဆင်တူအေးချမ်းစေတီတော်"
  }
},
{
  id: 13,
  cityKey: "Naypyidaw",
  city: { en: "Naypyidaw", mm: "နေပြည်တော်" },
  category: "Nature",
  name: { en: "Naypyidaw Zoological Gardens", mm: "နေပြည်တော် တိရိစ္ဆာန်ဥယျာဉ်" },
  location: { en: "Dekkhina Thiri Township", mm: "ဒက္ခိဏသီရိမြို့နယ်" },
  description: {
    en: "Large zoo with diverse animals.",
    mm: "အမျိုးမျိုးသော တိရိစ္ဆာန်များပါရှိသော အကြီးစား တိရိစ္ဆာန်ဥယျာဉ်"
  }
},

/* ===================== BAGAN (Additional) ===================== */
{
  id: 14,
  cityKey: "Bagan",
  city: { en: "Bagan", mm: "ပုဂံ" },
  category: "Temple",
  name: { en: "Ananda Temple", mm: "အနန္ဒာဘုရား" },
  location: { en: "Nyaung-U Township", mm: "ညောင်ဦးမြို့နယ်" },
  description: {
    en: "Famous Mon-style temple in Bagan.",
    mm: "ပုဂံရှိ အကြီးစား မုံဘုရားစတိုင်းတော်"
  }
},
{
  id: 15,
  cityKey: "Bagan",
  city: { en: "Bagan", mm: "ပုဂံ" },
  category: "Temple",
  name: { en: "Shwezigon Pagoda", mm: "ရွှေစည်းခုံစေတီတော်" },
  location: { en: "Nyaung-U Township", mm: "ညောင်ဦးမြို့နယ်" },
  description: {
    en: "Iconic pagoda built by King Anawrahta.",
    mm: "အနော်ရထာဘုရင် တည်ဆောက်ခဲ့သော အထင်ရှားဆုံး စေတီတော်"
  }
},

/* ===================== MANDALAY (Additional) ===================== */
{
  id: 16,
  cityKey: "Mandalay",
  city: { en: "Mandalay", mm: "မန္တလေး" },
  category: "Temple",
  name: { en: "Kuthodaw Pagoda", mm: "ကုသတောဘုရား" },
  location: { en: "Mandalay Hill", mm: "မန္တလေးတောင်" },
  description: {
    en: "Home to the world’s largest book carved in stone.",
    mm: "ကမ္ဘာ့အကြီးဆုံး ကျောက်စာအုပ်ပါရှိသော ဘုရား"
  }
},
{
  id: 17,
  cityKey: "Mandalay",
  city: { en: "Mandalay", mm: "မန္တလေး" },
  category: "Nature",
  name: { en: "Mingun Pahtodawgyi", mm: "မင်္ဂုံပါထောဒေါ်ဂျီ" },
  location: { en: "Mingun, Sagaing Region", mm: "မင်္ဂုံ၊ စစ်ကိုင်းတိုင်း" },
  description: {
    en: "Unfinished massive stupa on the Irrawaddy River.",
    mm: "ဧရာဝတီမြစ်ပေါ်ရှိ အပြီးမတိုင်မီ ကြီးမားသော ပါထောဒေါ်ဂျီ"
  }
},

/* ===================== SHAN STATE (Additional Inle Lake) ===================== */
{
  id: 18,
  cityKey: "Inle",
  city: { en: "Inle Lake", mm: "အင်းလေးကန်" },
  category: "Temple",
  name: { en: "Phaung Daw Oo Pagoda", mm: "ဖောင်းဒော်ဦးစေတီတော်" },
  location: { en: "Nyaung Shwe Township", mm: "ညောင်ရွှေမြို့နယ်" },
  description: {
    en: "Famous pagoda with five sacred Buddha images.",
    mm: "ဘုရားပုံ၅ရုပ်ရှိ သာသနာကျင့်မှုအထင်ရှားသော စေတီတော်"
  }
},

/* ===================== MON STATE (Additional Kyaiktiyo) ===================== */
{
  id: 19,
  cityKey: "Kyaiktiyo",
  city: { en: "Kyaiktiyo", mm: "ကျိုက်ထီးရိုး" },
  category: "Nature",
  name: { en: "Kyaiktiyo Hiking Trail", mm: "ကျိုက်ထီးရိုး တောင်တက်လမ်း" },
  location: { en: "Kyaikto Township", mm: "ကျိုက်ထိုမြို့နယ်" },
  description: {
    en: "Trail to reach the Golden Rock pagoda.",
    mm: "ကျိုက်ထီးရိုးစေတီတော်သို့ သွားနိုင်သော တောင်လမ်း"
  }
},

/* ===================== KAYIN STATE (Additional Hpa-An) ===================== */
{
  id: 20,
  cityKey: "HpaAn",
  city: { en: "Hpa-An", mm: "ဘားအံ" },
  category: "Cave",
  name: { en: "Saddan Cave", mm: "ဆဒန် ဂူ" },
  location: { en: "Hpa-An, Kayin State", mm: "ဘားအံမြို့၊ ကရင်ပြည်နယ်" },
  description: {
    en: "Large cave with Buddha statues and river.",
    mm: "ဘုရားပုံများနှင့် မြစ်ပါရှိသော ကြီးမားသော ဂူ"
  }
},

/* ===================== RAKHINE STATE ===================== */
{
  id: 21,
  cityKey: "Mrauk-U",
  city: { en: "Mrauk-U", mm: "မြောက်အူး" },
  category: "Temple",
  name: { en: "Shite-thaung Temple", mm: "ရှေ့သောင်းဘုရား" },
  location: { en: "Mrauk-U Township", mm: "မြောက်အူးမြို့နယ်" },
  description: {
    en: "Historic temple complex in Rakhine State.",
    mm: "ရခိုင်ပြည်နယ်ရှိ သမိုင်းဝင်ဘုရားကြီး"
  }
},

/* ===================== MON STATE ===================== */
{
  id: 22,
  cityKey: "Hpa-An",
  city: { en: "Hpa-An", mm: "ဘားအံ" },
  category: "Nature",
  name: { en: "Kyauk Ka Lat Pagoda", mm: "ကျောက်ကလတ်စေတီ" },
  location: { en: "Hpa-An, Kayin State", mm: "ဘားအံမြို့၊ ကရင်ပြည်နယ်" },
  description: {
    en: "Small pagoda on a limestone rock in the lake.",
    mm: "ကန်ထဲ ကျောက်တုံးပေါ်ရှိ သေးငယ်သော စေတီ"
  }
},
/* ===================== STATES ===================== */

/* 1. Kayin State (already included) */
{
  id: 23,
  cityKey: "HpaAn",
  city: { en: "Hpa-An", mm: "ဘားအံ" },
  category: "Nature",
  name: { en: "Thanlwin River Viewpoint", mm: "သံလွင်မြစ်ရဲ့မြင်ကွင်း" },
  location: { en: "Hpa-An", mm: "ဘားအံမြို့" },
  description: {
    en: "Beautiful river views and surrounding mountains.",
    mm: "တောင်တန်းများနှင့် သံလွင်မြစ်၏ သာယာလှပသော ရှုခင်း"
  }
},

/* 2. Shan State (Inle Lake already included) */
{
  id: 24,
  cityKey: "Hsipaw",
  city: { en: "Hsipaw", mm: "ဆီပေါ" },
  category: "Nature",
  name: { en: "Hsipaw Trekking Trails", mm: "ဆီပေါ တောင်တက်လမ်းများ" },
  location: { en: "Hsipaw Township", mm: "ဆီပေါမြို့နယ်" },
  description: {
    en: "Hiking through villages and hills of Shan State.",
    mm: "ရှမ်းပြည်နယ် ရွာများနှင့် တောင်များဖြတ်သန်းလမ်း"
  }
},

/* 3. Mon State (Kyaiktiyo already included) */
{
  id: 25,
  cityKey: "Mawlamyine",
  city: { en: "Mawlamyine", mm: "မော်လမြိုင်" },
  category: "Historical",
  name: { en: "Kyaikthanlan Pagoda", mm: "ကျိုက်သံလံစေတီတော်" },
  location: { en: "Mawlamyine", mm: "မော်လမြိုင်မြို့" },
  description: {
    en: "Historic pagoda with panoramic city views.",
    mm: "မြို့လုံးကို မြင်ကွင်းဖြင့် ကြည့်နိုင်သော သမိုင်းဝင်စေတီ"
  }
},

/* 4. Rakhine State (Ngapali already included) */
{
  id: 26,
  cityKey: "Mrauk-U",
  city: { en: "Mrauk-U", mm: "မြောက်အူး" },
  category: "Temple",
  name: { en: "Htukkanthein Temple", mm: "ထုကန်သိန်ဘုရား" },
  location: { en: "Mrauk-U Township", mm: "မြောက်အူးမြို့နယ်" },
  description: {
    en: "Ancient temple complex in Rakhine State.",
    mm: "ရခိုင်ပြည်နယ်ရှိ သမိုင်းဝင်ဘုရားကြီး"
  }
},

/* 5. Kachin State */
{
  id: 27,
  cityKey: "Myitkyina",
  city: { en: "Myitkyina", mm: "မြစ်ကြီးနား" },
  category: "Nature",
  name: { en: "Indawgyi Lake", mm: "အင်းတော်ကြီးကန်" },
  location: { en: "Myitkyina Township", mm: "မြစ်ကြီးနားမြို့နယ်" },
  description: {
    en: "Largest inland lake in Myanmar with rich wildlife.",
    mm: "မြန်မာနိုင်ငံ၏ အကြီးဆုံး ကန်နှင့် သဘာဝကျောက်တိရိစ္ဆာန်များ"
  }
},

/* 6. Chin State */
{
  id: 28,
  cityKey: "Hakha",
  city: { en: "Hakha", mm: "ဟားခါး" },
  category: "Nature",
  name: { en: "Mount Victoria (Nat Ma Taung)", mm: "နတ်မတောင်" },
  location: { en: "Hakha Township", mm: "ဟားခါးမြို့နယ်" },
  description: {
    en: "Highest mountain in Chin State, great for trekking.",
    mm: "ချင်းပြည်နယ် အမြင့်ဆုံးတောင်၊ တောင်တက်ခရီးအတွက် သင့်တော်သည်"
  }
},

/* 7. Kayah State */
{
  id: 29,
  cityKey: "Loikaw",
  city: { en: "Loikaw", mm: "လိုင်းကော်" },
  category: "Cultural",
  name: { en: "Kanpetlet Village", mm: "ကန်ပက်လက်ရွာ" },
  location: { en: "Loikaw Township", mm: "လိုင်းကော်မြို့နယ်" },
  description: {
    en: "Traditional Kayah village with unique cultural heritage.",
    mm: "ထူးခြားသော ယဉ်ကျေးမှုအမွေအနှစ်ရှိသော ကယားရွာ"
  }
},

/* ===================== REGIONS / DIVISIONS ===================== */

/* 1. Yangon Region (already included) */
{
  id: 30,
  cityKey: "Yangon",
  city: { en: "Yangon", mm: "ရန်ကုန်" },
  category: "Temple",
  name: { en: "Botataung Pagoda", mm: "ဘိုးတထောင်စေတီတော်" },
  location: { en: "Botataung Township", mm: "ဘိုးတထောင်မြို့နယ်" },
  description: {
    en: "Famous pagoda by Yangon River.",
    mm: "ရန်ကုန်မြစ်အနီးတွင် အထင်ရှားသော စေတီတော်"
  }
},

/* 2. Mandalay Region (already included) */
{
  id: 31,
  cityKey: "Sagaing",
  city: { en: "Sagaing", mm: "စစ်ကိုင်း" },
  category: "Temple",
  name: { en: "Umin Thonze Pagoda", mm: "ဦးမင်းသုံးဆယ်စေတီတော်" },
  location: { en: "Sagaing Hill", mm: "စစ်ကိုင်းတောင်" },
  description: {
    en: "Famous 45-cave pagoda on Sagaing Hill.",
    mm: "စစ်ကိုင်းတောင်ပေါ် ၄၅ဂူရှိ အထင်ရှားသော စေတီတော်"
  }
},

/* 3. Bago Region */
{
  id: 32,
  cityKey: "Bago",
  city: { en: "Bago", mm: "ပဲခူး" },
  category: "Temple",
  name: { en: "Shwemawdaw Pagoda", mm: "ရွှေမောတော်စေတီတော်" },
  location: { en: "Bago City", mm: "ပဲခူးမြို့" },
  description: {
    en: "Tallest pagoda in Myanmar.",
    mm: "မြန်မာနိုင်ငံ၏ အမြင့်ဆုံး စေတီတော်"
  }
},

/* 4. Magway Region */
{
  id: 33,
  cityKey: "Magway",
  city: { en: "Magway", mm: "မကွေး" },
  category: "Historical",
  name: { en: "Pa-Auk Forest Monastery", mm: "ပါအောက်သစ်တောဗိမာန်" },
  location: { en: "Pa-Auk Village", mm: "ပါအောက်ရွာ" },
  description: {
    en: "Famous meditation monastery in Magway Region.",
    mm: "မကွေးတိုင်းရှိ ထင်ရှားသော ဗုဒ္ဓဟောပြုတော်"
  }
},

/* 5. Mandalay Region (already included) */

/* 6. Ayeyarwady Region */
{
  id: 34,
  cityKey: "Pathein",
  city: { en: "Pathein", mm: "ပုသိမ်" },
  category: "Nature",
  name: { en: "Ngwe Saung Beach", mm: "ငွေဆောင်ကမ်းခြေ" },
  location: { en: "Ngwe Saung Township", mm: "ငွေဆောင်မြို့နယ်" },
  description: {
    en: "Popular beach destination in Ayeyarwady Region.",
    mm: "ဧရာဝတီတိုင်းအတွင်း လူကြိုက်များသော ကမ်းခြေ"
  }
},

/* 7. Tanintharyi Region */
{
  id: 35,
  cityKey: "Myeik",
  city: { en: "Myeik", mm: "မြိတ်" },
  category: "Island",
  name: { en: "Myeik Archipelago", mm: "မြိတ်ကမ်းရိုးစု" },
  location: { en: "Myeik Township", mm: "မြိတ်မြို့နယ်" },
  description: {
    en: "Scenic islands with rich marine life.",
    mm: "သဘာဝရေကြောင်းများနှင့် လှပသော ကျွန်းစုများ"
  }
}



];


let filtered = [...places];

function renderPlaces() {
    const grid = document.getElementById("placeGrid");
    grid.innerHTML = "";

    filtered.slice(0, visibleCount).forEach(p => {
        grid.innerHTML += `
        <div class="place-card" onclick="openModal('${p.city[lang]}','${p.description[lang]}','${p.name[lang]}')">
            <img src="${p.img}">
            <h4>${p.name[lang]}</h4>
            <p>${p.city[lang]}</p>
        </div>`;
    });

    document.getElementById("viewMoreBtn").style.display =
        visibleCount >= filtered.length ? "none" : "inline-block";
}

function viewMore() {
    visibleCount = filtered.length;
    renderPlaces();
}

function openModal(city, desc, name) {
    document.getElementById("modalName").innerText = name;
    document.getElementById("modalCity").innerText = city;
    document.getElementById("modalDesc").innerText = desc;
    document.getElementById("placeModal").style.display = "block";
}

function closeModal() {
    document.getElementById("placeModal").style.display = "none";
}

function setLanguage(l) {
    lang = l;
    renderPlaces();

    document.getElementById("siteTitle").innerText =
        l == "mm" ? "မြန်မာ ခရီးသွားလမ်းညွှန်" : "Myanmar Travel Guide";
    document.getElementById("hero-title").innerText =
        l === "mm" ? "မြန်မာ့အလှတရားများကို ခံစားလိုက်ပါ" : "Explore Beautiful Myanmar"
}

renderPlaces();
