const API_KEY = "a4ece3d28fd79c60b44dcd7d27d3f7b9";

const sehirler = [
  { ad: "Istanbul", ulke: "Türkiye", resim: "https://picsum.photos/seed/istanbul/400/250" },
  { ad: "Ankara", ulke: "Türkiye", resim: "https://picsum.photos/seed/ankara/400/250" },
  { ad: "Izmir", ulke: "Türkiye", resim: "https://picsum.photos/seed/izmir/400/250" },
  { ad: "Antalya", ulke: "Türkiye", resim: "https://picsum.photos/seed/antalya/400/250" },
  { ad: "Bursa", ulke: "Türkiye", resim: "https://picsum.photos/seed/bursa/400/250" },
  { ad: "Trabzon", ulke: "Türkiye", resim: "https://picsum.photos/seed/trabzon/400/250" },
  { ad: "London", ulke: "İngiltere", resim: "https://picsum.photos/seed/london/400/250" },
  { ad: "Paris", ulke: "Fransa", resim: "https://picsum.photos/seed/paris/400/250" },
  { ad: "Berlin", ulke: "Almanya", resim: "https://picsum.photos/seed/berlin/400/250" },
  { ad: "Madrid", ulke: "İspanya", resim: "https://picsum.photos/seed/madrid/400/250" },
  { ad: "Rome", ulke: "İtalya", resim: "https://picsum.photos/seed/rome/400/250" },
  { ad: "Moscow", ulke: "Rusya", resim: "https://picsum.photos/seed/moscow/400/250" },
  { ad: "Cairo", ulke: "Mısır", resim: "https://picsum.photos/seed/cairo/400/250" },
  { ad: "Tokyo", ulke: "Japonya", resim: "https://picsum.photos/seed/tokyo/400/250" },
  { ad: "New York", ulke: "ABD", resim: "https://picsum.photos/seed/newyork/400/250" },
  { ad: "Dubai", ulke: "BAE", resim: "https://picsum.photos/seed/dubai/400/250" }
];

const listeDiv = document.getElementById("sehir-listesi");

sehirler.forEach(sehir => {
  const kart = document.createElement("div");
  kart.className = "kart";
  kart.innerHTML = `
    <img src="${sehir.resim}" alt="${sehir.ad}">
    <h3>${sehir.ad}</h3>
    <p>${sehir.ulke}</p>
  `;
  kart.onclick = () => havaDurumuGetir(sehir);
  listeDiv.appendChild(kart);
});

async function havaDurumuGetir(sehir) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(sehir.ad)}&appid=${API_KEY}&units=metric&lang=tr`;
  
  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod != 200) {
      alert("API Hatası: " + data.message);
      return;
    }

    const sicaklik = data.main.temp;
    const hissedilen = data.main.feels_like;
    const nem = data.main.humidity;
    const ruzgar = data.wind.speed;
    const durumMain = data.weather[0].main;
    const aciklama = data.weather[0].description;

    document.getElementById("detay").classList.remove("hidden");
    document.getElementById("detay-resim").src = sehir.resim;
    document.getElementById("detay-sehir").innerText = `${sehir.ad} / ${sehir.ulke}`;
    document.getElementById("detay-durum").innerText = `Durum: ${aciklama}`;
    document.getElementById("detay-sicaklik").innerText = `Sıcaklık: ${sicaklik} °C`;
    document.getElementById("detay-hissedilen").innerText = `Hissedilen: ${hissedilen} °C`;
    document.getElementById("detay-nem").innerText = `Nem: %${nem}`;
    document.getElementById("detay-ruzgar").innerText = `Rüzgar: ${ruzgar} m/s`;

    sarkiCal(durumMain);
    document.getElementById("detay").scrollIntoView({ behavior: "smooth" });

  } catch (err) {
    alert("Hata: " + err.message);
  }
}

// Video oynatıcı kaldırıldı, sadece şarkı adı + dinleme linki var
function sarkiCal(durumMain) {
  let arama = "";
  let baslik = "";

  if (["Rain", "Drizzle", "Thunderstorm"].includes(durumMain)) {
    arama = "Üsküdara gider iken";
    baslik = "Yağmurlu hava - Üsküdar'a Gider İken";
  } else if (durumMain === "Clear") {
    arama = "Serdar Ortaç Dansöz";
    baslik = "Güneşli hava - Serdar Ortaç Dansöz";
  } else if (durumMain === "Clouds") {
    arama = "Skapova Neden Olmasın";
    baslik = "Bulutlu hava - Skapova Neden Olmasın";
  } else {
    document.getElementById("sarki-baslik").innerText = "Bu hava durumu için şarkı yok";
    document.getElementById("muzik-alani").innerHTML = "";
    return;
  }

  document.getElementById("sarki-baslik").innerText = baslik;
  const youtubeArama = `https://www.youtube.com/results?search_query=${encodeURIComponent(arama)}`;
  
  document.getElementById("muzik-alani").innerHTML = `
    <a href="${youtubeArama}" target="_blank">YouTube'da Dinle</a>`;
}