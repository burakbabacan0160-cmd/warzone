from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any

app = FastAPI(title="WAR-ZONE PRO - Global Intelligence", version="5.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# GLOBAL HOT EVENTS (12 MARCH 2026)
# Kaynaklar: UN, Reuters, Official Gov Statements, Al Jazeera, BBC Monitoring
MOCK_EVENTS = [
    # Orta Doğu & İran Aksı
    {"id": 1, "pos": [31.7683, 35.2137], "type": "conflict", "desc": "IDF Official: Kudüs semalarında çok sayıda İHA imha edildi.", "verified": True},
    {"id": 2, "pos": [35.6892, 51.3890], "type": "conflict", "desc": "IRNA: Tahran'daki askeri tesislere yönelik saldırı girişimi bastırıldı.", "verified": True},
    {"id": 4, "pos": [33.8938, 35.5018], "type": "conflict", "desc": "Beirut Official: Dahiye bölgesine yönelik hava saldırıları sürüyor.", "verified": True},
    
    # Körfez Ülkeleri (Yeni)
    {"id": 30, "pos": [26.0667, 50.5577], "type": "conflict", "desc": "Bahreyn: Manama'daki ABD 5. Filo karargahı yakınlarına İHA saldırısı.", "verified": True},
    {"id": 31, "pos": [25.2769, 51.5200], "type": "conflict", "desc": "Doha: Ras Laffan enerji tesislerine yönelik 2 İHA saldırısı engellendi.", "verified": True},
    {"id": 32, "pos": [24.4539, 54.3773], "type": "conflict", "desc": "BAE: Abu Dhabi ve Fujairah üzerinde balistik füze önlemeleri rapor edildi.", "verified": True},
    {"id": 33, "pos": [21.3891, 39.8579], "type": "tension", "desc": "Suudi Arabistan: Ras Tanura rafinerisi yakınlarında İHA aktivitesi.", "verified": True},
    {"id": 34, "pos": [36.1901, 43.9930], "type": "conflict", "desc": "Erbil: Uluslararası Havalimanı'na yönelik İHA saldırısı önlendi.", "verified": True},

    # Pakistan - Afganistan Cephesi
    {"id": 10, "pos": [34.5553, 69.2075], "type": "conflict", "desc": "Kabil: Pakistan Hava Kuvvetleri'nin hava saldırıları başkenti hedef aldı.", "verified": True},
    {"id": 11, "pos": [33.7294, 73.0481], "type": "conflict", "desc": "İslamabad: Afganistan'dan atılan roketler sınır bölgelerindeki askeri noktaları vurdu.", "verified": True},
    {"id": 12, "pos": [32.9413, 69.3200], "type": "conflict", "desc": "Paktika/Durand Hattı: İki ordu arasında tank ve ağır topçu savaşı başladı.", "verified": True},
    
    # Kızıldeniz / Yemen
    {"id": 20, "pos": [15.3694, 44.1910], "type": "tension", "desc": "Sana: Husi güçleri Kızıldeniz'de yeni bir ticaret gemisini hedef aldı.", "verified": True},
]

MOCK_NEWS = {
    "western": [
        {
            "id": "w1", 
            "time": "16:40", 
            "text": "Bahreyn İçişleri Bakanlığı: 'Manama'daki sivil yerleşim yerlerini hedef alan hain İHA saldırısını kınıyoruz. Egemenliğimiz ihlal edilmiştir.'", 
            "source": "Bahrain Ministry of Interior",
            "is_official": True,
            "trust_score": 100,
            "verification_level": 4, 
            "evidence_type": "Resmi Devlet Açıklaması",
            "source_url": "https://www.aljazeera.com/news/2026/2/28/multiple-gulf-arab-states-that-host-us-assets-targeted-in-iran-retaliation#:~:text=Bahrain%20said%20a%20missile%20attack"
        },
        {
            "id": "w2", 
            "time": "16:15", 
            "text": "Katar Dışişleri Bakanlığı: 'Ras Laffan enerji tesislerine yönelik saldırılar kabul edilemez. Tüm tarafları itidale çağırıyoruz.'", 
            "source": "Qatar Ministry of Foreign Affairs",
            "is_official": True,
            "trust_score": 100,
            "verification_level": 4, 
            "evidence_type": "Resmi Diplomatik Nota",
            "source_url": "https://www.theguardian.com/world/2026/mar/02/gulf-states-iran-strikes-response#:~:text=Majed%20al-Ansari%2C%20the%20foreign%20ministry%20spokesperson"
        },
        {
            "id": "w3", 
            "time": "15:20", 
            "text": "Beyaz Saray: 'İran'ın nükleer programına yönelik operasyonların nihai aşamasına girdik. Bölgesel müttefiklerimizle tam eşgüdüm içindeyiz.'", 
            "source": "White House Briefing",
            "is_official": True,
            "trust_score": 100,
            "verification_level": 4, 
            "evidence_type": "Resmi Yazılı Açıklama",
            "source_url": "https://www.theguardian.com/world/live/2026/mar/11/iran-war-live-updates-trump-oil-hormuz-protestors-us-israel-beirut-middle-east-latest-news#:~:text=Trump%20says%20war%20with%20Iran%20will%20end%20'soon'"
        }
    ],
    "eastern": [
        {
            "id": "e1", 
            "time": "16:50", 
            "text": "Suudi Arabistan Dışişleri Bakanlığı: 'Krallığa ve Körfez komşularımıza yönelik İran saldırılarını şiddetle kınıyoruz. Bu saldırılar cevapsız kalmayacaktır.'", 
            "source": "KSA Foreign Ministry",
            "is_official": True,
            "trust_score": 100,
            "verification_level": 4,
            "evidence_type": "Resmi Devlet Açıklaması",
            "source_url": "https://www.aljazeera.com/news/2026/3/9/reprehensible-new-wave-of-iranian-missiles-drones-target-gulf-nations#:~:text=Saudi%20Arabia%20intercepted%20four%20drones"
        },
        {
            "id": "e2", 
            "time": "16:00", 
            "text": "BAE Savunma Bakanlığı: 'Hava savunma sistemlerimiz Abu Dhabi üzerinde çok sayıda düşman hedefini başarıyla imha etmiştir.'", 
            "source": "UAE Ministry of Defence",
            "is_official": True,
            "trust_score": 100,
            "verification_level": 4,
            "evidence_type": "Askeri Operasyon Raporu",
            "source_url": "https://www.aljazeera.com/news/2026/2/28/multiple-gulf-arab-states-that-host-us-assets-targeted-in-iran-retaliation#:~:text=At%20least%20one%20person%20was%20killed%20in%20Abu%20Dhabi"
        },
        {
            "id": "e3",
            "time": "15:30", 
            "text": "IRNA: 'Hürmüz Boğazı tamamen kontrolümüz altındadır. Hiçbir yabancı geminin geçişine izin verilmeyecektir.'", 
            "source": "IRNA (State Media)",
            "is_official": True,
            "trust_score": 98,
            "verification_level": 4,
            "evidence_type": "Resmi Devlet Ajansı Kaydı",
            "source_url": "https://www.aljazeera.com/news/2026/3/11/iran-war-what-is-happening-on-day-12-of-us-israel-attacks#:~:text=Iran%20launches%20missiles%20toward%20Israel"
        }
    ],
    "local": [
        {
            "id": "l1", 
            "time": "17:00", 
            "text": "Erbil Valiliği (IKBY): 'Uluslararası havalimanımıza yönelik İHA saldırısı Peşmerge güçleri tarafından önlenmiştir. Uçuşlar geçici olarak durduruldu.'", 
            "source": "Erbil Governor Office",
            "is_official": True,
            "trust_score": 100,
            "verification_level": 4,
            "evidence_type": "Resmi Valilik Duyurusu",
            "source_url": "https://www.aljazeera.com/news/2026/2/28/multiple-gulf-arab-states-that-host-us-assets-targeted-in-iran-retaliation#:~:text=Erbil%20Airport%20in%20the%20Kurdish%20region"
        },
        {
            "id": "l2", 
            "time": "16:45", 
            "text": "UN (Birleşmiş Milletler): 'Pakistan ve Afganistan arasındaki çatışmalar 66 bin kişiyi yerinden etti. İnsani kriz felaket boyutunda.'", 
            "source": "UN Human Rights (OHCHR)",
            "is_official": True,
            "trust_score": 100,
            "verification_level": 4,
            "evidence_type": "Resmi Yazılı Açıklama",
            "source_url": "https://www.ohchr.org/en/press-releases/2026/03/turk-says-pakistan-afghanistan-conflict-piles-misery-misery-pleads-dialogue#:~:text=66,000%20people%20have%20been%20displaced"
        },
        {
            "id": "l3", 
            "time": "15:45", 
            "text": "KAN News (İsrail): 'Güvenlik kabinesi, İran'a yönelik misilleme planının 2. aşamasını onayladı.'", 
            "source": "KAN (Israel State TV)",
            "is_official": True,
            "trust_score": 100,
            "verification_level": 4,
            "evidence_type": "Canlı Yayın Açıklaması",
            "source_url": "https://www.aljazeera.com/news/2026/3/11/iran-war-what-is-happening-on-day-12-of-us-israel-attacks#:~:text=Israel%20launches%20further%20'large-scale'%20strikes"
        }
    ]
}

@app.get("/")
def read_root(): return {"status": "ok", "message": "WAR-ZONE PRO Global Intelligence API Live"}

@app.get("/api/events")
def get_events() -> List[Dict[str, Any]]: return MOCK_EVENTS

@app.get("/api/news")
def get_news() -> Dict[str, List[Dict[str, Any]]]: return MOCK_NEWS
