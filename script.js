// ---------- yeməklərin siyahısı ----------
// şəkli olmayan yeməklər üçün img qovluğuna uyğun adlı şəkil əlavə et, yoxsa emoji görünəcək
var yemekler = [{
        id: 1,
        ad: "Kərə yağlı omlet",
        kat: "breakfast",
        qiymet: 4.5,
        tesvir: "Yumşaq omlet, təzə pomidor və göyərti ilə.",
        sekil: "omlet.jpg",
        emoji: "🍳"
    },
    {
        id: 2,
        ad: "Qaymaqlı sıyıq",
        kat: "breakfast",
        qiymet: 3.9,
        tesvir: "Çoxlu qaymaq və bal ilə təqdim olunan isti sıyıq.",
        sekil: "siyiq.jpg",
        emoji: "🥣"
    }, {
        id: 3,
        ad: "Çoban salatı",
        kat: "salad",
        qiymet: 6.5,
        tesvir: "Pomidor, xıyar, soğan və göyərti. Zeytun yağı ilə.",
        sekil: "coban.jpg",
        emoji: "🥒"
    },
    {
        id: 4,
        ad: "Sezar salatı",
        kat: "salad",
        qiymet: 9.8,
        tesvir: "Ənənəvi Sezar sousu və Parmezan pendiri ilə yüngül salat.",
        sekil: "sezar.jpg",
        emoji: "🥗"
    },

    {
        id: 5,
        ad: "Pendir assorti",
        kat: "cold",
        qiymet: 11.0,
        tesvir: "Yerli pendirlər, zeytun və qoz.",
        sekil: "pendir.jpg",
        emoji: "🧀"
    },
    {
        id: 6,
        ad: "Humus",
        kat: "cold",
        qiymet: 6.0,
        tesvir: "Noxud püresi, zeytun yağı və təzə lavaşla.",
        sekil: "humus.jpg",
        emoji: "🧆"
    },
    {
        id: 7,
        ad: "Bakı qutabı",
        kat: "hot",
        qiymet: 7.5,
        tesvir: "Göyərti və ətlə doldurulmuş isti qutab.",
        sekil: "qutab.jpg",
        emoji: "🥟"
    },
    {
        id: 8,
        ad: "Kartof frisi",
        kat: "hot",
        qiymet: 4.8,
        tesvir: "Qızardılmış, qızılı və xırtıldayan.",
        sekil: "fri.jpg",
        emoji: "🍟"
    },
    {
        id: 9,
        ad: "Düşbərə",
        kat: "soup",
        qiymet: 9.5,
        tesvir: "Xırda xəmir dolması, bulyonda, quru nanə ilə.",
        sekil: "dushbere.jpg",
        emoji: "🍲"
    },
    {
        id: 11,
        ad: "Plov",
        kat: "milli",
        qiymet: 16.0,
        tesvir: "Safranlı düyü, quzu əti və qurudulmuş meyvələr.",
        sekil: "plov.jpg",
        emoji: "🍛"
    },
    {
        id: 13,
        ad: "Dolma",
        kat: "milli",
        qiymet: 12.5,
        tesvir: "Üzüm yarpağında bükülmüş ət dolması, qatıqla.",
        sekil: "dolma.jpg",
        emoji: "🥬"
    },
    {
        id: 14,
        ad: "Toyuq şnitseli",
        kat: "main",
        qiymet: 10.9,
        tesvir: "Qızardılmış toyuq, qabaq və cəfərili düyü ilə.",
        sekil: "shnitseli.jpg",
        emoji: "🍚"
    },
    {
        id: 15,
        ad: "Qaymaqlı toyuq",
        kat: "main",
        qiymet: 14.5,
        tesvir: "Göbələk və qaymaq sousunda bişmiş toyuq filesi.",
        sekil: "toyuq.jpg",
        emoji: "🍗"
    },
    {
        id: 16,
        ad: "Hot-dog",
        kat: "fastfood",
        qiymet: 5.5,
        tesvir: "Yumşaq çörək, sosis, xardal və ketçup.",
        sekil: "hotdog.jpg",
        emoji: "🌭"
    },
    {
        id: 17,
        ad: "Toyuq naggets",
        kat: "fastfood",
        qiymet: 7.0,
        tesvir: "Xırtıldayan toyuq parçaları, 8 ədəd.",
        sekil: "naggets.jpg",
        emoji: "🍗"
    },
    {
        id: 18,
        ad: "Toyuqlu pizza",
        kat: "pizza",
        qiymet: 15.9,
        tesvir: "Nazik xəmir, qril toyuq, zeytun və rukola.",
        sekil: "pizza.jpg",
        emoji: "🍕"
    },
    {
        id: 19,
        ad: "Marqarita",
        kat: "pizza",
        qiymet: 13.5,
        tesvir: "Pomidor sousu, motsarella və reyhan.",
        sekil: "margarita.jpg",
        emoji: "🍕"
    },
    {
        id: 20,
        ad: "Çizburger",
        kat: "burger",
        qiymet: 11.5,
        tesvir: "Mal əti kotleti, çedar pendiri, kahı və pomidor.",
        sekil: "cizburger.jpg",
        emoji: "🍔"
    },
    {
        id: 21,
        ad: "Toyuq burger",
        kat: "burger",
        qiymet: 10.5,
        tesvir: "Xırtıldayan toyuq filesi və xüsusi sous.",
        sekil: "toyuqburger.jpg",
        emoji: "🍔"
    },
    {
        id: 23,
        ad: "Lülə kabab",
        kat: "kabab",
        qiymet: 14.0,
        tesvir: "Xüsusi ədviyyatlı qiymə kababı, soğan və sumaqla.",
        sekil: "lule.jpg",
        emoji: "🍢"
    },
    {
        id: 22,
        ad: "Quzu çöp şişi",
        kat: "kabab",
        qiymet: 19.5,
        tesvir: "Közdə bişmiş, ədviyyatlı yumşaq quzu əti.",
        sekil: "et.jpg",
        emoji: "🍖"
    },
    {
        id: 24,
        ad: "Tərəvəz qrili",
        kat: "kabab",
        qiymet: 9.0,
        tesvir: "Közdə bişmiş badımcan, pomidor və bibər.",
        sekil: "terevez.jpg",
        emoji: "🍆"
    },
    {
        id: 25,
        ad: "Fri kartof",
        kat: "garnir",
        qiymet: 4.5,
        tesvir: "Qızardılmış kartof dilimləri.",
        sekil: "kartof.jpg",
        emoji: "🍟"
    },
    {
        id: 26,
        ad: "Düyü",
        kat: "garnir",
        qiymet: 3.5,
        tesvir: "Kərə yağlı ağ düyü.",
        sekil: "duyu.jpg",
        emoji: "🍚"
    },
    {
        id: 27,
        ad: "Qril tərəvəz",
        kat: "garnir",
        qiymet: 5.0,
        tesvir: "Mövsümi tərəvəzlərdən qril.",
        sekil: "qril.jpg",
        emoji: "🥕"
    },
    {
        id: 28,
        ad: "Tuna və mango suşi",
        kat: "seafood",
        qiymet: 18.0,
        tesvir: "Tuna, mango, avokado və yosunlu suşi roll.",
        sekil: "sushi.jpg",
        emoji: "🍣"
    },
    {
        id: 29,
        ad: "Qızardılmış qızılbalıq",
        kat: "seafood",
        qiymet: 22.0,
        tesvir: "Limon və göyərti ilə qızardılmış qızılbalıq.",
        sekil: "qizilbaliq.jpg",
        emoji: "🐟"
    },
    {
        id: 30,
        ad: "Narşərab sousu",
        kat: "sous",
        qiymet: 1.5,
        tesvir: "Ənənəvi narşərab, ət və balıq yeməkləri üçün.",
        sekil: "narsherab.jpg",
        emoji: "🍷"
    },
    {
        id: 31,
        ad: "Sarımsaq sousu",
        kat: "sous",
        qiymet: 1.5,
        tesvir: "Qatıq və sarımsaqla hazırlanıb.",
        sekil: "sarimsaq.jpg",
        emoji: "🧄"
    },
    {
        id: 32,
        ad: "Ketçup və xardal",
        kat: "sous",
        qiymet: 1.0,
        tesvir: "Klassik soyuq sous.",
        sekil: "ketcup.jpg",
        emoji: "🥫"
    },
    {
        id: 33,
        ad: "Şəkərbura",
        kat: "dessert",
        qiymet: 6.5,
        tesvir: "Badam və şəkər içliyi ilə hazırlanan ənənəvi Azərbaycan şirniyyatı.",
        sekil: "sekerbura.jpg",
        emoji: "🍑"
    },
    {
        id: 34,
        ad: "Paxlava",
        kat: "dessert",
        qiymet: 5.5,
        tesvir: "Qoz və bal ilə ənənəvi Bakı paxlavası.",
        sekil: "paxlava.jpg",
        emoji: "🥮"
    },
    {
        id: 35,
        ad: "Çizkeyk",
        kat: "cake",
        qiymet: 7.9,
        tesvir: "Yumşaq Nyu-York çizkeyki, meyvə sousu ilə.",
        sekil: "cizkeyk.jpg",
        emoji: "🍰"
    },
    {
        id: 36,
        ad: "Napoleon torta",
        kat: "cake",
        qiymet: 6.9,
        tesvir: "Qatlı xəmir və vanil kremi.",
        sekil: "napoleon.jpg",
        emoji: "🎂"
    },
    {
        id: 37,
        ad: "Azərbaycan çayı",
        kat: "hotdrink",
        qiymet: 2.0,
        tesvir: "Armudu stəkanda güclü qara çay.",
        sekil: "cay.jpg",
        emoji: "🍵"
    },
    {
        id: 38,
        ad: "Kapuçino",
        kat: "hotdrink",
        qiymet: 4.5,
        tesvir: "Espresso və qalın süd köpüyü.",
        sekil: "kapucino.jpg",
        emoji: "☕"
    },
    {
        id: 39,
        ad: "Evdə limonad",
        kat: "colddrink",
        qiymet: 4.5,
        tesvir: "Təzə limon, nanə və buz.",
        sekil: "limonad.jpg",
        emoji: "🍋"
    },
    {
        id: 40,
        ad: "Buzlu latte",
        kat: "colddrink",
        qiymet: 5.5,
        tesvir: "Buzlu süd və espresso.",
        sekil: "latte.jpg",
        emoji: "🧋"
    },
    {
        id: 41,
        ad: "Nar şirəsi",
        kat: "juice",
        qiymet: 6.5,
        tesvir: "Təzə sıxılmış 100% təbii nar şirəsi.",
        sekil: "nar.jpg",
        emoji: "🥤"
    },
    {
        id: 42,
        ad: "Portağal şirəsi",
        kat: "juice",
        qiymet: 5.9,
        tesvir: "Təzə sıxılmış portağal şirəsi.",
        sekil: "portagal.jpg",
        emoji: "🍊"
    },
    {
        id: 43,
        ad: "Toyuq naggets (uşaq)",
        kat: "kids",
        qiymet: 6.5,
        tesvir: "Kiçik porsiya, kartof püresi ilə.",
        sekil: "naggets2.jpg",
        emoji: "🍗"
    },
    {
        id: 44,
        ad: "Mini pizza",
        kat: "kids",
        qiymet: 7.0,
        tesvir: "Uşaqlar üçün kiçik ölçülü pizza.",
        sekil: "minipizza.jpg",
        emoji: "🍕"
    }
];

// kateqoriyalar (sıra menyudakı sıra ilə eynidir)
var katlar = [{
        k: "breakfast",
        ad: "Səhər yeməkləri"
    },
    {
        k: "salad",
        ad: "Salatlar"
    },
    {
        k: "cold",
        ad: "Soyuq qəlyanaltılar"
    },
    {
        k: "hot",
        ad: "İsti qəlyanaltılar"
    },
    {
        k: "soup",
        ad: "Şorbalar"
    },
    {
        k: "milli",
        ad: "Milli yeməklər"
    },
    {
        k: "main",
        ad: "Əsas yeməklər"
    },
    {
        k: "fastfood",
        ad: "Fast food"
    },
    {
        k: "pizza",
        ad: "Pizza"
    },
    {
        k: "burger",
        ad: "Burgerlər"
    },
    {
        k: "kabab",
        ad: "Kabablar"
    },
    {
        k: "garnir",
        ad: "Qarnirlər"
    },
    {
        k: "seafood",
        ad: "Dəniz məhsulları"
    },
    {
        k: "sous",
        ad: "Souslar"
    },
    {
        k: "dessert",
        ad: "Desertlər"
    },
    {
        k: "cake",
        ad: "Tortlar və şirniyyatlar"
    },
    {
        k: "hotdrink",
        ad: "İsti içkilər"
    },
    {
        k: "colddrink",
        ad: "Soyuq içkilər"
    },
    {
        k: "juice",
        ad: "Təbii şirələr"
    },
    {
        k: "kids",
        ad: "Uşaq menyusu"
    }
];

// promokodlar (faiz olaraq)
var promokodlar = {
    "FOOD10": 10,
    "WELCOME20": 20,
    "STUDENT15": 15
};

// ---------- elementlər ----------
var katGrid = document.getElementById("katgrid");
var geriBtn = document.getElementById("geriBtn");
var axtarisInput = document.getElementById("axtar");
var tapilmadi = document.getElementById("tapilmadi");
var menu = document.getElementById("menu");

var sebetPanel = document.getElementById("sebet");
var perde = document.getElementById("perde");
var sebetList = document.getElementById("sebetList");
var sebetAlt = document.getElementById("sebetAlt");
var sebetSay = document.getElementById("sebetSay");
var promoInput = document.getElementById("promoInput");
var promoMesaj = document.getElementById("promoMesaj");

var secilenKat = "all";
var sebet = {}; // { yemekId: say }
// hesabı bölmək: neçə nəfər, hansı rejim, hansı yemək kimindir
var bolme = {
    aktiv: false,
    say: 2,
    rejim: "beraber",
    teyin: {}
};
var aktivPromo = ""; // hazırda işləyən promokod

// ---------- localStorage (səhifə yenilənəndə sebet itməsin) ----------
function saxla() {
    try {
        localStorage.setItem("sebet", JSON.stringify(sebet));
        localStorage.setItem("promo", aktivPromo);
    } catch (e) {}
}

function yukle() {
    try {
        sebet = JSON.parse(localStorage.getItem("sebet")) || {};
        aktivPromo = localStorage.getItem("promo") || "";
    } catch (e) {
        sebet = {};
    }
}

function tapYemek(id) {
    for (var i = 0; i < yemekler.length; i++) {
        if (yemekler[i].id == id) return yemekler[i];
    }
    return null;
}

function pul(x) {
    return x.toFixed(2) + " ₼";
}

// ---------- kiçik bildiriş ----------
var xeberDiv = document.getElementById("xeber");
var xeberVaxt;

function xeber(metn) {
    xeberDiv.textContent = metn;
    xeberDiv.classList.add("goster");
    clearTimeout(xeberVaxt);
    xeberVaxt = setTimeout(function () {
        xeberDiv.classList.remove("goster");
    }, 2200);
}

// ---------- menyu ----------
function sekilYaz(y, sinif) {
    return '<img src="img/' + y.sekil + '" alt="' + y.ad + '" class="' + sinif + '" title="' + y.ad + '" onerror="this.outerHTML=\'<div class=&quot;' + (sinif == "sekil" ? "bosh" : "kicik") + '&quot;>' + y.emoji + '</div>\'">';
}

// kartı HTML kimi qaytarır
function kart(y) {
    return '<div class="yemek" data-kat="' + y.kat + '">' +
        sekilYaz(y, "sekil") +
        '<div class="yemek-alt">' +
        '<h3>' + y.ad + '</h3>' +
        '<p>' + y.tesvir + '</p>' +
        '<div class="alt-setir"><h4>' + pul(y.qiymet) + '</h4>' +
        '<button class="elave" data-id="' + y.id + '">Səbətə at</button></div>' +
        '</div></div>';
}

// ilk yeməyin şəklini kateqoriya kartının üzü kimi götürürük
function kategoriyalariYaz() {
    var html = "";
    katlar.forEach(function (kt) {
        var ilk = yemekler.filter(function (y) {
            return y.kat === kt.k;
        })[0];
        if (!ilk) return;
        html += '<button class="katkart" data-kat="' + kt.k + '">' +
            sekilYaz(ilk, "sekil") + '<span>' + kt.ad + '</span></button>';
    });
    katGrid.innerHTML = html;
}

function katAdi(k) {
    for (var i = 0; i < katlar.length; i++) {
        if (katlar[i].k === k) return katlar[i].ad;
    }
    return "";
}

function sirala(siyahi) {
    var nov = document.getElementById("sirala").value;
    var q = siyahi.slice();
    if (nov === "ucuz") q.sort(function (a, b) {
        return a.qiymet - b.qiymet;
    });
    if (nov === "bahali") q.sort(function (a, b) {
        return b.qiymet - a.qiymet;
    });
    if (nov === "ad") q.sort(function (a, b) {
        return a.ad.localeCompare(b.ad, "az");
    });
    return q;
}

function filtrle() {
    var yazi = axtarisInput.value.toLowerCase();
    var gridGoster = secilenKat === "all" && yazi === "";

    // heç nə seçilməyibsə kateqoriya kartları, əks halda yeməklər
    katGrid.style.display = gridGoster ? "grid" : "none";
    menu.style.display = gridGoster ? "none" : "grid";
    geriBtn.style.display = gridGoster ? "none" : "inline-block";

    if (gridGoster) {
        tapilmadi.style.display = "none";
        return;
    }

    var secilenler = [];
    for (var i = 0; i < yemekler.length; i++) {
        var y = yemekler[i];
        var katUygundur = secilenKat === "all" || y.kat === secilenKat;
        var adUygundur = y.ad.toLowerCase().includes(yazi) || y.tesvir.toLowerCase().includes(yazi);
        if (katUygundur && adUygundur) secilenler.push(y);
    }

    var html = "";
    if (secilenKat === "all") {
        // axtarışda nəticələr kateqoriyalara görə qruplaşsın
        katlar.forEach(function (kt) {
            var qrup = sirala(secilenler.filter(function (y) {
                return y.kat === kt.k;
            }));
            if (qrup.length === 0) return;
            html += '<h2 class="katbasliq">' + kt.ad + '</h2>';
            qrup.forEach(function (y) {
                html += kart(y);
            });
        });
    } else {
        html += '<h2 class="katbasliq">' + katAdi(secilenKat) + '</h2>';
        sirala(secilenler).forEach(function (y) {
            html += kart(y);
        });
    }

    menu.innerHTML = html;
    tapilmadi.style.display = secilenler.length === 0 ? "block" : "none";
}

function menyunaBax() {
    document.getElementById("food").scrollIntoView();
}

// kateqoriya kartına klik
katGrid.addEventListener("click", function (e) {
    var btn = e.target.closest(".katkart");
    if (!btn) return;
    secilenKat = btn.getAttribute("data-kat");
    filtrle();
    menyunaBax();
});

// geri düyməsi
geriBtn.addEventListener("click", function () {
    secilenKat = "all";
    axtarisInput.value = "";
    filtrle();
    menyunaBax();
});

axtarisInput.addEventListener("input", filtrle);
document.getElementById("sirala").addEventListener("change", filtrle);

// "Səbətə at" düyməsi
menu.addEventListener("click", function (e) {
    var btn = e.target.closest(".elave");
    if (!btn) return;
    var id = btn.getAttribute("data-id");
    sebet[id] = (sebet[id] || 0) + 1;
    sebetiYenile();

    sebetSay.classList.remove("hopdu");
    void sebetSay.offsetWidth; // animasiya təkrar işləsin deyə
    sebetSay.classList.add("hopdu");
    xeber(tapYemek(id).ad + " səbətə əlavə olundu");
});

// ---------- səbət ----------
function sebetiYenile() {
    var html = "";
    var aralik = 0;
    var umumiSay = 0;

    for (var id in sebet) {
        var y = tapYemek(id);
        if (!y) continue;
        var say = sebet[id];
        aralik += y.qiymet * say;
        umumiSay += say;

        html += '<div class="mehsul">' +
            sekilYaz(y, "kicik-sekil") +
            '<div class="melumat"><b>' + y.ad + '</b><div>' + pul(y.qiymet * say) + '</div>' + teyinSecimi(id) + '</div>' +
            '<div class="say2">' +
            '<button data-id="' + id + '" data-emel="azalt">-</button>' +
            '<span>' + say + '</span>' +
            '<button data-id="' + id + '" data-emel="artir">+</button>' +
            '</div>' +
            '<button class="sil" data-id="' + id + '" data-emel="sil" title="Sil"><i class="fa fa-trash"></i></button>' +
            '</div>';
    }

    if (umumiSay === 0) {
        sebetList.innerHTML = '<p class="bossebet">Səbətiniz boşdur</p>';
        sebetAlt.style.display = "none";
    } else {
        sebetList.innerHTML = html;
        sebetAlt.style.display = "block";
    }

    // endirim
    var faiz = promokodlar[aktivPromo] || 0;
    var endirim = aralik * faiz / 100;

    document.getElementById("aralik").textContent = pul(aralik);
    document.getElementById("endirim").textContent = "-" + pul(endirim);
    document.getElementById("endirimSetir").style.display = faiz ? "flex" : "none";
    document.getElementById("cemi").textContent = pul(aralik - endirim);

    if (faiz) {
        promoMesaj.textContent = aktivPromo + " tətbiq olundu: " + faiz + "% endirim";
        promoMesaj.className = "promomesaj ok";
    }

    bolmeYaz(aralik, faiz);

    sebetSay.textContent = umumiSay;
    saxla();
}

sebetList.addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    var id = btn.getAttribute("data-id");
    var emel = btn.getAttribute("data-emel");

    if (emel === "artir") sebet[id]++;
    if (emel === "azalt") {
        sebet[id]--;
        if (sebet[id] <= 0) delete sebet[id];
    }
    if (emel === "sil") delete sebet[id];

    sebetiYenile();
});

function sebetAc() {
    sebetPanel.classList.add("acig");
    perde.classList.add("acig");
}

function sebetBagla() {
    sebetPanel.classList.remove("acig");
    perde.classList.remove("acig");
}

document.getElementById("sebetBtn").addEventListener("click", sebetAc);
document.getElementById("baglaBtn").addEventListener("click", sebetBagla);
perde.addEventListener("click", sebetBagla);
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") sebetBagla();
});

// promokod
function promoTetbiq() {
    var kod = promoInput.value.trim().toUpperCase();
    if (kod === "") return;

    if (promokodlar[kod]) {
        aktivPromo = kod;
        promoInput.value = "";
        sebetiYenile();
    } else {
        aktivPromo = "";
        sebetiYenile();
        promoMesaj.textContent = "Promokod yanlışdır.";
        promoMesaj.className = "promomesaj xeta";
    }
}

document.getElementById("promoBtn").addEventListener("click", promoTetbiq);
promoInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") promoTetbiq();
});

document.getElementById("temizleBtn").addEventListener("click", function () {
    sebet = {};
    aktivPromo = "";
    promoMesaj.textContent = "";
    sebetiYenile();
});

document.getElementById("sifarisBtn").addEventListener("click", function () {
    var ad = document.getElementById("musteriAd");
    var tel = document.getElementById("musteriTel");
    var unvan = document.getElementById("musteriUnvan");
    var duzgun = true;

    [ad, tel, unvan].forEach(function (i) {
        i.classList.remove("xeta");
    });

    if (ad.value.trim().length < 2) {
        ad.classList.add("xeta");
        duzgun = false;
    }
    if (tel.value.replace(/\D/g, "").length < 9) {
        tel.classList.add("xeta");
        duzgun = false;
    }
    if (unvan.value.trim().length < 2) {
        unvan.classList.add("xeta");
        duzgun = false;
    }

    if (!duzgun) {
        xeber("Zəhmət olmasa ad, telefon və ünvanı düzgün yazın");
        return;
    }

    var cemi = document.getElementById("cemi").textContent;
    sebet = {};
    aktivPromo = "";
    promoMesaj.textContent = "";
    ad.value = tel.value = unvan.value = "";
    sebetiYenile();
    sebetBagla();
    xeber("Sifarişiniz qəbul olundu! Cəmi: " + cemi);
});

// ---------- hesabı bölmək ----------
// "hər kəs öz yediyini ödəsin" rejimində hər yeməyin yanında kimin yediyi seçilir
function teyinSecimi(id) {
    if (!bolme.aktiv || bolme.rejim !== "ayri") return "";
    var cari = bolme.teyin[id] || "all";
    if (cari !== "all" && Number(cari) > bolme.say) cari = "all";

    var h = '<select class="teyin" data-id="' + id + '"><option value="all">Hamı bölüşür</option>';
    for (var i = 1; i <= bolme.say; i++) {
        h += '<option value="' + i + '"' + (String(cari) === String(i) ? " selected" : "") + '>Nəfər ' + i + '</option>';
    }
    return h + '</select>';
}

function bolmeYaz(aralik, faiz) {
    var detal = document.getElementById("bolDetal");
    detal.style.display = bolme.aktiv ? "block" : "none";
    if (!bolme.aktiv) return;

    var n = bolme.say;
    var pay = [];
    var i;
    for (i = 0; i < n; i++) pay.push(0);

    if (bolme.rejim === "beraber") {
        for (i = 0; i < n; i++) pay[i] = aralik / n;
        document.getElementById("bolQeyd").textContent = "Ümumi hesab bərabər bölünür.";
    } else {
        for (var id in sebet) {
            var y = tapYemek(id);
            if (!y) continue;
            var xerc = y.qiymet * sebet[id];
            var kim = bolme.teyin[id] || "all";
            if (kim === "all" || Number(kim) > n) {
                for (i = 0; i < n; i++) pay[i] += xerc / n;
            } else {
                pay[Number(kim) - 1] += xerc;
            }
        }
        document.getElementById("bolQeyd").textContent = "Hər yeməyin altından kimin yediyini seç. \"Hamı bölüşür\" seçilən yemək bərabər bölünür.";
    }

    // endirim hər kəsə eyni faizlə tətbiq olunur, qəpik fərqi sonuncuya yazılır
    var meblegler = [];
    var cemiQepik = 0;
    for (i = 0; i < n; i++) {
        var q = Math.round(pay[i] * (100 - faiz));
        meblegler.push(q);
        cemiQepik += q;
    }
    var hedef = Math.round(aralik * (100 - faiz));
    var fark = hedef - cemiQepik;
    for (i = n - 1; i >= 0; i--) {
        if (meblegler[i] > 0) {
            meblegler[i] += fark;
            break;
        }
    }

    var html = "";
    for (i = 0; i < n; i++) {
        html += '<div class="setir"><span>Nəfər ' + (i + 1) + '</span><span>' + pul(meblegler[i] / 100) + '</span></div>';
    }
    document.getElementById("bolNetice").innerHTML = html;
    document.getElementById("bolSay").textContent = n;
}

document.getElementById("bolAktiv").addEventListener("change", function () {
    bolme.aktiv = this.checked;
    sebetiYenile();
});

document.getElementById("bolAz").addEventListener("click", function () {
    if (bolme.say > 2) bolme.say--;
    sebetiYenile();
});

document.getElementById("bolArt").addEventListener("click", function () {
    if (bolme.say < 12) bolme.say++;
    sebetiYenile();
});

document.querySelectorAll('input[name="rejim"]').forEach(function (r) {
    r.addEventListener("change", function () {
        bolme.rejim = r.value;
        sebetiYenile();
    });
});

sebetList.addEventListener("change", function (e) {
    var sec = e.target.closest(".teyin");
    if (!sec) return;
    bolme.teyin[sec.getAttribute("data-id")] = sec.value;
    sebetiYenile();
});

// ---------- yuxarı qalx düyməsi və footer ili ----------
var yuxariBtn = document.getElementById("yuxariBtn");

window.addEventListener("scroll", function () {
    yuxariBtn.classList.toggle("gorunur", window.scrollY > 600);
});

yuxariBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

document.getElementById("il").textContent = new Date().getFullYear();

// ---------- başlanğıc ----------
yukle();
kategoriyalariYaz();
filtrle();
sebetiYenile();