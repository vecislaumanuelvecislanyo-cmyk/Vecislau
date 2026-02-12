
export interface NewsItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  time: string;
  summary: string;
}

export interface ResultMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: 'LIVE' | 'FINISHED' | 'SCHEDULED';
  league: string;
}

export interface TeamStanding {
  position: number;
  name: string;
  points: number;
  played: number;
}

export interface LeagueStandings {
  name: string;
  teams: TeamStanding[];
}
