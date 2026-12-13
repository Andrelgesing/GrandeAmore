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
  const standalone = () => installed || displayMode.matches || navigator.standalone === true;
  function updateInstall() {
    const running = standalone();
    $('#install-entry').hidden = running;
    $('#install-banner').hidden = running || dismissed || !(ios || android);
    $('#install-native').hidden = running || !installPrompt || !navigator.onLine || embedded;
    $('#install-context').textContent = running ? 'You’re already using Grande Amore as an app.' : !navigator.onLine ? 'You’re offline. Reconnect to install Grande Amore.' : embedded ? 'You’re browsing inside another app.' : ios ? 'Installation on iPhone / iPad' : samsung ? 'Installation in Samsung Internet' : android ? 'Installation on Android' : 'Installation on your computer';
    const guides = {
      'apple-safari': {
        label: 'iPhone / iPad · Safari',
        steps: ['Open the Grande Amore link in Safari, then close this instructions panel so you can see Safari’s toolbar.', 'Tap Share: the square with an arrow pointing up. If it is not visible, tap Safari’s More button (…) beside the address bar, then Share.', 'In the share sheet, swipe up to expand it. Scroll down through the list of actions below the app icons until you find Add to Home Screen.', 'Tap Add to Home Screen. If it is missing, scroll to Edit Actions and look for Add to Home Screen there, or open the link in a regular Safari tab and try again.', 'Keep the name Grande Amore. Switch on Open as Web App if that option appears, then tap Add at the top right.', 'Return to your phone’s Home Screen and tap the new Grande Amore icon to open the app.']
      },
      'apple-chrome': {
        label: 'iPhone / iPad · Chrome',
        steps: ['Open Grande Amore in Chrome, then close this instructions panel.', 'Tap Share (the square with an upward arrow). If you cannot see it, open Chrome’s menu (…) and choose Share.', 'Tap View More to open the full iPhone share sheet, if Chrome shows that option.', 'Swipe up to expand the share sheet, then scroll down the action list and tap Add to Home Screen.', 'Keep the name Grande Amore. Enable Open as Web App if offered, then tap Add.', 'Open the new Grande Amore icon from your Home Screen. If Add to Home Screen is missing, copy the link into Safari and use the Safari guide instead.']
      },
      'apple-firefox': {
        label: 'iPhone / iPad · Firefox',
        steps: ['Open Grande Amore in Firefox, then close this instructions panel.', 'Open Firefox’s menu (☰ or …, depending on your version) and tap Share. You may also have a Share icon beside the address bar.', 'If View More or More appears, tap it to open the full iPhone share sheet. Swipe up to expand it and scroll down the action list.', 'Choose Add to Home Screen if it is available. Keep the name Grande Amore, enable Open as Web App if offered, and tap Add.', 'If Firefox does not offer Add to Home Screen, copy the page link from the Share menu. Open Safari, paste it into the address bar and open the page.', 'In Safari, tap Share → scroll down → Add to Home Screen → enable Open as Web App if offered → Add. Open the new icon from your Home Screen.']
      },
      'android-chrome': {
        label: 'Samsung / Android · Chrome',
        steps: ['Open Grande Amore in Chrome, then close this instructions panel.', 'If the Install Grande Amore button is shown here, you can tap it and confirm Install in the browser’s prompt.', 'Otherwise, tap Chrome’s three-dot menu (⋮), usually at the top right beside the address bar.', 'Scroll through the menu and tap Add to Home screen or Install app. If another choice appears, select Install.', 'Confirm Install. If Chrome offers Create shortcut instead, that adds a browser shortcut rather than the full installed app.', 'Find Grande Amore on your Home Screen or in your apps list. On Samsung, swipe up from the Home Screen to see your apps; touch and hold the icon to add it to Home.']
      },
      'android-firefox': {
        label: 'Samsung / Android · Firefox',
        steps: ['Open Grande Amore in Firefox, then close this instructions panel.', 'Tap Firefox’s three-dot menu (⋮). It may be at the bottom right or top right, depending on your toolbar settings.', 'Look for Install and tap it. Some versions call this Add to Home screen.', 'Confirm Add or Install in the next panel. If Android asks where to place the icon, tap Add automatically or drag it to your Home Screen.', 'Open Grande Amore from the new icon. If only a shortcut is offered, you can use it, or open the same link in Chrome for its app-install option.']
      },
      'android-samsung': {
        label: 'Samsung / Android · Samsung Internet',
        steps: ['Open Grande Amore in Samsung Internet, then close this instructions panel.', 'Tap the menu with three horizontal lines (☰), usually at the bottom right.', 'Choose Add page to, then Home screen. If you see Install app instead, choose that.', 'Keep the name Grande Amore and tap Add or Install. Confirm Add again if Android asks to place the icon.', 'You may also see an install icon beside the address bar; tapping it can open the same installation prompt.', 'Return to your Home Screen and open Grande Amore. If you received only a website shortcut, try opening this link in Chrome and choose Install app there.']
      }
    };
    const selector = $('#install-guide');
    if (!selector.value) selector.value = ios ? (firefox ? 'apple-firefox' : chrome ? 'apple-chrome' : 'apple-safari') : android ? (samsung ? 'android-samsung' : firefox ? 'android-firefox' : 'android-chrome') : 'desktop';
    const guide = guides[selector.value];
    let steps;
    if (embedded) steps = ['Close this panel and open the menu (…) in WhatsApp, Instagram or the app showing this page.', 'Choose Open in browser, Open in Safari or Open in Chrome if available. Otherwise, copy the page link and paste it into Safari, Chrome or Firefox.', 'In that browser, open More → Install app in Grande Amore and follow the guide for your phone and browser.'];
    else if (guide) {
      steps = guide.steps;
      if (!running && navigator.onLine) $('#install-context').textContent = guide.label + ' — follow each step below.';
    } else steps = ['Use Install Grande Amore below when available.', 'Otherwise, look for Install app in your browser’s address bar or menu. In Safari on Mac, choose File → Add to Dock.'];
    selector.hidden = running;
    $('#install-guide-label').hidden = running;
    $('#install-steps').replaceChildren(...steps.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
    $('#install-steps').hidden = running;
  }
  $('#install-guide').addEventListener('change', updateInstall);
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
 const host=document.querySelector('#matches-view');if(!host)return;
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
