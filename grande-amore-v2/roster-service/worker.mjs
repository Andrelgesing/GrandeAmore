var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker-v2-handoff.mjs
import { DurableObject } from "cloudflare:workers";
var __defProp2 = Object.defineProperty;
var __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
var __defProp22 = Object.defineProperty;
var __name22 = /* @__PURE__ */ __name2((target, value) => __defProp22(target, "name", { value, configurable: true }), "__name");
var __defProp222 = Object.defineProperty;
var __name222 = /* @__PURE__ */ __name22((target, value) => __defProp222(target, "name", { value, configurable: true }), "__name");
var mvpConfig = { "date": "2026-11-15", "showOnHome": false, "closed": false, "poll": "2026-11-15-official", "type": "Tournament", "teams": [{ "name": "Team 1", "names": ["Shahrom", "Loay", "Iacob", "Darius", "Giorgios", "Teodor", "Hay"] }, { "name": "Team 2", "names": ["Philipp", "Daniel", "Steve Alex", "Takunda", "Ado", "Danilo", "Lucas"] }, { "name": "Team 3", "names": ["Vadim", "fabian", "Andreeas", "Davide Polli", "Nikita", "Baraa", "Laurenz"] }, { "name": "Team 4", "names": ["Obaida", "Alexandros", "Momo", "Alex (Samuel)", "Mostafa", "Jack", "Samu"] }] };
var pages_default = { "index.html": `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Grande Amore football team \u2014 our home for matches, player stats and team news.">
  <title>Grande Amore | Football Team</title>
  <style>
    :root { color-scheme: light; --green: #173e32; --cream: #f6f4ed; --muted: #65736b; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--cream); color: var(--green); font-family: system-ui, sans-serif; line-height: 1.6; }
    header, main, footer { max-width: 1060px; margin: auto; padding: 24px; }
    header { display: flex; justify-content: space-between; align-items: center; gap: 20px; }
    .brand { font-weight: 800; letter-spacing: .06em; text-decoration: none; }
    nav { display: flex; gap: 24px; }
    a { color: inherit; text-underline-offset: 5px; }
    nav a { font-size: .9rem; }
    .hero { padding: 70px 0 60px; }
    .eyebrow { text-transform: uppercase; letter-spacing: .18em; font-size: .75rem; font-weight: 700; }
    h1 { font-size: clamp(3rem, 8vw, 6rem); line-height: 1.05; letter-spacing: -.06em; margin: 20px 0; }
    .intro { color: var(--muted); font-size: clamp(3rem, 8vw, 6rem); line-height: 1.05; letter-spacing: -.06em; font-weight: 700; margin: 20px 0; }
    .button { display: inline-block; padding: 12px 22px; background: var(--green); color: white; border-radius: 6px; text-decoration: none; margin-top: 16px; }
    .cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
    .home-player-photos { display: flex; gap: 10px; margin-top: 18px; }
    .home-player-photos img { width: 54px; height: 54px; border-radius: 50%; object-fit: cover; border: 2px solid var(--cream); }
    article { padding: 26px; background: white; border: 1px solid #dce2d9; border-radius: 12px; scroll-margin-top: 24px; }
    .card-link { display: block; padding: 26px; background: white; border: 1px solid #dce2d9; border-radius: 12px; text-decoration: none; }
    .card-link:hover { border-color: var(--green); }
    .card-link p { color: var(--muted); margin-bottom: 0; }
    h2 { margin: 12px 0; font-size: 1.3rem; }
    article p { color: var(--muted); margin-bottom: 0; }
    .number { font-size: .8rem; font-weight: 700; color: var(--muted); }
    .team { margin-top: 30px; padding: 30px 0; border-top: 1px solid #dce2d9; }
    .team p { color: var(--muted); max-width: 650px; }
    footer { font-size: .85rem; color: var(--muted); padding-top: 10px; padding-bottom: 35px; }
    a:focus-visible { outline: 3px solid #b17f25; outline-offset: 5px; }
    @media (max-width: 650px) { header { flex-direction: column; align-items: flex-start; } .hero { padding: 35px 0; } .cards { grid-template-columns: 1fr; } nav { gap: 20px; } }
    .stats-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; margin-bottom: 50px; }
    .stats-grid > article { min-width: 0; }
    .goals-list { display: grid; gap: 9px; }
    .goal-row.player-card { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 10px; text-align: left; }
    .goal-photo { width: 44px; height: 44px; flex-shrink: 0; border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: #ffffff80; font-weight: 700; }
    .goal-photo { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); }
    .goal-photo img { display: block; min-width: 0; min-height: 0; width: 100%; height: 100%; object-fit: cover; }
    .goal-name { min-width: 0; overflow-wrap: anywhere; font-weight: 700; }
    .goal-count { margin-left: auto; white-space: nowrap; font-weight: 700; }
    .mvp-panel { grid-column: 1 / -1; }
    .table-wrap { overflow-x: auto; margin-top: 24px; }
    table { width: 100%; border-collapse: collapse; text-align: left; }
    th { color: var(--muted); font-size: .75rem; text-transform: uppercase; letter-spacing: .06em; }
    th, td { padding: 14px 10px; border-bottom: 1px solid #dce2d9; }
    td .stars { white-space: nowrap; }
    .season-panel { max-width: 592px; margin: 24px 0 50px; padding: 0 12px 12px; background: white; border: 1px solid #dce2d9; border-radius: 12px; }
    .season-table { table-layout: fixed; }
    .season-table th, .season-table td { padding: 10px 6px; }
    .season-table th:first-child { width: 48px; }
    .season-table th:nth-child(2) { width: 192px; }
    .season-table td:nth-child(n+3), .season-table th:nth-child(n+3) { text-align: center; font-variant-numeric: tabular-nums; }
    .season-table td:nth-child(3) { font-weight: 800; }
    .season-table tbody tr:first-child { background: #f6efd9; }
    .season-player { display: flex; align-items: center; gap: 8px; border: 0; padding: 0; background: transparent; color: inherit; font: inherit; font-weight: 700; text-align: left; cursor: pointer; }
    .season-player:hover { text-decoration: underline; text-underline-offset: 4px; }
    .season-player { width: 100%; min-width: 0; }
    .season-player > span:last-child { min-width: 0; overflow-wrap: anywhere; }
    @media (max-width: 650px) {
      .season-panel { padding: 0 6px 10px; }
      .season-table th, .season-table td { padding: 10px 3px; font-size: .75rem; letter-spacing: 0; }
      .season-table th { font-size: .5rem; padding-left: 1px; padding-right: 1px; }
      .season-table th:first-child { width: 10%; }
      .season-table th:nth-child(2) { width: 36%; }
      .season-table th:nth-child(n+3) { width: 13%; }
      .season-table th:nth-child(5) { width: 15%; }
      .season-player { gap: 5px; }
      .season-player .mvp-photo { width: 28px; height: 28px; }
    }
    .elo-adjustment { white-space: nowrap; font-weight: 700; }
    .elo-gain { color: #18743c; }
    .elo-loss { color: #b83232; }
    .elo-neutral { color: #666; }
    .mvp-name { font-weight: 700; }
    .mvp-identity { display: flex; align-items: center; gap: 12px; }
    .mvp-photo { width: 42px; height: 42px; flex-shrink: 0; border-radius: 50%; overflow: hidden; display: grid; place-items: center; background: #d8dfe3; color: #233b34; }
    .mvp-photo { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); }
    .mvp-photo img { display: block; min-width: 0; min-height: 0; width: 100%; height: 100%; object-fit: cover; }
    .mvp-name .legendary-badge { margin: 0 0 0 8px; }
    @media (max-width: 650px) { .stats-grid { grid-template-columns: 1fr; } }
    .match-date { display: inline-block; padding: 8px 14px; border: 1px solid #dce2d9; border-radius: 30px; background: white; font-weight: 700; }
    .match-teams { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin: 30px 0 50px; }
    .match-team { --team-color: #f5d478; padding: 0; overflow: hidden; }
    .match-team-2 { --team-color: #a3d7ff; }
    .match-team-3 { --team-color: #f5aaa7; }
    .match-team-4 { --team-color: #d0b6ff; }
    .match-team-heading { padding: 20px 24px; display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 12px; border-top: 5px solid var(--team-color); }
    .match-team-heading h2 { margin: 0; }
    .match-points { grid-column: 2; text-align: center; font-size: 1.8rem; font-weight: 800; white-space: nowrap; }
    .match-team-champions .match-team-heading { border-top: 0; }
    .match-champions { padding: 14px 24px; background: var(--team-color); color: #39231f; text-align: center; font-size: 1.35rem; font-weight: 800; letter-spacing: .04em; }
    .match-average { grid-column: 3; justify-self: end; min-width: 0; text-align: right; line-height: 1.4; }
    .match-average .stars { display: inline; margin: 0 6px 0 0; color: #9a7023; }
    .match-average > span:last-child { display: block; font-size: .7rem; color: var(--muted); margin-top: 5px; }
    .match-pitch { position: relative; isolation: isolate; min-height: 560px; padding: 24px 16px; display: flex; flex-direction: column; justify-content: space-between; gap: 20px; color: white; background: repeating-linear-gradient(180deg, #265c43 0, #265c43 70px, #2b654a 70px, #2b654a 140px); }
    .match-pitch::before { content: ''; position: absolute; inset: 12px; border: 1px solid #ffffff60; z-index: -1; }
    .match-pitch::after { content: ''; position: absolute; bottom: 12px; left: 30%; width: 40%; height: 95px; border: 1px solid #ffffff60; border-bottom: 0; z-index: -1; }
    .pitch-center { position: absolute; top: 50%; left: 12px; right: 12px; height: 1px; background: #ffffff60; z-index: -1; }
    .pitch-center::after { content: ''; position: absolute; width: 100px; height: 100px; border: 1px solid #ffffff60; border-radius: 50%; left: 50%; top: 50%; transform: translate(-50%, -50%); }
    .pitch-row { display: flex; justify-content: space-evenly; align-items: flex-start; gap: 6px; }
    .pitch-player { width: 120px; min-width: 0; text-align: center; line-height: 1.25; }
    .match-portrait { display: grid; place-items: center; width: 48px; height: 48px; transform: translateY(-8px) scale(1.56); margin: 0 auto 7px; border: 3px solid var(--metal, #d8dfe3); border-radius: 50%; background: #173e32; font-weight: 800; }
    .match-portrait { padding: 0; color: white; font-family: inherit; }
    .match-portrait:focus-visible { outline: 2px solid white; outline-offset: 3px; }
    .match-photo { position: relative; width: 48px; margin: 0 auto; }
    .match-captain { position: absolute; top: 23px; right: -27px; z-index: 1; width: 23px; padding: 1px 0; border: 2px solid #b28b2c; border-radius: 5px; background: #ffe082; color: #302812; font-size: .7rem; font-weight: 800; line-height: 1.15; pointer-events: none; }
    .match-archive { margin: 0 0 40px; }
    .match-archive h2 { margin-bottom: 12px; }
    .match-archive-figure { margin: 20px 0; overflow-x: auto; }
    .match-archive-figure img { display: block; width: 100%; min-width: 760px; height: auto; border-radius: 12px; }
    .match-portrait img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }
    .match-player-name { display: block; font-size: .8rem; font-weight: 700; overflow-wrap: anywhere; }
    .pitch-player .stars { margin: 5px 0; color: #ffe097; font-size: .75rem; letter-spacing: .03em; white-space: nowrap; }
    .match-position { display: block; color: #e0ece3; font-size: .62rem; }
    @media (max-width: 760px) { .match-teams { grid-template-columns: 1fr; } }
    @media (max-width: 380px) { .match-team-heading { padding: 16px 12px; } .match-average .stars { display: block; } .match-pitch { padding: 24px 10px; } }
    @media (max-width: 650px) {
      header, main, footer { padding-left: 16px; padding-right: 16px; }
      nav { gap: 4px 16px; }
      nav a { display: inline-flex; align-items: center; min-height: 44px; }
      .squad-heading h1 { overflow-wrap: anywhere; }
      .match-team-heading h2 { flex-shrink: 0; }
      .match-average { min-width: 0; }
      .match-average .stars { display: block; margin-right: 0; }
      .pitch-player { flex: 0 1 120px; }
    }
    .memory-gallery { margin: 0 0 40px; background: white; border: 1px solid #dce2d9; border-radius: 16px; overflow: hidden; }
    .memory-frame { width: 100%; border: 0; padding: 0; cursor: zoom-in; background: #10261e; height: clamp(260px, 55vw, 570px); display: flex; align-items: center; justify-content: center; }
    .memory-frame img { width: 100%; height: 100%; object-fit: contain; }
    .memory-gallery figcaption { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 20px 24px; }
    .memory-gallery time { font-weight: 700; }
    .memory-source { display: block; color: var(--muted); }
    .memory-controls { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; padding: 0 16px 24px; }
    .memory-controls button { border: 1px solid #dce2d9; border-radius: 6px; background: var(--cream); color: var(--green); padding: 10px 16px; }
    .visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    .ballot { margin-bottom: 28px; border: 2px solid #c79d51; border-radius: 16px; overflow: hidden; background: #091a25; color: #f8ead0; }
    .award-card { display: block; width: 100%; padding: 0; border: 0; color: inherit; background: transparent; text-align: left; cursor: pointer; }
    .award-card img { display: block; width: 100%; }
    .home-feature-stage { aspect-ratio: 2 / 1; position: relative; background: #091a25; }
    .home-feature-stage > .award-card, .home-feature-stage > .feature-video-open { width: 100%; height: 100%; }
    .home-feature-stage img, .home-feature-stage video { display: block; width: 100%; height: 100%; object-fit: contain; }
    .feature-video-open { border: 0; padding: 0; background: #091a25; position: relative; color: #fff; }
    .feature-video-hint { position: absolute; bottom: 10px; left: 12px; background: #091a25dc; padding: 6px 10px; border-radius: 20px; font-size: .75rem; pointer-events: none; }
    .feature-next { position: absolute; bottom: 10px; right: 12px; z-index: 1; border: 1px solid #c79d5160; border-radius: 20px; padding: 6px 12px; background: #091a25dc; color: #f8ead0; font: inherit; font-size: .75rem; }
    .feature-next:hover { background: #173b35; }
    .ballot button:focus-visible { outline: 3px solid #f3cd81; outline-offset: -4px; }
    dialog.reveal-dialog { width: min(1100px, calc(100% - 24px)); max-width: 1100px; background: #091a25; padding: 48px 12px 12px; box-sizing: border-box; }
    .reveal-dialog video { display: block; width: 100%; max-height: calc(100dvh - 100px); }
    .reveal-dialog .close { color: #091a25; z-index: 1; }
    @media (max-width: 650px) {
      .home-feature-stage.showing-players { aspect-ratio: 9 / 16; }
      dialog.reveal-dialog { width: min(calc(100% - 24px), calc((100dvh - 80px) * 9 / 16 + 24px)); }
    }
    dialog.award-results-dialog { width: min(640px, calc(100% - 32px)); padding: 30px; box-sizing: border-box; background: #091a25; color: #f8ead0; }
    .award-results-dialog .close { color: #f8ead0; }
    @media (max-width: 650px) { dialog.award-results-dialog { padding: 24px 18px; } .award-results-dialog .ballot-result-row { gap: 8px; font-size: .85rem; } }
    .ballot-banner img { width: 100%; display: block; }
    .ballot-body { padding: 26px; text-align: center; }
    .ballot-body h2 { font-size: clamp(1.5rem, 4vw, 2rem); }
    .ballot-clock { padding: 16px; margin: 20px 0; background: #ffffff09; border: 1px solid #c79d5140; border-radius: 10px; }
    #ballot-countdown { font-size: clamp(1.3rem, 4vw, 2rem); font-weight: 800; font-variant-numeric: tabular-nums; color: #f3cd81; }
    .ballot-clock p { margin: 8px 0 0; font-size: .85rem; }
    .ballot-teams { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; text-align: left; }
    .ballot-team { border: 1px solid #ffffff25; padding: 16px; border-radius: 12px; }
    .ballot-team h3 { margin: 0 0 14px; border-bottom: 3px solid var(--ballot-color); padding-bottom: 8px; }
    .ballot-candidates { display: grid; gap: 8px; }
    .ballot-candidate { display: flex; align-items: center; gap: 12px; padding: 8px 12px; width: 100%; border: 2px solid transparent; border-radius: 8px; color: inherit; background: #ffffff09; text-align: left; }
    .ballot-candidate[aria-pressed="true"] { border-color: #f3cd81; background: #c79d5125; }
    .ballot-avatar { width: 46px; height: 46px; border-radius: 50%; flex-shrink: 0; display: grid; place-items: center; background: #ffffff18; overflow: hidden; }
    .ballot-avatar img { width: 100%; height: 100%; object-fit: cover; }
    .ballot-candidate:disabled { cursor: default; }
    .ballot-results-toggle { display: block; margin: 20px auto; padding: 10px 16px; border: 1px solid #c79d51; border-radius: 8px; background: transparent; color: #f8ead0; }
    .ballot-result-row { display: grid; grid-template-columns: 46px minmax(0, 1fr) auto; align-items: center; gap: 12px; text-align: left; padding: 12px 0; border-bottom: 1px solid #ffffff18; }
    .ballot-result-bar { display: block; height: 6px; background: #ffffff18; border-radius: 4px; margin-top: 8px; overflow: hidden; }
    .ballot-result-fill { display: block; height: 100%; background: #f3cd81; }
    .ballot .button { background: #f3cd81; color: #091a25; border: 0; }
    .ballot .button:disabled { opacity: .45; cursor: default; }
    @media (max-width: 650px) { .ballot-teams { grid-template-columns: 1fr; } .ballot-body { padding: 18px; } }
    .fight { margin: 0 0 28px; border-radius: 16px; overflow: hidden; background: #161626; color: #fff; border: 2px solid #eabc53; }
    .fight-header, .fight-actions { padding: 22px 26px; text-align: center; }
    .fight-header h2 { font-size: clamp(1.7rem, 5vw, 2.5rem); text-transform: uppercase; font-style: italic; color: #ffd968; text-shadow: 3px 3px #bd3546; }
    .fight-header p { margin-bottom: 0; }
    .arena { background-size: cover; background-position: center; padding: 30px 20px; }
    .fight-options { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; max-width: 650px; margin: auto; }
    .fighter { border: 3px solid #fff8; border-radius: 10px; background: #0c102bd9; color: white; padding: 16px; min-width: 0; }
    .fighter[aria-pressed="true"] { border-color: #ffd968; box-shadow: 0 0 25px #ffcc4670; }
    .fighter .portrait { width: min(182px, 100%); height: auto; aspect-ratio: 1; color: white; background: #50516d; }
    .fighter img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; }
    .fighter-reveal { animation: fighter-reveal 0.4s ease-out both; }
    @keyframes fighter-reveal { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }
    @media (prefers-reduced-motion: reduce) { .fighter-reveal { animation: none; } }
    .fighter-name { display: block; font-weight: 800; overflow-wrap: anywhere; }
    .versus { font-size: 1.8rem; font-weight: 900; font-style: italic; color: #ffdd61; text-shadow: 2px 2px #ad2937; }
    .fight .button { border: 1px solid #fbd267; background: #fbd267; color: #20182f; margin-top: 0; }
    .fight-buttons { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
    .fight .fight-skip { background: transparent; color: #fbd267; }
    .fight button:disabled { opacity: .5; cursor: default; }
    #fight-result { background: #17172b; color: white; padding: 28px; border: 2px solid #ffd968; text-align: center; }
    #fight-result::backdrop { background: #10261e80; backdrop-filter: blur(8px); }
    [hidden] { display: none !important; }
    button { font: inherit; cursor: pointer; }
    .squad-heading { margin: 38px 0 24px; }
    .squad-heading h1 { font-size: clamp(2.5rem, 6vw, 4.5rem); }
    .squad-heading p { color: var(--muted); }
    .player-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 18px; margin-bottom: 50px; }
    .player-card { --metal: #d8dfe3; --shine: #f6f8fa; --edge: #b0bec5; background: linear-gradient(135deg, var(--shine), var(--metal)); border: 1px solid var(--edge); border-radius: 18px; padding: 22px 16px; text-align: center; color: #233b34; position: relative; overflow: hidden; }
    button.player-card { transition: transform .18s, box-shadow .18s; }
    button.player-card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px #173e3218; }
    .gold { --metal: #e6c467; --shine: #fff4cc; --edge: #c3a04b; }
    .legendary { --metal: #b296dc; --shine: #e9ddfa; --edge: #8964b9; color: #35204e; }
    .legendary .stars { color: #573487; }
    .bronze { --metal: #cd9b79; --shine: #f5ded0; --edge: #ae7956; }
    .player-card .position { font-size: .75rem; font-weight: 800; letter-spacing: .12em; }
    .secondary-position { display: block; font-weight: 500; margin-top: 3px; }
    .portrait { width: 86px; height: 86px; border-radius: 50%; background: #ffffff80; border: 1px solid #ffffff; display: grid; place-items: center; margin: 18px auto; font-size: 1.7rem; font-weight: 800; }
    #player-grid .portrait, #substitutes-grid .portrait { width: 111.8px; height: 111.8px; }
    .portrait, .match-portrait { overflow: hidden; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); }
    .portrait img, .match-portrait img { display: block; min-width: 0; min-height: 0; }
    img[src="players/lucas.jpg"] { object-fit: contain !important; background: white; }
    img[src="players/momo.jpg"] { object-position: 50% 70%; }
    img[src="players/loay.jpg"] { object-position: 50% 75%; }
    :is(.portrait, .match-portrait, .mvp-photo, .goal-photo, .ballot-avatar) img[src="players/loay.jpg"] { transform: scale(1.25); transform-origin: 50% 50%; }
    .player-name { display: block; font-size: 1.1rem; font-weight: 800; overflow-wrap: anywhere; }
    .player-title { display: block; margin-top: 6px; font-size: .85rem; font-style: italic; }
    .stars { display: block; color: #385749; letter-spacing: .13em; margin: 8px 0; }
    .star { position: relative; display: inline-block; }
    .star.full::after, .star.half::after { content: '\u2605'; position: absolute; left: 0; top: 0; overflow: hidden; width: 100%; }
    .star.half::after { width: 50%; }
    .tier { display: block; font-size: .68rem; letter-spacing: .14em; text-transform: uppercase; opacity: .7; }
    .legendary-badge { display: inline-block; margin-top: 12px; padding: 4px 12px; border: 1px solid #7959ad; border-radius: 20px; background: #eee5ff; color: #573487; font-size: .72rem; font-weight: 800; letter-spacing: .07em; }
    dialog { border: 0; padding: 0; border-radius: 22px; width: min(420px, calc(100% - 32px)); max-height: calc(100dvh - 32px); overflow: auto; background: transparent; box-shadow: 0 25px 90px #0005; }
    dialog::backdrop { background: #10261e80; backdrop-filter: blur(8px); }
    #memory-lightbox { width: calc(100% - 32px); max-width: 1500px; background: #10261e; color: white; padding: 48px 12px 12px; }
    #memory-large { display: block; width: 100%; height: calc(100dvh - 150px); object-fit: contain; }
    #memory-large-date { margin: 12px 0 0; text-align: center; }
    #memory-close { color: #10261e; }
    dialog .player-card { padding: 35px 28px; }
    dialog .portrait { width: 180px; height: 180px; font-size: 2.4rem; }
    dialog .player-name { font-size: 1.7rem; }
    .close { position: absolute; right: 14px; top: 12px; width: 36px; height: 36px; border: 0; border-radius: 50%; background: #ffffff90; font-size: 1.3rem; }
    .fun-stats { border-top: 1px solid #233b3425; margin-top: 24px; padding-top: 16px; }
    .stat { display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: .9rem; text-align: left; }
    .stat .stars { white-space: nowrap; font-size: .85rem; letter-spacing: .03em; }
    .small-note { font-size: .75rem; opacity: .7; }
    body.modal-open { overflow: hidden; }
    nav { flex-wrap: wrap; }
    button:focus-visible { outline: 3px solid #b17f25; outline-offset: 4px; }
    @media (prefers-reduced-motion: reduce) { button.player-card { transition: none; } }
    #ballot-preview { width: min(900px, calc(100% - 24px)); max-height: 85dvh; box-sizing: border-box; overflow: auto; padding: 32px; background: #091a25; color: #f8ead0; }
    #ballot-preview .close { color: #f8ead0; }
    #ballot-confirm-dialog { background: #10261e; color: #f8ead0; padding: 28px; max-width: calc(100% - 32px); box-sizing: border-box; }
    #ballot-preview .ballot-candidate:disabled { opacity: .8; }
    @media(max-width:650px) { #ballot-preview { padding: 24px 16px; } }
  </style>
  <link rel="stylesheet" href="local-accounts.css">
<link rel="stylesheet" href="match-archive.css">
<link rel="stylesheet" href="weekly-mvp.css">
</head>
<body>
  <header>
    <a class="brand" href="#home">GRANDE AMORE FC</a>
    <nav aria-label="Main navigation"><a href="#home">Home</a><a href="#players">Players</a><a href="#matches">Matches</a><a href="#stats">Stats</a><a href="#season-2026-2027">2026/2027 Season</a><a href="#memory-lane">Memory lane</a><button id="account-entry" type="button" hidden>Sign in</button></nav>
  </header>
  <dialog id="account-dialog" aria-labelledby="account-title"></dialog>
  <main>
    <div id="home-view"><span id="home"></span>
    <div id="weekly-mvp"></div>
    <section class="hero" aria-labelledby="welcome">
      <div class="eyebrow">Football. Friends. Grande Amore.</div>
      <h1 id="welcome">One team.<br>One great love.</h1>
      <p class="intro">Simply Grande Amore</p>
    </section>
    <section class="fight" aria-labelledby="fight-title">
      <div class="fight-header"><span class="eyebrow">Fight / Grande Amore Arcade</span><h2 id="fight-title">Pick who would win</h2><p>Your decision will be used to update the players' ratings.</p></div>
      <div class="arena" id="fight-arena"><div id="fight-options" class="fight-options"></div></div>
      <div class="fight-actions"><p id="fight-selection" aria-live="polite">Choose your fighter.</p><div class="fight-buttons"><button class="button fight-skip" id="fight-skip" type="button">Next</button></div></div>
    </section>
    <div class="cards">
      <a class="card-link" href="#players"><span class="number">THE SQUAD / PLAYERS</span><h2>Meet the team</h2><p>The faces behind Grande Amore. Explore our players and their cards.</p><div class="home-player-photos" id="home-player-photos"></div></a>
      <a class="card-link" href="#matches"><span class="number">01 / MATCHES</span><h2>The next kick-off</h2><p>See the teams that will play this Sunday!</p></a>
      <a class="card-link" href="#stats"><span class="number">02 / STATS</span><h2>The team in numbers</h2><p>Top scorers, assists and our top 10 players.</p></a>
      <a class="card-link" href="#memory-lane"><span class="number">03 / MEMORY LANE</span><h2>A look back</h2><p>A look back at our matches, shared moments and memories on and off the pitch.</p></a>
    </div>
    <section class="team" id="team" aria-labelledby="about"><h2 id="about">Our team</h2><p>Grande Amore is about enjoying football together.</p></section>
    </div>
    <section id="players-view" hidden aria-labelledby="players-title">
      <div class="squad-heading"><div class="eyebrow">Grande Amore FC / The squad</div><h1 id="players-title">Meet the players.</h1><p id="squad-summary">Our players. One team.</p><p class="small-note">Bronze: below 2.5\u2605 \xB7 Silver: 2.5\u2013below 3.75\u2605 \xB7 Gold: 3.75\u20135\u2605<br>\u2726 Reaching 5\u2605 earns Legendary status. Existing Legendary honors remain.</p></div>
      <div class="player-grid" id="player-grid"></div>
      <button class="button" id="substitutes-toggle" type="button" aria-expanded="false" aria-controls="substitutes-section">Show substitutes</button>
      <div id="substitutes-section" hidden><h2>Substitutes</h2><div class="player-grid" id="substitutes-grid"></div></div>
    </section>
    <section id="matches-view" hidden aria-labelledby="matches-title">
      <div class="squad-heading"><div class="eyebrow">Grande Amore FC / Matches</div><h1 id="matches-title">Tournament</h1><time class="match-date" datetime="2026-11-01">Sunday \xB7 1 November 2026</time></div>
      <div id="match-teams" class="match-teams"></div>
      <section class="match-archive" aria-labelledby="match-archive-25-title">
        <h2 id="match-archive-25-title">Previous tournament</h2>
        <time class="match-date" datetime="2026-10-25">Sunday \xB7 25 October 2026</time>
        <figure class="match-archive-figure"><img src="assets/tournament-2026-10-25.png" width="1600" height="650" loading="lazy" alt="25 October lineups in finishing order: Champions Team 1, 7 points; Team 4, 6 points; Team 3, 4 points; Team 2, 0 points."></figure>
      </section>
      <section class="match-archive" aria-labelledby="match-archive-18-title">
        <h2 id="match-archive-18-title">Previous tournament</h2>
        <time class="match-date" datetime="2026-10-18">Sunday \xB7 18 October 2026</time>
        <figure class="match-archive-figure"><img src="assets/tournament-2026-10-18.png" width="1600" height="650" loading="lazy" alt="18 October lineups: Champions Team 4, 7 points; Team 2, 4 points; Team 1, 3 points; Team 3, 3 points."></figure>
      </section>
      <section class="match-archive" aria-labelledby="match-archive-title">
        <h2 id="match-archive-title">Previous tournament</h2>
        <time class="match-date" datetime="2026-10-11">Sunday \xB7 11 October 2026</time>
        <figure class="match-archive-figure"><img src="assets/tournament-2026-10-11.png" width="1600" height="650" loading="lazy" alt="11 October lineups, ordered by finish: Champions Team 3, 7 points; Team 4, 4 points; Team 1, 3 points; Team 2, 3 points."></figure>
      </section>
    </section>
    <section id="memory-lane-view" hidden aria-labelledby="memory-lane-title">
      <div class="squad-heading"><div class="eyebrow">Grande Amore FC / Memory lane</div><h1 id="memory-lane-title">A look back.</h1><p>Our matches, shared moments and memories on and off the pitch.</p></div>
      <figure class="memory-gallery" aria-label="Team memories slideshow">
        <button type="button" class="memory-frame" id="memory-open" aria-label="Enlarge this photo" aria-haspopup="dialog"><img id="memory-image" alt="Grande Amore team memory"></button>
        <figcaption><div><time id="memory-date"></time><span class="small-note memory-source">Date from filename</span></div><span id="memory-count"></span></figcaption>
        <div class="memory-controls"><button type="button" id="memory-prev" aria-label="Previous photo">\u2190 Previous</button><button type="button" id="memory-pause">Pause slideshow</button><button type="button" id="memory-next" aria-label="Next photo">Next \u2192</button></div>
      </figure>
    </section>
    <section id="season-view" hidden aria-labelledby="season-title">
      <div class="squad-heading"><div class="eyebrow">Grande Amore FC / Season standings</div><h1 id="season-title">2026/2027 Season</h1><p>Every point. Every goal. Every assist.</p></div>
      <div class="season-panel"><div class="table-wrap" tabindex="0" role="region" aria-label="Season standings" ><table class="season-table" aria-describedby="season-method"><thead><tr><th scope="col">Rank</th><th scope="col">Player</th><th scope="col">Pts</th><th scope="col">Goals</th><th scope="col">Assists</th><th scope="col">MP</th></tr></thead><tbody id="season-list"></tbody></table></div><p class="small-note" id="season-method">Ordered by points, then goals, then assists. Players equal on all three share a rank. MP = matches played.</p></div>
    </section>
    <section id="stats-view" hidden aria-labelledby="stats-title">
      <div class="squad-heading"><div class="eyebrow">Grande Amore FC / Stats</div><h1 id="stats-title">Every contribution counts.</h1><p>Goals, assists and the players making a difference.</p></div>
      <div class="stats-grid">
        <article><span class="number">01 / GOALS</span><h2>Top Scorer</h2><div id="goals-list" class="goals-list" aria-label="Goals leaderboard"></div><button class="button" id="goals-toggle" type="button" aria-controls="goals-list" aria-expanded="false">Show top 20</button></article>
        <article><span class="number">02 / PLAYMAKERS</span><h2>Assists</h2><div id="assists-list" class="goals-list" aria-label="Assists leaderboard"></div><button class="button" id="assists-toggle" type="button" aria-controls="assists-list" aria-expanded="false">Show top 20</button></article>
        <article class="mvp-panel"><span class="number">03 / MVP</span><h2 id="mvp-title">Grande Amore top 10</h2><p class="small-note" id="mvp-method">Based on current Elo. Equal Elo scores share a rank; ties use original roster order. 25 October tournament adjustments appear beside Elo: green gains, red losses, grey zero. Legendary status does not affect ranking.</p><div class="table-wrap"><table aria-describedby="mvp-method"><thead><tr><th scope="col">Rank</th><th scope="col">Player</th><th scope="col">Position</th><th scope="col">Rating</th><th scope="col">Elo</th></tr></thead><tbody id="mvp-list"></tbody></table></div><button class="button" id="mvp-toggle" type="button" aria-controls="mvp-list" aria-expanded="false">Show top 20</button></article>
      </div>
    </section>
  </main>
<dialog id="memory-lightbox" aria-label="Enlarged team photo"><button class="close" id="memory-close" type="button" aria-label="Close enlarged photo">\xD7</button><img id="memory-large" alt=""><p id="memory-large-date"></p></dialog>
  <dialog id="player-dialog" aria-labelledby="detail-name"><div id="player-detail"></div></dialog>

  <dialog id="fight-confirm-dialog" aria-labelledby="fight-confirm-text" style="background:#17172b;color:white;padding:28px;border:2px solid #ffd968;text-align:center"><h2 id="fight-confirm-text" role="status">Saving your vote\u2026</h2></dialog>
  <footer>Grande Amore FC \xB7 Together on and off the pitch.</footer>
<script src="config.js"><\/script>
<script src="placement-preview.js"><\/script>
<script src="players.js?v=20261105-new-players"><\/script>
<script src="goals.js?v=20261103-nov1-results"><\/script>
<script src="matches.js?v=20261103-nov1-results"><\/script>
<script src="season.js?v=20261103-nov1-results"><\/script>
<script src="memories.js"><\/script>

<script src="fight.js?v=20261025-substitutes"><\/script>
<script src="local-accounts.js"><\/script>
<script src="weekly-mvp.js"><\/script>
</body>
</html>
`, "local-accounts.js": `(() => {
  const onPages = location.origin === 'https://andrelgesing.github.io';
  const accountHost = onPages ? 'https://grande-amore-pilot.andrelgesing.workers.dev' : '';
  const entry = document.querySelector('#account-entry');
  const dialog = document.querySelector('#account-dialog');
  let state, message;
  const params = new URLSearchParams(location.search);

  function element(tag, content = '') {
    const node = document.createElement(tag);
    node.textContent = content;
    return node;
  }
  async function api(action, data) {
    const headers = {};
    const token = onPages && sessionStorage.getItem('ga-session');
    if (token) headers.Authorization = 'Bearer ' + token;
    if (data !== undefined) headers['Content-Type'] = 'application/json';
    const response = await fetch(accountHost + '/account-api/' + action, {
      method: data === undefined ? 'GET' : 'POST', headers,
      body: data === undefined ? undefined : JSON.stringify(data)
    });
    if (onPages && action === 'logout' && response.ok) sessionStorage.removeItem('ga-session');
    const result = await response.json();
    if (!response.ok) throw new Error(result.error);
    return result;
  }
  async function refresh() {
    if (onPages && location.hash.startsWith('#ga-code=')) {
      const code = location.hash.slice(9);
      const verifier = sessionStorage.getItem('ga-verifier');
      history.replaceState(null, '', location.pathname + location.search + (sessionStorage.getItem('ga-return') || ''));
      sessionStorage.removeItem('ga-verifier');
      sessionStorage.removeItem('ga-return');
      try {
        const { token } = await api('exchange', { code, verifier });
        sessionStorage.setItem('ga-session', token);
      } catch {
        params.set('sign-in', 'failed');
      }
    }
    state = await api('state');
    entry.textContent = state.user ? "My Profile" : 'Sign in';
    entry.hidden = false;
    window.localCardProfile = player => {
      const profile = Object.hasOwn(state.profiles, player.name) ? state.profiles[player.name] : null;
      if (!profile) return player;
      return {
        ...player, ...profile,
        primaryPosition: profile.position || player.primaryPosition,
        secondaryPosition: profile.position ? null : player.secondaryPosition
      };
    };
    for (const [key, profile] of Object.entries(state.profiles)) {
      if (!profile.created || players.some(player => player.name === key)) continue;
      const elo = ratingState[key]?.elo ?? 400 + 200 * profile.initialRating;
      const player = {
        name: key, position: '', primaryPosition: '', secondaryPosition: null,
        elo, rating: starsFromElo(elo), photo: 'player-placeholder.svg',
        stats: profile.stats, calibrationDuels: ratingState[key]?.calibrationDuels ?? 0, rosterOrder: players.length
      };
      players.push(player);
      if ((!RATINGS_API || Object.hasOwn(ratingState, key)) && typeof duelPlayers !== 'undefined') duelPlayers.push(player);
    }
    renderPlayerGrid();
    if (RATINGS_API) await refreshRatings();
  }
  function report(error) { message.textContent = error.message; }
  function button(label, action) {
    const node = element('button', label);
    node.type = 'button';
    node.onclick = async () => {
      node.disabled = true;
      try { await action(); } catch (error) { report(error); }
      finally { node.disabled = false; }
    };
    return node;
  }
  function screen(title) {
    dialog.classList.remove('profile-season-dialog');
    const heading = element('h2', title);
    heading.id = 'account-title';
    message = element('p');
    message.setAttribute('role', 'status');
    dialog.replaceChildren(button('Close', () => dialog.close()), heading, message);
    if (!dialog.open) dialog.showModal();
  }
  function input(form, label, name, type = 'text', value = '') {
    const wrapper = element('label', label);
    const field = element('input');
    Object.assign(field, {name, type, value, required: true});
    wrapper.append(field);
    form.append(wrapper);
    return field;
  }
  function form(label, submit) {
    const node = element('form');
    const save = element('button', label);
    node.onsubmit = async event => {
      event.preventDefault();
      save.disabled = true;
      try { await submit(Object.fromEntries(new FormData(node))); }
      catch (error) { report(error); }
      finally { save.disabled = false; }
    };
    dialog.append(node);
    return {node, save};
  }
  async function change(action, data, next = home) {
    await api(action, data);
    await refresh();
    next();
  }
  function auth() {
    screen('Sign in');
    if (state.googleReady) {
      const link = element('a', 'Continue with Google');
      link.href = accountHost + '/account-api/google';
      if (onPages) link.onclick = async event => {
        event.preventDefault();
        const verifier = Array.from(crypto.getRandomValues(new Uint8Array(32)), byte => byte.toString(16).padStart(2, '0')).join('');
        const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
        const proof = btoa(String.fromCharCode(...new Uint8Array(digest))).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
        sessionStorage.setItem('ga-verifier', verifier);
        sessionStorage.setItem('ga-return', location.hash);
        location.assign(link.href + '?proof=' + proof);
      };
      link.className = 'google-sign-in';
      const logo = element('img');
      logo.src = 'https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg';
      logo.alt = '';
      link.prepend(logo);
      dialog.append(link);
    } else {
      dialog.append(element('p', 'Google sign-in is temporarily unavailable.'));
    }
    if (state.testMode) {
      dialog.append(
        button('Use test player', () => change('test-sign-in', {role: 'player'})),
        button('Use test admin', () => change('test-sign-in', {role: 'admin'}))
      );
    }
  }
  function home() {
    const user = state.user;
    if (!user) return auth();
    screen(user.player ? 'My card' : 'My account');
    if (!user.player) {
      dialog.append(element('p', 'Regular Grande Amore player?'),
        button('Find yourself in our squad', claim),
        element('p', 'Couldn\u2019t find yourself?'), button('Create new player', createPlayer));
    }
    else {
      const player = players.find(item => item.name === user.player);
      const card = playerCard(player);
      const summary = button('View match and season stats', () => profileSeason(player));
      summary.className = 'profile-season-open';
      card.append(summary, textAction('Edit card', () => edit(player)));
      dialog.append(card);
      if (state.rename) dialog.append(element('p', 'Name request for ' + state.rename.name + ' \xB7 ' + state.rename.status));
      dialog.append(element('p', 'Wrong card? Contact andrelgesing@gmail.com.'));
    }
    const footer = element('div');
    footer.append(textAction('Sign out', () => change('logout', {})));
    dialog.append(footer);
  }
  function normalize(text) {
    return text.toLowerCase().normalize('NFD').replace(/\\p{Diacritic}/gu, '').trim();
  }
  function distance(left, right) {
    let row = Array.from({length: right.length + 1}, (_, i) => i);
    for (const char of left) {
      const next = [row[0] + 1];
      for (let i = 0; i < right.length; i++) next.push(Math.min(next[i] + 1, row[i + 1] + 1, row[i] + Number(char !== right[i])));
      row = next;
    }
    return row.at(-1);
  }
  function claim() {
    screen('Find yourself in our players');
    const search = input(dialog, 'Search by name', 'search', 'search');
    const results = element('div');
    dialog.append(results, element('p', 'Couldn\u2019t find yourself?'), textAction('Create new player', createPlayer), button('Back', home));
    const unclaimed = players.filter(player => !state.claimed.includes(player.name));
    const suggestions = [];
    while (suggestions.length < 5 && unclaimed.length) {
      const index = Math.floor(Math.random() * unclaimed.length);
      suggestions.push({player: unclaimed.splice(index, 1)[0]});
    }
    function renderMatches() {
      results.replaceChildren();
      const query = normalize(search.value);
      const matches = query ? players.map(player => {
        const name = normalize(window.localCardProfile(player).name);
        const score = name === query ? -3 : name.startsWith(query) ? -2 : name.includes(query) ? -1 : distance(query, name);
        return {player, score};
      }).sort((a, b) => a.score - b.score).slice(0, 5) : suggestions;
      for (const {player} of matches) {
        const display = window.localCardProfile(player);
        const taken = state.claimed.includes(player.name);
        const result = button(display.name + ' \xB7 ' + display.position + (taken ? ' \xB7 Claimed' : ''), () => {
          screen('Claim ' + display.name + '?');
          dialog.append(element('p', 'You can choose only once. For corrections, contact andrelgesing@gmail.com.'));
          dialog.append(button('Confirm claim', () => change('claim', {player: player.name})), button('Back to search', claim));
        });
        result.disabled = taken;
        result.className = 'claim-match';
        if (display.photo) {
          const img = element('img');
          img.src = display.photo;
          img.alt = '';
          result.prepend(img);
        }
        results.append(result);
      }
    }
    search.oninput = renderMatches;
    renderMatches();
    search.focus();
  }
  function crop(formNode) {
    const upload = input(formNode, 'Upload photo', 'upload', 'file');
    upload.required = false;
    upload.parentElement.hidden = true;
    upload.accept = 'image/jpeg,image/png,image/webp';
    const canvas = element('canvas');
    canvas.width = canvas.height = 384;
    canvas.className = 'crop-preview';
    canvas.setAttribute('aria-label', 'Drag to center your photo');
    const controls = element('div');
    controls.hidden = true;
    controls.append(canvas);
    const zoom = input(controls, 'Zoom', 'zoom', 'range', '1');
    Object.assign(zoom, {min: 1, max: 4, step: 0.01});
    formNode.append(controls);
    const context = canvas.getContext('2d');
    let image, x = 0, y = 0, pointer;
    function draw() {
      const scale = 384 / Math.min(image.width, image.height) * Number(zoom.value);
      const w = image.width * scale;
      const h = image.height * scale;
      x = Math.max((384 - w) / 2, Math.min((w - 384) / 2, x));
      y = Math.max((384 - h) / 2, Math.min((h - 384) / 2, y));
      context.fillStyle = '#233b34';
      context.fillRect(0, 0, 384, 384);
      context.drawImage(image, (384 - w) / 2 + x, (384 - h) / 2 + y, w, h);
    }
    upload.onchange = async () => {
      image = null;
      controls.hidden = true;
      const file = upload.files[0];
      if (!file) return;
      if (file.size > 12 * 1024 * 1024) {
        upload.value = '';
        return report(new Error('Choose an image under 12 MB.'));
      }
      try {
        const bitmap = await createImageBitmap(file);
        if (upload.files[0] !== file) return bitmap.close();
        image = bitmap;
        x = y = 0;
        zoom.value = 1;
        controls.hidden = false;
        draw();
      } catch { report(new Error('Could not open that image.')); }
    };
    zoom.oninput = draw;
    canvas.onpointerdown = event => {
      pointer = event;
      canvas.setPointerCapture(event.pointerId);
    };
    canvas.onpointermove = event => {
      if (!pointer || pointer.pointerId !== event.pointerId) return;
      const scale = canvas.width / canvas.clientWidth;
      x += (event.clientX - pointer.clientX) * scale;
      y += (event.clientY - pointer.clientY) * scale;
      pointer = event;
      draw();
    };
    canvas.onlostpointercapture = () => { pointer = null; };
    return {
      open: () => upload.click(),
      photo: () => image ? canvas.toDataURL('image/jpeg', 0.85) : ''
    };
  }
  function textAction(label, action) {
    const control = button(label, action);
    control.className = 'card-action';
    return control;
  }
  function playerCard(player) {
    const card = element('div');
    card.className = 'player-card ' + cardStyle(player);
    card.append(cardContent(player, true));
    card.querySelector('.player-name').removeAttribute('id');
    return card;
  }
  function profileSeason(player) {
    const display = window.localCardProfile(player);
    screen(display.name + ' \xB7 Season summary');
    dialog.classList.add('profile-season-dialog');
    const card = element('section');
    card.className = 'player-card profile-season ' + cardStyle(player);
    const standings = buildSeasonStandings(seasonFixtures, players);
    const index = standings.findIndex(entry => entry.player.name === player.name);
    const entry = standings[index];
    const totals = element('div');
    totals.className = 'profile-season-totals';
    totals.append(element('strong', (entry?.goals ?? 0) + ' Goals'),
      element('strong', (entry?.assists ?? 0) + ' Assists'));
    card.append(totals, element('h3', 'Season standings'));
    if (!entry) {
      card.append(element('p', 'Unranked \xB7 no season matches recorded.'));
    } else {
      const rank = item => standings.findIndex(other => other.points === item.points &&
        other.goals === item.goals && other.assists === item.assists) + 1;
      card.append(element('p', 'Current position: #' + rank(entry)));
      const table = element('table');
      table.className = 'profile-season-table';
      const header = table.createTHead().insertRow();
      for (const label of ['Rank', 'Player', 'Pts']) {
        const cell = element('th', label);
        cell.scope = 'col';
        header.append(cell);
      }
      const body = table.createTBody();
      for (const item of standings.slice(Math.max(0, index - 3), index + 4)) {
        const row = body.insertRow();
        if (item === entry) row.className = 'profile-season-current';
        row.insertCell().textContent = '#' + rank(item);
        row.insertCell().textContent = window.localCardProfile(item.player).name;
        row.insertCell().textContent = item.points;
      }
      card.append(table);
    }
    dialog.append(card, textAction('Back to my card', home));
  }
  function createPlayer() {
    screen('Create new player');
    const name = state.user.nickname.trim().slice(0, 48) || 'New player';
    const labels = [...jokes];
    const stats = Array.from({length: 2}, () => ({
      label: labels.splice(Math.floor(Math.random() * labels.length), 1)[0],
      rating: 1 + Math.floor(Math.random() * 5)
    }));
    const player = {name, position: '', cardPositions: [], rating: 3, elo: 1000,
      photo: 'player-placeholder.svg', stats};
    dialog.append(playerCard(player));
    edit(player, true);
  }
  function edit(original, creating = false) {
    const card = dialog.querySelector('.player-card');
    const player = creating ? original : window.localCardProfile(original);
    card.querySelector('.card-action')?.remove();
    card.querySelector('.profile-season-open')?.remove();
    card.classList.add('editing-card');
    const positions = new Set(player.cardPositions || player.position.split('/'));
    const picker = element('div');
    picker.className = 'position-picker';
    picker.hidden = !creating;
    const position = textAction([...positions].join(' \xB7 ') || 'Choose positions', () => {
      picker.hidden = !picker.hidden;
      position.setAttribute('aria-expanded', String(!picker.hidden));
    });
    position.setAttribute('aria-expanded', 'false');
    for (const role of ['GK', 'CB', 'CM', 'ST']) {
      const circle = button(role, () => {
        if (positions.has(role)) positions.delete(role);
        else positions.add(role);
        circle.setAttribute('aria-pressed', String(positions.has(role)));
        position.textContent = [...positions].join(' \xB7 ') || 'Choose positions';
      });
      circle.setAttribute('aria-pressed', String(positions.has(role)));
      picker.append(circle);
    }
    card.querySelector('.position').replaceWith(...(creating ? [picker] : [position, picker]));
    const portrait = card.querySelector('.portrait');
    const photoEditor = element('div');
    const photo = crop(photoEditor);
    const photoAction = textAction('', photo.open);
    photoAction.setAttribute('aria-label', 'Change photo');
    photoAction.title = 'Change photo';
    portrait.replaceWith(photoAction, photoEditor);
    photoAction.classList.add('photo-action');
    photoAction.append(portrait);
    const stats = player.stats.map(stat => ({...stat}));
    card.querySelectorAll('.stat').forEach((row, i) => {
      const stat = stats[i];
      const label = textAction(stat.label, () => {
        const field = element('input');
        Object.assign(field, {value: stat.label, maxLength: 70});
        field.setAttribute('aria-label', 'Joke ' + (i + 1));
        field.oninput = () => { stat.label = field.value; };
        field.onkeydown = event => { if (event.key === 'Enter') field.blur(); };
        field.onblur = () => {
          label.textContent = stat.label || 'Add a joke';
          field.replaceWith(label);
        };
        label.replaceWith(field);
        field.focus();
        field.select();
      });
      const scores = element('span');
      scores.className = 'joke-stars';
      const starButtons = Array.from({length: 5}, (_, index) => {
        const score = index + 1;
        const star = textAction('', () => {
          stat.rating = stat.rating === score ? 0 : score;
          updateStars();
        });
        star.setAttribute('aria-label', score + ' joke stars');
        scores.append(star);
        return star;
      });
      function updateStars() {
        starButtons.forEach((star, index) => {
          star.textContent = index < stat.rating ? '\u2605' : '\u2606';
          star.setAttribute('aria-pressed', String(index < stat.rating));
        });
      }
      updateStars();
      row.replaceChildren(label, scores);
    });
    const name = card.querySelector('.player-name');
    let startingRating = 3;
    let newName;
    if (creating) {
      name.textContent = '';
      newName = input(name, 'Player name', 'name', 'text', player.name);
      newName.maxLength = 48;
      const ratingOptions = element('span');
      ratingOptions.className = 'joke-stars';
      const options = [2, 3, 4].map(score => {
        const option = textAction('\u2605'.repeat(score), () => {
          startingRating = score;
          card.className = 'player-card editing-card ' + cardStyle({elo: 400 + 200 * score});
          options.forEach((node, i) => node.setAttribute('aria-pressed', String(i + 2 === score)));
        });
        option.setAttribute('aria-label', score + ' starting stars');
        option.setAttribute('aria-pressed', String(score === 3));
        return option;
      });
      ratingOptions.append(...options);
      name.nextElementSibling.replaceWith(ratingOptions);
    } else {
      const renameBox = element('div');
      renameBox.hidden = true;
      const proposedName = input(renameBox, 'New name (admin approval required)', 'name');
      proposedName.maxLength = 48;
      const request = textAction('Send name request', async () => {
        await api('rename', {name: proposedName.value});
        renameBox.hidden = true;
        message.textContent = 'Name request sent for approval.';
      });
      renameBox.append(request);
      name.replaceChildren(textAction(player.name, () => {
        renameBox.hidden = !renameBox.hidden;
        if (!renameBox.hidden) proposedName.focus();
      }));
      name.after(renameBox);
    }
    const actions = element('div');
    actions.append(textAction(creating ? 'Create player' : 'Save changes', () => change(creating ? 'create-player' : 'edit', {
      ...(creating ? {name: newName.value, rating: startingRating} : {}),
      positions: [...positions], photo: photo.photo(), stats
    })), textAction('Cancel', home));
    card.append(actions);
  }
  function review() {
    screen('Review name requests');
    dialog.append(element('p', 'Release an existing squad card if it was claimed by mistake.'));
    const select = element('select');
    select.setAttribute('aria-label', 'Claimed squad card');
    select.append(new Option('Choose a claimed card', ''));
    for (const key of state.claimed.filter(key => !state.profiles[key]?.created)) {
      select.append(new Option(state.profiles[key]?.name || key, key));
    }
    dialog.append(button('Send test email', async () => {
      await api('test-sign-in-alert', {});
      message.textContent = 'Google accepted the test email. Check your Gmail inbox.';
    }));
    dialog.append(select, button('Release claim', async () => {
      if (select.value && confirm('Release this card so it can be claimed again?')) {
        await change('unclaim', {player: select.value}, review);
      }
    }));
    if (!state.requests.length) dialog.append(element('p', 'No pending requests.'));
    for (const request of state.requests) {
      const old = state.profiles[request.player]?.name || request.player;
      const row = element('div');
      row.append(element('p', old + ' \u2192 ' + request.name));
      for (const [label, decision] of [['Approve', 'approved'], ['Decline', 'declined']]) {
        row.append(button(label, () => change('review', {id: request.id, decision}, review)));
      }
      dialog.append(row);
    }
    dialog.append(button('Back', home));
  }
  entry.onclick = home;
  refresh().then(() => {
    if (params.has('sign-in')) {
      home();
      if (params.get('sign-in') === 'restricted') message.textContent = 'This Google account could not sign in. Check that your email is verified and the site is open to your account.';
      if (params.get('sign-in') === 'failed') message.textContent = 'Google sign-in did not complete. Please try again.';
      history.replaceState(null, '', location.pathname + location.hash);
    } else if (params.has('admin')) state.user?.admin ? review() : auth();
  }).catch(error => console.warn('Local account preview unavailable', error));
})();
`, "local-accounts.css": '#account-entry {\n  padding: 6px 0;\n  white-space: nowrap;\n  border: 0;\n  background: transparent;\n  color: var(--green);\n  font-size: .875rem;\n  font-weight: 700;\n}\n#account-entry:hover { text-decoration: underline; }\n#account-dialog { width: min(440px, 92vw); max-height: 90dvh; padding: 22px; overflow: auto; }\n#account-dialog::backdrop { background: #11251dbb; }\n#account-dialog form, #account-dialog label { display: grid; gap: 8px; }\n#account-dialog form { gap: 14px; }\n#account-dialog input:not([type=range]), #account-dialog select { min-width: 0; width: 100%; padding: 8px; }\n#account-dialog button { cursor: pointer; padding: 8px 12px; }\n#account-dialog button { margin: 4px 4px 4px 0; }\n#account-dialog .crop-preview { display: block; width: 210px; height: 210px; border-radius: 50%; touch-action: none; cursor: grab; background: #233b34; }\n#account-dialog .claim-match { display: flex; align-items: center; gap: 8px; width: 100%; }\n#account-dialog .claim-match img { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; }\n\n#account-dialog .card-action {\n  padding: 4px 6px;\n  border: 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n#account-dialog .position-picker:not([hidden]) { display: flex; justify-content: center; gap: 6px; }\n#account-dialog .position-picker button {\n  width: 42px; height: 42px; padding: 0; border-radius: 50%;\n  border: 1px solid #476359; background: transparent; color: #233b34;\n}\n#account-dialog .position-picker button[aria-pressed=true] { background: #233b34; color: white; }\n#account-dialog .editing-card .stat { align-items: center; gap: 4px; }\n#account-dialog .joke-stars { display: inline-flex; flex-shrink: 0; }\n#account-dialog .joke-stars .card-action { padding: 4px 1px; margin: 0; text-decoration: none; font-size: 1.1rem; }\n#account-dialog .photo-action { display: block; margin: 4px auto; }\n#account-dialog .photo-action .portrait { margin: 0; }\n#account-dialog .crop-preview { margin: 8px auto; }\n\n#account-dialog label[hidden] { display: none; }\n\n#account-dialog .google-sign-in {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  min-height: 44px;\n  padding: 0 16px;\n  border: 1px solid #747775;\n  border-radius: 24px;\n  background: #fff;\n  color: #1f1f1f;\n  font-size: .9375rem;\n  font-weight: 600;\n  text-decoration: none;\n}\n#account-dialog .google-sign-in:hover { background: #f5f8ff; }\n#account-dialog .google-sign-in:focus-visible { outline: 2px solid #1a73e8; outline-offset: 3px; }\n#account-dialog .google-sign-in img { width: 18px; height: 18px; }\n\n#account-dialog { background: #10261e; color: #fff; }\n#account-dialog .joke-stars [aria-label$="starting stars"] { padding-inline: 6px; }\n#account-dialog .joke-stars [aria-label$="starting stars"][aria-pressed="true"] {\n  background: #233b34;\n  color: white;\n  border-radius: 6px;\n}\n\n#account-dialog .profile-season-open {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  width: 100%;\n  margin: 0;\n  border: 0;\n  border-radius: inherit;\n  background: transparent;\n  color: transparent;\n}\n#account-dialog .profile-season-open:focus-visible { outline-offset: -5px; }\n#account-dialog .profile-season-open + .card-action { position: relative; z-index: 2; }\n#account-dialog.profile-season-dialog::backdrop { backdrop-filter: blur(7px); }\n#account-dialog .profile-season { text-align: start; padding: 22px; }\n.profile-season-totals { display: flex; flex-wrap: wrap; gap: 12px; }\n.profile-season-totals strong, .profile-season-current { background: #fff9; }\n.profile-season-totals strong { padding: 6px 12px; border-radius: 8px; }\n.profile-season-table { width: 100%; border-collapse: collapse; }\n.profile-season-table th, .profile-season-table td { padding: 5px; border-bottom: 1px solid #233b3430; }\n.profile-season-current { font-weight: 800; }\n', "players.js": `// Elo is the underlying score. Stars are rounded to the nearest half star.
const rawStars = elo => Math.max(1, Math.min(5, (elo - 400) / 200));
const starsFromElo = elo => Math.round(rawStars(elo) * 2) / 2;
// Add a photo path to a player when photos are available.
const roster = [
  ['AlexG', 'GK', 1200, 'players/alexg.jpg'], ['Andre', 'GK', 1200, 'players/andre.jpg'], ['Darius', 'CB', 1000],
  ['fabian', 'CM', 1000, 'players/fabian.jpg'], ['Enil', 'CM', 1200, 'players/enil.jpg'], ['gabi', 'CM', 1000, 'players/gabi.jpg'],
  ['Daniel', 'CM/ST', 1200, 'players/daniel.jpg'], ['Levi', 'CM', 1000, 'players/levi.jpg'], ['Samu', 'ST/CM', 1000, 'players/samu.jpg'],
  ['Dejan', 'CB', 1000], ['Jack', 'CB', 1000, 'players/jack.jpg'], ['Ali', 'ST/CB', 1000, 'players/ali.jpg'],
  ['Omar', 'CM', 1000, 'players/omar.jpg'], ['Baraa', 'CB', 1000, 'players/baraa.jpg'], ['Takunda', 'CB', 1000],
  ['Danilo', 'CB', 1000, 'players/danilo.jpg'], ['Andreeas', 'CM', 1000], ['davideb', 'CM', 1000, 'players/davideb.jpg'],
  ['Nikita', 'CB', 1000, 'players/nikita.jpg'], ['Iacob', 'CM', 1000], ['Damien', 'CB', 1000, 'players/damien.jpg'],
  ['Valentin', 'CM', 1000], ['Milan', 'CM', 1000, 'players/Milan.jpeg'], ['Mohamed', 'CB', 1000, 'players/mohamed.jpg'],
  ['Paolo', 'CB', 1000, 'players/paolo.jpg'], ['Fabien', 'CM', 1000, 'players/fabien_v.jpg'],
  ['Lucas', 'ST/CM', 1200, 'players/lucas.jpg'], ['@~\u2744\uFE0F', 'ST', 1000, 'players/snow.jpg'],
  ['Shahrom', 'ST', 1000, 'players/shahrom.jpg', 'Legendary'],
  ['Loay', 'CM/ST', 1100, 'players/loay.jpg'], ['Hay', 'ST/CM', 1000, 'players/hay.jpg'],
  ['Giorgios', 'CB', 1100, 'players/giorgios.jpg', 'Legendary'],
  ['Manuel', 'CM', 1100, 'players/manuel.jpg'],
  ['Momo', 'CM', 1000, 'players/momo.jpg'],
  ['Alexandre', 'CB/CM', 1100, 'players/alexander.jpg'],
  ['Mostafa', 'CB', 1100, 'players/mostafa.jpg'],
  ['Johny', 'CB', 1000, 'players/johny.jpg'],
  ['Ronaldo', 'ST', 900, 'players/ronaldo_2.jpg'],
  ['Leandro', 'CM', 1000, 'players/leandro-cropped.jpg'],
  ['Chris', 'CB', 1000], ['Marco', 'CB', 1000], ['Martin', 'CB', 1000],
  ['David', 'CM', 1000], ['Yahya', 'CM', 1000], ['Vasilis', 'ST', 1000],
  ['Raul', 'CM/ST', 1200],
  ['Inca', 'CM', 1200, 'players/inca.jpg', 'Legendary', 'The last dance'],
  ['Carlo', 'CM', 1000, 'players/carlo.jpg'],
  ['Leo', 'CB', 1000, 'players/leo.jpg'],
  ['Obaida', 'ST', 1000], ['Ahmad', 'ST', 1000], ['Mauro', 'CM', 1000],
  ['3rd GK', 'GK', 1100],
  ['Steve Alex', 'CM/ST', 800, 'players/stevealex.jpg'],
  ['Omar Johny', 'CM', 1000],
  ['Ahmed', 'CB/CM', 1000, 'players/ahmed.jpg'],
  ['Wesam', 'CB/CM', 1000],
  ['Teodor', 'CB/CM', 1000, 'players/Teodor.jpg'],
  ['Luka', 'CB/CM', 1000, 'players/luka.jpg'],
  ['Omar B', 'CM', 913, 'players/OmarB.jpg'],
  ['Alexandros', 'CB', 1000],
  ['Cedo', 'CB', 1000],
  ['Ali K', 'CM', 1000],
  ['Vadim', 'ST', 1000],
  ['Laurenz', 'CM', 1000],
  ['Saad', 'ST', 1000]
];
let ratingState = {};
try { if (!RATINGS_API) ratingState = JSON.parse(localStorage.getItem('grande-amore-ratings') || '{}') || {}; } catch (_) {}
if (typeof placementPreview !== 'undefined' && placementPreview) ratingState = placementPreview.ratings;
// Keep the existing service identity so the shorter name preserves ratings and votes.
const servicePlayerName = name => name === 'Fabien' ? '@Fabien Vjaceslavs' : name === 'Paolo' ? 'Paolo (pac)' : name === 'Alexandre' ? 'Alexander' : name;
const displayPlayerName = name => name === '@Fabien Vjaceslavs' ? 'Fabien' : name === 'Paolo (pac)' ? 'Paolo' : name === 'Alexander' ? 'Alexandre' : name;
const displayPlayerRecords = records => Object.fromEntries(Object.entries(records).map(([name, value]) => [displayPlayerName(name), value]));
ratingState = displayPlayerRecords(ratingState);
const jokes = ['Post-match pizza instinct', 'Celebration choreography', 'VAR negotiation skills', 'Excuse creativity', 'Dressing-room DJ skills', 'Monday morning soreness', 'Nutmeg ambition', 'Touchline banter', 'Last-minute boot search', 'Offside appeal volume', 'Striker pocket capacity', 'Sliding tackle laundry bill'];
const customJokeStats = {
  Inca: [
    { label: 'Tango', rating: 3 },
    { label: 'Salsa', rating: 2 },
    { label: 'Wiener Walzer', rating: 5 }
  ],
  Leandro: [
    { label: 'Chasing sticks', rating: 4 },
    { label: 'Who is a good boy?', rating: 5 }
  ],
  Ronaldo: [
    { label: 'Shooting', rating: 5 },
    { label: 'Shooting', rating: 5 },
    { label: 'Shooting', rating: 5 }
  ],
  Alexandre: [
    { label: 'Uphill', rating: 2 },
    { label: 'Downhill', rating: 4 }
  ],
  Manuel: [
    { label: 'Form with Shahrom', rating: 2 },
    { label: 'Against Shahrom', rating: 5 }
  ],
  Momo: [
    { label: 'Laser hunting', rating: 5 },
    { label: 'Midnight Zoomies', rating: 5 }
  ],
  AlexG: [
    { label: 'Lifting trophy', rating: 2 },
    { label: "Lifting G'mischtes", rating: 5 }
  ],
  Danilo: [
    { label: 'Juji Gatame', rating: 4 },
    { label: 'Hadaka Jime', rating: 5 },
    { label: 'Yoko Shiho Gatame', rating: 2 }
  ],
  Giorgios: [
    { label: 'Ball control', rating: 5 },
    { label: 'Running', rating: 0.5 },
    { label: 'Walking', rating: 5 }
  ],
  Enil: [
    { label: 'Left foot', rating: 5 },
    { label: 'Right foot', rating: 0.5 },
    { label: 'Form when drunk', rating: 5 },
    { label: 'Form when hangover', rating: 2 }
  ],
  Shahrom: [
    { label: 'Why always me?', rating: 5 },
    { label: '85 minutes form', rating: 2 },
    { label: 'Last 5 minutes form', rating: 5 }
  ]
};
const newcomerJokes = ['Striker pocket capacity: deluxe edition', 'Emergency clearance altitude', 'Back-pass drama', 'Tactical pointing accuracy', 'Shin-pad hide-and-seek', 'Halftime snack scouting', 'Invisible armband authority', 'Offside trap escape artistry', 'Studs-to-grass negotiation', 'Crossbar inspection duty', 'Post-match excuse originality', 'Warm-up enthusiasm'];
for (const name of ['Ahmed', 'Wesam', 'Teodor', 'Luka', 'Omar B', 'Alexandros', 'Cedo', 'Ali K', 'Vadim', 'Laurenz', 'Saad']) {
  const labels = [...newcomerJokes];
  customJokeStats[name] = Array.from({ length: 2 }, () => ({
    label: labels.splice(Math.floor(Math.random() * labels.length), 1)[0],
    rating: 1 + Math.floor(Math.random() * 5)
  }));
}
const players = roster.map(([name, position, elo, photo = null, status = null, title = null], index) => ({
  calibrationDuels: ratingState[name]?.calibrationDuels ?? 10,
  name, title, position, primaryPosition: position.split('/')[0], secondaryPosition: position.split('/')[1] || null,
  elo: Number.isFinite(ratingState[name]?.elo) ? ratingState[name].elo : elo, rating: starsFromElo(Number.isFinite(ratingState[name]?.elo) ? ratingState[name].elo : elo), photo,
  status: ratingState[name]?.legendary || starsFromElo(Number.isFinite(ratingState[name]?.elo) ? ratingState[name].elo : elo) === 5 ? 'Legendary' : status, rosterOrder: index,
  // Stable playful scores, chosen randomly once per page load.
  stats: customJokeStats[name] || [0, 1].map(offset => ({ label: jokes[(index * 2 + offset) % jokes.length], rating: 1 + Math.floor(Math.random() * 5) }))
})).sort((a, b) => Number(Boolean(b.photo)) - Number(Boolean(a.photo)));
// Explicit squad membership: remove a name here and in the backend policy to promote them.
const substituteNames = new Set(["Dejan", "Valentin", "Andreeas", "Milan", "Mohamed", "Fabien", "Manuel", "Momo", "Chris", "Marco", "Martin", "David", "Yahya", "Vasilis", "Raul", "Carlo", "Leo", "Obaida", "Ahmad", "Mauro", "3rd GK", "Omar Johny", "Leandro", "Ahmed", "Wesam", "@~\u2744\uFE0F"]);
const grid = document.querySelector('#player-grid');
const photoPlayers = players.filter(player => player.photo && !substituteNames.has(player.name));
for (let i = photoPlayers.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [photoPlayers[i], photoPlayers[j]] = [photoPlayers[j], photoPlayers[i]];
}
for (const player of photoPlayers.slice(0, 2)) {
  const image = document.createElement('img');
  image.src = player.photo;
  image.alt = player.name;
  document.querySelector('#home-player-photos').append(image);
}
const dialog = document.querySelector('#player-dialog');
const detail = document.querySelector('#player-detail');
document.querySelector('#squad-summary').textContent = \`\${players.length - substituteNames.size} main squad \xB7 \${substituteNames.size} substitutes. One team.\`;
const tier = rating => rating >= 3.75 ? 'gold' : rating >= 2.5 ? 'silver' : 'bronze';
const cardStyle = player => player.status === 'Legendary' ? 'legendary' : tier(rawStars(player.elo));
function stars(rating) {
  const span = document.createElement('span');
  span.className = 'stars';
  span.setAttribute('aria-label', \`\${rating} out of 5 stars\`);
  for (let i = 0; i < 5; i++) {
    const star = document.createElement('span');
    star.className = rating >= i + 1 ? 'star full' : rating >= i + 0.5 ? 'star half' : 'star';
    star.textContent = '\u2606';
    star.setAttribute('aria-hidden', 'true');
    span.append(star);
  }
  return span;
}
function cardContent(player, full = false) {
  player = globalThis.localCardProfile?.(player) ?? player;
  const fragment = document.createDocumentFragment();
  const position = document.createElement('span');
  position.className = 'position';
  position.textContent = player.secondaryPosition ? \`\${player.primaryPosition} \xB7 preferred\` : player.primaryPosition;
  if (player.cardPositions) {
    position.textContent = player.cardPositions.join(' \xB7 ') || '\u2014';
  } else if (player.secondaryPosition) {
    const secondary = document.createElement('span');
    secondary.className = 'secondary-position';
    secondary.textContent = \`\${player.secondaryPosition} \xB7 secondary\`;
    position.append(secondary);
  }
  const portrait = document.createElement('div');
  portrait.className = 'portrait';
  if (player.photo) {
    const image = document.createElement('img');
    image.src = player.photo;
    image.alt = player.name;
    image.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:50%';
    portrait.append(image);
  } else {
    portrait.textContent = player.name.replace(/^@/, '').split(/\\s+/).map(word => Array.from(word)[0]).slice(0, 2).join('').toUpperCase();
    portrait.setAttribute('aria-label', 'Photo coming soon');
  }
  const name = document.createElement(full ? 'h2' : 'span');
  name.className = 'player-name';
  name.textContent = player.name;
  if (full) name.id = 'detail-name';
  fragment.append(position, portrait, name);
  if (player.title) {
    const title = document.createElement('span');
    title.className = 'player-title';
    title.textContent = player.title;
    fragment.append(title);
  }
  fragment.append(stars(player.rating));
  if (player.status) {
    const status = document.createElement('span');
    status.className = 'legendary-badge';
    status.textContent = \`\u2726 \${player.status}\`;
    fragment.append(status);
  }
  if (full) {
    const stats = document.createElement('div');
    stats.className = 'fun-stats';
    for (const stat of player.stats) {
      const row = document.createElement('div');
      row.className = 'stat';
      const label = document.createElement('span');
      label.textContent = stat.label;
      row.append(label, stars(stat.rating));
      stats.append(row);
    }
    const note = document.createElement('p');
    note.className = 'small-note';
    note.textContent = 'These stats do not affect the player rating.';
    fragment.append(stats, note);
  }
  return fragment;
}
function openPlayerCard(player) {
    const full = document.createElement('div');
    full.className = \`player-card \${cardStyle(player)}\`;
    const close = document.createElement('button');
    close.className = 'close';
    close.type = 'button';
    close.textContent = '\xD7';
    close.setAttribute('aria-label', 'Close player card');
    close.addEventListener('click', () => dialog.close());
    full.append(close, cardContent(player, true));
    detail.replaceChildren(full);
    document.body.classList.add('modal-open');
    dialog.showModal();
}
function renderPlayerGrid() {
 grid.replaceChildren();
 const substitutesGrid = document.querySelector('#substitutes-grid');
 substitutesGrid.replaceChildren();
for (const player of players) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = \`player-card \${cardStyle(player)}\`;
  button.setAttribute('aria-label', \`View \${globalThis.localCardProfile?.(player).name ?? player.name}, \${globalThis.localCardProfile?.(player).position ?? player.position}, \${player.rating} out of 5 stars\${player.status ? ', ' + player.status : ''}\`);
  button.setAttribute('aria-haspopup', 'dialog');
  button.append(cardContent(player));
  button.addEventListener('click', () => openPlayerCard(player));
  (substituteNames.has(player.name) ? substitutesGrid : grid).append(button);
}
}
const substitutesToggle = document.querySelector('#substitutes-toggle');
substitutesToggle.addEventListener('click', () => {
 const section = document.querySelector('#substitutes-section');
 section.hidden = !section.hidden;
 substitutesToggle.setAttribute('aria-expanded', String(!section.hidden));
 substitutesToggle.textContent = section.hidden ? 'Show substitutes' : 'Hide substitutes';
});
renderPlayerGrid();
dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
});
// Until match results are available, MVP standings use the current ratings.
let rankedPlayers;
const mvpList = document.querySelector('#mvp-list');
const showingPlacementPreview = typeof placementPreview !== 'undefined' && Boolean(placementPreview);
let tournamentEloAdjustments = showingPlacementPreview ? placementPreview.adjustments : {};
let mvpLimit = 10;
const mvpToggle = document.querySelector('#mvp-toggle');
function renderMvp() {
  rankedPlayers = [...players].sort((a, b) => b.elo - a.elo || a.rosterOrder - b.rosterOrder);
  mvpList.replaceChildren();
  document.querySelector('#mvp-title').textContent = \`Grande Amore top \${mvpLimit}\`;
  mvpToggle.textContent = mvpLimit === 10 ? 'Show top 20' : 'Show top 10';
  mvpToggle.setAttribute('aria-expanded', String(mvpLimit === 20));
  rankedPlayers.slice(0, mvpLimit).forEach(player => {
  const row = document.createElement('tr');
  const rank = document.createElement('td');
  rank.textContent = rankedPlayers.findIndex(candidate => candidate.elo === player.elo) + 1;
  const name = document.createElement('td');
  const display = globalThis.localCardProfile?.(player) ?? player;
  name.className = 'mvp-name';
  const identity = document.createElement('div');
  identity.className = 'mvp-identity';
  const portrait = document.createElement('span');
  portrait.className = 'mvp-photo';
  portrait.setAttribute('aria-hidden', 'true');
  if (display.photo) {
    const image = document.createElement('img');
    image.src = display.photo;
    image.alt = '';
    image.loading = 'lazy';
    portrait.append(image);
  } else portrait.textContent = Array.from(display.name.replace(/^@/, ''))[0].toUpperCase();
  const label = document.createElement('span');
  label.textContent = display.name;
  identity.append(portrait, label);
  name.append(identity);
  if (player.status) {
    const badge = document.createElement('span');
    badge.className = 'legendary-badge';
    badge.textContent = \`\u2726 \${player.status}\`;
    label.append(badge);
  }
  const position = document.createElement('td');
  position.textContent = player.position;
  position.setAttribute('aria-label', player.secondaryPosition ? \`Preferred: \${player.primaryPosition}; secondary: \${player.secondaryPosition}\` : player.primaryPosition);
  position.title = position.getAttribute('aria-label');
  const rating = document.createElement('td');
  rating.append(stars(player.rating));
  const elo = document.createElement('td');
  elo.textContent = player.elo;
  if (Object.hasOwn(tournamentEloAdjustments, player.name)) {
    const delta = tournamentEloAdjustments[player.name];
    const change = document.createElement('span');
    change.className = \`elo-adjustment \${delta > 0 ? 'elo-gain' : delta < 0 ? 'elo-loss' : 'elo-neutral'}\`;
    change.textContent = \` (\${delta > 0 ? '+' : ''}\${delta})\`;
    elo.append(change);
  }
  row.append(rank, name, position, rating, elo);
  mvpList.append(row);
  });
  document.dispatchEvent(new Event('ratings-updated'));
}
mvpToggle.addEventListener('click', () => {
  mvpLimit = mvpLimit === 10 ? 20 : 10;
  renderMvp();
});
renderMvp();
function showView() {
  const showPlayers = location.hash === '#players';
  const showStats = location.hash === '#stats';
  const showMatches = location.hash === '#matches';
  const showSeason = location.hash === '#season-2026-2027';
  document.querySelector('#season-view').hidden = !showSeason;
  const showMemories = location.hash === '#memory-lane';
  document.querySelector('#home-view').hidden = showPlayers || showStats || showMatches || showMemories || showSeason;
  document.querySelector('#memory-lane-view').hidden = !showMemories;
  document.querySelector('#matches-view').hidden = !showMatches;
  document.querySelector('#stats-view').hidden = !showStats;
  document.querySelector('#players-view').hidden = !showPlayers;
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === (location.hash || '#home')) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (dialog.open) dialog.close();
  if (showPlayers || showStats || showMatches || showMemories || showSeason || location.hash === '#home' || !location.hash) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showView);
showView();
`, "player-placeholder.svg": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">\n  <circle cx="60" cy="60" r="60" fill="#e6ece8"/>\n  <g fill="none" stroke="#476359" stroke-width="4" stroke-linecap="round">\n    <circle cx="60" cy="45" r="17"/>\n    <path d="M28 94c3-15 16-24 32-24s29 9 32 24"/>\n  </g>\n</svg>\n', "fight.js": "const arenas = ['neon-city', 'sunset-rooftop', 'mountain-temple', 'moonlit-docks'];\nconst duelPlayers = players.filter(player => player.name !== '@~\u2744\uFE0F' && !substituteNames.has(player.name));\nconst arena = document.querySelector('#fight-arena');\nconst options = document.querySelector('#fight-options');\nconst skipFight = document.querySelector('#fight-skip');\nconst selection = document.querySelector('#fight-selection');\nconst fightConfirmDialog = document.querySelector('#fight-confirm-dialog');\nconst fightConfirmText = document.querySelector('#fight-confirm-text');\nlet voteAttempted = false;\n// File previews keep votes local; the published site uses the shared ratings service.\nconst fightApi = location.protocol === 'file:' ? '' : RATINGS_API;\nlet pair = [];\nlet selected = null;\nlet submitted = false;\nlet voteId;\nlet saving = false;\nlet sharedReady = !fightApi;\nlet previousPair = '';\nlet previousArena = -1;\nfunction chooseDuel(pool, previous = '', random = Math.random) {\n  if (pool.length < 2) throw new Error('A duel needs at least two players.');\n  // Choose the mode once, so rejecting an immediate repeat preserves 70/30.\n  const previousPlayers = new Set(previous ? previous.split(':').map(Number) : []);\n  let eligible = pool.map((_, index) => index).filter(index => !previousPlayers.has(index) || (pool[index].calibrationDuels ?? 10) >= 10);\n  // With fewer than two available players, consecutive appearances are unavoidable.\n  if (eligible.length < 2) eligible = pool.map((_, index) => index);\n  const newcomers = eligible.filter(index => (pool[index].calibrationDuels ?? 10) < 10);\n  const featureNewcomer = newcomers.length > 0 && random() < 0.20;\n  const preferSimilar = random() < 0.7;\n  let first, second, key;\n  do {\n    first = featureNewcomer ? newcomers[Math.floor(random() * newcomers.length)] : eligible[Math.floor(random() * eligible.length)];\n    if (preferSimilar) {\n      const candidates = eligible.flatMap(index => index === first ? [] : [{\n        index, weight: 1 / (1 + Math.abs(pool[index].elo - pool[first].elo) / 200) ** 2\n      }]);\n      let draw = random() * candidates.reduce((sum, candidate) => sum + candidate.weight, 0);\n      second = candidates[candidates.length - 1].index;\n      for (const candidate of candidates) {\n        draw -= candidate.weight;\n        if (draw < 0) { second = candidate.index; break; }\n      }\n    } else {\n      const opponents = eligible.filter(index => index !== first);\n      second = opponents[Math.floor(random() * opponents.length)];\n    }\n    key = [first, second].sort((a, b) => a - b).join(':');\n  } while (pool.length > 2 && key === previous);\n  return [first, second];\n}\nfunction nextFight() {\n  voteId = crypto.randomUUID();\n  selected = null;\n  voteAttempted = false;\n  submitted = false;\n  skipFight.disabled = false;\n  selection.textContent = 'Choose your fighter.';\n  const [first, second] = chooseDuel(duelPlayers, previousPair);\n  pair = [duelPlayers[first], duelPlayers[second]];\n  previousPair = [first, second].sort((a, b) => a - b).join(':');\n  const arenaIndex = (previousArena + 1 + Math.floor(Math.random() * 3)) % arenas.length;\n  previousArena = arenaIndex;\n  arena.style.backgroundImage = `url('arenas/${arenas[arenaIndex]}.svg')`;\n  options.replaceChildren();\n  pair.forEach((player, index) => {\n    if (index) {\n      const vs = document.createElement('span');\n      vs.className = 'versus';\n      vs.textContent = 'VS';\n      options.append(vs);\n    }\n    const button = document.createElement('button');\n    button.type = 'button';\n    button.className = 'fighter';\n    button.setAttribute('aria-pressed', 'false');\n    const display = globalThis.localCardProfile?.(player) ?? player;\n    button.setAttribute('aria-label', `Vote for ${display.name}`);\n    button.disabled = !sharedReady;\n    const portrait = document.createElement('div');\n    portrait.className = 'portrait';\n    if (display.photo) {\n      const image = document.createElement('img');\n      image.src = display.photo;\n      image.alt = display.name;\n      portrait.append(image);\n    } else {\n      portrait.textContent = Array.from(display.name.replace(/^@/, ''))[0].toUpperCase();\n    }\n    const name = document.createElement('span');\n    name.className = 'fighter-name';\n    name.textContent = display.name;\n    const reveal = document.createElement('div');\n    reveal.className = 'fighter-reveal';\n    reveal.append(portrait, name);\n    button.append(reveal);\n    button.addEventListener('click', () => submitFight(index));\n    options.append(button);\n  });\n}\nfunction calibrationK(player) {\n  const count = player.calibrationDuels ?? 10;\n  return count < 3 ? 64 : count < 10 ? 32 : 16;\n}\nfunction eloPoints(winner, loser, k = 16) {\n  const expected = 1 / (1 + 10 ** ((loser - winner) / 400));\n  return Math.round(k * (1 - expected));\n}\nlet sharedRevision = -1;\nfunction applyShared(data) {\n if (data.revision < sharedRevision) return;\n sharedRevision = data.revision;\n if (data.tournamentAdjustments) tournamentEloAdjustments = displayPlayerRecords(data.tournamentAdjustments);\n applyRatings(data.ratings);\n}\nfunction applyRatings(updates) {\n updates = displayPlayerRecords(updates);\n ratingState = updates;\n for (const player of players) {\n  if (!updates[player.name]) continue;\n  if (fightApi && player.name.startsWith('pilot-player-') && !duelPlayers.includes(player)) {\n   duelPlayers.push(player);\n  }\n  player.elo = updates[player.name].elo;\n  player.calibrationDuels = updates[player.name].calibrationDuels ?? 10;\n  player.rating = starsFromElo(player.elo);\n  player.status = updates[player.name].legendary ? 'Legendary' : null;\n }\n renderPlayerGrid(); renderMvp();\n}\nlet syncing = false;\nasync function refreshRatings() {\n if (!fightApi || syncing || saving) return;\n syncing = true;\n try {\n  const response = await fetch(fightApi + '/ratings', { cache: 'no-store' });\n  if (!response.ok) throw new Error();\n  const firstLoad = !sharedReady;\n  applyShared(await response.json());\n  sharedReady = true;\n  if (firstLoad && selected === null && !submitted) nextFight();\n\n } catch (_) { if (!sharedReady) selection.textContent = 'Connecting to ratings. Please try again shortly.'; }\n finally { syncing = false; }\n}\nfightConfirmDialog.addEventListener('cancel', event => { if (saving) event.preventDefault(); });\nasync function submitFight(index) {\n if (index !== 0 && index !== 1) return;\n if (submitted || saving || !sharedReady || (voteAttempted && selected !== index)) return;\n selected = index;\n voteAttempted = true;\n const savingStartedAt = performance.now();\n saving = true; skipFight.disabled = true;\n fightConfirmText.textContent = 'Saving your vote\u2026';\n if (!fightConfirmDialog.open) fightConfirmDialog.showModal();\n options.querySelectorAll('button').forEach((button, i) => { button.disabled = true; button.setAttribute('aria-pressed', String(i === index)); });\n selection.textContent = 'Saving your vote\u2026';\n const winner = pair[selected], loser = pair[1 - selected];\n try {\n  if (fightApi) {\n   const response = await fetch(fightApi + '/votes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: voteId, winner: servicePlayerName(winner.name), loser: servicePlayerName(loser.name) }) });\n   if (!response.ok) throw new Error();\n   applyShared(await response.json());\n  } else {\n   const winnerPoints = eloPoints(winner.elo, loser.elo, calibrationK(winner));\n   const loserPoints = eloPoints(winner.elo, loser.elo, calibrationK(loser));\n   const updates = { ...ratingState };\n   for (const [player, delta] of [[winner, winnerPoints], [loser, -loserPoints]]) {\n    const elo = player.elo + delta;\n    updates[player.name] = { elo, legendary: player.status === 'Legendary' || starsFromElo(elo) === 5, calibrationDuels: Math.min(10, (player.calibrationDuels ?? 10) + 1) };\n   }\n   localStorage.setItem('grande-amore-ratings', JSON.stringify(updates));\n   applyRatings(updates);\n  }\n  submitted = true;\n  const remaining = 200 - (performance.now() - savingStartedAt);\n  if (remaining > 0) await new Promise(resolve => setTimeout(resolve, remaining));\n  fightConfirmDialog.close();\n\n } catch (_) {\n  fightConfirmDialog.close();\n  selection.textContent = 'Your vote could not be saved. Retry your choice, or Next to skip.';\n  options.querySelectorAll('button').forEach((button, i) => { button.disabled = i !== selected; });\n } finally {\n  saving = false; skipFight.disabled = false;\n  if (submitted) nextFight();\n }\n}\nskipFight.addEventListener('click', () => {\n  if (saving || submitted) return;\n  nextFight();\n});\nif (!fightApi) {\n  fetch('/pilot-ratings').then(response => {\n    if (!response.ok) return;\n    return response.json().then(data => {\n      if (!localStorage.getItem('grande-amore-ratings')) applyShared(data);\n    });\n  }).catch(() => {});\n}\nrefreshRatings();\nsetInterval(() => { if (!document.hidden) refreshRatings(); }, 30000);\nwindow.addEventListener('hashchange', refreshRatings);\ndocument.addEventListener('visibilitychange', () => { if (!document.hidden) refreshRatings(); });\nif (!fightApi && !(typeof placementPreview !== 'undefined' && placementPreview)) {\n try { applyRatings(JSON.parse(localStorage.getItem('grande-amore-ratings') || '{}')); } catch (_) {}\n}\nnextFight();\n", "config.js": "const RATINGS_API = '';\n", "placement-preview.js": `// Local preview from an online backup. Existing scores already include 11 October.
const placementPreview = typeof location !== 'undefined' && location.protocol === 'file:' ? {
  "date": "2026-10-18",
  "revision": 1517,
  "ratings": {
    "AlexG": {
      "elo": 1095,
      "legendary": false
    },
    "Andre": {
      "elo": 1267,
      "legendary": false
    },
    "Darius": {
      "elo": 1011,
      "legendary": false
    },
    "fabian": {
      "elo": 1250,
      "legendary": false
    },
    "Enil": {
      "elo": 1430,
      "legendary": true
    },
    "gabi": {
      "elo": 1094,
      "legendary": false
    },
    "Daniel": {
      "elo": 1365,
      "legendary": true
    },
    "Levi": {
      "elo": 1051,
      "legendary": false
    },
    "Samu": {
      "elo": 1177,
      "legendary": false
    },
    "Dejan": {
      "elo": 746,
      "legendary": false
    },
    "Jack": {
      "elo": 1042,
      "legendary": false
    },
    "Ali": {
      "elo": 1123,
      "legendary": false
    },
    "Omar": {
      "elo": 797,
      "legendary": false
    },
    "Baraa": {
      "elo": 890,
      "legendary": false
    },
    "Takunda": {
      "elo": 956,
      "legendary": false
    },
    "Danilo": {
      "elo": 1171,
      "legendary": false
    },
    "Andreeas": {
      "elo": 967,
      "legendary": false
    },
    "davideb": {
      "elo": 1144,
      "legendary": false
    },
    "Nikita": {
      "elo": 1233,
      "legendary": false
    },
    "Iacob": {
      "elo": 989,
      "legendary": false
    },
    "Damien": {
      "elo": 971,
      "legendary": false
    },
    "Valentin": {
      "elo": 860,
      "legendary": false
    },
    "Milan": {
      "elo": 807,
      "legendary": false
    },
    "Mohamed": {
      "elo": 979,
      "legendary": false
    },
    "Paolo": {
      "elo": 741,
      "legendary": false
    },
    "Fabien": {
      "elo": 879,
      "legendary": false
    },
    "Lucas": {
      "elo": 1303,
      "legendary": false
    },
    "@~\u2744\uFE0F": {
      "elo": 798,
      "legendary": false
    },
    "Shahrom": {
      "elo": 1021,
      "legendary": true
    },
    "Loay": {
      "elo": 1193,
      "legendary": false
    },
    "Hay": {
      "elo": 1107,
      "legendary": false
    },
    "Giorgios": {
      "elo": 1178,
      "legendary": true
    },
    "Manuel": {
      "elo": 995,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Momo": {
      "elo": 871,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Alexandre": {
      "elo": 1108,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Mostafa": {
      "elo": 1110,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Johny": {
      "elo": 887,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Ronaldo": {
      "elo": 912,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Leandro": {
      "elo": 896,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Chris": {
      "elo": 947,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Marco": {
      "elo": 1018,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Martin": {
      "elo": 949,
      "legendary": false,
      "calibrationDuels": 10
    },
    "David": {
      "elo": 974,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Yahya": {
      "elo": 983,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Vasilis": {
      "elo": 915,
      "legendary": false,
      "calibrationDuels": 10
    },
    "Raul": {
      "elo": 1100,
      "legendary": false,
      "calibrationDuels": 10
    }
  },
  "adjustments": {
    "Vasilis": -30,
    "fabian": -30,
    "Iacob": -30,
    "Giorgios": -30,
    "Alexandre": -30,
    "Mostafa": -30,
    "Andreeas": -30,
    "Ronaldo": 20,
    "Manuel": 20,
    "Levi": 20,
    "Jack": 20,
    "Nikita": 20,
    "Yahya": 20,
    "gabi": 20,
    "Shahrom": -30,
    "Raul": -30,
    "Momo": -30,
    "Ali": -30,
    "Paolo": -30,
    "davideb": -30,
    "Lucas": -30,
    "Hay": 40,
    "Loay": 40,
    "David": 40,
    "Martin": 40,
    "Marco": 40,
    "Johny": 40,
    "Chris": 40
  }
} : null;
if (placementPreview) {
 for (const [name, delta] of Object.entries(placementPreview.adjustments)) {
  const rating = placementPreview.ratings[name];
  rating.elo += delta;
  rating.legendary ||= rating.elo >= 1350;
 }
}
`, "goals.js": "// Goals scored in the 11 October 2026 tournament. Names match the player roster.\nconst tournamentGoals = [\n ['Enil', 6], ['Daniel', 3],\n ['Andreeas', 2], ['Loay', 2], ['Mohamed', 2], ['Iacob', 2],\n ['gabi', 2], ['Nikita', 2], ['Ali', 2], ['Takunda', 2],\n ['Jack', 1], ['davideb', 1], ['fabian', 1]\n];\nconst tournamentAssists = [\n ['Enil', 2], ['Nikita', 2], ['gabi', 2], ['Ali', 1], ['Daniel', 1],\n ['fabian', 3], ['Andreeas', 4], ['Loay', 5]\n];\n// Contributions from 18 October 2026.\nconst currentTournamentGoals = [\n    ['Shahrom', 1], ['Nikita', 1], ['davideb', 1], ['Ali', 1],\n    ['fabian', 1], ['Jack', 1], ['Chris', 1],\n    ['Iacob', 3], ['Raul', 3], ['Andreeas', 3], ['David', 3],\n    ['Ronaldo', 4], ['Loay', 4], ['gabi', 4], ['Mostafa', 2], ['Yahya', 5]\n  ];\nconst currentTournamentAssists = [\n    ['Mostafa', 1], ['Iacob', 1], ['davideb', 1], ['Chris', 1],\n    ['Raul', 1], ['Andreeas', 1],\n    ['Ronaldo', 2], ['Levi', 2], ['gabi', 2], ['Jack', 2], ['Shahrom', 2],\n    ['Loay', 3], ['Nikita', 3], ['Yahya', 3]\n  ];\n// Confirmed contributions from 25 October 2026.\nconst october25Goals = [\n ['Levi', 2], ['Samu', 2], ['Omar', 2], ['Baraa', 2],\n ['Alexandre', 1], ['gabi', 1], ['Ali', 1],\n ['Enil', 5], ['Loay', 5], ['Ronaldo', 4]\n];\nconst october25Assists = [\n ['Carlo', 1], ['davideb', 1], ['Alexandre', 1],\n ['Samu', 2], ['Loay', 2], ['Levi', 3], ['gabi', 3], ['Enil', 4]\n];\n// Supplied scorers for 1 November: 12 of 17 goals attributed so far.\nconst november1Goals = [['Baraa', 1], ['Luka', 1], ['Andreeas', 3], ['fabian', 3], ['Nikita', 4]];\nconst november1Assists = [['Andreeas', 1], ['Takunda', 1], ['Baraa', 3], ['Nikita', 3]];\nfunction combinedContributions(...fixtures) {\n const totals = new Map();\n for (const entries of fixtures) for (const [name, count] of entries) totals.set(name, (totals.get(name) || 0) + count);\n return [...totals];\n}\nconst contributionLimits = { goals: 10, assists: 10 };\nfunction renderContributions(selector, contributions, unit, limit = 10) {\n const list = document.querySelector(selector);\n list.replaceChildren();\n for (const [name, count] of [...contributions].sort((a, b) => b[1] - a[1]).slice(0, limit)) {\n  const player = players.find(player => player.name === name);\n  const row = document.createElement('div');\n  row.className = `goal-row player-card ${cardStyle(player)}`;\n  const portrait = document.createElement('span'); portrait.className = 'goal-photo';\n  if (player.photo) {\n   const image = document.createElement('img'); image.src = player.photo; image.alt = ''; image.loading = 'lazy'; portrait.append(image);\n  } else portrait.textContent = name.slice(0, 1).toUpperCase();\n  const label = document.createElement('span'); label.className = 'goal-name'; label.textContent = name;\n  const score = document.createElement('span'); score.className = 'goal-count'; score.textContent = `${count} ${unit}${count === 1 ? '' : 's'}`;\n  row.append(portrait, label, score); list.append(row);\n }\n}\nfunction renderGoals() {\n renderContributions('#goals-list', combinedContributions(tournamentGoals, currentTournamentGoals, october25Goals, november1Goals), 'goal', contributionLimits.goals);\n renderContributions('#assists-list', combinedContributions(tournamentAssists, currentTournamentAssists, october25Assists, november1Assists), 'assist', contributionLimits.assists);\n}\nfor (const key of ['goals', 'assists']) {\n const toggle = document.querySelector(`#${key}-toggle`);\n toggle.addEventListener('click', () => {\n  contributionLimits[key] = contributionLimits[key] === 10 ? 20 : 10;\n  toggle.textContent = contributionLimits[key] === 10 ? 'Show top 20' : 'Show top 10';\n  toggle.setAttribute('aria-expanded', String(contributionLimits[key] === 20));\n  renderGoals();\n });\n}\nrenderGoals();\ndocument.addEventListener('ratings-updated', renderGoals);\n", "matches.js": `// Approved Sunday lineups stay fixed; displayed stars and Elo follow live ratings.
const sundayMatch = {
  "date": "2026-10-11",
  "unavailable": [
    "Shahrom",
    "Damien",
    "@~\u2744\uFE0F"
  ],
  "rankingRevision": 349,
  "teams": [
    [
      "Hay",
      "Omar",
      "Daniel",
      "Paolo",
      "Jack",
      "Takunda",
      "AlexG"
    ],
    [
      "Samu",
      "Iacob",
      "Levi",
      "Nikita",
      "Dejan",
      "davideb",
      "Andre"
    ],
    [
      "Ali",
      "Loay",
      "Andreeas",
      "Danilo",
      "Darius",
      "Enil",
      "Milan"
    ],
    [
      "Lucas",
      "gabi",
      "fabian",
      "Mohamed",
      "Baraa",
      "Valentin",
      "Fabien"
    ]
  ]
};
// Completed tournaments remain the source for season points and historical lineups.
const october18Match = {
  "date": "2026-10-18",
  "rankingRevision": 1302,
  "teams": [
    [
      "Vasilis",
      "fabian",
      "Iacob",
      "Giorgios",
      "Alexandre",
      "Mostafa",
      "Andreeas"
    ],
    [
      "Ronaldo",
      "Manuel",
      "Levi",
      "Jack",
      "Nikita",
      "Yahya",
      "gabi"
    ],
    [
      "Shahrom",
      "Raul",
      "Momo",
      "Ali",
      "Paolo",
      "davideb",
      "Lucas"
    ],
    [
      "Hay",
      "Loay",
      "David",
      "Martin",
      "Marco",
      "Johny",
      "Chris"
    ]
  ],
  "captains": [
    "Giorgios",
    "Jack",
    "Shahrom",
    "Loay"
  ]
};
// Final points for 18 October; equal points share the same placing.
const october18Standings = [
  { team: 4, points: 7, champions: true },
  { team: 2, points: 4 },
  { team: 1, points: 3 },
  { team: 3, points: 3 }
];
const october25Match = {
  "date": "2026-10-25",
  "rankingRevision": 1608,
  "teams": [
    [
      "Ahmad",
      "Inca",
      "Levi",
      "Samu",
      "Baraa",
      "Ali",
      "3rd GK"
    ],
    [
      "Hay",
      "Carlo",
      "Omar Johny",
      "Steve Alex",
      "Johny",
      "Leo",
      "Andre"
    ],
    [
      "Ronaldo",
      "davideb",
      "Enil",
      "Paolo",
      "Darius",
      "Mauro",
      "AlexG"
    ],
    [
      "Obaida",
      "Omar",
      "gabi",
      "Alexandre",
      "Takunda",
      "Danilo",
      "Loay"
    ]
  ],
  "captains": [
    "Inca",
    "Andre",
    "AlexG",
    "Loay"
  ]
};
// Final results for 25 October 2026; team numbers and players stay fixed.
const october25Standings = [
  { team: 1, points: 7, champions: true },
  { team: 4, points: 6 },
  { team: 3, points: 4 },
  { team: 2, points: 0 }
];
const currentMatch = {
  "date": "2026-11-01",
  "rankingRevision": 1678,
  "roles": [
    "ST",
    "ST",
    "CM",
    "CM",
    "CB",
    "CB",
    "CB",
    "GK"
  ],
  "showRatings": false,
  "teams": [
    [
      "Ali",
      "Teodor",
      "fabian",
      "Omar B",
      "Baraa",
      "Paolo",
      "Ahmed",
      "Wesam"
    ],
    [
      "Steve Alex",
      "Hay",
      "davideb",
      "Andreeas",
      "Takunda",
      "Nikita",
      "Johny",
      "Luka"
    ]
  ],
  "captains": []
};
// Final result, 1 November: Team 2 won 11\u20136.
const currentMatchStandings = [
  { team: 1, points: 0, goalsFor: 6 },
  { team: 2, points: 3, goalsFor: 11, champions: true }
];
const matchRoles = ['ST', 'CM', 'CM', 'CB', 'CB', 'CB', 'GK'];
// Results affect display order only; the approved team numbers and lineups stay fixed.
const matchStandings = [
  { team: 3, points: 7, champions: true },
  { team: 4, points: 4 },
  { team: 1, points: 3 },
  { team: 2, points: 3 }
];

function positionCost(player, role) {
  const positions = player.position.split('/');
  if (positions[0] === role) return 0;
  if (positions[1] === role) return 1;
  // Keep every specialist goalkeeper in goal, on a separate team.
  if (positions.includes('GK')) return Infinity;
  if (positions.includes('CM')) return role === 'GK' ? (positions.includes('ST') ? 4 : 3) : 2;
  return role === 'GK' ? 6 : 4;
}

function recommendTeams(available) {
  if (available.length !== 28) throw new Error('Sunday requires 28 available players.');
  const slots = Array.from({ length: 4 }, (_, team) => matchRoles.map(role => ({ team, role }))).flat();
  const priority = { GK: 0, ST: 1, CB: 2, CM: 3 };
  const fillingOrder = slots.map((slot, index) => index).sort((a, b) => priority[slots[a].role] - priority[slots[b].role] || (a % 7) - (b % 7) || a - b);
  const compositionFits = assignment => [0, 1, 2, 3].every(team => {
    const members = assignment.slice(team * 7, team * 7 + 7);
    return members.filter(player => player.position.split('/').includes('CB')).length >= 2
      && members.filter(player => player.position.split('/')[0] === 'ST').length <= 1;
  });
  const strength = assignment => {
    const totals = [0, 0, 0, 0];
    assignment.forEach((player, index) => { totals[slots[index].team] += player.elo; });
    const mean = totals.reduce((sum, total) => sum + total, 0) / 4;
    return totals.reduce((sum, total) => sum + (total - mean) ** 2, 0);
  };
  let best;
  for (let attempt = 1; attempt <= 16; attempt++) {
    let seed = attempt * 11026;
    const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const pool = [...available].sort((a, b) => a.rosterOrder - b.rosterOrder);
    const assignment = Array(28);
    for (const index of fillingOrder) {
      const candidates = pool.map(player => ({ player, cost: positionCost(player, slots[index].role), tie: random() }))
        .sort((a, b) => a.cost - b.cost || a.tie - b.tie);
      assignment[index] = candidates[0].player;
      pool.splice(pool.indexOf(assignment[index]), 1);
    }
    let cost = assignment.reduce((sum, player, index) => sum + positionCost(player, slots[index].role), 0);
    let balance = strength(assignment);
    // Improve position fit first, then minimize the spread of team Elo totals.
    for (let pass = 0; pass < 40; pass++) {
      let move = null;
      let nextCost = cost, nextBalance = balance;
      for (let a = 0; a < 28; a++) for (let b = a + 1; b < 28; b++) {
        const swappedCost = cost - positionCost(assignment[a], slots[a].role) - positionCost(assignment[b], slots[b].role)
          + positionCost(assignment[a], slots[b].role) + positionCost(assignment[b], slots[a].role);
        if (!Number.isFinite(swappedCost) || swappedCost > nextCost) continue;
        [assignment[a], assignment[b]] = [assignment[b], assignment[a]];
        const swappedBalance = compositionFits(assignment) ? strength(assignment) : Infinity;
        [assignment[a], assignment[b]] = [assignment[b], assignment[a]];
        if (!Number.isFinite(swappedBalance)) continue;
        if (swappedCost < nextCost || (swappedCost === nextCost && swappedBalance < nextBalance - 0.001)) {
          move = [a, b]; nextCost = swappedCost; nextBalance = swappedBalance;
        }
      }
      if (!move) break;
      const [a, b] = move;
      [assignment[a], assignment[b]] = [assignment[b], assignment[a]];
      cost = nextCost; balance = nextBalance;
    }
    if (!best || cost < best.cost || (cost === best.cost && balance < best.balance)) best = { assignment, cost, balance };
  }
  return Array.from({ length: 4 }, (_, team) => slots.flatMap((slot, index) => slot.team === team ? [{ player: best.assignment[index], role: slot.role }] : []));
}

function matchPlayer({ player, role }) {
  const item = document.createElement('div');
  item.className = 'pitch-player';
  const portrait = document.createElement('button');
  portrait.type = 'button';
  portrait.setAttribute('aria-haspopup', 'dialog');
  portrait.setAttribute('aria-label', \`View \${player.name} player card\`);
  portrait.addEventListener('click', () => openPlayerCard(player));
  portrait.className = \`match-portrait \${cardStyle(player)}\`;
  if (player.photo) {
    const image = document.createElement('img');
    image.src = player.photo; image.alt = player.name; image.loading = 'lazy';
    portrait.append(image);
  } else {
    portrait.textContent = Array.from(player.name.replace(/^@/, ''))[0].toUpperCase();
    portrait.title = 'Photo coming soon';
  }
  const name = document.createElement('span');
  name.className = 'match-player-name'; name.textContent = player.name;
  const position = document.createElement('span');
  position.className = 'match-position';
  const covering = !player.position.split('/').includes(role);
  position.textContent = covering ? \`\${role} \xB7 covering (\${player.position})\` : role;
  const photo = document.createElement('div'); photo.className = 'match-photo';
  photo.append(portrait);
  if (currentMatch.captains.includes(player.name)) {
    const captain = document.createElement('span'); captain.className = 'match-captain';
    captain.textContent = 'C'; captain.setAttribute('aria-label', 'Captain'); photo.append(captain);
  }
  item.append(photo, name);
  if (currentMatch.showRatings !== false) item.append(stars(player.rating));
  item.append(position);
  return item;
}

let matchFingerprint = '';
function renderMatches() {
  const byName = new Map(players.map(player => [player.name, player]));
  const teams = currentMatch.teams.map(names => names.map((name, index) => {
    const player = byName.get(name);
    if (!player) throw new Error(\`Missing tournament player: \${name}\`);
    return { player, role: currentMatch.roles[index] };
  }));
  const available = teams.flat().map(entry => entry.player);
  const fingerprint = JSON.stringify(available.map(player => [player.name, player.elo, player.rating, player.photo, player.status]));
  if (fingerprint === matchFingerprint) return;
  matchFingerprint = fingerprint;
  const grid = document.querySelector('#match-teams');
  grid.replaceChildren();
  currentMatchStandings.forEach(standing => {
    const index = standing.team - 1;
    const team = teams[index];
    const averageStars = team.reduce((sum, entry) => sum + entry.player.rating, 0) / team.length;
    const averageElo = team.reduce((sum, entry) => sum + entry.player.elo, 0) / team.length;
    const card = document.createElement('article');
    card.className = \`match-team match-team-\${index + 1}\`;
    if (standing.champions) {
      card.className += ' match-team-champions';
      const banner = document.createElement('div'); banner.className = 'match-champions';
      banner.textContent = 'Champions'; card.append(banner);
    }
    const heading = document.createElement('div'); heading.className = 'match-team-heading';
    const name = document.createElement('h2'); name.id = \`match-team-\${index + 1}\`; name.textContent = \`Team \${index + 1}\`;
    const average = document.createElement('div'); average.className = 'match-average';
    const value = document.createElement('strong'); value.textContent = \`\${averageStars.toFixed(2)} / 5\`;
    const label = document.createElement('span'); label.textContent = \`Average stars \xB7 \${averageElo.toFixed(1)} Elo\`;
    average.append(stars(Math.round(averageStars * 2) / 2), value, label);
    heading.append(name);
    if (standing.points !== null) {
      const points = document.createElement('strong'); points.className = 'match-points';
      points.textContent = \`\${standing.points} pts\`; heading.append(points);
    }
    if (currentMatch.showRatings !== false) heading.append(average);
    const pitch = document.createElement('div'); pitch.className = 'match-pitch';
    pitch.setAttribute('aria-labelledby', name.id);
    const center = document.createElement('div'); center.className = 'pitch-center'; center.setAttribute('aria-hidden', 'true');
    pitch.append(center);
    for (const role of ['ST', 'CM', 'CB', 'GK']) {
      const row = document.createElement('div'); row.className = \`pitch-row pitch-row-\${role.toLowerCase()}\`;
      team.filter(entry => entry.role === role).forEach(entry => row.append(matchPlayer(entry)));
      pitch.append(row);
    }
    card.append(heading, pitch); grid.append(card);
  });
}
document.addEventListener('ratings-updated', renderMatches);
renderMatches();
`, "season.js": "// Season entries reuse the approved lineups, team points and Stats contributions.\nconst seasonFixtures = [{\n  date: sundayMatch.date,\n  teams: sundayMatch.teams,\n  standings: matchStandings,\n  goals: tournamentGoals,\n  assists: tournamentAssists,\n  matchesPlayed: 3\n}, {\n  date: october18Match.date,\n  teams: october18Match.teams,\n  standings: october18Standings,\n  goals: currentTournamentGoals,\n  assists: currentTournamentAssists,\n  matchesPlayed: 3\n}, {\n  date: october25Match.date,\n  teams: october25Match.teams,\n  standings: october25Standings,\n  goals: october25Goals,\n  assists: october25Assists,\n  matchesPlayed: 3\n}, {\n  date: currentMatch.date,\n  teams: currentMatch.teams,\n  standings: currentMatchStandings,\n  goals: november1Goals,\n  assists: november1Assists,\n  matchesPlayed: 1\n}];\n\nfunction buildSeasonStandings(fixtures, rosterPlayers) {\n  const totals = new Map();\n  const byName = new Map(rosterPlayers.map(player => [player.name, player]));\n  for (const fixture of fixtures) {\n    const goals = new Map(fixture.goals);\n    const assists = new Map(fixture.assists);\n    for (const standing of fixture.standings) {\n      for (const name of fixture.teams[standing.team - 1]) {\n        const player = byName.get(name);\n        if (!player) throw new Error(`Missing season player: ${name}`);\n        if (!totals.has(name)) totals.set(name, { player, points: 0, goals: 0, assists: 0, mp: 0 });\n        const total = totals.get(name);\n        total.points += standing.points;\n        total.goals += goals.get(name) || 0;\n        total.assists += assists.get(name) || 0;\n        total.mp += fixture.matchesPlayed;\n      }\n    }\n  }\n  return [...totals.values()].sort((a, b) => b.points - a.points || b.goals - a.goals || b.assists - a.assists || a.player.rosterOrder - b.player.rosterOrder);\n}\n\nfunction renderSeason() {\n  const standings = buildSeasonStandings(seasonFixtures, players);\n  const list = document.querySelector('#season-list');\n  list.replaceChildren();\n  let previous;\n  let rank = 0;\n  standings.forEach((entry, index) => {\n    if (!previous || entry.points !== previous.points || entry.goals !== previous.goals || entry.assists !== previous.assists) rank = index + 1;\n    previous = entry;\n    const row = document.createElement('tr');\n    const rankCell = document.createElement('td'); rankCell.textContent = rank;\n    const nameCell = document.createElement('td');\n    const identity = document.createElement('button'); identity.type = 'button'; identity.className = 'season-player';\n    identity.setAttribute('aria-label', `Open ${entry.player.name}'s player card`);\n    identity.addEventListener('click', () => openPlayerCard(entry.player));\n    const portrait = document.createElement('span'); portrait.className = 'mvp-photo'; portrait.setAttribute('aria-hidden', 'true');\n    if (entry.player.photo) {\n      const image = document.createElement('img'); image.src = entry.player.photo; image.alt = ''; image.loading = 'lazy'; portrait.append(image);\n    } else portrait.textContent = Array.from(entry.player.name.replace(/^@/, ''))[0].toUpperCase();\n    const label = document.createElement('span'); label.textContent = entry.player.name;\n    identity.append(portrait, label); nameCell.append(identity);\n    row.append(rankCell, nameCell);\n    for (const value of [entry.points, entry.goals, entry.assists, entry.mp]) {\n      const cell = document.createElement('td'); cell.textContent = value; row.append(cell);\n    }\n    list.append(row);\n  });\n}\nrenderSeason();\n", "memories.js": `const memories = [
  {
    "src": "memory/00006834-PHOTO-2025-08-24-20-01-17.jpg",
    "date": "2025-08-24"
  },
  {
    "src": "memory/00006848-PHOTO-2025-08-24-20-02-48.jpg",
    "date": "2025-08-24"
  },
  {
    "src": "memory/00008056-PHOTO-2025-11-09-19-39-56.jpg",
    "date": "2025-11-09"
  },
  {
    "src": "memory/00008195-PHOTO-2025-11-15-22-43-20.jpg",
    "date": "2025-11-15"
  },
  {
    "src": "memory/00009593-PHOTO-2026-03-01-19-25-32.jpg",
    "date": "2026-03-01"
  },
  {
    "src": "memory/00010076-PHOTO-2026-03-15-19-30-19.jpg",
    "date": "2026-03-15"
  },
  {
    "src": "memory/00012049-PHOTO-2026-07-19-19-41-58.jpg",
    "date": "2026-07-19"
  }
];
const memoryLightbox = document.querySelector('#memory-lightbox');
const memoryLarge = document.querySelector('#memory-large');
const memoryOpen = document.querySelector('#memory-open');
const memoryImage = document.querySelector('#memory-image');
const memoryDate = document.querySelector('#memory-date');
const memoryCount = document.querySelector('#memory-count');
const pauseButton = document.querySelector('#memory-pause');
let order = [...memories];
for (let i = order.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [order[i], order[j]] = [order[j], order[i]];
}
let memoryIndex = 0;
let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function renderMemory() {
  const memory = order[memoryIndex];
  memoryImage.src = memory.src;
  memoryImage.alt = \`Grande Amore memory \${memoryIndex + 1} of \${order.length}\`;
  memoryDate.dateTime = memory.date || '';
  memoryDate.textContent = memory.date
    ? new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(memory.date + 'T12:00:00Z'))
    : 'Date unavailable';
  memoryCount.textContent = \`\${memoryIndex + 1} / \${order.length}\`;
}
function moveMemory(step) {
  memoryIndex = (memoryIndex + step + order.length) % order.length;
  renderMemory();
}
function renderPause() {
  pauseButton.textContent = paused ? 'Play slideshow' : 'Pause slideshow';
  pauseButton.setAttribute('aria-pressed', String(paused));
}
let memoryTimer;
function restartTimer() {
  clearInterval(memoryTimer);
  memoryTimer = setInterval(() => {
    if (!paused && !memoryLightbox.open && !document.hidden && location.hash === '#memory-lane') moveMemory(1);
  }, 6000);
}
document.querySelector('#memory-prev').addEventListener('click', () => { moveMemory(-1); restartTimer(); });
document.querySelector('#memory-next').addEventListener('click', () => { moveMemory(1); restartTimer(); });
pauseButton.addEventListener('click', () => { paused = !paused; renderPause(); restartTimer(); });
window.addEventListener('hashchange', restartTimer);
renderMemory();
renderPause();
restartTimer();

memoryOpen.addEventListener('click', () => {
  memoryLarge.src = memoryImage.src;
  memoryLarge.alt = memoryImage.alt;
  document.querySelector('#memory-large-date').textContent = memoryDate.textContent;
  document.body.classList.add('modal-open');
  memoryLightbox.showModal();
});
document.querySelector('#memory-close').addEventListener('click', () => memoryLightbox.close());
memoryLightbox.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  restartTimer();
});
memoryLightbox.addEventListener('click', event => {
  if (event.target !== memoryLightbox) return;
  const bounds = memoryLightbox.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) memoryLightbox.close();
});
window.addEventListener('hashchange', () => { if (memoryLightbox.open) memoryLightbox.close(); });
`, "weekly-mvp.css": ".weekly-mvp-stage { position:relative; height:clamp(350px,48vw,540px); margin-bottom:28px; overflow:hidden; border:2px solid #c79d51; border-radius:16px; background:#091a25; color:#f8ead0 }\n.weekly-mvp-stage [hidden] { display:none!important }\n.weekly-mvp-banner,.weekly-mvp-ballot { position:absolute; inset:0; width:100%; height:100%; box-sizing:border-box }\n.weekly-mvp-banner { border:0; padding:0; background:#091a25; color:inherit; cursor:pointer }\n.weekly-mvp-banner img { width:100%; height:100%; object-fit:contain; opacity:1 }\n.weekly-mvp-caption { position:absolute; inset:auto 0 0; padding:28px 12px 15px; display:grid; gap:5px; background:linear-gradient(transparent,#091a25 48%); font-size:clamp(15px,2vw,21px) }\n.weekly-mvp-stage.is-open { height:auto }\n.weekly-mvp-ballot { position:relative; height:auto; display:flex; flex-direction:column; padding:12px; gap:8px }\n.weekly-mvp-header { display:flex; justify-content:space-between; align-items:center; gap:8px }\n.weekly-mvp-header h2,.weekly-mvp-stage p { margin:0 }\n.weekly-mvp-grid { min-height:0; display:grid; align-content:start; grid-template-columns:repeat(var(--mvp-team-columns,4),minmax(0,1fr)); gap:10px }\n.weekly-mvp-team h3 { font-size:.86rem; margin:0 0 4px; border-bottom:2px solid #c79d51 }\n.weekly-mvp-candidate { display:flex; width:100%; align-items:center; text-align:left; overflow-wrap:anywhere; gap:8px; padding:2px 4px; margin:2px 0; border:1px solid transparent; border-radius:6px; background:#ffffff0c; color:inherit; font-size:.9rem; cursor:pointer }\n.weekly-mvp-candidate:hover,.weekly-mvp-candidate[aria-pressed=true] { border-color:#f3cd81 }\n.weekly-mvp-candidate .ballot-avatar { width:48px; height:48px }\n.weekly-mvp-results p + p { display:flex; align-items:center; gap:12px; padding:8px 0; border-bottom:1px solid #ffffff30 }\n.weekly-mvp-results .ballot-avatar { width:56px; height:56px }\n.weekly-mvp-stage button:focus-visible { outline:2px solid #f3cd81; outline-offset:-2px }\n.weekly-mvp-footer { display:flex; align-items:center; flex-wrap:wrap; gap:6px }\n.weekly-mvp-ballot .button { padding:5px 9px }\n#weekly-mvp-confirm { box-sizing:border-box; padding:24px; background:#091a25; color:#fff7e8; border:1px solid #f3cd81; border-radius:14px }\n#weekly-mvp-confirm::backdrop { background:#050c14b8; backdrop-filter:blur(3px) }\n#weekly-mvp-question { margin:0; color:inherit; font-size:clamp(1.2rem,4vw,1.55rem); line-height:1.3 }\n#weekly-mvp-confirm form { display:flex; gap:12px; margin-top:20px }\n#weekly-mvp-confirm .button { flex:1; min-height:44px; margin:0; padding:8px 16px; border:1px solid #aabdc9; font:inherit; font-weight:700; cursor:pointer }\n#weekly-mvp-confirm [value=yes] { background:#f3cd81; color:#091a25; border-color:#f3cd81 }\n#weekly-mvp-confirm [value=no] { background:#203747; color:#fff7e8 }\n#weekly-mvp-confirm .button:focus-visible { outline:2px solid #fff7e8; outline-offset:3px }\n@media(max-width:650px) { .weekly-mvp-grid { grid-template-columns:repeat(2,minmax(0,1fr)) } }\n", "weekly-mvp.js": "(async () => {\n  const mount = document.querySelector('#weekly-mvp');\n  const account = window.grandeAmoreAccount;\n  if (!mount || !account) return;\n\n  let config;\n  try {\n    config = await account.api('mvp-config');\n    if (!config.showOnHome) return;\n    const response = await fetch('templates/weekly-mvp.html');\n    if (!response.ok) return;\n    mount.innerHTML = await response.text();\n  } catch {\n    return;\n  }\n  const stage = mount.querySelector('.weekly-mvp-stage');\n  if (!stage) return;\n  const { poll, date, type, teams } = config;\n  stage.style.setProperty('--mvp-team-columns', Math.min(teams.length, 4));\n  const intentKey = `ga-mvp-intent:${poll}`;\n  const label = new Intl.DateTimeFormat('en-GB', {\n    day: 'numeric', month: 'long', timeZone: 'Europe/Vienna'\n  }).format(new Date(date)) + ` \xB7 ${type} MVP`;\n  for (const node of stage.querySelectorAll('[data-mvp-label]')) node.textContent = label;\n  stage.setAttribute('aria-label', label);\n\n  const banner = stage.querySelector('.weekly-mvp-banner');\n  const bannerStatus = stage.querySelector('#weekly-mvp-banner-status');\n  const bannerAction = stage.querySelector('#weekly-mvp-banner-action');\n  const ballot = stage.querySelector('#weekly-mvp-ballot');\n  const heading = ballot.querySelector('h2');\n  const back = stage.querySelector('#weekly-mvp-back');\n  const grid = stage.querySelector('.weekly-mvp-grid');\n  const results = stage.querySelector('.weekly-mvp-results');\n  const toggle = stage.querySelector('#weekly-mvp-view-results');\n  const status = stage.querySelector('#weekly-mvp-status');\n  const confirm = stage.querySelector('#weekly-mvp-confirm');\n  const question = stage.querySelector('#weekly-mvp-question');\n  const candidates = [];\n  let selected, vote, totals = {};\n  let ready = false, closed = false, busy = false, viewingResults = false, error = '';\n  let requestVersion = 0;\n\n  function avatar(name) {\n    const node = document.createElement('span');\n    node.className = 'ballot-avatar';\n    node.setAttribute('aria-hidden', 'true');\n    const initial = (Array.from(name.replace(/^@/, ''))[0] || '?').toUpperCase();\n    const photo = players.find(player => player.name === name)?.photo;\n    node.textContent = initial;\n    if (photo) {\n      const image = document.createElement('img');\n      image.src = photo;\n      image.alt = '';\n      image.loading = 'lazy';\n      image.addEventListener('error', () => { node.textContent = initial; }, { once: true });\n      node.replaceChildren(image);\n    }\n    return node;\n  }\n\n  function showResults() {\n    const entries = Object.entries(totals);\n    const total = entries.reduce((sum, [, count]) => sum + count, 0);\n    const summary = document.createElement('p');\n    summary.textContent = total + (total === 1 ? ' vote cast' : ' votes cast');\n    results.replaceChildren(summary);\n    for (const [name, count] of entries.sort((a, b) => b[1] - a[1])) {\n      const row = document.createElement('p');\n      const displayName = displayPlayerName(name);\n      const share = total ? (count / total * 100).toFixed(1) : 0;\n      row.append(avatar(displayName),\n        `${displayName} \u2014 ${count} ${count === 1 ? 'vote' : 'votes'} \xB7 ${share}%`);\n      results.append(row);\n    }\n  }\n\n  function update() {\n    const signedIn = Boolean(account.currentUser());\n    for (const button of candidates) {\n      button.disabled = !signedIn || !ready || closed || busy || Boolean(vote);\n      button.setAttribute('aria-pressed', String(button.dataset.name === (vote || selected)));\n    }\n    const showingResults = closed || Boolean(vote) || viewingResults;\n    grid.hidden = showingResults;\n    results.hidden = !showingResults;\n    heading.textContent = showingResults ? 'Results' : 'Choose your MVP';\n    if (showingResults) showResults();\n    toggle.hidden = closed || Boolean(vote);\n    toggle.textContent = viewingResults ? 'Back to voting' : 'View results';\n    bannerStatus.textContent = !signedIn ? 'Sign in to cast your vote' :\n      closed ? 'Voting is closed' : ready ? 'Voting is open' : '';\n    bannerAction.textContent = vote || closed ? 'View results' : 'Open ballot';\n    status.textContent = error || (busy ? 'Saving vote\u2026' : vote ? `Vote saved for ${vote}.` :\n      closed ? 'Voting is closed.' : ready ? 'Select one player.' : 'Loading ballot\u2026');\n  }\n\n  function applyPoll(data) {\n    if (data.poll !== poll) throw new Error('Unexpected poll');\n    totals = data.totals || {};\n    vote = data.choice ? displayPlayerName(data.choice.player) : null;\n    closed = data.closed;\n    ready = true;\n  }\n\n  async function refresh() {\n    if (busy || !account.currentUser()) return;\n    const version = ++requestVersion;\n    try {\n      const data = await account.api('mvp');\n      if (version !== requestVersion) return;\n      applyPoll(data);\n      error = '';\n    } catch {\n      if (version !== requestVersion) return;\n      ready = false;\n      error = 'The ballot is unavailable. Please try again.';\n    }\n    update();\n  }\n\n  function showBallot(open) {\n    stage.classList.toggle('is-open', open);\n    banner.hidden = open;\n    banner.setAttribute('aria-expanded', String(open));\n    ballot.hidden = !open;\n  }\n\n  function resumeBallot() {\n    if (!account.currentUser() || sessionStorage.getItem(intentKey) !== '1') return;\n    sessionStorage.removeItem(intentKey);\n    viewingResults = closed;\n    showBallot(true);\n    back.focus();\n    update();\n    refresh();\n  }\n\n  for (const team of teams) {\n    const group = document.createElement('section');\n    group.className = 'weekly-mvp-team';\n    const title = document.createElement('h3');\n    title.textContent = team.name;\n    group.append(title);\n    for (const name of team.names) {\n      const button = document.createElement('button');\n      button.type = 'button';\n      button.className = 'weekly-mvp-candidate';\n      button.dataset.name = name;\n      button.append(avatar(name), name);\n      button.addEventListener('click', () => {\n        if (button.disabled) return;\n        selected = name;\n        confirm.returnValue = '';\n        question.textContent = `Confirm vote for ${name}?`;\n        confirm.showModal();\n      });\n      candidates.push(button);\n      group.append(button);\n    }\n    grid.append(group);\n  }\n\n  banner.addEventListener('click', async () => {\n    sessionStorage.setItem(intentKey, '1');\n    try {\n      if (await account.requireSignIn()) resumeBallot();\n    } catch {\n      sessionStorage.removeItem(intentKey);\n      bannerStatus.textContent = 'Sign-in is unavailable. Please try again.';\n    }\n  });\n  back.addEventListener('click', () => {\n    showBallot(false);\n    banner.focus();\n  });\n  toggle.addEventListener('click', () => {\n    viewingResults = !viewingResults;\n    update();\n  });\n  confirm.addEventListener('close', async () => {\n    const name = selected;\n    selected = null;\n    if (confirm.returnValue !== 'yes' || !name || vote || !ready || closed || busy || !account.currentUser()) return;\n    const version = ++requestVersion;\n    busy = true;\n    error = '';\n    update();\n    try {\n      const data = await account.api('mvp', { poll, player: name });\n      if (version !== requestVersion) return;\n      applyPoll(data);\n    } catch {\n      if (version === requestVersion) error = 'Could not confirm your vote. Please try again.';\n    } finally {\n      if (version === requestVersion) {\n        busy = false;\n        update();\n      }\n    }\n  });\n  window.addEventListener('account-state-changed', () => {\n    for (const button of candidates) button.firstChild.replaceWith(avatar(button.dataset.name));\n    if (account.currentUser()) {\n      if (sessionStorage.getItem(intentKey) === '1') {\n        if (document.querySelector('#account-dialog')?.open) document.querySelector('#account-dialog').close();\n        resumeBallot();\n      } else {\n        refresh();\n      }\n      return;\n    }\n    requestVersion++;\n    vote = null;\n    totals = {};\n    ready = closed = busy = viewingResults = false;\n    error = '';\n    if (confirm.open) confirm.close();\n    showBallot(false);\n    update();\n  });\n  update();\n  if (sessionStorage.getItem(intentKey) === '1') stage.scrollIntoView({ block: 'start' });\n  if (account.currentUser()) {\n    if (sessionStorage.getItem(intentKey) === '1') resumeBallot();\n    else refresh();\n  }\n  setInterval(refresh, 15000);\n})();\n", "templates/weekly-mvp.html": '<section class="weekly-mvp-stage" aria-label="MVP poll">\n  <button class="weekly-mvp-banner" type="button" aria-controls="weekly-mvp-ballot" aria-expanded="false">\n    <img src="assets/grandeamore-ballon-dor.svg" alt="">\n    <span class="weekly-mvp-caption">\n      <strong data-mvp-label></strong>\n      <span id="weekly-mvp-banner-status" role="status"></span>\n      <span id="weekly-mvp-banner-action">Open ballot</span>\n    </span>\n  </button>\n  <div class="weekly-mvp-ballot" id="weekly-mvp-ballot" hidden>\n    <header class="weekly-mvp-header">\n      <h2>Choose your MVP</h2>\n      <button type="button" class="button" id="weekly-mvp-back">Back to banner</button>\n    </header>\n    <p data-mvp-label></p>\n    <div class="weekly-mvp-grid" aria-label="Candidates by team"></div>\n    <section class="weekly-mvp-results" aria-label="Results" hidden></section>\n    <div class="weekly-mvp-footer">\n      <p role="status" id="weekly-mvp-status"></p>\n      <button type="button" class="button" id="weekly-mvp-view-results">View results</button>\n    </div>\n  </div>\n  <dialog id="weekly-mvp-confirm" aria-labelledby="weekly-mvp-question">\n    <h2 id="weekly-mvp-question"></h2>\n    <form method="dialog">\n      <button class="button" value="yes">Yes</button>\n      <button class="button" value="no" autofocus>No</button>\n    </form>\n  </dialog>\n</section>\n', "assets/grandeamore-ballon-dor.svg": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 560" role="img" aria-label="GrandeAmore Ballon d\u2019Or">\n<defs>\n<radialGradient id="bg"><stop stop-color="#244451"/><stop offset="1" stop-color="#08151f"/></radialGradient>\n<linearGradient id="gold" x2=".8" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#fff3c3"/><stop offset=".5" stop-color="#e8b858"/><stop offset="1" stop-color="#9d5f22"/></linearGradient>\n</defs>\n<rect width="1200" height="560" fill="url(#bg)"/>\n<g fill="none" stroke="#e8b858" opacity=".26"><circle cx="600" cy="159" r="125"/><circle cx="600" cy="159" r="142"/><path d="M0 310Q600 12 1200 310M0 380Q600 48 1200 380"/></g>\n<g fill="url(#gold)" stroke="#744717" stroke-width="3"><circle cx="600" cy="145" r="86"/><path d="m600 109 39 29-15 45h-48l-15-45zM539 85l22 53-41 21m141-74-22 53 41 21m-56 24 23 35m-71-35-23 35m47-109V59" fill="none"/><path d="M580 224h40l11 35h-62zM552 260h96l14 20H538z"/></g>\n<text x="600" y="391" text-anchor="middle" font-family="Georgia,serif" font-size="75" fill="#fff1ce">GrandeAmore Ballon d\u2019Or</text>\n</svg>\n', "match-archive.css": '.past-mvp-banner {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  width: min(100%, 420px);\n  margin: 14px 0;\n  padding: 12px 18px;\n  border: 2px solid #e6c467;\n  border-radius: 13px;\n  background: #173e32;\n  color: white;\n}\n.past-mvp-portrait {\n  position: relative;\n  display: grid;\n  place-items: center;\n  flex: 0 0 58px;\n  width: 58px;\n  height: 58px;\n  border: 3px solid #e6c467;\n  border-radius: 50%;\n  font-size: 1.35rem;\n  font-weight: 800;\n}\n.past-mvp-portrait img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 50%;\n}\n.past-mvp-portrait::after {\n  position: absolute;\n  top: -9px;\n  left: 50%;\n  transform: translateX(-50%);\n  content: "\u{1F451}";\n  font-size: clamp(.72rem, 2vw, 1rem);\n  line-height: 1;\n}\n.past-mvp-banner strong { display: block; font-size: 1.35rem; }\n.past-mvp-banner small { color: #ffe082; font-weight: 800; }\n' };
var JpegImage = (/* @__PURE__ */ __name222(/* @__PURE__ */ __name22(/* @__PURE__ */ __name2(/* @__PURE__ */ __name((function jpegImage() {
  "use strict";
  var dctZigZag = new Int32Array([
    0,
    1,
    8,
    16,
    9,
    2,
    3,
    10,
    17,
    24,
    32,
    25,
    18,
    11,
    4,
    5,
    12,
    19,
    26,
    33,
    40,
    48,
    41,
    34,
    27,
    20,
    13,
    6,
    7,
    14,
    21,
    28,
    35,
    42,
    49,
    56,
    57,
    50,
    43,
    36,
    29,
    22,
    15,
    23,
    30,
    37,
    44,
    51,
    58,
    59,
    52,
    45,
    38,
    31,
    39,
    46,
    53,
    60,
    61,
    54,
    47,
    55,
    62,
    63
  ]);
  var dctCos1 = 4017;
  var dctSin1 = 799;
  var dctCos3 = 3406;
  var dctSin3 = 2276;
  var dctCos6 = 1567;
  var dctSin6 = 3784;
  var dctSqrt2 = 5793;
  var dctSqrt1d2 = 2896;
  function constructor() {
  }
  __name(constructor, "constructor");
  __name2(constructor, "constructor");
  __name22(constructor, "constructor");
  __name222(constructor, "constructor");
  function buildHuffmanTable(codeLengths, values) {
    var k = 0, code = [], i, j, length = 16;
    while (length > 0 && !codeLengths[length - 1])
      length--;
    code.push({ children: [], index: 0 });
    var p = code[0], q;
    for (i = 0; i < length; i++) {
      for (j = 0; j < codeLengths[i]; j++) {
        p = code.pop();
        p.children[p.index] = values[k];
        while (p.index > 0) {
          if (code.length === 0)
            throw new Error("Could not recreate Huffman Table");
          p = code.pop();
        }
        p.index++;
        code.push(p);
        while (code.length <= i) {
          code.push(q = { children: [], index: 0 });
          p.children[p.index] = q.children;
          p = q;
        }
        k++;
      }
      if (i + 1 < length) {
        code.push(q = { children: [], index: 0 });
        p.children[p.index] = q.children;
        p = q;
      }
    }
    return code[0].children;
  }
  __name(buildHuffmanTable, "buildHuffmanTable");
  __name2(buildHuffmanTable, "buildHuffmanTable");
  __name22(buildHuffmanTable, "buildHuffmanTable");
  __name222(buildHuffmanTable, "buildHuffmanTable");
  function decodeScan(data, offset, frame, components, resetInterval, spectralStart, spectralEnd, successivePrev, successive, opts) {
    var precision = frame.precision;
    var samplesPerLine = frame.samplesPerLine;
    var scanLines = frame.scanLines;
    var mcusPerLine = frame.mcusPerLine;
    var progressive = frame.progressive;
    var maxH = frame.maxH, maxV = frame.maxV;
    var startOffset = offset, bitsData = 0, bitsCount = 0;
    function readBit() {
      if (bitsCount > 0) {
        bitsCount--;
        return bitsData >> bitsCount & 1;
      }
      bitsData = data[offset++];
      if (bitsData == 255) {
        var nextByte = data[offset++];
        if (nextByte) {
          throw new Error("unexpected marker: " + (bitsData << 8 | nextByte).toString(16));
        }
      }
      bitsCount = 7;
      return bitsData >>> 7;
    }
    __name(readBit, "readBit");
    __name2(readBit, "readBit");
    __name22(readBit, "readBit");
    __name222(readBit, "readBit");
    function decodeHuffman(tree) {
      var node = tree, bit;
      while ((bit = readBit()) !== null) {
        node = node[bit];
        if (typeof node === "number")
          return node;
        if (typeof node !== "object")
          throw new Error("invalid huffman sequence");
      }
      return null;
    }
    __name(decodeHuffman, "decodeHuffman");
    __name2(decodeHuffman, "decodeHuffman");
    __name22(decodeHuffman, "decodeHuffman");
    __name222(decodeHuffman, "decodeHuffman");
    function receive(length) {
      var n2 = 0;
      while (length > 0) {
        var bit = readBit();
        if (bit === null) return;
        n2 = n2 << 1 | bit;
        length--;
      }
      return n2;
    }
    __name(receive, "receive");
    __name2(receive, "receive");
    __name22(receive, "receive");
    __name222(receive, "receive");
    function receiveAndExtend(length) {
      var n2 = receive(length);
      if (n2 >= 1 << length - 1)
        return n2;
      return n2 + (-1 << length) + 1;
    }
    __name(receiveAndExtend, "receiveAndExtend");
    __name2(receiveAndExtend, "receiveAndExtend");
    __name22(receiveAndExtend, "receiveAndExtend");
    __name222(receiveAndExtend, "receiveAndExtend");
    function decodeBaseline(component2, zz) {
      var t = decodeHuffman(component2.huffmanTableDC);
      var diff = t === 0 ? 0 : receiveAndExtend(t);
      zz[0] = component2.pred += diff;
      var k2 = 1;
      while (k2 < 64) {
        var rs = decodeHuffman(component2.huffmanTableAC);
        var s = rs & 15, r = rs >> 4;
        if (s === 0) {
          if (r < 15)
            break;
          k2 += 16;
          continue;
        }
        k2 += r;
        var z = dctZigZag[k2];
        zz[z] = receiveAndExtend(s);
        k2++;
      }
    }
    __name(decodeBaseline, "decodeBaseline");
    __name2(decodeBaseline, "decodeBaseline");
    __name22(decodeBaseline, "decodeBaseline");
    __name222(decodeBaseline, "decodeBaseline");
    function decodeDCFirst(component2, zz) {
      var t = decodeHuffman(component2.huffmanTableDC);
      var diff = t === 0 ? 0 : receiveAndExtend(t) << successive;
      zz[0] = component2.pred += diff;
    }
    __name(decodeDCFirst, "decodeDCFirst");
    __name2(decodeDCFirst, "decodeDCFirst");
    __name22(decodeDCFirst, "decodeDCFirst");
    __name222(decodeDCFirst, "decodeDCFirst");
    function decodeDCSuccessive(component2, zz) {
      zz[0] |= readBit() << successive;
    }
    __name(decodeDCSuccessive, "decodeDCSuccessive");
    __name2(decodeDCSuccessive, "decodeDCSuccessive");
    __name22(decodeDCSuccessive, "decodeDCSuccessive");
    __name222(decodeDCSuccessive, "decodeDCSuccessive");
    var eobrun = 0;
    function decodeACFirst(component2, zz) {
      if (eobrun > 0) {
        eobrun--;
        return;
      }
      var k2 = spectralStart, e = spectralEnd;
      while (k2 <= e) {
        var rs = decodeHuffman(component2.huffmanTableAC);
        var s = rs & 15, r = rs >> 4;
        if (s === 0) {
          if (r < 15) {
            eobrun = receive(r) + (1 << r) - 1;
            break;
          }
          k2 += 16;
          continue;
        }
        k2 += r;
        var z = dctZigZag[k2];
        zz[z] = receiveAndExtend(s) * (1 << successive);
        k2++;
      }
    }
    __name(decodeACFirst, "decodeACFirst");
    __name2(decodeACFirst, "decodeACFirst");
    __name22(decodeACFirst, "decodeACFirst");
    __name222(decodeACFirst, "decodeACFirst");
    var successiveACState = 0, successiveACNextValue;
    function decodeACSuccessive(component2, zz) {
      var k2 = spectralStart, e = spectralEnd, r = 0;
      while (k2 <= e) {
        var z = dctZigZag[k2];
        var direction = zz[z] < 0 ? -1 : 1;
        switch (successiveACState) {
          case 0:
            var rs = decodeHuffman(component2.huffmanTableAC);
            var s = rs & 15, r = rs >> 4;
            if (s === 0) {
              if (r < 15) {
                eobrun = receive(r) + (1 << r);
                successiveACState = 4;
              } else {
                r = 16;
                successiveACState = 1;
              }
            } else {
              if (s !== 1)
                throw new Error("invalid ACn encoding");
              successiveACNextValue = receiveAndExtend(s);
              successiveACState = r ? 2 : 3;
            }
            continue;
          case 1:
          // skipping r zero items
          case 2:
            if (zz[z])
              zz[z] += (readBit() << successive) * direction;
            else {
              r--;
              if (r === 0)
                successiveACState = successiveACState == 2 ? 3 : 0;
            }
            break;
          case 3:
            if (zz[z])
              zz[z] += (readBit() << successive) * direction;
            else {
              zz[z] = successiveACNextValue << successive;
              successiveACState = 0;
            }
            break;
          case 4:
            if (zz[z])
              zz[z] += (readBit() << successive) * direction;
            break;
        }
        k2++;
      }
      if (successiveACState === 4) {
        eobrun--;
        if (eobrun === 0)
          successiveACState = 0;
      }
    }
    __name(decodeACSuccessive, "decodeACSuccessive");
    __name2(decodeACSuccessive, "decodeACSuccessive");
    __name22(decodeACSuccessive, "decodeACSuccessive");
    __name222(decodeACSuccessive, "decodeACSuccessive");
    function decodeMcu(component2, decode2, mcu2, row, col) {
      var mcuRow = mcu2 / mcusPerLine | 0;
      var mcuCol = mcu2 % mcusPerLine;
      var blockRow = mcuRow * component2.v + row;
      var blockCol = mcuCol * component2.h + col;
      if (component2.blocks[blockRow] === void 0 && opts.tolerantDecoding)
        return;
      decode2(component2, component2.blocks[blockRow][blockCol]);
    }
    __name(decodeMcu, "decodeMcu");
    __name2(decodeMcu, "decodeMcu");
    __name22(decodeMcu, "decodeMcu");
    __name222(decodeMcu, "decodeMcu");
    function decodeBlock(component2, decode2, mcu2) {
      var blockRow = mcu2 / component2.blocksPerLine | 0;
      var blockCol = mcu2 % component2.blocksPerLine;
      if (component2.blocks[blockRow] === void 0 && opts.tolerantDecoding)
        return;
      decode2(component2, component2.blocks[blockRow][blockCol]);
    }
    __name(decodeBlock, "decodeBlock");
    __name2(decodeBlock, "decodeBlock");
    __name22(decodeBlock, "decodeBlock");
    __name222(decodeBlock, "decodeBlock");
    var componentsLength = components.length;
    var component, i, j, k, n;
    var decodeFn;
    if (progressive) {
      if (spectralStart === 0)
        decodeFn = successivePrev === 0 ? decodeDCFirst : decodeDCSuccessive;
      else
        decodeFn = successivePrev === 0 ? decodeACFirst : decodeACSuccessive;
    } else {
      decodeFn = decodeBaseline;
    }
    var mcu = 0, marker;
    var mcuExpected;
    if (componentsLength == 1) {
      mcuExpected = components[0].blocksPerLine * components[0].blocksPerColumn;
    } else {
      mcuExpected = mcusPerLine * frame.mcusPerColumn;
    }
    if (!resetInterval) resetInterval = mcuExpected;
    var h, v;
    while (mcu < mcuExpected) {
      for (i = 0; i < componentsLength; i++)
        components[i].pred = 0;
      eobrun = 0;
      if (componentsLength == 1) {
        component = components[0];
        for (n = 0; n < resetInterval; n++) {
          decodeBlock(component, decodeFn, mcu);
          mcu++;
        }
      } else {
        for (n = 0; n < resetInterval; n++) {
          for (i = 0; i < componentsLength; i++) {
            component = components[i];
            h = component.h;
            v = component.v;
            for (j = 0; j < v; j++) {
              for (k = 0; k < h; k++) {
                decodeMcu(component, decodeFn, mcu, j, k);
              }
            }
          }
          mcu++;
          if (mcu === mcuExpected) break;
        }
      }
      if (mcu === mcuExpected) {
        do {
          if (data[offset] === 255) {
            if (data[offset + 1] !== 0) {
              break;
            }
          }
          offset += 1;
        } while (offset < data.length - 2);
      }
      bitsCount = 0;
      marker = data[offset] << 8 | data[offset + 1];
      if (marker < 65280) {
        throw new Error("marker was not found");
      }
      if (marker >= 65488 && marker <= 65495) {
        offset += 2;
      } else
        break;
    }
    return offset - startOffset;
  }
  __name(decodeScan, "decodeScan");
  __name2(decodeScan, "decodeScan");
  __name22(decodeScan, "decodeScan");
  __name222(decodeScan, "decodeScan");
  function buildComponentData(frame, component) {
    var lines = [];
    var blocksPerLine = component.blocksPerLine;
    var blocksPerColumn = component.blocksPerColumn;
    var samplesPerLine = blocksPerLine << 3;
    var R = new Int32Array(64), r = new Uint8Array(64);
    function quantizeAndInverse(zz, dataOut, dataIn) {
      var qt = component.quantizationTable;
      var v0, v1, v2, v3, v4, v5, v6, v7, t;
      var p = dataIn;
      var i2;
      for (i2 = 0; i2 < 64; i2++)
        p[i2] = zz[i2] * qt[i2];
      for (i2 = 0; i2 < 8; ++i2) {
        var row = 8 * i2;
        if (p[1 + row] == 0 && p[2 + row] == 0 && p[3 + row] == 0 && p[4 + row] == 0 && p[5 + row] == 0 && p[6 + row] == 0 && p[7 + row] == 0) {
          t = dctSqrt2 * p[0 + row] + 512 >> 10;
          p[0 + row] = t;
          p[1 + row] = t;
          p[2 + row] = t;
          p[3 + row] = t;
          p[4 + row] = t;
          p[5 + row] = t;
          p[6 + row] = t;
          p[7 + row] = t;
          continue;
        }
        v0 = dctSqrt2 * p[0 + row] + 128 >> 8;
        v1 = dctSqrt2 * p[4 + row] + 128 >> 8;
        v2 = p[2 + row];
        v3 = p[6 + row];
        v4 = dctSqrt1d2 * (p[1 + row] - p[7 + row]) + 128 >> 8;
        v7 = dctSqrt1d2 * (p[1 + row] + p[7 + row]) + 128 >> 8;
        v5 = p[3 + row] << 4;
        v6 = p[5 + row] << 4;
        t = v0 - v1 + 1 >> 1;
        v0 = v0 + v1 + 1 >> 1;
        v1 = t;
        t = v2 * dctSin6 + v3 * dctCos6 + 128 >> 8;
        v2 = v2 * dctCos6 - v3 * dctSin6 + 128 >> 8;
        v3 = t;
        t = v4 - v6 + 1 >> 1;
        v4 = v4 + v6 + 1 >> 1;
        v6 = t;
        t = v7 + v5 + 1 >> 1;
        v5 = v7 - v5 + 1 >> 1;
        v7 = t;
        t = v0 - v3 + 1 >> 1;
        v0 = v0 + v3 + 1 >> 1;
        v3 = t;
        t = v1 - v2 + 1 >> 1;
        v1 = v1 + v2 + 1 >> 1;
        v2 = t;
        t = v4 * dctSin3 + v7 * dctCos3 + 2048 >> 12;
        v4 = v4 * dctCos3 - v7 * dctSin3 + 2048 >> 12;
        v7 = t;
        t = v5 * dctSin1 + v6 * dctCos1 + 2048 >> 12;
        v5 = v5 * dctCos1 - v6 * dctSin1 + 2048 >> 12;
        v6 = t;
        p[0 + row] = v0 + v7;
        p[7 + row] = v0 - v7;
        p[1 + row] = v1 + v6;
        p[6 + row] = v1 - v6;
        p[2 + row] = v2 + v5;
        p[5 + row] = v2 - v5;
        p[3 + row] = v3 + v4;
        p[4 + row] = v3 - v4;
      }
      for (i2 = 0; i2 < 8; ++i2) {
        var col = i2;
        if (p[1 * 8 + col] == 0 && p[2 * 8 + col] == 0 && p[3 * 8 + col] == 0 && p[4 * 8 + col] == 0 && p[5 * 8 + col] == 0 && p[6 * 8 + col] == 0 && p[7 * 8 + col] == 0) {
          t = dctSqrt2 * dataIn[i2 + 0] + 8192 >> 14;
          p[0 * 8 + col] = t;
          p[1 * 8 + col] = t;
          p[2 * 8 + col] = t;
          p[3 * 8 + col] = t;
          p[4 * 8 + col] = t;
          p[5 * 8 + col] = t;
          p[6 * 8 + col] = t;
          p[7 * 8 + col] = t;
          continue;
        }
        v0 = dctSqrt2 * p[0 * 8 + col] + 2048 >> 12;
        v1 = dctSqrt2 * p[4 * 8 + col] + 2048 >> 12;
        v2 = p[2 * 8 + col];
        v3 = p[6 * 8 + col];
        v4 = dctSqrt1d2 * (p[1 * 8 + col] - p[7 * 8 + col]) + 2048 >> 12;
        v7 = dctSqrt1d2 * (p[1 * 8 + col] + p[7 * 8 + col]) + 2048 >> 12;
        v5 = p[3 * 8 + col];
        v6 = p[5 * 8 + col];
        t = v0 - v1 + 1 >> 1;
        v0 = v0 + v1 + 1 >> 1;
        v1 = t;
        t = v2 * dctSin6 + v3 * dctCos6 + 2048 >> 12;
        v2 = v2 * dctCos6 - v3 * dctSin6 + 2048 >> 12;
        v3 = t;
        t = v4 - v6 + 1 >> 1;
        v4 = v4 + v6 + 1 >> 1;
        v6 = t;
        t = v7 + v5 + 1 >> 1;
        v5 = v7 - v5 + 1 >> 1;
        v7 = t;
        t = v0 - v3 + 1 >> 1;
        v0 = v0 + v3 + 1 >> 1;
        v3 = t;
        t = v1 - v2 + 1 >> 1;
        v1 = v1 + v2 + 1 >> 1;
        v2 = t;
        t = v4 * dctSin3 + v7 * dctCos3 + 2048 >> 12;
        v4 = v4 * dctCos3 - v7 * dctSin3 + 2048 >> 12;
        v7 = t;
        t = v5 * dctSin1 + v6 * dctCos1 + 2048 >> 12;
        v5 = v5 * dctCos1 - v6 * dctSin1 + 2048 >> 12;
        v6 = t;
        p[0 * 8 + col] = v0 + v7;
        p[7 * 8 + col] = v0 - v7;
        p[1 * 8 + col] = v1 + v6;
        p[6 * 8 + col] = v1 - v6;
        p[2 * 8 + col] = v2 + v5;
        p[5 * 8 + col] = v2 - v5;
        p[3 * 8 + col] = v3 + v4;
        p[4 * 8 + col] = v3 - v4;
      }
      for (i2 = 0; i2 < 64; ++i2) {
        var sample2 = 128 + (p[i2] + 8 >> 4);
        dataOut[i2] = sample2 < 0 ? 0 : sample2 > 255 ? 255 : sample2;
      }
    }
    __name(quantizeAndInverse, "quantizeAndInverse");
    __name2(quantizeAndInverse, "quantizeAndInverse");
    __name22(quantizeAndInverse, "quantizeAndInverse");
    __name222(quantizeAndInverse, "quantizeAndInverse");
    requestMemoryAllocation(samplesPerLine * blocksPerColumn * 8);
    var i, j;
    for (var blockRow = 0; blockRow < blocksPerColumn; blockRow++) {
      var scanLine = blockRow << 3;
      for (i = 0; i < 8; i++)
        lines.push(new Uint8Array(samplesPerLine));
      for (var blockCol = 0; blockCol < blocksPerLine; blockCol++) {
        quantizeAndInverse(component.blocks[blockRow][blockCol], r, R);
        var offset = 0, sample = blockCol << 3;
        for (j = 0; j < 8; j++) {
          var line = lines[scanLine + j];
          for (i = 0; i < 8; i++)
            line[sample + i] = r[offset++];
        }
      }
    }
    return lines;
  }
  __name(buildComponentData, "buildComponentData");
  __name2(buildComponentData, "buildComponentData");
  __name22(buildComponentData, "buildComponentData");
  __name222(buildComponentData, "buildComponentData");
  function clampTo8bit(a) {
    return a < 0 ? 0 : a > 255 ? 255 : a;
  }
  __name(clampTo8bit, "clampTo8bit");
  __name2(clampTo8bit, "clampTo8bit");
  __name22(clampTo8bit, "clampTo8bit");
  __name222(clampTo8bit, "clampTo8bit");
  constructor.prototype = {
    load: /* @__PURE__ */ __name222(/* @__PURE__ */ __name22(/* @__PURE__ */ __name2(/* @__PURE__ */ __name(function load(path) {
      var xhr = new XMLHttpRequest();
      xhr.open("GET", path, true);
      xhr.responseType = "arraybuffer";
      xhr.onload = (function() {
        var data = new Uint8Array(xhr.response || xhr.mozResponseArrayBuffer);
        this.parse(data);
        if (this.onload)
          this.onload();
      }).bind(this);
      xhr.send(null);
    }, "load"), "load"), "load"), "load"),
    parse: /* @__PURE__ */ __name222(/* @__PURE__ */ __name22(/* @__PURE__ */ __name2(/* @__PURE__ */ __name(function parse(data) {
      var maxResolutionInPixels = this.opts.maxResolutionInMP * 1e3 * 1e3;
      var offset = 0, length = data.length;
      function readUint16() {
        var value = data[offset] << 8 | data[offset + 1];
        offset += 2;
        return value;
      }
      __name(readUint16, "readUint16");
      __name2(readUint16, "readUint16");
      __name22(readUint16, "readUint16");
      __name222(readUint16, "readUint16");
      function readDataBlock() {
        var length2 = readUint16();
        var array = data.subarray(offset, offset + length2 - 2);
        offset += array.length;
        return array;
      }
      __name(readDataBlock, "readDataBlock");
      __name2(readDataBlock, "readDataBlock");
      __name22(readDataBlock, "readDataBlock");
      __name222(readDataBlock, "readDataBlock");
      function prepareComponents(frame2) {
        var maxH2 = 1, maxV2 = 1;
        var component2, componentId2;
        for (componentId2 in frame2.components) {
          if (frame2.components.hasOwnProperty(componentId2)) {
            component2 = frame2.components[componentId2];
            if (maxH2 < component2.h) maxH2 = component2.h;
            if (maxV2 < component2.v) maxV2 = component2.v;
          }
        }
        var mcusPerLine = Math.ceil(frame2.samplesPerLine / 8 / maxH2);
        var mcusPerColumn = Math.ceil(frame2.scanLines / 8 / maxV2);
        for (componentId2 in frame2.components) {
          if (frame2.components.hasOwnProperty(componentId2)) {
            component2 = frame2.components[componentId2];
            var blocksPerLine = Math.ceil(Math.ceil(frame2.samplesPerLine / 8) * component2.h / maxH2);
            var blocksPerColumn = Math.ceil(Math.ceil(frame2.scanLines / 8) * component2.v / maxV2);
            var blocksPerLineForMcu = mcusPerLine * component2.h;
            var blocksPerColumnForMcu = mcusPerColumn * component2.v;
            var blocksToAllocate = blocksPerColumnForMcu * blocksPerLineForMcu;
            var blocks = [];
            requestMemoryAllocation(blocksToAllocate * 256);
            for (var i2 = 0; i2 < blocksPerColumnForMcu; i2++) {
              var row = [];
              for (var j2 = 0; j2 < blocksPerLineForMcu; j2++)
                row.push(new Int32Array(64));
              blocks.push(row);
            }
            component2.blocksPerLine = blocksPerLine;
            component2.blocksPerColumn = blocksPerColumn;
            component2.blocks = blocks;
          }
        }
        frame2.maxH = maxH2;
        frame2.maxV = maxV2;
        frame2.mcusPerLine = mcusPerLine;
        frame2.mcusPerColumn = mcusPerColumn;
      }
      __name(prepareComponents, "prepareComponents");
      __name2(prepareComponents, "prepareComponents");
      __name22(prepareComponents, "prepareComponents");
      __name222(prepareComponents, "prepareComponents");
      var jfif = null;
      var adobe = null;
      var pixels = null;
      var frame, resetInterval;
      var quantizationTables = [], frames = [];
      var huffmanTablesAC = [], huffmanTablesDC = [];
      var fileMarker = readUint16();
      var malformedDataOffset = -1;
      this.comments = [];
      if (fileMarker != 65496) {
        throw new Error("SOI not found");
      }
      fileMarker = readUint16();
      while (fileMarker != 65497) {
        var i, j, l;
        switch (fileMarker) {
          case 65280:
            break;
          case 65504:
          // APP0 (Application Specific)
          case 65505:
          // APP1
          case 65506:
          // APP2
          case 65507:
          // APP3
          case 65508:
          // APP4
          case 65509:
          // APP5
          case 65510:
          // APP6
          case 65511:
          // APP7
          case 65512:
          // APP8
          case 65513:
          // APP9
          case 65514:
          // APP10
          case 65515:
          // APP11
          case 65516:
          // APP12
          case 65517:
          // APP13
          case 65518:
          // APP14
          case 65519:
          // APP15
          case 65534:
            var appData = readDataBlock();
            if (fileMarker === 65534) {
              var comment = String.fromCharCode.apply(null, appData);
              this.comments.push(comment);
            }
            if (fileMarker === 65504) {
              if (appData[0] === 74 && appData[1] === 70 && appData[2] === 73 && appData[3] === 70 && appData[4] === 0) {
                jfif = {
                  version: { major: appData[5], minor: appData[6] },
                  densityUnits: appData[7],
                  xDensity: appData[8] << 8 | appData[9],
                  yDensity: appData[10] << 8 | appData[11],
                  thumbWidth: appData[12],
                  thumbHeight: appData[13],
                  thumbData: appData.subarray(14, 14 + 3 * appData[12] * appData[13])
                };
              }
            }
            if (fileMarker === 65505) {
              if (appData[0] === 69 && appData[1] === 120 && appData[2] === 105 && appData[3] === 102 && appData[4] === 0) {
                this.exifBuffer = appData.subarray(5, appData.length);
              }
            }
            if (fileMarker === 65518) {
              if (appData[0] === 65 && appData[1] === 100 && appData[2] === 111 && appData[3] === 98 && appData[4] === 101 && appData[5] === 0) {
                adobe = {
                  version: appData[6],
                  flags0: appData[7] << 8 | appData[8],
                  flags1: appData[9] << 8 | appData[10],
                  transformCode: appData[11]
                };
              }
            }
            break;
          case 65499:
            var quantizationTablesLength = readUint16();
            var quantizationTablesEnd = quantizationTablesLength + offset - 2;
            while (offset < quantizationTablesEnd) {
              var quantizationTableSpec = data[offset++];
              requestMemoryAllocation(64 * 4);
              var tableData = new Int32Array(64);
              if (quantizationTableSpec >> 4 === 0) {
                for (j = 0; j < 64; j++) {
                  var z = dctZigZag[j];
                  tableData[z] = data[offset++];
                }
              } else if (quantizationTableSpec >> 4 === 1) {
                for (j = 0; j < 64; j++) {
                  var z = dctZigZag[j];
                  tableData[z] = readUint16();
                }
              } else
                throw new Error("DQT: invalid table spec");
              quantizationTables[quantizationTableSpec & 15] = tableData;
            }
            break;
          case 65472:
          // SOF0 (Start of Frame, Baseline DCT)
          case 65473:
          // SOF1 (Start of Frame, Extended DCT)
          case 65474:
            readUint16();
            frame = {};
            frame.extended = fileMarker === 65473;
            frame.progressive = fileMarker === 65474;
            frame.precision = data[offset++];
            frame.scanLines = readUint16();
            frame.samplesPerLine = readUint16();
            frame.components = {};
            frame.componentsOrder = [];
            var pixelsInFrame = frame.scanLines * frame.samplesPerLine;
            if (pixelsInFrame > maxResolutionInPixels) {
              var exceededAmount = Math.ceil((pixelsInFrame - maxResolutionInPixels) / 1e6);
              throw new Error(`maxResolutionInMP limit exceeded by ${exceededAmount}MP`);
            }
            var componentsCount = data[offset++], componentId;
            var maxH = 0, maxV = 0;
            for (i = 0; i < componentsCount; i++) {
              componentId = data[offset];
              var h = data[offset + 1] >> 4;
              var v = data[offset + 1] & 15;
              var qId = data[offset + 2];
              if (h <= 0 || v <= 0) {
                throw new Error("Invalid sampling factor, expected values above 0");
              }
              frame.componentsOrder.push(componentId);
              frame.components[componentId] = {
                h,
                v,
                quantizationIdx: qId
              };
              offset += 3;
            }
            prepareComponents(frame);
            frames.push(frame);
            break;
          case 65476:
            var huffmanLength = readUint16();
            for (i = 2; i < huffmanLength; ) {
              var huffmanTableSpec = data[offset++];
              var codeLengths = new Uint8Array(16);
              var codeLengthSum = 0;
              for (j = 0; j < 16; j++, offset++) {
                codeLengthSum += codeLengths[j] = data[offset];
              }
              requestMemoryAllocation(16 + codeLengthSum);
              var huffmanValues = new Uint8Array(codeLengthSum);
              for (j = 0; j < codeLengthSum; j++, offset++)
                huffmanValues[j] = data[offset];
              i += 17 + codeLengthSum;
              (huffmanTableSpec >> 4 === 0 ? huffmanTablesDC : huffmanTablesAC)[huffmanTableSpec & 15] = buildHuffmanTable(codeLengths, huffmanValues);
            }
            break;
          case 65501:
            readUint16();
            resetInterval = readUint16();
            break;
          case 65500:
            readUint16();
            readUint16();
            break;
          case 65498:
            var scanLength = readUint16();
            var selectorsCount = data[offset++];
            var components = [], component;
            for (i = 0; i < selectorsCount; i++) {
              component = frame.components[data[offset++]];
              var tableSpec = data[offset++];
              component.huffmanTableDC = huffmanTablesDC[tableSpec >> 4];
              component.huffmanTableAC = huffmanTablesAC[tableSpec & 15];
              components.push(component);
            }
            var spectralStart = data[offset++];
            var spectralEnd = data[offset++];
            var successiveApproximation = data[offset++];
            var processed = decodeScan(
              data,
              offset,
              frame,
              components,
              resetInterval,
              spectralStart,
              spectralEnd,
              successiveApproximation >> 4,
              successiveApproximation & 15,
              this.opts
            );
            offset += processed;
            break;
          case 65535:
            if (data[offset] !== 255) {
              offset--;
            }
            break;
          default:
            if (data[offset - 3] == 255 && data[offset - 2] >= 192 && data[offset - 2] <= 254) {
              offset -= 3;
              break;
            } else if (fileMarker === 224 || fileMarker == 225) {
              if (malformedDataOffset !== -1) {
                throw new Error(`first unknown JPEG marker at offset ${malformedDataOffset.toString(16)}, second unknown JPEG marker ${fileMarker.toString(16)} at offset ${(offset - 1).toString(16)}`);
              }
              malformedDataOffset = offset - 1;
              const nextOffset = readUint16();
              if (data[offset + nextOffset - 2] === 255) {
                offset += nextOffset - 2;
                break;
              }
            }
            throw new Error("unknown JPEG marker " + fileMarker.toString(16));
        }
        fileMarker = readUint16();
      }
      if (frames.length != 1)
        throw new Error("only single frame JPEGs supported");
      for (var i = 0; i < frames.length; i++) {
        var cp = frames[i].components;
        for (var j in cp) {
          cp[j].quantizationTable = quantizationTables[cp[j].quantizationIdx];
          delete cp[j].quantizationIdx;
        }
      }
      this.width = frame.samplesPerLine;
      this.height = frame.scanLines;
      this.jfif = jfif;
      this.adobe = adobe;
      this.components = [];
      for (var i = 0; i < frame.componentsOrder.length; i++) {
        var component = frame.components[frame.componentsOrder[i]];
        this.components.push({
          lines: buildComponentData(frame, component),
          scaleX: component.h / frame.maxH,
          scaleY: component.v / frame.maxV
        });
      }
    }, "parse"), "parse"), "parse"), "parse"),
    getData: /* @__PURE__ */ __name222(/* @__PURE__ */ __name22(/* @__PURE__ */ __name2(/* @__PURE__ */ __name(function getData(width2, height2) {
      var scaleX = this.width / width2, scaleY = this.height / height2;
      var component1, component2, component3, component4;
      var component1Line, component2Line, component3Line, component4Line;
      var x, y;
      var offset = 0;
      var Y, Cb, Cr, K, C, M, Ye, R, G, B;
      var colorTransform;
      var dataLength = width2 * height2 * this.components.length;
      requestMemoryAllocation(dataLength);
      var data = new Uint8Array(dataLength);
      switch (this.components.length) {
        case 1:
          component1 = this.components[0];
          for (y = 0; y < height2; y++) {
            component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
            for (x = 0; x < width2; x++) {
              Y = component1Line[0 | x * component1.scaleX * scaleX];
              data[offset++] = Y;
            }
          }
          break;
        case 2:
          component1 = this.components[0];
          component2 = this.components[1];
          for (y = 0; y < height2; y++) {
            component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
            component2Line = component2.lines[0 | y * component2.scaleY * scaleY];
            for (x = 0; x < width2; x++) {
              Y = component1Line[0 | x * component1.scaleX * scaleX];
              data[offset++] = Y;
              Y = component2Line[0 | x * component2.scaleX * scaleX];
              data[offset++] = Y;
            }
          }
          break;
        case 3:
          colorTransform = true;
          if (this.adobe && this.adobe.transformCode)
            colorTransform = true;
          else if (typeof this.opts.colorTransform !== "undefined")
            colorTransform = !!this.opts.colorTransform;
          component1 = this.components[0];
          component2 = this.components[1];
          component3 = this.components[2];
          for (y = 0; y < height2; y++) {
            component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
            component2Line = component2.lines[0 | y * component2.scaleY * scaleY];
            component3Line = component3.lines[0 | y * component3.scaleY * scaleY];
            for (x = 0; x < width2; x++) {
              if (!colorTransform) {
                R = component1Line[0 | x * component1.scaleX * scaleX];
                G = component2Line[0 | x * component2.scaleX * scaleX];
                B = component3Line[0 | x * component3.scaleX * scaleX];
              } else {
                Y = component1Line[0 | x * component1.scaleX * scaleX];
                Cb = component2Line[0 | x * component2.scaleX * scaleX];
                Cr = component3Line[0 | x * component3.scaleX * scaleX];
                R = clampTo8bit(Y + 1.402 * (Cr - 128));
                G = clampTo8bit(Y - 0.3441363 * (Cb - 128) - 0.71413636 * (Cr - 128));
                B = clampTo8bit(Y + 1.772 * (Cb - 128));
              }
              data[offset++] = R;
              data[offset++] = G;
              data[offset++] = B;
            }
          }
          break;
        case 4:
          if (!this.adobe)
            throw new Error("Unsupported color mode (4 components)");
          colorTransform = false;
          if (this.adobe && this.adobe.transformCode)
            colorTransform = true;
          else if (typeof this.opts.colorTransform !== "undefined")
            colorTransform = !!this.opts.colorTransform;
          component1 = this.components[0];
          component2 = this.components[1];
          component3 = this.components[2];
          component4 = this.components[3];
          for (y = 0; y < height2; y++) {
            component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
            component2Line = component2.lines[0 | y * component2.scaleY * scaleY];
            component3Line = component3.lines[0 | y * component3.scaleY * scaleY];
            component4Line = component4.lines[0 | y * component4.scaleY * scaleY];
            for (x = 0; x < width2; x++) {
              if (!colorTransform) {
                C = component1Line[0 | x * component1.scaleX * scaleX];
                M = component2Line[0 | x * component2.scaleX * scaleX];
                Ye = component3Line[0 | x * component3.scaleX * scaleX];
                K = component4Line[0 | x * component4.scaleX * scaleX];
              } else {
                Y = component1Line[0 | x * component1.scaleX * scaleX];
                Cb = component2Line[0 | x * component2.scaleX * scaleX];
                Cr = component3Line[0 | x * component3.scaleX * scaleX];
                K = component4Line[0 | x * component4.scaleX * scaleX];
                C = 255 - clampTo8bit(Y + 1.402 * (Cr - 128));
                M = 255 - clampTo8bit(Y - 0.3441363 * (Cb - 128) - 0.71413636 * (Cr - 128));
                Ye = 255 - clampTo8bit(Y + 1.772 * (Cb - 128));
              }
              data[offset++] = 255 - C;
              data[offset++] = 255 - M;
              data[offset++] = 255 - Ye;
              data[offset++] = 255 - K;
            }
          }
          break;
        default:
          throw new Error("Unsupported color mode");
      }
      return data;
    }, "getData"), "getData"), "getData"), "getData"),
    copyToImageData: /* @__PURE__ */ __name222(/* @__PURE__ */ __name22(/* @__PURE__ */ __name2(/* @__PURE__ */ __name(function copyToImageData(imageData, formatAsRGBA) {
      var width2 = imageData.width, height2 = imageData.height;
      var imageDataArray = imageData.data;
      var data = this.getData(width2, height2);
      var i = 0, j = 0, x, y;
      var Y, K, C, M, R, G, B;
      switch (this.components.length) {
        case 1:
          for (y = 0; y < height2; y++) {
            for (x = 0; x < width2; x++) {
              Y = data[i++];
              imageDataArray[j++] = Y;
              imageDataArray[j++] = Y;
              imageDataArray[j++] = Y;
              if (formatAsRGBA) {
                imageDataArray[j++] = 255;
              }
            }
          }
          break;
        case 3:
          for (y = 0; y < height2; y++) {
            for (x = 0; x < width2; x++) {
              R = data[i++];
              G = data[i++];
              B = data[i++];
              imageDataArray[j++] = R;
              imageDataArray[j++] = G;
              imageDataArray[j++] = B;
              if (formatAsRGBA) {
                imageDataArray[j++] = 255;
              }
            }
          }
          break;
        case 4:
          for (y = 0; y < height2; y++) {
            for (x = 0; x < width2; x++) {
              C = data[i++];
              M = data[i++];
              Y = data[i++];
              K = data[i++];
              R = 255 - clampTo8bit(C * (1 - K / 255) + K);
              G = 255 - clampTo8bit(M * (1 - K / 255) + K);
              B = 255 - clampTo8bit(Y * (1 - K / 255) + K);
              imageDataArray[j++] = R;
              imageDataArray[j++] = G;
              imageDataArray[j++] = B;
              if (formatAsRGBA) {
                imageDataArray[j++] = 255;
              }
            }
          }
          break;
        default:
          throw new Error("Unsupported color mode");
      }
    }, "copyToImageData"), "copyToImageData"), "copyToImageData"), "copyToImageData")
  };
  var totalBytesAllocated = 0;
  var maxMemoryUsageBytes = 0;
  function requestMemoryAllocation(increaseAmount = 0) {
    var totalMemoryImpactBytes = totalBytesAllocated + increaseAmount;
    if (totalMemoryImpactBytes > maxMemoryUsageBytes) {
      var exceededAmount = Math.ceil((totalMemoryImpactBytes - maxMemoryUsageBytes) / 1024 / 1024);
      throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${exceededAmount}MB`);
    }
    totalBytesAllocated = totalMemoryImpactBytes;
  }
  __name(requestMemoryAllocation, "requestMemoryAllocation");
  __name2(requestMemoryAllocation, "requestMemoryAllocation");
  __name22(requestMemoryAllocation, "requestMemoryAllocation");
  __name222(requestMemoryAllocation, "requestMemoryAllocation");
  constructor.resetMaxMemoryUsage = function(maxMemoryUsageBytes_) {
    totalBytesAllocated = 0;
    maxMemoryUsageBytes = maxMemoryUsageBytes_;
  };
  constructor.getBytesAllocated = function() {
    return totalBytesAllocated;
  };
  constructor.requestMemoryAllocation = requestMemoryAllocation;
  return constructor;
}), "jpegImage"), "jpegImage"), "jpegImage"), "jpegImage"))();
if (typeof module !== "undefined") {
} else if (typeof window !== "undefined") {
  window["jpeg-js"] = window["jpeg-js"] || {};
  window["jpeg-js"].decode = decode;
}
function decode(jpegData, userOpts = {}) {
  var defaultOpts = {
    // "undefined" means "Choose whether to transform colors based on the image’s color model."
    colorTransform: void 0,
    useTArray: false,
    formatAsRGBA: true,
    tolerantDecoding: true,
    maxResolutionInMP: 100,
    // Don't decode more than 100 megapixels
    maxMemoryUsageInMB: 512
    // Don't decode if memory footprint is more than 512MB
  };
  var opts = { ...defaultOpts, ...userOpts };
  var arr = new Uint8Array(jpegData);
  var decoder = new JpegImage();
  decoder.opts = opts;
  JpegImage.resetMaxMemoryUsage(opts.maxMemoryUsageInMB * 1024 * 1024);
  decoder.parse(arr);
  var channels = opts.formatAsRGBA ? 4 : 3;
  var bytesNeeded = decoder.width * decoder.height * channels;
  try {
    JpegImage.requestMemoryAllocation(bytesNeeded);
    var image = {
      width: decoder.width,
      height: decoder.height,
      exifBuffer: decoder.exifBuffer,
      data: opts.useTArray ? new Uint8Array(bytesNeeded) : Buffer.alloc(bytesNeeded)
    };
    if (decoder.comments.length > 0) {
      image["comments"] = decoder.comments;
    }
  } catch (err) {
    if (err instanceof RangeError) {
      throw new Error("Could not allocate enough memory for the image. Required: " + bytesNeeded);
    }
    if (err instanceof ReferenceError) {
      if (err.message === "Buffer is not defined") {
        throw new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true");
      }
    }
    throw err;
  }
  decoder.copyToImageData(image, opts.formatAsRGBA);
  return image;
}
__name(decode, "decode");
__name2(decode, "decode");
__name22(decode, "decode");
__name222(decode, "decode");
var jpeg_decoder_default = decode;
var card_font_default = {
  " ": [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "!": [
    2,
    2,
    2,
    2,
    2,
    0,
    0,
    2,
    0
  ],
  '"': [
    6,
    6,
    6,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "#": [
    20,
    12,
    12,
    30,
    10,
    30,
    10,
    6,
    0
  ],
  "$": [
    28,
    42,
    42,
    14,
    24,
    40,
    42,
    28,
    8
  ],
  "%": [
    14,
    42,
    42,
    30,
    48,
    40,
    36,
    36,
    0
  ],
  "&": [
    28,
    2,
    34,
    60,
    34,
    34,
    34,
    60,
    0
  ],
  "'": [
    2,
    2,
    2,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "(": [
    4,
    2,
    2,
    2,
    2,
    2,
    2,
    4,
    4
  ],
  ")": [
    0,
    1,
    1,
    1,
    1,
    1,
    1,
    0,
    0
  ],
  "*": [
    0,
    0,
    0,
    8,
    42,
    28,
    20,
    0,
    0
  ],
  "+": [
    0,
    0,
    8,
    8,
    62,
    8,
    8,
    0,
    0
  ],
  ",": [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    0
  ],
  "-": [
    0,
    0,
    0,
    0,
    3,
    0,
    0,
    0,
    0
  ],
  ".": [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    0
  ],
  "/": [
    2,
    2,
    1,
    1,
    1,
    0,
    0,
    0,
    0
  ],
  "0": [
    28,
    54,
    34,
    34,
    34,
    34,
    54,
    28,
    0
  ],
  "1": [
    12,
    10,
    8,
    8,
    8,
    8,
    8,
    8,
    0
  ],
  "2": [
    12,
    18,
    18,
    16,
    8,
    4,
    2,
    31,
    0
  ],
  "3": [
    14,
    17,
    16,
    12,
    16,
    17,
    17,
    14,
    0
  ],
  "4": [
    16,
    24,
    20,
    20,
    18,
    63,
    16,
    16,
    0
  ],
  "5": [
    30,
    1,
    1,
    13,
    19,
    16,
    17,
    14,
    0
  ],
  "6": [
    28,
    36,
    34,
    30,
    34,
    34,
    34,
    28,
    0
  ],
  "7": [
    31,
    16,
    8,
    8,
    4,
    4,
    2,
    2,
    0
  ],
  "8": [
    28,
    34,
    34,
    28,
    34,
    34,
    34,
    28,
    0
  ],
  "9": [
    28,
    34,
    34,
    34,
    60,
    34,
    18,
    28,
    0
  ],
  ":": [
    0,
    0,
    2,
    0,
    0,
    0,
    0,
    2,
    0
  ],
  ";": [
    0,
    0,
    2,
    0,
    0,
    0,
    0,
    2,
    1
  ],
  "<": [
    0,
    0,
    0,
    24,
    6,
    2,
    12,
    16,
    0
  ],
  "=": [
    0,
    0,
    0,
    30,
    0,
    30,
    0,
    0,
    0
  ],
  ">": [
    0,
    0,
    0,
    6,
    24,
    16,
    12,
    2,
    0
  ],
  "?": [
    12,
    18,
    18,
    16,
    8,
    8,
    0,
    8,
    0
  ],
  "@": [
    48,
    12,
    52,
    10,
    10,
    42,
    26,
    4,
    56
  ],
  "A": [
    8,
    12,
    20,
    18,
    30,
    34,
    34,
    33,
    0
  ],
  "B": [
    30,
    34,
    34,
    18,
    62,
    34,
    34,
    30,
    0
  ],
  "C": [
    56,
    4,
    2,
    2,
    2,
    2,
    4,
    60,
    0
  ],
  "D": [
    30,
    34,
    2,
    2,
    2,
    2,
    34,
    30,
    0
  ],
  "E": [
    62,
    2,
    2,
    2,
    30,
    2,
    2,
    62,
    0
  ],
  "F": [
    62,
    2,
    2,
    2,
    30,
    2,
    2,
    2,
    0
  ],
  "G": [
    56,
    36,
    2,
    2,
    50,
    2,
    36,
    28,
    0
  ],
  "H": [
    2,
    2,
    2,
    2,
    62,
    2,
    2,
    2,
    0
  ],
  "I": [
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    0
  ],
  "J": [
    16,
    16,
    16,
    16,
    16,
    18,
    18,
    12,
    0
  ],
  "K": [
    34,
    18,
    10,
    10,
    14,
    10,
    18,
    34,
    0
  ],
  "L": [
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    62,
    0
  ],
  "M": [
    6,
    6,
    6,
    42,
    42,
    42,
    26,
    18,
    0
  ],
  "N": [
    38,
    38,
    38,
    42,
    42,
    42,
    50,
    50,
    0
  ],
  "O": [
    56,
    4,
    2,
    2,
    2,
    2,
    4,
    56,
    0
  ],
  "P": [
    30,
    34,
    34,
    34,
    30,
    2,
    2,
    2,
    0
  ],
  "Q": [
    56,
    4,
    2,
    2,
    2,
    2,
    4,
    56,
    0
  ],
  "R": [
    30,
    34,
    34,
    34,
    30,
    50,
    34,
    34,
    0
  ],
  "S": [
    28,
    34,
    2,
    4,
    56,
    32,
    34,
    28,
    0
  ],
  "T": [
    62,
    8,
    8,
    8,
    8,
    8,
    8,
    8,
    0
  ],
  "U": [
    34,
    34,
    34,
    34,
    34,
    34,
    34,
    28,
    0
  ],
  "V": [
    33,
    34,
    34,
    18,
    20,
    20,
    12,
    8,
    0
  ],
  "W": [
    49,
    50,
    50,
    42,
    42,
    10,
    12,
    4,
    0
  ],
  "X": [
    34,
    18,
    20,
    12,
    12,
    20,
    18,
    34,
    0
  ],
  "Y": [
    34,
    34,
    20,
    20,
    8,
    8,
    8,
    8,
    0
  ],
  "Z": [
    62,
    32,
    16,
    8,
    8,
    4,
    2,
    62,
    0
  ],
  "[": [
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    6
  ],
  "\\": [
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2
  ],
  "]": [
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1
  ],
  "^": [
    0,
    0,
    12,
    10,
    10,
    18,
    0,
    0,
    0
  ],
  "_": [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    31
  ],
  "`": [
    0,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "a": [
    0,
    0,
    28,
    18,
    16,
    30,
    18,
    30,
    0
  ],
  "b": [
    2,
    2,
    30,
    34,
    34,
    34,
    34,
    30,
    0
  ],
  "c": [
    0,
    0,
    28,
    34,
    2,
    2,
    34,
    28,
    0
  ],
  "d": [
    32,
    32,
    60,
    34,
    34,
    34,
    34,
    60,
    0
  ],
  "e": [
    0,
    0,
    28,
    34,
    62,
    2,
    34,
    28,
    0
  ],
  "f": [
    6,
    2,
    7,
    2,
    2,
    2,
    2,
    2,
    0
  ],
  "g": [
    0,
    0,
    60,
    34,
    34,
    34,
    34,
    60,
    34
  ],
  "h": [
    2,
    2,
    30,
    38,
    34,
    34,
    34,
    34,
    0
  ],
  "i": [
    2,
    0,
    2,
    2,
    2,
    2,
    2,
    2,
    0
  ],
  "j": [
    2,
    0,
    2,
    2,
    2,
    2,
    2,
    2,
    2
  ],
  "k": [
    2,
    2,
    18,
    10,
    6,
    10,
    10,
    18,
    0
  ],
  "l": [
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    6,
    0
  ],
  "m": [
    0,
    0,
    46,
    18,
    18,
    18,
    18,
    18,
    0
  ],
  "n": [
    0,
    0,
    30,
    38,
    34,
    34,
    34,
    34,
    0
  ],
  "o": [
    0,
    0,
    28,
    34,
    34,
    34,
    34,
    28,
    0
  ],
  "p": [
    0,
    0,
    30,
    34,
    34,
    34,
    34,
    30,
    2
  ],
  "q": [
    0,
    0,
    60,
    34,
    34,
    34,
    34,
    60,
    32
  ],
  "r": [
    0,
    0,
    14,
    2,
    2,
    2,
    2,
    2,
    0
  ],
  "s": [
    0,
    0,
    14,
    18,
    6,
    24,
    18,
    30,
    0
  ],
  "t": [
    2,
    2,
    7,
    2,
    2,
    2,
    2,
    6,
    0
  ],
  "u": [
    0,
    0,
    34,
    34,
    34,
    34,
    50,
    60,
    0
  ],
  "v": [
    0,
    0,
    17,
    17,
    10,
    10,
    10,
    4,
    0
  ],
  "w": [
    0,
    0,
    25,
    25,
    26,
    22,
    38,
    36,
    0
  ],
  "x": [
    0,
    0,
    4,
    5,
    2,
    3,
    5,
    4,
    0
  ],
  "y": [
    0,
    0,
    17,
    17,
    10,
    10,
    10,
    4,
    4
  ],
  "z": [
    0,
    0,
    30,
    16,
    8,
    4,
    2,
    30,
    0
  ],
  "{": [
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    6
  ],
  "|": [
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2
  ],
  "}": [
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    2,
    3
  ],
  "~": [
    0,
    0,
    0,
    0,
    22,
    26,
    0,
    0,
    0
  ]
};
var width = 400;
var height = 390;
var stride = width * 3 + 1;
function crc32(bytes) {
  let crc = -1;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = crc >>> 1 ^ 3988292384 & -(crc & 1);
  }
  return ~crc;
}
__name(crc32, "crc32");
__name2(crc32, "crc32");
__name22(crc32, "crc32");
__name222(crc32, "crc32");
function chunk(type, data) {
  const bytes = new Uint8Array(data.length + 12);
  const view = new DataView(bytes.buffer);
  view.setUint32(0, data.length);
  bytes.set(new TextEncoder().encode(type), 4);
  bytes.set(data, 8);
  view.setUint32(bytes.length - 4, crc32(bytes.subarray(4, bytes.length - 4)));
  return bytes;
}
__name(chunk, "chunk");
__name2(chunk, "chunk");
__name22(chunk, "chunk");
__name222(chunk, "chunk");
function drawText(pixels, text, y, scale, color) {
  const label = text.normalize("NFKD").replace(/\p{Mark}/gu, "").slice(0, Math.floor(376 / (6 * scale)));
  const start = Math.floor((width - label.length * 6 * scale) / 2);
  for (let i = 0; i < label.length; i++) {
    const rows = card_font_default[label[i]] || card_font_default["?"];
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 6; col++) {
        if (!(rows[row] & 1 << col)) continue;
        for (let dy = 0; dy < scale; dy++) {
          for (let dx = 0; dx < scale; dx++) {
            const x = start + (i * 6 + col) * scale + dx;
            pixels.set(color, (y + row * scale + dy) * stride + 1 + x * 3);
          }
        }
      }
    }
  }
}
__name(drawText, "drawText");
__name2(drawText, "drawText");
__name22(drawText, "drawText");
__name222(drawText, "drawText");
async function renderCardPng({ name, position, stars, photo }) {
  let image;
  if (photo) {
    try {
      image = jpeg_decoder_default(
        Uint8Array.from(atob(photo.split(",")[1]), (char) => char.charCodeAt(0)),
        { useTArray: true, formatAsRGBA: false, maxResolutionInMP: 2, maxMemoryUsageInMB: 32 }
      );
    } catch {
    }
  }
  const pixels = new Uint8Array(height * stride);
  const green = [16, 38, 30];
  const light = [220, 233, 226];
  const silhouette = [66, 100, 90];
  const gold = [223, 189, 107];
  const side = image ? Math.min(image.width, image.height) : 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let color = green;
      const distance = (x - 200) ** 2 + (y - 170) ** 2;
      if (distance <= 91 ** 2) {
        color = light;
        if (image && distance <= 90 ** 2) {
          const sx = Math.floor((image.width - side) / 2 + (x - 110) * side / 181);
          const sy = Math.floor((image.height - side) / 2 + (y - 80) * side / 181);
          const index = (sy * image.width + sx) * 3;
          color = image.data.subarray(index, index + 3);
        } else if (!image && ((x - 200) ** 2 + (y - 145) ** 2 <= 34 ** 2 || (x - 200) ** 2 / 60 ** 2 + (y - 231) ** 2 / 42 ** 2 <= 1)) {
          color = silhouette;
        }
      }
      pixels.set(color, y * stride + 1 + x * 3);
    }
  }
  drawText(pixels, "GRANDE AMORE FC", 27, 3, gold);
  drawText(pixels, name, 275, name.length <= 20 ? 3 : 2, [255, 255, 255]);
  drawText(pixels, position, 311, 2, light);
  drawText(pixels, stars + " / 5 stars", 346, 2, gold);
  const header = new Uint8Array(13);
  const view = new DataView(header.buffer);
  view.setUint32(0, width);
  view.setUint32(4, height);
  header.set([8, 2], 8);
  const compressed = new Blob([pixels]).stream().pipeThrough(new CompressionStream("deflate"));
  const data = new Uint8Array(await new Response(compressed).arrayBuffer());
  const chunks = [Uint8Array.of(137, 80, 78, 71, 13, 10, 26, 10), chunk("IHDR", header), chunk("IDAT", data), chunk("IEND", new Uint8Array())];
  let binary = "";
  for (const bytes of chunks) {
    for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  }
  return btoa(binary);
}
__name(renderCardPng, "renderCardPng");
__name2(renderCardPng, "renderCardPng");
__name22(renderCardPng, "renderCardPng");
__name222(renderCardPng, "renderCardPng");
var liveSite = "https://andrelgesing.github.io/GrandeAmore";
var ratingsOrigin = "https://grande-amore-ratings.andrelgesing.workers.dev";
var origin = "https://grande-amore-pilot.andrelgesing.workers.dev";
var pagesOrigin = "https://andrelgesing.github.io";
var callback = origin + "/account-api/google-callback";
var mime = { html: "text/html", js: "text/javascript", css: "text/css", svg: "image/svg+xml" };
var mvpPoll = mvpConfig.poll;
var mvpCandidates = new Set(mvpConfig.teams.flatMap((team) => team.names));
var roles = ["GK", "CB", "CM", "ST"];
var roster = new Map([...pages_default["players.js"].split("const jokes")[0].matchAll(/\[\s*['"]([^'"]+)['"]\s*,\s*['"]([A-Z/]+)['"]\s*,\s*(\d+)(?:\s*,\s*['"](players\/[^'"]+)['"])?/g)].map(([, name, position, elo, photo]) => [name, { name, position, elo: Number(elo), photo }]));
roster.set("Ronan", {"name": "Ronan", "position": "ST", "elo": 1000});
roster.set("Abdi", {"name": "Abdi", "position": "CM", "elo": 1000});
roster.set("Constantin", {"name": "Constantin", "position": "CB", "elo": 1000});
roster.set("Elsio", {"name": "Elsio", "position": "GK/CB/CM", "elo": 1000});
roster.set("Alessandro", {"name": "Alessandro", "position": "CB", "elo": 1000});
roster.set("Gleb", { name: "Gleb", position: "CM", elo: 1e3 });
var InputError = class extends Error {
  static {
    __name(this, "InputError");
  }
  static {
    __name2(this, "InputError");
  }
  static {
    __name22(this, "InputError");
  }
  static {
    __name222(this, "InputError");
  }
};
function check(condition, message) {
  if (!condition) throw new InputError(message);
}
__name(check, "check");
__name2(check, "check");
__name22(check, "check");
__name222(check, "check");
function string(value, max) {
  check(typeof value === "string" && value.trim() && value.trim().length <= max, "Enter a valid value.");
  return value.trim();
}
__name(string, "string");
__name2(string, "string");
__name22(string, "string");
__name222(string, "string");
function cookie(request, key) {
  return request.headers.get("Cookie")?.split(";").map((item) => item.trim()).find((item) => item.startsWith(key + "="))?.slice(key.length + 1) || "";
}
__name(cookie, "cookie");
__name2(cookie, "cookie");
__name22(cookie, "cookie");
__name222(cookie, "cookie");
function setCookie(key, value, age) {
  return `__Host-${key}=${value}; Max-Age=${age}; Path=/; Secure; HttpOnly; SameSite=Lax`;
}
__name(setCookie, "setCookie");
__name2(setCookie, "setCookie");
__name22(setCookie, "setCookie");
__name222(setCookie, "setCookie");
function reply(value, status = 200, cookies = []) {
  const headers = new Headers({ "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
  for (const item of cookies) headers.append("Set-Cookie", item);
  return Response.json(value, { status, headers });
}
__name(reply, "reply");
__name2(reply, "reply");
__name22(reply, "reply");
__name222(reply, "reply");
function redirect(location, cookies = []) {
  const headers = new Headers({ Location: location, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" });
  for (const item of cookies) headers.append("Set-Cookie", item);
  return new Response(null, { status: 303, headers });
}
__name(redirect, "redirect");
__name2(redirect, "redirect");
__name22(redirect, "redirect");
__name222(redirect, "redirect");
function randomToken() {
  return crypto.randomUUID().replaceAll("-", "") + crypto.randomUUID().replaceAll("-", "");
}
__name(randomToken, "randomToken");
__name2(randomToken, "randomToken");
__name22(randomToken, "randomToken");
__name222(randomToken, "randomToken");
async function challenge(verifier) {
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  return btoa(String.fromCharCode(...hash)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}
__name(challenge, "challenge");
__name2(challenge, "challenge");
__name22(challenge, "challenge");
__name222(challenge, "challenge");
async function readBody(request) {
  check(request.headers.get("Content-Type")?.split(";")[0] === "application/json" && request.body, "Expected JSON.");
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let body = "";
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 38e4) {
        await reader.cancel();
        throw new InputError("Request is too large.");
      }
      body += decoder.decode(value, { stream: true });
    }
    const data = JSON.parse(body + decoder.decode());
    check(data && typeof data === "object" && !Array.isArray(data), "Expected a JSON object.");
    return data;
  } finally {
    reader.releaseLock();
  }
}
__name(readBody, "readBody");
__name2(readBody, "readBody");
__name22(readBody, "readBody");
__name222(readBody, "readBody");
function profileFields(data) {
  const { positions, stats, photo } = data;
  check(Array.isArray(positions) && positions.length <= 4 && positions.every((position) => roles.includes(position)) && new Set(positions).size === positions.length, "Choose valid positions.");
  check(Array.isArray(stats) && stats.length >= 2 && stats.length <= 8, "Enter valid joke stats.");
  const jokes = stats.map((stat) => {
    check(stat && Number.isInteger(stat.rating) && stat.rating >= 0 && stat.rating <= 5, "Choose 0 to 5 joke stars.");
    return { label: string(stat.label, 70), rating: stat.rating };
  });
  const fields = { cardPositions: positions, position: positions.join("/"), stats: jokes };
  if (photo) {
    const prefix = "data:image/jpeg;base64,";
    check(typeof photo === "string" && photo.length <= 35e4 && photo.startsWith(prefix), "Choose a smaller JPEG.");
    let bytes;
    try {
      bytes = atob(photo.slice(prefix.length));
    } catch {
      throw new InputError("Invalid JPEG.");
    }
    check(bytes.startsWith("\xFF\xD8\xFF") && bytes.endsWith("\xFF\xD9"), "Invalid JPEG.");
    fields.photo = photo;
  }
  return fields;
}
__name(profileFields, "profileFields");
__name2(profileFields, "profileFields");
__name22(profileFields, "profileFields");
__name222(profileFields, "profileFields");
var SquadAccounts = class extends DurableObject {
  static {
    __name(this, "SquadAccounts");
  }
  static {
    __name2(this, "SquadAccounts");
  }
  static {
    __name22(this, "SquadAccounts");
  }
  static {
    __name222(this, "SquadAccounts");
  }
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS users (subject TEXT PRIMARY KEY, nickname TEXT NOT NULL, admin INTEGER NOT NULL, player TEXT UNIQUE);
      CREATE TABLE IF NOT EXISTS contact_emails (subject TEXT PRIMARY KEY, email TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, subject TEXT NOT NULL, expires INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS flows (state TEXT PRIMARY KEY, verifier TEXT NOT NULL, expires INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS mvp_votes (poll TEXT NOT NULL, subject TEXT NOT NULL, player TEXT NOT NULL, PRIMARY KEY (poll, subject));
      CREATE TABLE IF NOT EXISTS profiles (player TEXT PRIMARY KEY, data TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS requests (id INTEGER PRIMARY KEY, player TEXT NOT NULL, name TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending');
      CREATE UNIQUE INDEX IF NOT EXISTS pending_rename ON requests(player) WHERE status = 'pending';
    `);
  }
  first(query, ...args) {
    return this.sql.exec(query, ...args).toArray()[0];
  }
  startFlow(state, verifier) {
    this.sql.exec("DELETE FROM flows WHERE expires <= ?", Date.now());
    this.sql.exec("INSERT INTO flows VALUES (?, ?, ?)", state, verifier, Date.now() + 6e5);
  }
  takeFlow(state) {
    return this.first("DELETE FROM flows WHERE state = ? AND expires > ? RETURNING verifier", state, Date.now())?.verifier ?? null;
  }
  startSession(subject, nickname, admin, email) {
    const token = randomToken();
    const firstSignIn = this.ctx.storage.transactionSync(() => {
      const isNew = !this.first("SELECT 1 FROM users WHERE subject = ?", subject);
      this.sql.exec("INSERT INTO users (subject,nickname,admin) VALUES (?,?,?) ON CONFLICT(subject) DO UPDATE SET nickname=excluded.nickname,admin=excluded.admin", subject, nickname, Number(admin));
      this.sql.exec("INSERT OR REPLACE INTO contact_emails VALUES (?,?)", subject, email);
      this.sql.exec("DELETE FROM sessions WHERE expires <= ?", Date.now());
      this.sql.exec("INSERT INTO sessions VALUES (?,?,?)", token, subject, Date.now() + 864e5);
      return isNew;
    });
    return { token, firstSignIn };
  }
  profile(player) {
    return JSON.parse(this.first("SELECT data FROM profiles WHERE player = ?", player)?.data || "{}");
  }
  save(player, data) {
    this.sql.exec("INSERT OR REPLACE INTO profiles VALUES (?,?)", player, JSON.stringify(data));
  }
  run(token, action, data) {
    try {
      return this.ctx.storage.transactionSync(() => this.route(token, action, data));
    } catch (error) {
      if (error instanceof InputError) return { error: error.message };
      throw error;
    }
  }
  route(token, action, data) {
    const user = this.first("SELECT users.* FROM users JOIN sessions USING (subject) WHERE token = ? AND expires > ?", token, Date.now());
    if (action === "state") {
      const profiles = Object.fromEntries(this.sql.exec("SELECT * FROM profiles").toArray().map((row) => [row.player, JSON.parse(row.data)]));
      const claimed = this.sql.exec("SELECT player FROM users WHERE player IS NOT NULL").toArray().map((row) => row.player);
      const requests = user?.admin ? this.sql.exec("SELECT * FROM requests WHERE status = 'pending'").toArray() : [];
      return {
        user: user ? { nickname: user.nickname, player: user.player, admin: user.admin } : null,
        profiles,
        claimed,
        requests,
        rename: user?.player ? this.first("SELECT name,status FROM requests WHERE player = ? ORDER BY id DESC", user.player) ?? null : null
      };
    }
    check(user, "Please sign in.");
    if (action === "mvp-state" || action === "mvp-vote") {
      if (action === "mvp-vote") {
        const legacyBallot = mvpPoll === "2026-11-15-official" && !mvpConfig.showOnHome && data.poll === void 0;
        check(data.poll === mvpPoll || legacyBallot, "This ballot has changed. Reload the page and try again.");
        check(!mvpConfig.closed, "Voting is closed.");
        check(mvpCandidates.has(data.player), "Choose a player from today's teams.");
        this.sql.exec("INSERT OR IGNORE INTO mvp_votes(poll,subject,player) VALUES(?,?,?)", mvpPoll, user.subject, data.player);
      }
      const totals = Object.fromEntries(this.sql.exec("SELECT player, COUNT(*) AS total FROM mvp_votes WHERE poll=? GROUP BY player", mvpPoll).toArray().map((row) => [row.player, row.total]));
      return { poll: mvpPoll, closed: mvpConfig.closed, totals, choice: this.first("SELECT player FROM mvp_votes WHERE poll=? AND subject=?", mvpPoll, user.subject) || null };
    }
    if (action === "logout") {
      this.sql.exec("DELETE FROM sessions WHERE token = ?", token);
      return {};
    }
    if (action === "claim") {
      const player = string(data.player, 128);
      check(!user.player && roster.has(player), "This account already has a card, or the player is unknown.");
      check(!this.first("SELECT 1 FROM users WHERE player = ?", player), "That card has already been claimed.");
      this.sql.exec("UPDATE users SET player = ? WHERE subject = ?", player, user.subject);
      return { claimAlert: {
        nickname: user.nickname,
        email: this.first("SELECT email FROM contact_emails WHERE subject = ?", user.subject)?.email || "",
        player,
        card: { ...roster.get(player), ...this.profile(player) }
      } };
    }
    if (action === "create-player") {
      check(!user.player, "This account already has a card.");
      check(Number.isInteger(data.rating) && data.rating >= 2 && data.rating <= 4, "Choose 2 to 4 starting stars.");
      const player = "pilot-player-" + crypto.randomUUID();
      this.save(player, { ...profileFields(data), created: true, name: string(data.name, 48), initialRating: data.rating });
      this.sql.exec("UPDATE users SET player = ? WHERE subject = ?", player, user.subject);
      return { enrollment: { player, stars: data.rating } };
    }
    if (action === "review" || action === "unclaim") {
      check(user.admin, "Admin access required.");
      if (action === "unclaim") {
        const player = string(data.player, 128);
        check(roster.has(player), "Only existing squad cards can be released.");
        this.sql.exec("UPDATE users SET player = NULL WHERE player = ?", player);
        this.sql.exec("UPDATE requests SET status = 'declined' WHERE player = ? AND status = 'pending'", player);
        return {};
      }
      const request = Number.isInteger(data.id) && this.first("SELECT * FROM requests WHERE id = ? AND status = 'pending'", data.id);
      check(request && ["approved", "declined"].includes(data.decision), "This request is no longer pending.");
      if (data.decision === "approved") this.save(request.player, { ...this.profile(request.player), name: request.name });
      this.sql.exec("UPDATE requests SET status = ? WHERE id = ?", data.decision, data.id);
      return {};
    }
    check(user.player, "Claim a card before editing.");
    const profile = this.profile(user.player);
    if (action === "edit") {
      this.save(user.player, { ...profile, ...profileFields(data) });
    } else if (action === "rename") {
      const name = string(data.name, 48);
      check(name !== (profile.name ?? user.player), "Enter a different card name.");
      check(!this.first("SELECT 1 FROM requests WHERE player = ? AND status = 'pending'", user.player), "A rename is already pending.");
      this.sql.exec("INSERT INTO requests (player,name) VALUES (?,?)", user.player, name);
    } else {
      throw new InputError("Unknown action.");
    }
    return {};
  }
};
async function sendSignInAlert(env, name, email, card) {
  try {
    const response = await fetch(env.SIGN_IN_ALERT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: env.SIGN_IN_ALERT_SECRET, name, email, card }),
      signal: AbortSignal.timeout(15e3)
    });
    if (!response.ok || (await response.json()).sent !== true) {
      console.warn("First sign-in alert was not sent.");
      return false;
    }
    return true;
  } catch {
    console.warn("First sign-in alert request failed.");
    return false;
  }
}
__name(sendSignInAlert, "sendSignInAlert");
__name2(sendSignInAlert, "sendSignInAlert");
__name22(sendSignInAlert, "sendSignInAlert");
__name222(sendSignInAlert, "sendSignInAlert");
async function cardPhoto(photo) {
  if (!photo) return "";
  if (photo.startsWith("data:image/jpeg;base64,")) return photo;
  if (!/^players\/[\w.-]+\.jpe?g$/i.test(photo)) return "";
  try {
    const response = await fetch(liveSite + "/" + photo, { signal: AbortSignal.timeout(4e3) });
    if (!response.ok || !response.body || !response.headers.get("Content-Type")?.startsWith("image/jpeg")) return "";
    const reader = response.body.getReader();
    let bytes = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) return "data:image/jpeg;base64," + btoa(bytes);
      if (bytes.length + value.length > 25e4) {
        await reader.cancel();
        return "";
      }
      for (let i = 0; i < value.length; i += 8192) bytes += String.fromCharCode(...value.subarray(i, i + 8192));
    }
  } catch {
    return "";
  }
}
__name(cardPhoto, "cardPhoto");
__name2(cardPhoto, "cardPhoto");
__name22(cardPhoto, "cardPhoto");
__name222(cardPhoto, "cardPhoto");
async function sendClaimAlert(env, claim) {
  const { card } = claim;
  let elo = card.elo;
  try {
    const response = await env.LIVE_RATINGS.fetch(ratingsOrigin + "/ratings");
    if (response.ok) {
      const { ratings } = await response.json();
      const aliases = { Fabien: "@Fabien Vjaceslavs", Paolo: "Paolo (pac)", Alexandre: "Alexander" };
      elo = ratings[aliases[claim.player] || claim.player]?.elo ?? elo;
    }
  } catch {
    console.warn("Live rating unavailable for claim alert.");
  }
  const stars = Math.round(Math.max(1, Math.min(5, (elo - 400) / 200)) * 2) / 2;
  const photo = await cardPhoto(card.photo);
  const position = card.cardPositions?.join(" / ") || card.position;
  const png = await renderCardPng({ name: card.name, position, stars, photo });
  return sendSignInAlert(env, claim.nickname, claim.email, { name: card.name, png });
}
__name(sendClaimAlert, "sendClaimAlert");
__name2(sendClaimAlert, "sendClaimAlert");
__name22(sendClaimAlert, "sendClaimAlert");
__name222(sendClaimAlert, "sendClaimAlert");
async function enrollPlayer(env, { player, stars }) {
  if (env.PUBLIC_SITE !== "1") return;
  try {
    const rankings = env.LIVE_RANKINGS.getByName("grande-amore");
    const response = await rankings.fetch("https://internal/internal/enroll-player", {
      method: "POST",
      body: JSON.stringify({ player, stars })
    });
    if (!response.ok) console.warn("Player Elo enrollment failed", { status: response.status });
    await response.body?.cancel();
  } catch {
    console.warn("Player Elo enrollment unavailable.");
  }
}
__name(enrollPlayer, "enrollPlayer");
__name2(enrollPlayer, "enrollPlayer");
__name22(enrollPlayer, "enrollPlayer");
__name222(enrollPlayer, "enrollPlayer");
async function account(request, env, url, ctx) {
  const action = url.pathname.split("/").at(-1);
  if (action === "mvp-config") {
    if (request.method !== "GET") return reply({ error: "Method not allowed." }, 405);
    return reply(mvpConfig.showOnHome ? mvpConfig : { showOnHome: false });
  }
  const store = env.ACCOUNTS.getByName("grande-amore-pilot");
  const ready = Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET);
  const fromPages = request.headers.get("Origin") === pagesOrigin;
  const session = fromPages ? (request.headers.get("Authorization") || "").match(/^Bearer ([a-f0-9]{64})$/)?.[1] || "" : cookie(request, "__Host-ga_session");
  if (action === "mvp") {
    if (!["GET", "POST"].includes(request.method)) return reply({ error: "Method not allowed." }, 405);
    if (request.method === "POST" && ![origin, pagesOrigin].includes(request.headers.get("Origin"))) return reply({ error: "Forbidden." }, 403);
    const state = await store.run(session, "state", {});
    if (!state.user) return reply({ error: "Please sign in to vote." }, 401);
    try {
      const body = request.method === "POST" ? await readBody(request) : {};
      const result = await store.run(session, request.method === "POST" ? "mvp-vote" : "mvp-state", body);
      return reply(result, result.error ? 400 : 200);
    } catch (error) {
      if (error instanceof InputError || error instanceof SyntaxError) return reply({ error: "Invalid vote." }, 400);
      console.error("MVP request failed");
      return reply({ error: "Voting is temporarily unavailable. Please try again." }, 503);
    }
  }
  if (request.method === "GET") {
    if (action === "state") {
      const state = await store.run(session, action, {});
      const player = state.user?.player;
      const profile = player && state.profiles[player];
      if (profile?.created) await enrollPlayer(env, { player, stars: profile.initialRating });
      return reply({ ...state, googleReady: ready, testMode: false });
    }
    if ((action === "google" || action === "preview-google") && ready) {
      const state = randomToken();
      const verifier = randomToken();
      const proof = url.searchParams.get("proof");
      if (proof && !/^[A-Za-z0-9_-]{43}$/.test(proof)) return reply({ error: "Invalid sign-in request." }, 400);
      const previewFlow = url.searchParams.get("flow") || "";
      if (action === "preview-google" && (!proof || previewFlow && !/^[a-f0-9]{64}$/.test(previewFlow))) return reply({ error: "Invalid preview sign-in request." }, 400);
      await store.startFlow(state, proof ? verifier + "." + proof + (action === "preview-google" ? (url.searchParams.get("app") === "main" ? ".main." : ".v2.") + previewFlow : "") : verifier);
      const query = new URLSearchParams({
        client_id: env.GOOGLE_CLIENT_ID,
        redirect_uri: callback,
        response_type: "code",
        scope: "openid email profile",
        state,
        code_challenge: await challenge(verifier),
        code_challenge_method: "S256",
        prompt: "select_account"
      });
      return redirect("https://accounts.google.com/o/oauth2/v2/auth?" + query, [setCookie("ga_oauth", state, 600)]);
    }
    if (action === "google-callback" && ready) {
      const expired = setCookie("ga_oauth", "", 0);
      try {
        const state = url.searchParams.get("state");
        const code = url.searchParams.get("code");
        const flow = state && code && state === cookie(request, "__Host-ga_oauth") && await store.takeFlow(state);
        if (!flow) return redirect("/?sign-in=failed", [expired]);
        const [verifier, proof, returnApp, returnFlow] = flow.split(".");
        const exchange = await fetch("https://oauth2.googleapis.com/token", {
          method: "POST",
          body: new URLSearchParams({
            client_id: env.GOOGLE_CLIENT_ID,
            client_secret: env.GOOGLE_CLIENT_SECRET,
            redirect_uri: callback,
            grant_type: "authorization_code",
            code_verifier: verifier,
            code
          })
        });
        if (!exchange.ok) return redirect("/?sign-in=failed", [expired]);
        const { access_token: accessToken } = await exchange.json();
        if (!accessToken) return redirect("/?sign-in=failed", [expired]);
        const response = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { Authorization: "Bearer " + accessToken } });
        if (!response.ok) return redirect("/?sign-in=failed", [expired]);
        const identity = await response.json();
        const email = identity.email?.toLowerCase();
        const admin = email === "andrelgesing@gmail.com";
        const testers = (env.PILOT_EMAILS || "").toLowerCase().split(",").map((value) => value.trim());
        const allowed = env.PUBLIC_SITE === "1" || admin || testers.includes(email);
        if (identity.email_verified !== true || typeof identity.sub !== "string" || !identity.sub || !email || !allowed) {
          return redirect("/?sign-in=restricted", [expired]);
        }
        const name = identity.name || "My account";
        const { token, firstSignIn } = await store.startSession(identity.sub, name, admin, email);
        if (firstSignIn && env.SIGN_IN_ALERT_URL && env.SIGN_IN_ALERT_SECRET) {
          ctx.waitUntil(sendSignInAlert(env, name, email));
        }
        if (proof) {
          const handoff = randomToken();
          if (returnApp === "v2" || returnApp === "main") {
            await store.startFlow("handoff-v2:" + handoff + ":" + proof, token);
            return redirect((returnApp === "main" ? "https://grande-amore-app.andrelgesing.workers.dev" : "https://grande-amore-v2-preview.andrelgesing.workers.dev") + "/auth/callback?code=" + handoff + (/^[a-f0-9]{64}$/.test(returnFlow || "") ? "&flow=" + returnFlow : ""), [expired]);
          }
          await store.startFlow("handoff:" + handoff + ":" + proof, token);
          return redirect(liveSite + "/?sign-in=success#ga-code=" + handoff, [expired]);
        }
        return redirect("/?sign-in=success", [expired, setCookie("ga_session", token, 86400)]);
      } catch {
        return redirect("/?sign-in=failed", [expired]);
      }
    }
    return reply({ error: "Unknown account endpoint." }, 404);
  }
  if (request.method !== "POST" || request.headers.get("Origin") !== origin && !fromPages) return reply({ error: "Forbidden." }, 403);
  try {
    const data = await readBody(request);
    if (action === "exchange" && fromPages) {
      const { code, verifier } = data;
      if (!/^[a-f0-9]{64}$/.test(code) || !/^[a-f0-9]{64}$/.test(verifier)) return reply({ error: "Invalid sign-in code." }, 400);
      const token = await store.takeFlow("handoff:" + code + ":" + await challenge(verifier));
      return token ? reply({ token }) : reply({ error: "Sign-in expired. Please try again." }, 400);
    }
    if (action === "test-sign-in-alert") {
      const { user } = await store.run(session, "state", {});
      if (!user?.admin) return reply({ error: "Admin access required." }, 403);
      if (!env.SIGN_IN_ALERT_URL || !env.SIGN_IN_ALERT_SECRET) return reply({ error: "Email alerts are not configured." }, 503);
      const sent = await sendClaimAlert(env, {
        nickname: "Grande Amore test alert",
        email: "andrelgesing@gmail.com",
        player: "Andre",
        card: roster.get("Andre")
      });
      return sent ? reply({ sent }) : reply({ error: "Google could not send the test email." }, 502);
    }
    const { claimAlert, enrollment, ...result } = await store.run(session, action, data);
    if (enrollment) await enrollPlayer(env, enrollment);
    if (claimAlert && env.SIGN_IN_ALERT_URL && env.SIGN_IN_ALERT_SECRET) {
      ctx.waitUntil(sendClaimAlert(env, claimAlert));
    }
    return reply(result, result.error ? 400 : 200, action === "logout" && !result.error ? [setCookie("ga_session", "", 0)] : []);
  } catch (error) {
    if (error instanceof InputError || error instanceof SyntaxError) return reply({ error: "Invalid request." }, 400);
    console.error("Pilot account operation failed", { action });
    return reply({ error: "The account service could not complete the request." }, 500);
  }
}
__name(account, "account");
__name2(account, "account");
__name22(account, "account");
__name222(account, "account");
var worker_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.origin !== origin) return new Response("Use the pilot URL.", { status: 404 });
    const cors = request.headers.get("Origin") === pagesOrigin;
    if (cors && (url.pathname.startsWith("/account-api/") || url.pathname.startsWith("/shared-ratings/"))) {
      const headers = { "Access-Control-Allow-Origin": pagesOrigin, "Access-Control-Allow-Headers": "Authorization, Content-Type", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", Vary: "Origin" };
      if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
      const response = await handle(request, env, url, ctx);
      const result = new Response(response.body, response);
      for (const [key, value] of Object.entries(headers)) result.headers.set(key, value);
      return result;
    }
    return handle(request, env, url, ctx);
  }
};
async function handle(request, env, url, ctx) {
  if (url.pathname.startsWith("/account-api/")) return account(request, env, url, ctx);
  if (env.PUBLIC_SITE === "1" && url.pathname === "/shared-ratings/votes" && request.method === "POST") {
    if (![origin, pagesOrigin].includes(request.headers.get("Origin"))) return reply({ error: "Forbidden." }, 403);
    let vote;
    try {
      vote = await readBody(request);
    } catch {
      return reply({ error: "Invalid vote." }, 400);
    }
    return env.LIVE_RATINGS.fetch(ratingsOrigin + "/votes", {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: new URL(liveSite).origin },
      body: JSON.stringify(vote)
    });
  }
  if (!["GET", "HEAD"].includes(request.method)) return new Response(null, { status: 405 });
  const path = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
  if (path === "config.js" && env.PUBLIC_SITE === "1") {
    return new Response(request.method === "HEAD" ? null : "const RATINGS_API = '/shared-ratings';\n", {
      headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-cache" }
    });
  }
  if (Object.hasOwn(pages_default, path)) {
    const type = mime[path.split(".").at(-1)];
    return new Response(request.method === "HEAD" ? null : path === "index.html" ? pages_default[path].replace("<body>", '<body><aside style="padding:14px;background:#d4fc67;color:#10261e;text-align:center"><a href="https://grande-amore-app.andrelgesing.workers.dev" style="color:inherit;font-weight:bold">Open the Grande Amore app \u2197</a> \xB7 This account site remains available as a fallback.</aside>') : pages_default[path], {
      headers: {
        "Content-Type": type + "; charset=utf-8",
        "Cache-Control": "no-cache",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
        "X-Frame-Options": "DENY",
        ...env.PUBLIC_SITE === "1" ? {} : { "X-Robots-Tag": "noindex" }
      }
    });
  }
  if (url.pathname === "/shared-ratings/ratings" || url.pathname === "/pilot-ratings") {
    const upstream = await env.LIVE_RATINGS.fetch(ratingsOrigin + "/ratings");
    return new Response(request.method === "HEAD" ? null : upstream.body, {
      status: upstream.status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
    });
  }
  if (!/\.(?:js|css|png|jpg|jpeg|webp|gif|svg|mp4|woff2|ico)$/i.test(path)) return new Response(null, { status: 404 });
  const headers = new Headers();
  if (request.headers.has("Range")) headers.set("Range", request.headers.get("Range"));
  return fetch(liveSite + "/" + path + url.search, { method: request.method, headers, redirect: "manual" });
}
__name(handle, "handle");
__name2(handle, "handle");
__name22(handle, "handle");
__name222(handle, "handle");
export {
  SquadAccounts,
  worker_default as default
};
//# sourceMappingURL=worker-v2-handoff.js.map
