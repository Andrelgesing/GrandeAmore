(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const version = '2.0.0';
  const feedbackKey = 'ga-v2-feedback';
  const more = $('#more-dialog');
  const showDialog = id => {
    document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
    const dialog = $(id);
    dialog.showModal();
  };
  $('#club-player-count').textContent = players.length;
  const connection = () => {
    $('#connection-status').textContent = navigator.onLine ? (PUBLIC_APP?'Live club data':'On this device') : 'Offline';
  };
  addEventListener('online', connection);
  addEventListener('offline', connection);
  connection();
  $('#more-entry').addEventListener('click', () => showDialog('#more-dialog'));
  more.addEventListener('close', () => $('#more-entry').setAttribute('aria-expanded', 'false'));
  more.addEventListener('toggle', () => $('#more-entry').setAttribute('aria-expanded', String(more.open)));
  document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
  more.querySelectorAll('a').forEach(link => link.addEventListener('click', () => more.close()));
  $('#arcade-link').addEventListener('click', () => setTimeout(() => $('#arcade').scrollIntoView({behavior: 'smooth', block: 'start'}), 0));
  $('#install-entry').addEventListener('click', () => showDialog('#install-dialog'));
  $('#feedback-entry').addEventListener('click', () => { renderFeedback(); showDialog('#feedback-dialog'); });

  function filterPlayers() {
    const query = $('#player-search').value.trim().toLocaleLowerCase();
    const position = $('#position-filter').value;
    let visible = 0;
    for (const card of document.querySelectorAll('#player-grid > *, #substitutes-grid > *')) {
      const player = players.find(p => card.querySelector('.player-name')?.textContent === p.name);
      const matchesName = card.textContent.toLocaleLowerCase().includes(query);
      const matchesPosition = !position || (player ? player.position.split('/').includes(position) : card.querySelector('.position')?.textContent.split('/').includes(position));
      card.hidden = !matchesName || !matchesPosition;
      if (!card.hidden && (card.closest('#player-grid') || !$('#substitutes-section').hidden)) visible++;
    }
    $('#search-status').textContent = `${visible} ${visible === 1 ? 'player' : 'players'} shown`;
  }
  $('#player-search').addEventListener('input', filterPlayers);
  $('#position-filter').addEventListener('change', filterPlayers);
  $('#substitutes-toggle').addEventListener('click', filterPlayers);
  document.addEventListener('ratings-updated', filterPlayers);
  filterPlayers();

  function readFeedback() {
    try {
      const entries = JSON.parse(localStorage.getItem(feedbackKey) || '[]');
      return Array.isArray(entries) ? entries.filter(entry => entry && typeof entry.description === 'string') : [];
    } catch { return []; }
  }
  function renderFeedback() {
    const entries = readFeedback();
    const list = $('#feedback-list');
    list.replaceChildren();
    if (!entries.length) {
      const p = document.createElement('p'); p.textContent = 'No feedback saved yet.'; list.append(p);
    }
    for (const entry of [...entries].reverse()) {
      const article = document.createElement('article');
      const category = document.createElement('strong');
      category.textContent = {bug:'Bug report',suggestion:'Suggestion',feature:'Feature request'}[entry.category] || 'Feedback';
      const description = document.createElement('p'); description.textContent = entry.description;
      const meta = document.createElement('small'); meta.textContent = `${new Date(entry.createdAt).toLocaleDateString('en-GB')} · ${entry.page} · Saved locally`;
      article.append(category, description, meta); list.append(article);
    }
    $('#export-feedback').disabled = !entries.length;
  }
  $('#feedback-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const description = $('#feedback-description').value.trim();
    if (description.length < 8) { $('#feedback-status').textContent = 'Please include at least 8 characters.'; return; }
    try {
      const entries = readFeedback();
      entries.push({id:crypto.randomUUID(),category:$('#feedback-type').value,description,createdAt:new Date().toISOString(),page:location.hash || '#home',version,status:'new'});
      localStorage.setItem(feedbackKey, JSON.stringify(entries));
      form.reset(); renderFeedback();
      $('#feedback-status').textContent = 'Saved on this device. Thank you for helping improve Grande Amore.';
    } catch { $('#feedback-status').textContent = 'This browser could not save your feedback. Please copy your message before closing.'; }
  });
  $('#export-feedback').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify({version,feedback:readFeedback()}, null, 2)], {type:'application/json'}));
    const link = document.createElement('a'); link.href = url; link.download = 'grande-amore-feedback.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  $('#reset-preview').addEventListener('click', () => {
    if (!confirm('Reset the Arcade votes saved on this device? Feedback will be kept.')) return;
    try { localStorage.removeItem('ga-v2-sandbox-ratings'); location.reload(); }
    catch { $('#reset-preview').textContent = 'Unable to reset browser storage.'; }
  });

  let installPrompt;
  let installed = false;
  let dismissed = false;
  try { dismissed = localStorage.getItem('ga-install-dismissed') === '1'; } catch {}
  const displayMode = matchMedia('(display-mode: standalone)');
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const embedded = /Instagram|FBAN|FBAV|WhatsApp|; wv\)|\bwv\b/i.test(ua);
  const samsung = /SamsungBrowser/i.test(ua);
  const firefox = /Firefox|FxiOS/i.test(ua);
  const chrome = /Chrome|CriOS|Edg/i.test(ua);
  let installOS = ios ? 'apple' : 'android';
  let installBrowser = samsung && android ? 'samsung' : firefox ? 'firefox' : chrome ? 'chrome' : ios ? 'safari' : 'chrome';
  const standalone = () => installed || displayMode.matches || navigator.standalone === true;
  function updateInstall() {
    const running = standalone();
    $('#install-entry').hidden = running;
    $('#install-banner').hidden = running || dismissed || !(ios || android);
    $('#install-native').hidden = running || !installPrompt || !navigator.onLine || embedded;
    $('#install-context').textContent = running ? 'You’re already using Grande Amore as an app.' : !navigator.onLine ? 'You’re offline. Reconnect to install Grande Amore.' : embedded ? 'You’re browsing inside another app.' : 'Add Grande Amore to your Home Screen.';
    const guides = {
      'apple-safari': ['Tap **Share** (square with ↑). If hidden, tap **…** → **Share**.', 'Expand the share sheet and scroll down to **Add to Home Screen**.', 'Enable **Open as Web App** if offered, then tap **Add**.'],
      'apple-chrome': ['Tap **Share** (square with ↑), or **…** → **Share**.', 'Tap **View More** if shown. Expand the share sheet and scroll to **Add to Home Screen**.', 'Enable **Open as Web App** if offered, then tap **Add**.'],
      'apple-firefox': ['Tap **☰** or **…** → **Share**.', 'Tap **View More** or **More** if shown, then scroll to **Add to Home Screen**.', 'Enable **Open as Web App** if offered, then tap **Add**.'],
      'android-chrome': ['Tap **⋮** at the top right.', 'Choose **Add to Home screen** → **Install**, or **Install app**.', 'Confirm **Install**. Open the new Grande Amore icon.'],
      'android-firefox': ['Tap **⋮** at the bottom or top right.', 'Choose **Install** or **Add to Home screen**.', 'Confirm **Add** / **Install**, then **Add automatically** if asked.'],
      'android-samsung': ['Tap **☰** at the bottom right.', 'Choose **Add page to** → **Home screen**, or **Install app**.', 'Tap **Add** / **Install**, then confirm **Add** if asked.']
    };
    if (installOS === 'apple' && installBrowser === 'samsung') installBrowser = 'safari';
    if (installOS === 'android' && installBrowser === 'safari') installBrowser = 'chrome';
    document.querySelectorAll('[data-install-os]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.installOs === installOS)));
    document.querySelectorAll('[data-install-browser]').forEach(button => {
      const browser = button.dataset.installBrowser;
      button.hidden = (browser === 'safari' && installOS !== 'apple') || (browser === 'samsung' && installOS !== 'android');
      button.setAttribute('aria-pressed', String(browser === installBrowser));
    });
    $('#install-choices').hidden = running;
    let steps = guides[installOS + '-' + installBrowser];
    let hint = installOS === 'apple' ? 'Open the new Grande Amore icon from your Home Screen.' : 'If only Create shortcut is offered, it adds a website shortcut.';
    if (installOS === 'apple' && installBrowser === 'safari') hint = 'Missing Add to Home Screen? Check Edit Actions at the bottom of the share sheet.';
    if (installOS === 'apple' && installBrowser !== 'safari') hint = 'Missing Add to Home Screen? Copy the link into Safari and follow the Safari guide.';
    if (embedded) {
      steps = ['Tap **…** → **Open in browser** (or **Open in Safari** / **Open in Chrome**).', 'If unavailable, **Copy link** and paste it into your browser. Then open Grande Amore’s **More** → **Install app**.'];
      hint = 'Installation is usually unavailable inside WhatsApp or Instagram.';
    }
    // Only our static button labels become markup; no browser or profile strings enter HTML.
    $('#install-steps').replaceChildren(...steps.map(text => {
      const li = document.createElement('li');
      text.split(/(\*\*.*?\*\*)/g).filter(Boolean).forEach(part => {
        if (part.startsWith('**')) { const strong = document.createElement('strong'); strong.textContent = part.slice(2, -2); li.append(strong); }
        else li.append(document.createTextNode(part));
      });
      return li;
    }));
    $('#install-guide-hint').textContent = hint;
    $('#install-guide-hint').hidden = running;
    $('#install-steps').hidden = running;
  }
  document.querySelectorAll('[data-install-os]').forEach(button => button.addEventListener('click', () => { installOS = button.dataset.installOs; updateInstall(); }));
  document.querySelectorAll('[data-install-browser]').forEach(button => button.addEventListener('click', () => { installBrowser = button.dataset.installBrowser; updateInstall(); }));
  $('#install-banner-open').addEventListener('click', () => { updateInstall(); showDialog('#install-dialog'); });
  $('#install-entry').addEventListener('click', updateInstall);
  $('#install-banner-dismiss').addEventListener('click', () => {
    dismissed = true;
    try { localStorage.setItem('ga-install-dismissed', '1'); } catch {}
    updateInstall();
  });
  addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); installPrompt = event; updateInstall();
  });
  $('#install-native').addEventListener('click', async () => {
    const prompt = installPrompt;
    if (!prompt || !navigator.onLine) return;
    installPrompt = null;
    $('#install-native').disabled = true;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === 'accepted') { dismissed = true; $('#install-dialog').close(); }
    } catch { $('#install-context').textContent = 'Use the browser menu steps below to install.'; }
    finally { $('#install-native').disabled = false; updateInstall(); }
  });
  addEventListener('appinstalled', () => { installed = true; installPrompt = null; updateInstall(); $('#install-dialog').close(); });
  displayMode.addEventListener('change', updateInstall);
  addEventListener('online', updateInstall);
  addEventListener('offline', updateInstall);
  updateInstall();

  let reloading = false;
  let refreshBusy = false;
  const indicator = $('#pull-refresh');
  function reloadOnce() {
    if (reloading) return;
    reloading = true;
    location.reload();
  }
  async function refreshApp() {
    if (refreshBusy) return;
    refreshBusy = true;
    indicator.hidden = false;
    indicator.textContent = navigator.onLine ? '↻ Refreshing…' : '↻ Reloading offline copy…';
    indicator.classList.add('is-refreshing');
    try {
      const registration = await navigator.serviceWorker?.getRegistration();
      if (registration && navigator.onLine) {
        // Check for app updates, then activate a downloaded version before reloading.
        await Promise.race([registration.update().catch(() => {}), new Promise(resolve => setTimeout(resolve, 6000))]);
        if (registration.installing) {
          await new Promise(resolve => {
            const worker = registration.installing;
            const timer = setTimeout(finish, 8000);
            function finish() { clearTimeout(timer); worker.removeEventListener('statechange', changed); resolve(); }
            function changed() { if (worker.state === 'installed' || worker.state === 'redundant') finish(); }
            worker.addEventListener('statechange', changed);
            changed();
          });
        }
        if (registration.waiting) {
          navigator.serviceWorker.addEventListener('controllerchange', reloadOnce, {once:true});
          registration.waiting.postMessage({type:'ACTIVATE_UPDATE'});
          setTimeout(reloadOnce, 2500);
          return;
        }
      }
    } catch (_) {
      // A network failure should still allow an offline reload.
    }
    reloadOnce();
  }
  $('#refresh-entry').addEventListener('click', () => { more.close(); refreshApp(); });

  // Track only a single downward gesture begun at the top. Leave dialogs,
  // controls, horizontal swipes and normal page scrolling alone.
  let pull = null;
  const threshold = 64;
  function resetPull() {
    pull = null;
    if (!refreshBusy) { indicator.hidden = true; indicator.style.opacity = ''; }
  }
  document.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) { resetPull(); return; }
    if (refreshBusy || window.scrollY > 0 ||
        document.querySelector('dialog[open]') ||
        event.target.closest('button, a, input, select, textarea, [contenteditable], .table-wrap, .match-archive-figure')) return;
    const touch = event.touches[0];
    pull = {x:touch.clientX, y:touch.clientY, distance:0};
  }, {passive:true});
  document.addEventListener('touchmove', event => {
    if (!pull) return;
    if (event.touches.length !== 1 || window.scrollY > 0) { resetPull(); return; }
    const touch = event.touches[0];
    const dx = Math.abs(touch.clientX - pull.x);
    const dy = touch.clientY - pull.y;
    if (dy < 0 || (dx > 12 && dx > dy)) { resetPull(); return; }
    if (dy < 12) return;
    if (event.cancelable) event.preventDefault();
    pull.distance = Math.min(110, dy * 0.5);
    indicator.hidden = false;
    indicator.style.opacity = String(Math.min(1, pull.distance / threshold));
    indicator.textContent = pull.distance >= threshold ? '↻ Release to refresh' : '↓ Pull to refresh';
  }, {passive:false});
  document.addEventListener('touchend', () => {
    const ready = pull && pull.distance >= threshold;
    resetPull();
    if (ready) refreshApp();
  }, {passive:true});
  document.addEventListener('touchcancel', resetPull, {passive:true});

  // Never cache login, votes, or feedback API responses.
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./service-worker.js').then(registration => {
      const offerUpdate = () => { if (registration.waiting && navigator.serviceWorker.controller) $('#update-banner').hidden = false; };
      offerUpdate();
      registration.addEventListener('updatefound', () => {
        registration.installing?.addEventListener('statechange', offerUpdate);
      });
      $('#apply-update').addEventListener('click', refreshApp);
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!$('#update-banner').hidden) reloadOnce();
      });
    }).catch(async () => {
      const existing = await navigator.serviceWorker.getRegistration().catch(() => null);
      if (!navigator.onLine) connection();
      else if (!existing) $('#connection-status').textContent = 'Offline setup unavailable';
    });
  }
})();

// Approved display assignments are shared with Fantasy; no results are inferred.
Promise.all([import('./upcoming.js'),import('./team-assignments.js')]).then(([{UPCOMING},{teamsForFixture,TEAM_ASSIGNMENTS}])=>{
 const host=document.querySelector('#matches-view');if(!host||host.querySelector('[data-completed-fixture="'+UPCOMING.date+'"]'))return;
 const section=document.createElement('section');section.className='upcoming-match';section.id='upcoming-match';
 const title=document.createElement('h2');title.textContent='Next match · Sunday 13 December';
 const teams=teamsForFixture(UPCOMING);
 const note=document.createElement('p');note.textContent=teams.length?UPCOMING.players.length+' players · Kickoff '+UPCOMING.time+' Vienna · '+TEAM_ASSIGNMENTS.formation:'Preliminary players · '+UPCOMING.players.length+' listed · Kickoff '+UPCOMING.time+' Vienna · Teams to be announced';
 if(teams.length){
  const gallery=document.createElement('div');gallery.className='upcoming-team-figures';
  for(const team of teams){
   const figure=document.createElement('figure'),caption=document.createElement('figcaption'),link=document.createElement('a'),image=document.createElement('img');
   caption.textContent=team.name+' · Captain '+team.captain;link.href=team.figure;image.src=team.figure;image.alt=team.alt;image.width=680;image.height=995;image.loading='lazy';link.append(image);figure.append(caption,link);gallery.append(figure);
  }
  const keeper=document.createElement('p');keeper.textContent='Team 4: Damien is the provisional rotating goalkeeper. Covering roles are marked with an asterisk.';
  const combined=document.createElement('a');combined.href='assets/teams/2026-12-13/all-teams.png';combined.textContent='Open all four team figures';
  section.append(title,note,gallery,keeper,combined);host.prepend(section);return;
 }
 const list=document.createElement('div');list.className='upcoming-player-list';
 function renderUpcomingPlayers(){list.replaceChildren();for(const id of UPCOMING.players){const base=players.find(p=>p.name===id),player=base?(window.localCardProfile?.(base)||base):window.grandeAmoreProfiles?.get(id);const item=document.createElement('div');item.dataset.player=id;const image=document.createElement('img');image.src=player?.photo||'player-placeholder.svg';image.alt='';const name=document.createElement('span');name.textContent=player?.name||UPCOMING.playerNames?.[id]||id;item.append(image,name);list.append(item);}}
 renderUpcomingPlayers();addEventListener('club-profiles-updated',renderUpcomingPlayers);
 section.append(title,note,list);host.prepend(section);
}).catch(()=>{});

if(PUBLIC_APP){
 const strip=document.querySelector('.preview-strip');if(strip){const dot=strip.querySelector('.status-dot'),status=document.querySelector('#connection-status');strip.replaceChildren(dot,document.createTextNode(' Grande Amore '),status);}
 document.querySelector('.fight-header p').textContent='Choose your winner. Your vote updates the club’s shared Elo ratings.';
 document.querySelector('#more-dialog .small-note').textContent='Grande Amore · Club app. Fantasy is in early access.';
 document.querySelector('#reset-preview').hidden=true;
 document.querySelector('#install-dialog .small-note').textContent='Install from this address. Sign in with Google to access your player card and saved Fantasy squad.';
 document.querySelector('#feedback-form .small-note').textContent='Feedback is saved on this device. Export it below and share it in our chat.';
}

if(!PUBLIC_APP && location.hostname==='grande-amore-v2-preview.andrelgesing.workers.dev'){
 const target='https://grande-amore-app.andrelgesing.workers.dev/';
 const query=new URLSearchParams(location.search);
 const hash=/^#(?:home|players|matches|stats|season-2026-2027|fantasy(?:\/(?:home|team|market|matchday|league|rules))?)$/.test(location.hash)?location.hash:'#home';
 if(!query.has('legacy')&&!query.has('sign-in')&&!location.hash.startsWith('#ga-code='))location.replace(target+hash);
 const link=document.createElement('a');link.href=target;link.textContent='Open main app ↗';link.className='main-app-link';document.querySelector('.preview-strip')?.append(link);
}
