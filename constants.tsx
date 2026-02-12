
import { NewsItem, ResultMatch, TeamStanding, LeagueStandings } from './types';

export const CATEGORIES = [
  'Futebol Angola',
  'Futebol Internacional',
  'Basquetebol',
  'Andebol',
  'Atletismo',
  'NBA',
  'MMA',
  'Mercado de Transferências',
  'Opinião & Análise'
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'Análise: O impacto dos talentos angolanos na elite do futebol europeu',
    category: 'Futebol Internacional',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=1200',
    time: 'Há 1 hora',
    summary: 'Como a nova geração de jogadores angolanos está a conquistar espaços nas principais ligas da UEFA.'
  },
  {
    id: '2',
    title: 'Premier League: Liverpool e City em duelo decisivo pelo título',
    category: 'Futebol Internacional',
    imageUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&q=80&w=1200',
    time: 'Há 3 horas',
    summary: 'O mundo para para assistir ao embate tático entre Klopp e Guardiola em Anfield.'
  },
  {
    id: '3',
    title: 'NBA: Lakers reforçam plantel com vista aos Playoffs',
    category: 'NBA',
    imageUrl: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=1200',
    time: 'Há 5 horas',
    summary: 'Movimentações de última hora prometem alterar o equilíbrio de forças na Conferência Oeste.'
  },
  {
    id: '4',
    title: 'Girabola: Petro e 1º de Agosto preparam o grande Clássico',
    category: 'Futebol Angola',
    imageUrl: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&q=80&w=1200',
    time: 'Há 6 horas',
    summary: 'Expectativa máxima para o jogo que pode definir o rumo do campeonato nacional.'
  }
];

export const MOCK_RESULTS: ResultMatch[] = [
  { id: 'm1', homeTeam: 'Arsenal', awayTeam: 'Man City', homeScore: 2, awayScore: 2, status: 'LIVE', league: 'Premier League' },
  { id: 'm2', homeTeam: 'Real Madrid', awayTeam: 'Barcelona', homeScore: 1, awayScore: 0, status: 'FINISHED', league: 'LaLiga' },
  { id: 'm3', homeTeam: 'Petro', awayTeam: 'Sagrada', homeScore: 3, awayScore: 1, status: 'FINISHED', league: 'Girabola' },
  { id: 'm4', homeTeam: 'Bayern', awayTeam: 'Dortmund', homeScore: 0, awayScore: 0, status: 'SCHEDULED', league: 'Bundesliga' },
  { id: 'm5', homeTeam: 'Inter', awayTeam: 'Milan', homeScore: 2, awayScore: 1, status: 'FINISHED', league: 'Serie A' }
];

export const INTERNATIONAL_STANDINGS: Record<string, TeamStanding[]> = {
  'Premier League': [
    { position: 1, name: 'Liverpool', played: 28, points: 64 },
    { position: 2, name: 'Arsenal', played: 28, points: 64 },
    { position: 3, name: 'Man City', played: 28, points: 63 },
    { position: 4, name: 'Aston Villa', played: 28, points: 55 }
  ],
  'LaLiga': [
    { position: 1, name: 'Real Madrid', played: 28, points: 69 },
    { position: 2, name: 'Girona', played: 28, points: 62 },
    { position: 3, name: 'Barcelona', played: 28, points: 61 },
    { position: 4, name: 'Atlético', played: 28, points: 55 }
  ],
  'Girabola': [
    { position: 1, name: 'Petro de Luanda', played: 12, points: 31 },
    { position: 2, name: 'Sagrada Esperança', played: 12, points: 28 },
    { position: 3, name: '1º de Agosto', played: 12, points: 25 },
    { position: 4, name: 'Bravos do Maquis', played: 11, points: 21 }
  ]
};
