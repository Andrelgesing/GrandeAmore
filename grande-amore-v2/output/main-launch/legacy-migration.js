(() => {
  const query = new URLSearchParams(location.search);
  if (location.hostname !== 'andrelgesing.github.io' || query.has('legacy') || query.has('sign-in') || location.hash.startsWith('#ga-code=')) return;
  const hash = /^#(?:home|players|matches|stats|season-2026-2027|fantasy(?:\/(?:home|team|market|matchday|league|rules))?)$/.test(location.hash) ? location.hash : '#home';
  location.replace('https://grande-amore-app.andrelgesing.workers.dev/' + hash);
})();
