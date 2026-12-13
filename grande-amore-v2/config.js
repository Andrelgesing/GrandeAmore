// Main app uses the existing shared club service; local and preview remain isolated.
const PUBLIC_APP = location.hostname === 'grande-amore-app.andrelgesing.workers.dev';
const RATINGS_API = PUBLIC_APP ? '/shared-ratings' : '';
