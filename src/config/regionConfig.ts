export interface RegionInfo {
  code: string;
  displayName: string;
  routingRegion: string;
}

export const REGIONS: RegionInfo[] = [
  {code: 'eun1', displayName: 'EUNE — Europe Nordic & East', routingRegion: 'europe'},
  {code: 'euw1', displayName: 'EUW — Europe West', routingRegion: 'europe'},
  {code: 'na1', displayName: 'NA — North America', routingRegion: 'americas'},
  {code: 'kr', displayName: 'KR — Korea', routingRegion: 'asia'},
  {code: 'br1', displayName: 'BR — Brazil', routingRegion: 'americas'},
  {code: 'jp1', displayName: 'JP — Japan', routingRegion: 'asia'},
  {code: 'la1', displayName: 'LAN — Latin America North', routingRegion: 'americas'},
  {code: 'la2', displayName: 'LAS — Latin America South', routingRegion: 'americas'},
  {code: 'oc1', displayName: 'OCE — Oceania', routingRegion: 'americas'},
  {code: 'tr1', displayName: 'TR — Turkey', routingRegion: 'europe'},
  {code: 'ru', displayName: 'RU — Russia', routingRegion: 'europe'},
  {code: 'ph2', displayName: 'PH — Philippines', routingRegion: 'asia'},
  {code: 'sg2', displayName: 'SG — Singapore', routingRegion: 'asia'},
  {code: 'th2', displayName: 'TH — Thailand', routingRegion: 'asia'},
  {code: 'tw2', displayName: 'TW — Taiwan', routingRegion: 'asia'},
  {code: 'vn2', displayName: 'VN — Vietnam', routingRegion: 'asia'},
];
