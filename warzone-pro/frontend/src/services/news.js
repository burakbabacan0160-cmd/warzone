// RSS Feeds Configuration
// Using multiple Nitter instances to ensure high availability
const RSS_FEEDS = {
    western: [
        'https://feeds.bbci.co.uk/turkce/rss.xml', // BBC Türkçe
        'https://rss.dw.com/xml/rss-tur-all', // DW Türkçe
        'https://www.voaturkce.com/api/z$yqe$$yqm' // VOA Türkçe
    ],
    eastern: [
        'https://tr.irna.ir/rss', // IRNA Turkish
        'https://tr.mehrnews.com/rss', // Mehr News Turkish
        'https://parstoday.ir/tr/rss' // Pars Today Turkish
    ],
    local: [
        'https://www.aa.com.tr/tr/rss/default?cat=guncel', // Anadolu Agency (Local/Official)
        'https://www.trthaber.com/xml/sondakika.xml' // TRT Haber (Official)
    ],
    twitter: [
        // US - Official
        'https://nitter.poast.org/POTUS/rss',
        'https://nitter.poast.org/CENTCOM/rss',
        'https://nitter.poast.org/StateDept/rss',
        // Israel - Official
        'https://nitter.poast.org/IDF/rss',
        'https://nitter.poast.org/IsraeliPM/rss',
        'https://nitter.poast.org/IsraelMFA/rss',
        // Iran - Official
        'https://nitter.poast.org/Khamenei_fa/rss', 
        'https://nitter.poast.org/IRIMFA_EN/rss',
        // Others
        'https://nitter.poast.org/mod_qatar/rss',
        
        // Backup Instances (Mix of different nitter instances)
        'https://nitter.lucabased.xyz/POTUS/rss',
        'https://nitter.lucabased.xyz/IDF/rss',
        'https://nitter.privacydev.net/CENTCOM/rss'
    ]
};

const RSS2JSON_API = 'https://api.rss2json.com/v1/api.json?rss_url=';

// Helper to clean HTML from descriptions and decode entities
const cleanText = (html) => {
    if (!html) return "";
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
};

// Helper to extract image URL from description
const extractImage = (html) => {
    if (!html) return null;
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const img = doc.querySelector('img');
    return img ? img.src : null;
};

// Helper to determine verification level
const getVerificationLevel = (source) => {
    if (source.includes('AA') || source.includes('TRT') || source.includes('BBC') || source.includes('DW')) return 4;
    if (source.includes('Twitter') || source.includes('nitter')) return 4; // Official accounts are high trust
    return 3;
};

// Helper to determine evidence type
const getEvidenceType = (source, category) => {
    if (category === 'twitter') return 'Resmi X (Twitter) Hesabı';
    if (source.includes('AA') || source.includes('TRT')) return 'Resmi Ajans Kaydı';
    if (source.includes('IRNA') || source.includes('Mehr')) return 'Resmi Devlet Ajansı';
    return 'Uluslararası Basın Raporu';
};

export const fetchLatestNews = async () => {
    const allNews = {
        western: [],
        eastern: [],
        local: [],
        twitter: []
    };

    const fetchFeed = async (url, category) => {
        try {
            // Add timestamp to prevent caching
            const bustCache = `&t=${Date.now()}`;
            const response = await fetch(`${RSS2JSON_API}${encodeURIComponent(url)}${bustCache}`);
            const data = await response.json();
            
            if (data.status === 'ok') {
                return data.items.map((item, index) => {
                    let imageUrl = null;
                    // Smart Text Extraction for Twitter
                    let fullText = item.title;
                    if (category === 'twitter') {
                        // Nitter often puts the full tweet in description. Title might be truncated.
                        // We prefer description if it exists and is longer than title.
                        const descText = cleanText(item.description);
                        if (descText && descText.length > (item.title?.length || 0)) {
                            fullText = descText;
                        }
                        // Remove "R to @..." replies prefix if present
                        fullText = fullText.replace(/^R to @\w+: /, '');
                        
                        // Extract image from description
                        imageUrl = extractImage(item.description);
                    } else {
                        // For news, description is often a summary. Title is the headline.
                        // User wants exact headline matching source.
                        // Sometimes description adds more context.
                        // Let's keep title for news, but maybe append description if short?
                        // User said "kaynaktaki linkin içinde ne yazıyosa başlıkta da o yazsın"
                        // Usually title is best for news.
                    }

                    // Fix for stuck Nitter URLs - Use privacydev for reliability and iframe support
                    let safeUrl = item.link;
                    if (safeUrl && (safeUrl.includes('nitter.poast.org') || safeUrl.includes('nitter.lucabased.xyz') || safeUrl.includes('xcancel.com'))) {
                        safeUrl = safeUrl.replace('https://nitter.poast.org', 'https://nitter.privacydev.net');
                        safeUrl = safeUrl.replace('https://nitter.lucabased.xyz', 'https://nitter.privacydev.net');
                        safeUrl = safeUrl.replace('https://xcancel.com', 'https://nitter.privacydev.net');
                    }

                    return {
                        id: `${category}-${index}-${Date.now()}-${Math.random()}`,
                        time: new Date(item.pubDate).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
                        text: fullText, // Full text, no truncation
                        image_url: imageUrl,
                        source: (data.feed.title || "Bilinmeyen Kaynak").replace(' / Twitter', '').replace(' / Nitter', ''),
                        is_official: true,
                        trust_score: 95,
                        verification_level: getVerificationLevel(data.feed.title || ""),
                        evidence_type: getEvidenceType(data.feed.title || "", category),
                        source_url: safeUrl, // Use the safe/fast URL
                        timestamp: new Date(item.pubDate).getTime(),
                        category: category
                    };
                }).slice(0, 5); // Take 5 items
            }
            return [];
        } catch (error) {
            console.warn(`Failed to fetch RSS feed: ${url}`, error);
            return [];
        }
    };

    // Parallel fetch for all categories
    const promises = [];
    
    // Fetch generic news (randomize or fetch all if capacity allows)
    promises.push(fetchFeed(RSS_FEEDS.western[0], 'western'));
    promises.push(fetchFeed(RSS_FEEDS.western[1], 'western'));
    promises.push(fetchFeed(RSS_FEEDS.eastern[0], 'eastern'));
    promises.push(fetchFeed(RSS_FEEDS.eastern[1], 'eastern'));
    promises.push(fetchFeed(RSS_FEEDS.local[0], 'local'));
    promises.push(fetchFeed(RSS_FEEDS.local[1], 'local'));

    // Fetch Twitter - Fetch ALL critical accounts
    // We want real-time updates from ALL linked accounts as requested
    // "bütün bağladığımız hesaplardan veri çekmesini istiyorum"
    RSS_FEEDS.twitter.forEach(url => {
        promises.push(fetchFeed(url, 'twitter'));
    });

    const results = await Promise.all(promises);
    
    // Flatten results
    results.forEach(items => {
        if (items.length > 0) {
            const category = items[0].category;
            allNews[category] = [...allNews[category], ...items];
        }
    });

    // Sort by time
    const sortByTime = (list) => list.sort((a, b) => b.timestamp - a.timestamp);
    
    sortByTime(allNews.western);
    sortByTime(allNews.eastern);
    sortByTime(allNews.local);
    sortByTime(allNews.twitter);

    return allNews;
};
