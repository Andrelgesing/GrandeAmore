// Current Elo determines status; only the owner's three named exceptions are permanent.
(() => {
 const permanent = new Set(['Shahrom','Giorgios','Inca']);
 const isLegendary = (id,elo) => permanent.has(id) || (Number.isFinite(elo) && elo >= 1350);
 globalThis.GrandeAmoreLegendaryPolicy = {threshold:1350,isLegendary};
})();
