import {officialPlayerPoints} from './official.mjs';
export const MARKET_POLICY='performance-elo-v1';
export const expectedPointsPerMatch = elo => Math.max(2,Math.min(8,4+(elo-1000)/200));
export function applyOfficialMarket(state,players,fixture){
 if(fixture.marketValues!==MARKET_POLICY)return {state,changed:false};
 const recorded=state.officialMarkets?.[fixture.date],fingerprint=JSON.stringify(fixture);
 if(recorded?.revision===fixture.revision){if(recorded.fingerprint!==fingerprint)throw Error('Market facts changed without a new revision.');return {state,changed:false};}
 if(Object.keys(state.officialMarkets||{}).some(date=>date>fixture.date))throw Error('Later market updates exist; reconcile their baselines before correcting this fixture.');
 if(!(fixture.matchesPlayed>0))throw Error('Invalid match count.');
 const next=structuredClone(state),basePrices=structuredClone(recorded?.basePrices||state.prices),changes={};
 for(const player of players){
  if(player.positions.includes('GK')||!fixture.participants.includes(player.id))continue;
  const before=basePrices[player.id];if(!Number.isFinite(before)||before<=0)throw Error('Missing market baseline for '+player.id);
  const preMatchElo=fixture.preMatchElo?.[player.id];if(!Number.isFinite(preMatchElo))throw Error('Missing frozen pre-match Elo for '+player.id);
  const expected=expectedPointsPerMatch(preMatchElo)*fixture.matchesPlayed;
  const points=officialPlayerPoints(player,fixture).points;
  const performanceDelta=Math.max(-0.05,Math.min(0.05,0.05*(points-expected)/expected));
  const after=Math.max(10000,Math.ceil(before*0.95/10000)*10000,Math.min(Math.floor(before*1.05/10000)*10000,Math.round(before*(1+performanceDelta)/10000)*10000));
  next.prices[player.id]=after;changes[player.id]={before,after,delta:after/before-1,performanceDelta,points,preMatchElo,expectedPoints:expected};
 }
 next.officialMarkets={...(next.officialMarkets||{}),[fixture.date]:{policy:MARKET_POLICY,ratingRevision:fixture.ratingRevision,revision:fixture.revision,fingerprint,basePrices,changes,provisional:fixture.provisional}};
 next.priceHistory=next.priceHistory.filter(h=>!(h.official&&h.round===fixture.date));
 next.priceHistory.push({round:fixture.date,revision:fixture.revision,official:true,provisional:fixture.provisional,changes});
 next.revision=(next.revision||0)+1;return {state:next,changed:true};
}
