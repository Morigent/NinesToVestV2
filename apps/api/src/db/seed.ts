import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { instruments } from './schema/portfolio.js';
import { dailyBriefings, newsArticles, economicEvents } from './schema/briefing.js';

// Use a separate connection for seeding
const client = postgres(process.env.DATABASE_URL!);
const db = drizzle(client);

async function seed() {
  console.log('🌱 Seeding database...');

  // --- Instruments ---
  console.log('  → Instruments');
  const instrumentData = [
    { symbol: 'BTC', name: 'Bitcoin', type: 'crypto', color: '#f7931a' },
    { symbol: 'ETH', name: 'Ethereum', type: 'crypto', color: '#627eea' },
    { symbol: 'SOL', name: 'Solana', type: 'crypto', color: '#9945ff' },
    { symbol: 'BBCA', name: 'Bank Central Asia', type: 'stock', color: '#00529b' },
    { symbol: 'BBRI', name: 'Bank Rakyat Indonesia', type: 'stock', color: '#0060a9' },
    { symbol: 'USDC', name: 'USD Coin (Cash)', type: 'cash', color: '#2775ca' },
  ];

  await db
    .insert(instruments)
    .values(instrumentData)
    .onConflictDoNothing({ target: instruments.symbol });

  // --- Daily Briefing ---
  console.log('  → Daily Briefing');
  await db
    .insert(dailyBriefings)
    .values({
      date: '2026-06-30',
      marketSummary:
        'IHSG naik 0.5% menembus level resistensi kunci, sementara BI rate diprediksi akan dipertahankan pada rapat dewan gubernur mendatang. Markets opened strong driven by tech sector rallies in US sessions. Local banking stocks show resilience ahead of the upcoming BI rate decision. Crypto markets continue their bullish momentum following institutional ETF inflows. Consider taking minor profits on heavily weighted tech positions to balance portfolio risk.',
      ihsgValue: '7342.10',
      ihsgChange: '0.52',
      btcUsdValue: '68420.00',
      btcUsdChange: '2.14',
      usdIdrValue: '16240.00',
      usdIdrChange: '-0.15',
    })
    .onConflictDoNothing({ target: dailyBriefings.date });

  // --- News Articles ---
  console.log('  → News Articles');
  await db.insert(newsArticles).values([
    {
      title: 'Global Central Banks Signal Coordinated Easing Stance',
      summary:
        'In an unprecedented move, major central banks hinted at synchronized rate cuts in Q4, aiming to stimulate slowing industrial growth while managing inflation expectations.',
      category: 'Macro',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuC2I5auxYd7bBKNNrahKA50V6g7-0KrSxK-unNmMOXr3z3s32DRjGq8kV7Zpasxle9KD_HFdHemEGor95jHbieDyk0R3S1d3ijEbdDSNkv1yaZNNzfsIPR1tAkIiEk4kaSbSvGRfEhlDNDu2N3p-PHvOsCeVt2bkdb0iJTycOYreE4ioUUq3_4RvB7n6HhNpHjPiEnOoVuo0wHqhr_1Fh4saw1D6y7tyhcWtsLVqCM1tIk79W2n-u54bwOJBzMOuvQ4BdgauHaZmuQ',
      publishedAt: new Date('2026-06-30T10:00:00Z'),
    },
    {
      title: 'Institutional ETF Inflows Break Weekly Records',
      summary:
        'Spot BTC ETFs recorded their highest weekly inflow since inception, driven by traditional finance wealth managers allocating client funds to digital assets.',
      category: 'Crypto',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAFP0j453fz0KsYsx8Qe6TgDNpY0wocfrlPeX15PaPCcGETNnaKBoNWx6tUwcQn6LmjAF2bY_yKEZI54OS0Mo0AaOXUmd_V1t8Z_iQ1cTw6xUObsX9a-dIIFWlCuzhJkEy-Lt-6D1ekeM0ikD9LtEduBNVfpzC2DSwnhbkfnbwK0AkE4DResBYWDkPERKQ88ecmP-0E7U7ur5Pl90g9atUNFkyVW8MQKGE-U26ZkPNFm8wYIa6jSdp48vfZZMWQF61SAb810tvNOto',
      publishedAt: new Date('2026-06-30T08:00:00Z'),
    },
  ]);

  // --- Economic Events ---
  console.log('  → Economic Events');
  await db.insert(economicEvents).values([
    {
      title: 'Rapat Dewan Gubernur BI',
      description: 'Consensus: Rate Hold at 6.25%.',
      eventDate: new Date('2026-07-02T07:00:00Z'),
      timezone: 'WIB',
      importance: 'high',
    },
    {
      title: 'US Non-Farm Payrolls',
      description: 'Expected: 190K jobs added.',
      eventDate: new Date('2026-07-05T12:30:00Z'),
      timezone: 'WIB',
      importance: 'high',
    },
    {
      title: 'China CPI YoY',
      description: 'Indicator for regional demand.',
      eventDate: new Date('2026-07-10T01:30:00Z'),
      timezone: 'WIB',
      importance: 'medium',
    },
  ]);

  console.log('✅ Seed complete!');
  process.exit(0);
}

seed().catch((error) => {
  console.error('❌ Seed failed:', error);
  process.exit(1);
});
