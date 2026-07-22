import { Article, Category, CpaOffer, ClickLog } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Mobile Games',
    slug: 'mobile-games',
    icon_name: 'Smartphone',
    description: 'Latest iOS and Android gaming news, reviews, and tier lists.'
  },
  {
    id: 'cat-2',
    name: 'PC & Console',
    slug: 'pc-console',
    icon_name: 'Gamepad2',
    description: 'PS5, Xbox Series X, Nintendo Switch, and PC gaming breakdowns.'
  },
  {
    id: 'cat-3',
    name: 'App Reviews',
    slug: 'app-reviews',
    icon_name: 'AppWindow',
    description: 'Utility, performance, and productivity apps for mobile gamers.'
  },
  {
    id: 'cat-4',
    name: 'Guides & Codes',
    slug: 'guides-codes',
    icon_name: 'BookOpen',
    description: 'Walkthroughs, redeem codes, and beginner strategies.'
  },
  {
    id: 'cat-5',
    name: 'Emulators & Tech',
    slug: 'emulators-tech',
    icon_name: 'Cpu',
    description: 'Hardware performance, Android emulators, and mobile optimization.'
  }
];

export const INITIAL_CPA_OFFERS: CpaOffer[] = [
  {
    id: 'cpa-raid',
    name: 'Raid: Shadow Legends - Free Sacred Shard Pack',
    slug: 'raid-shadow-legends-bonus',
    target_url: 'https://plarium.com/en/game/raid-shadow-legends/?starter_pack=epic',
    payout: 3.50,
    category: 'Mobile Games',
    badge_text: 'EXCLUSIVE DEAL',
    description: 'Download Raid Shadow Legends and unlock 100,000 Silver + Epic Starter Champion instantly.',
    active: true,
    total_clicks: 1420,
    conversion_rate: 14.2,
    created_at: '2026-07-01T10:00:00Z'
  },
  {
    id: 'cpa-nordvpn',
    name: 'NordVPN - 74% Off + 3 Months Free for Mobile Gamers',
    slug: 'nordvpn-gaming-discount',
    target_url: 'https://nordvpn.com/special/deal/?coupon=mobilegamer',
    payout: 18.00,
    category: 'Utility Apps',
    badge_text: 'BEST FOR PING',
    description: 'Bypass ISP throttling, access regional game servers, and reduce ping by up to 35ms.',
    active: true,
    total_clicks: 890,
    conversion_rate: 8.5,
    created_at: '2026-07-05T12:00:00Z'
  },
  {
    id: 'cpa-playstore',
    name: 'Free $25 Google Play / App Store Gift Card Rewards',
    slug: 'playstore-giftcard-offer',
    target_url: 'https://rewards-hub.example.com/claim?giftcard=25',
    payout: 2.20,
    category: 'Gift Cards',
    badge_text: 'LIMITED QUANTITY',
    description: 'Complete 1 quick gamer survey to qualify for an instant $25 app store gift card code.',
    active: true,
    total_clicks: 3120,
    conversion_rate: 22.4,
    created_at: '2026-07-10T15:30:00Z'
  },
  {
    id: 'cpa-bluestacks',
    name: 'BlueStacks 5 - High FPS Android Emulator for PC',
    slug: 'bluestacks-5-download',
    target_url: 'https://bluestacks.com/download.html?utm_source=newsblog',
    payout: 1.80,
    category: 'Emulators',
    badge_text: '120 FPS BOOST',
    description: 'Play Garena Free Fire, PUBG Mobile, and Genshin Impact on PC with keyboard & mouse controls.',
    active: true,
    total_clicks: 2150,
    conversion_rate: 18.1,
    created_at: '2026-07-12T09:15:00Z'
  }
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Top 10 High-Graphics Mobile Games Coming in 2026 (iOS & Android)',
    slug: 'top-10-high-graphics-mobile-games-2026',
    summary: 'From Unreal Engine 5 mobile benchmarks to console-quality RPGs, here are the visually stunning mobile games launching this year.',
    content: `## The Next Era of Mobile Gaming Graphics

Mobile gaming hardware has reached a dramatic tipping point. Modern smartphones with ray-tracing hardware and neural processing units can now render lighting and physics effects that rival last-generation consoles. In this comprehensive breakdown, we analyze the top 10 mobile games redefining handheld visual fidelity in 2026.

### 1. Project Valkyrie: Unreal Engine 5 Mobile
Developed using custom Nanite geometry compression, Project Valkyrie delivers seamless open-world exploration with dynamic day-night weather systems. 

Key Features:
- 120 FPS unlocked performance mode on flagship chipsets
- Real-time ray-traced reflections on water and metallic armor
- Cross-platform multiplayer save progression

### 2. Zone Zenith: Tactical Cyberpunk Shooter
Zone Zenith brings fast-paced squad combat with fully destructible urban environments. Mobile players can customize gun attachments down to millimeter tolerances.

### How to Maximize FPS and Battery Life
To ensure your device maintains smooth frame rates during extended gaming sessions without overheating, follow these recommended device optimizations:
- Turn off background app refresh for social media applications.
- Use a dedicated gaming VPN to lower latency and bypass local network throttling.

### Exclusive Gamer Bonus Offer
Looking to boost your mobile gaming setup or claim free in-game currency? Check out our verified community rewards offer below:`,
    category: 'Mobile Games',
    tags: ['Mobile Gaming', 'Unreal Engine 5', 'iOS', 'Android', 'Graphics'],
    cover_image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    meta_title: 'Top 10 High-Graphics Mobile Games Coming in 2026 | Mobile Game Reviews',
    meta_description: 'Discover the top 10 highest graphics iOS and Android mobile games releasing in 2026. Complete with UE5 performance benchmarks and gameplay breakdown.',
    status: 'published',
    cpa_offer_id: 'cpa-raid',
    views: 4820,
    published_at: '2026-07-18T14:20:00Z',
    author: 'Alex Mercer (Lead Gaming Editor)',
    read_time: '5 min read'
  },
  {
    id: 'art-2',
    title: 'How to Reduce Mobile Game Ping & High Latency (100% Working Guide)',
    slug: 'how-to-reduce-mobile-game-ping-latency-guide',
    summary: 'Tired of rubberbanding in PUBG Mobile, Free Fire, or Wild Rift? Follow these step-by-step networking tweaks to drop your ping below 30ms.',
    content: `## Fixing High Ping and Packet Loss on Smartphone Games

Nothing ruins an intense clutch round in Mobile Legends or Call of Duty: Mobile like a sudden latency spike to 400ms. High ping is usually caused by network jitter, Wi-Fi interference, or inefficient packet routing by your local Internet Service Provider (ISP).

### Step 1: Switch to 5GHz Wi-Fi or LTE/5G Cellular Direct
Standard 2.4GHz Wi-Fi band is prone to signal interference from household electronics like microwaves and Bluetooth headsets. Switching your router connection to 5GHz reduces channel congestion by over 60%.

### Step 2: Clear DNS Cache and Use Fast Gaming DNS
Changing your network DNS addresses to Cloudflare (1.1.1.1) or Google Public DNS (8.8.8.8) ensures faster lookup times when initiating game room matchmaking servers.

### Step 3: Use a Server-Optimized Gaming VPN
If your ISP routes your data through multiple inefficient hops before reaching the game server, a specialized gaming VPN can create a direct encrypted tunnel.

### Try NordVPN Gaming Protocol Today
Reduce ping by up to 35ms and secure your IP address against DDoS attacks in tournament lobbies using our exclusive 74% off discount link below:`,
    category: 'Guides & Codes',
    tags: ['Ping Reduction', 'Mobile Network', 'NordVPN', 'PUBG Mobile', 'Guides'],
    cover_image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    meta_title: 'How to Lower Ping in Mobile Games (2026 Guide) - Fix Latency Spikes',
    meta_description: 'Learn how to reduce ping, fix lag spikes, and optimize Wi-Fi & 5G network settings for competitive mobile gaming on Android and iPhone.',
    status: 'published',
    cpa_offer_id: 'cpa-nordvpn',
    views: 3190,
    published_at: '2026-07-19T09:45:00Z',
    author: 'Elena Rostova (Tech & Network Specialist)',
    read_time: '4 min read'
  },
  {
    id: 'art-3',
    title: 'Best Android Emulators for PC in 2026: Performance & Keyboard Control Tested',
    slug: 'best-android-emulators-pc-2026-performance-test',
    summary: 'We benchmarked BlueStacks 5, LDPlayer 9, and NoxPlayer on mid-range and high-end PCs to find the fastest emulator for 120 FPS mobile gaming.',
    content: `## Why PC Gaming Enthuasiasts are Playing Mobile Games on Emulators

Playing mobile games on a PC with a high-refresh-rate monitor, dedicated GPU, and customizable mechanical keyboard gives players an undeniable competitive edge in games like Garena Free Fire and Arena of Valor.

### Benchmark Methodology
We tested three major Android emulators across 3 criteria:
1. Boot speed and RAM usage idling.
2. Frame stability in heavy open-world games (Genshin Impact).
3. Precision macro keymapping and controller compatibility.

### Winner: BlueStacks 5 (x64 Architecture)
BlueStacks 5 consistently achieved 120 FPS with minimal stuttering thanks to its updated OpenGL and Vulkan graphics renderer toggles.

Key Hardware Advantages:
- Eco Mode reduces CPU consumption by 87% when multi-instance farming.
- Smart Keymapping automatically detects gun switching and aiming modes.

### Free Download Link
Get the official high-performance build of BlueStacks 5 pre-configured for 120 FPS mode via the link below:`,
    category: 'Emulators & Tech',
    tags: ['BlueStacks', 'Emulators', 'PC Gaming', 'Free Fire', 'Optimization'],
    cover_image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80',
    meta_title: 'Best Android Emulators for PC in 2026 | Top 120 FPS Performance',
    meta_description: 'Comparison of BlueStacks 5, LDPlayer 9, and Nox. Benchmark results for FPS, RAM usage, and keymapping features on Windows PC.',
    status: 'published',
    cpa_offer_id: 'cpa-bluestacks',
    views: 5900,
    published_at: '2026-07-20T11:10:00Z',
    author: 'Marcus Vance (Hardware & Benchmarks)',
    read_time: '6 min read'
  },
  {
    id: 'art-4',
    title: 'Genshin Impact Version 5.2 Patch Notes & Free Primogem Redeem Codes',
    slug: 'genshin-impact-52-patch-notes-free-primogems-codes',
    summary: 'All active Genshin Impact redeem codes for July 2026 plus deep breakdown of new Natlan region characters and artifact sets.',
    content: `## Genshin Impact 5.2 Update Overview

HoYoverse has officially unveiled Version 5.2 featuring the new Natlan Pyro region expansions, 5-Star character banners, and quality-of-life artifact transmuter upgrades.

### Active Redeem Codes (July 2026)
Copy and paste these verified working codes into your account settings to claim free Primogems and Hero's Wit:
- \`NATLAN52SUMMIT\` - 100 Primogems + 50,000 Mora
- \`PYROFIRE2026\` - 60 Primogems + 5 Adventurer's Experience
- \`GENSHINGIFT\` - 50 Primogems + 3 Hero's Wit

### Claim App Store / Play Store Funds for Fate Pulls
Want extra Genesis Crystals or Blessing of the Welkin Moon? Check out our community reward sponsor below:`,
    category: 'Guides & Codes',
    tags: ['Genshin Impact', 'Redeem Codes', 'Primogems', 'HoYoverse', 'RPG'],
    cover_image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=1200&q=80',
    meta_title: 'Genshin Impact 5.2 Codes & Patch Notes (July 2026) - Free Primogems',
    meta_description: 'Get all active working Genshin Impact redeem codes for free Primogems in July 2026. Complete Natlan update review and banner guide.',
    status: 'published',
    cpa_offer_id: 'cpa-playstore',
    views: 8240,
    published_at: '2026-07-21T16:00:00Z',
    author: 'Alex Mercer (Lead Gaming Editor)',
    read_time: '3 min read'
  }
];

export const INITIAL_CLICK_LOGS: ClickLog[] = [
  {
    id: 'log-101',
    offer_id: 'cpa-raid',
    offer_name: 'Raid: Shadow Legends - Free Sacred Shard Pack',
    ip_address: '198.51.100.42',
    user_agent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15',
    referrer: 'https://gamingnews.com/articles/top-10-high-graphics-mobile-games-2026',
    created_at: '2026-07-22T05:42:10Z'
  },
  {
    id: 'log-102',
    offer_id: 'cpa-nordvpn',
    offer_name: 'NordVPN - 74% Off + 3 Months Free for Mobile Gamers',
    ip_address: '203.0.113.19',
    user_agent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8 Pro) AppleWebKit/537.36 Chrome/126.0.0.0',
    referrer: 'https://gamingnews.com/articles/how-to-reduce-mobile-game-ping-latency-guide',
    created_at: '2026-07-22T05:11:04Z'
  },
  {
    id: 'log-103',
    offer_id: 'cpa-bluestacks',
    offer_name: 'BlueStacks 5 - High FPS Android Emulator for PC',
    ip_address: '198.51.100.88',
    user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/126.0.0.0',
    referrer: 'https://gamingnews.com/articles/best-android-emulators-pc-2026-performance-test',
    created_at: '2026-07-22T04:20:18Z'
  }
];
