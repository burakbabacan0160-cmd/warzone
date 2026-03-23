export const MOCK_EVENTS = [
    // Orta Doğu & İran Aksı
    {"id": 1, "pos": [31.7683, 35.2137], "type": "conflict", "desc": "IDF (İsrail Savunma Kuvvetleri): 'İsrail Savunma Kuvvetleri (IDF) 9 Mart'ta İran'da İran'ın İsrail'e füze saldırıları düzenlemek için kullandığı üç füze fırlatıcısını imha ettiğini doğruladı.'", "verified": true},
    {"id": 2, "pos": [35.6892, 51.3890], "type": "conflict", "desc": "ISW (Savaş Araştırmaları Enstitüsü): 'İran, 9 Mart 15:00 ile 10 Mart 15:00 (ET) arasında İsrail'e en az yedi füze salvosu fırlattı.'", "verified": true},
    {"id": 4, "pos": [33.8938, 35.5018], "type": "conflict", "desc": "IDF: 'İsrail Savunma Kuvvetleri (IDF) son bir gün içinde Lübnan genelinde 120'den fazla Hizbullah hedefini vurdu.'", "verified": true},
    
    // Pakistan - Afganistan Cephesi
    {"id": 10, "pos": [34.5553, 69.2075], "type": "conflict", "desc": "Pakistan Savunma Bakanlığı: 'Pakistan Savunma Bakanlığı Cuma günü yaptığı açıklamada, iki ülkenin Perşembe gecesi sınır ötesi saldırılar düzenlemesinin ardından ülkenin artık Afganistan ile açık savaş halinde olduğunu belirtti.'", "verified": true},
    {"id": 11, "pos": [33.7294, 73.0481], "type": "conflict", "desc": "Reuters: 'Pakistan ve Afgan birlikleri Cuma günü sınırları boyunca düzinelerce noktada ateş teatisinde bulundu.'", "verified": true},
    {"id": 12, "pos": [32.9413, 69.3200], "type": "conflict", "desc": "BM (Birleşmiş Milletler): 'Pakistan-Afganistan sınırında tırmanan düşmanlıklar ve siviller üzerindeki artan insani etki.'", "verified": true},
    
    // Kızıldeniz / Yemen
    {"id": 20, "pos": [15.3694, 44.1910], "type": "tension", "desc": "Long War Journal: 'Husiler, İran rejimi için kitle gösterileri ve artan medya faaliyeti çağrısında bulundu.'", "verified": true},
];

export const MOCK_NEWS = {
    "western": [
        {
            "id": "w1", 
            "time": "14:00", 
            "text": "IDF (İsrail Savunma Kuvvetleri): 'İsrail Savunma Kuvvetleri (IDF) 9 Mart'ta İran'da İran'ın İsrail'e füze saldırıları düzenlemek için kullandığı üç füze fırlatıcısını imha ettiğini doğruladı.'", 
            "source": "Institute for the Study of War (ISW)",
            "is_official": true,
            "trust_score": 100,
            "verification_level": 4, 
            "evidence_type": "Resmi Askeri Rapor",
            "source_url": "https://understandingwar.org/research/middle-east/iran-update-evening-special-report-march-9-2026/#:~:text=The%20Israel%20Defense%20Forces%20(IDF)%20confirmed%20on%20March%209"
        },
        {
            "id": "w2", 
            "time": "15:30", 
            "text": "Pakistan Savunma Bakanlığı: 'Pakistan Savunma Bakanlığı Cuma günü yaptığı açıklamada, iki ülkenin Perşembe gecesi sınır ötesi saldırılar düzenlemesinin ardından ülkenin artık Afganistan ile açık savaş halinde olduğunu belirtti.'", 
            "source": "JURIST News",
            "is_official": true,
            "trust_score": 100,
            "verification_level": 4, 
            "evidence_type": "Resmi Bakanlık Açıklaması",
            "source_url": "https://www.jurist.org/news/2026/03/pakistan-declares-open-war-against-afghanistan/#:~:text=Pakistan’s%20Defense%20Ministry%20said%20on%20Friday"
        },
        {
            "id": "w3", 
            "time": "16:00", 
            "text": "BM (Birleşmiş Milletler): 'Afganistan-Pakistan sınırındaki askeri çatışma, sivil kayıplara, kritik altyapının zarar görmesine ve yaklaşık 66.000 kişinin yerinden edilmesine neden oldu.'", 
            "source": "Al Jazeera / UN IOM",
            "is_official": true,
            "trust_score": 100,
            "verification_level": 4, 
            "evidence_type": "Uluslararası Örgüt Raporu",
            "source_url": "https://www.aljazeera.com/news/2026/3/4/nearly-66000-afghans-displaced-amid-fierce-fighting-on-pakistan-border-un#:~:text=The%20ongoing%20military%20confrontation%20along%20the%20Durand%20Line"
        }
    ],
    "eastern": [
        {
            "id": "e1", 
            "time": "13:45", 
            "text": "ISW (Savaş Araştırmaları Enstitüsü): 'İran, 9 Mart 15:00 ile 10 Mart 15:00 (ET) arasında İsrail'e en az yedi füze salvosu fırlattı.'", 
            "source": "Institute for the Study of War (ISW)",
            "is_official": true,
            "trust_score": 100,
            "verification_level": 4,
            "evidence_type": "Saha İstihbarat Raporu",
            "source_url": "https://understandingwar.org/research/middle-east/iran-update-evening-special-report-march-10-2026/#:~:text=Iran%20launched%20at%20least%20seven%20missile%20barrages"
        },
        {
            "id": "e2", 
            "time": "14:20", 
            "text": "Husi Yetkilileri: 'Husiler, İran rejimi için kitle gösterileri ve artan medya faaliyeti çağrısında bulundu.'", 
            "source": "Long War Journal",
            "is_official": true,
            "trust_score": 95,
            "verification_level": 4,
            "evidence_type": "Örgüt Resmi Çağrısı",
            "source_url": "https://www.longwarjournal.org/archives/2026/03/houthis-express-solidarity-with-iran-but-do-not-launch-retaliatory-attacks-yet.php#:~:text=The%20Houthis%20have%20officially%20called"
        },
        {
            "id": "e3", 
            "time": "12:00", 
            "text": "İran Devrim Muhafızları (Dolaylı): 'İslami Cumhuriyet, ABD üslerine, İsrail'e ve Körfez ülkelerine yüzlerce İHA ve füze fırlatarak yanıt verdi.'", 
            "source": "Long War Journal",
            "is_official": true,
            "trust_score": 98,
            "verification_level": 4,
            "evidence_type": "Askeri Operasyon Analizi",
            "source_url": "https://www.longwarjournal.org/archives/2026/03/houthis-express-solidarity-with-iran-but-do-not-launch-retaliatory-attacks-yet.php#:~:text=The%20Islamic%20Republic%20responded%20by%20launching"
        }
    ],
    "local": [
        {
            "id": "l1", 
            "time": "15:00", 
            "text": "Bahreyn/Katar Savunma Bakanlıkları: 'Hava savunma sistemleri tüm mermileri (İHA/Füze) engelledi.'", 
            "source": "Institute for the Study of War (ISW)",
            "is_official": true,
            "trust_score": 100,
            "verification_level": 4,
            "evidence_type": "Bölgesel Savunma Raporu",
            "source_url": "https://understandingwar.org/research/middle-east/iran-update-evening-special-report-march-10-2026/#:~:text=defense%20ministries%20reported%20that%20air%20defense%20systems%20intercepted"
        },
        {
            "id": "l2", 
            "time": "16:30", 
            "text": "Afganistan Savunma Bakanlığı: 'Toplam 55 Pakistan askeri öldürüldü, iki üs ve 19 karakol ele geçirildi.'", 
            "source": "JURIST News (Taliban Press Release)",
            "is_official": true,
            "trust_score": 90,
            "verification_level": 3,
            "evidence_type": "Resmi Bakanlık İddiası",
            "source_url": "https://www.jurist.org/news/2026/03/pakistan-declares-open-war-against-afghanistan/#:~:text=total%20of%2055%20Pakistani%20soldiers%20were%20killed"
        },
        {
            "id": "l3", 
            "time": "11:00", 
            "text": "ABD Kongre Araştırma Servisi: 'Suudi Arabistan, Yemenli ayrılıkçı Güney Geçiş Konseyi'ne (STC) karşı askeri müdahalede bulundu.'", 
            "source": "USNI News",
            "is_official": true,
            "trust_score": 100,
            "verification_level": 4,
            "evidence_type": "Kongre Raporu",
            "source_url": "https://news.usni.org/2026/02/25/report-to-congress-on-yemen-and-red-sea-security#:~:text=Saudi%20Arabia%20intervened%20militarily%20against%20the%20Yemeni"
        }
    ],
    "twitter": [
        {
            "id": "t1",
            "time": "1 Sa Önce",
            "text": "U.S. Central Command: 'The Iranian regime is losing air capability day by day. U.S. forces aren’t just defending against Iranian threats, we are methodically dismantling them.'",
            "source": "U.S. Central Command (CENTCOM)",
            "is_official": true,
            "trust_score": 100,
            "verification_level": 4,
            "evidence_type": "Resmi X (Twitter) Hesabı",
            "source_url": "https://nitter.privacydev.net/CENTCOM"
        },
        {
            "id": "t2",
            "time": "4 Sn Önce",
            "text": "U.S. Central Command: 'U.S. forces remain centered on very clear military objectives for eliminating Iran’s ability to project power against America and its neighbors.'",
            "source": "U.S. Central Command (CENTCOM)",
            "is_official": true,
            "trust_score": 100,
            "verification_level": 4,
            "evidence_type": "Resmi X (Twitter) Hesabı",
            "source_url": "https://nitter.privacydev.net/CENTCOM"
        },
        {
            "id": "t3",
            "time": "15:30",
            "text": "Khamenei.ir: 'The crimes of the Zionist regime will not go unanswered. Even after the disappearance of this entity, these crimes will be recorded in books.'",
            "source": "Khamenei.ir",
            "is_official": true,
            "trust_score": 100,
            "verification_level": 4,
            "evidence_type": "Resmi X (Twitter) Hesabı",
            "source_url": "https://nitter.privacydev.net/khamenei_ir"
        }
    ]
};
