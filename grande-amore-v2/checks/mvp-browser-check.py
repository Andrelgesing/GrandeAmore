"""Local-only anonymous MVP flow. All API requests are synthetic, never production."""
import asyncio
import json
import os
from pathlib import Path
import shutil
from playwright.async_api import async_playwright

APP = Path(__file__).resolve().parents[1]
LINEUPS = json.loads((APP / 'assets/teams/2026-12-13/lineups.json').read_text())
CONFIG = {'poll': 'mvp-2026-12-13', 'date': '2026-12-13', 'type': 'Tournament', 'closed': False,
          'showOnHome': True, 'playerNames': {'pilot-player-dad61ee5-4951-4ca4-b7dd-faf4e557f6d5': 'Almog Dash'},
          'teams': [{'name': team['name'], 'names': [p['id'] for p in team['members']]} for team in LINEUPS['teams']]}

async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(executable_path=shutil.which('chromium'), headless=True, args=['--no-sandbox'])
        for width in [1440, 390]:
            context = await browser.new_context(viewport={'width': width, 'height': 900}, service_workers='block')
            page = await context.new_page()
            votes, errors, old_poll_requests, posts = {}, [], [], []
            fail_next = width == 390

            async def route_request(route):
                nonlocal fail_next
                url = route.request.url
                if '/config.js' in url:
                    return await route.fulfill(content_type='text/javascript', body="const PUBLIC_APP=true;const RATINGS_API='';")
                if '/mvp-api/' in url:
                    if '/config' in url:
                        return await route.fulfill(json=CONFIG)
                    from urllib.parse import urlparse, parse_qs
                    voter = parse_qs(urlparse(url).query).get('voter', [''])[0]
                    if route.request.method == 'POST':
                        body = route.request.post_data_json
                        posts.append(body)
                        if fail_next:
                            fail_next = False
                            return await route.fulfill(status=503, json={'error': 'Temporary test failure. Retry your choice.'})
                        voter = body['voter']
                        votes.setdefault(voter, body['player'])
                    totals = {}
                    for player in votes.values():
                        totals[player] = totals.get(player, 0) + 1
                    return await route.fulfill(json={'poll': CONFIG['poll'], 'closed': False, 'totals': totals,
                                                     'choice': {'player': votes[voter]} if voter in votes else None})
                if '/account-api/mvp' in url:
                    old_poll_requests.append(url)
                    return await route.fulfill(status=500, json={'error': 'Old account poll must not be used'})
                if '/club-api/profiles' in url:
                    return await route.fulfill(json={'profiles': {'Gleb': {'name': 'Gleb', 'photo': 'assets/teams/2026-12-13/gleb-profile.jpg'}}})
                if '/account-api/' in url:
                    return await route.fulfill(json={'user': None, 'profiles': {}})
                return await route.continue_()

            await page.route('**/*', route_request)
            page.on('pageerror', lambda error: errors.append(str(error)))
            await page.goto(os.environ.get('MVP_TEST_ORIGIN', 'http://127.0.0.1:4173')+'/#home', wait_until='networkidle')
            await page.locator('#weekly-mvp-open').wait_for(state='visible')
            assert await page.evaluate("document.querySelector('#weekly-mvp').nextElementSibling.id") == 'arcade'
            assert await page.locator('#fight-options button').count() == 2
            assert 'No account needed' in await page.locator('#weekly-mvp-banner-status').inner_text()
            home_output = APP / 'output' / f'mvp-home-{width}.png'
            home_output.parent.mkdir(exist_ok=True)
            await page.screenshot(path=str(home_output), full_page=True)
            await page.locator('#weekly-mvp-open').click()
            assert await page.locator('.weekly-mvp-tabs button').count() == 4
            assert await page.locator('.weekly-mvp-candidate').count() == 7
            assert await page.locator('[data-player="Enil"] img').count() == 1
            assert await page.locator('[data-player="Alessandro"] .ballot-avatar').inner_text() == 'A'
            await page.get_by_role('tab', name='Team 2', exact=True).click()
            assert await page.locator('[data-player="Gleb"] img').get_attribute('src') == 'assets/teams/2026-12-13/gleb-profile.jpg'
            await page.get_by_role('tab', name='Team 1', exact=True).click()
            await page.locator('[data-player="Enil"]').click()
            await page.locator('#weekly-mvp-continue').click()
            assert await page.locator('#weekly-mvp-confirm img').count() == 1
            await page.get_by_role('button', name='Go back', exact=True).click()
            assert not posts
            await page.locator('#weekly-mvp-continue').click()
            await page.get_by_role('button', name='Confirm vote', exact=True).click()
            if width == 390:
                await page.get_by_text('Temporary test failure. Retry your choice.').wait_for()
                assert not votes
                await page.locator('#weekly-mvp-continue').click()
                await page.get_by_role('button', name='Confirm vote', exact=True).click()
            await page.get_by_text('Vote received.', exact=True).wait_for()
            assert len(votes) == 1
            if width == 390:
                assert posts[0]['voter'] == posts[1]['voter']
            assert await page.locator('.mvp-saved-choice img').count() == 1
            assert await page.locator('.mvp-result img').count() == 1
            await page.reload(wait_until='networkidle')
            await page.locator('#weekly-mvp-open').click()
            await page.get_by_text('Vote received.', exact=True).wait_for()
            assert len(votes) == 1
            assert await page.locator('#weekly-mvp-continue').is_hidden()
            assert not await page.locator('#account-dialog').is_visible()
            assert not await page.evaluate('document.documentElement.scrollWidth > innerWidth')
            assert not old_poll_requests, old_poll_requests
            assert not errors, errors
            output = APP / 'output' / f'mvp-{width}.png'
            output.parent.mkdir(exist_ok=True)
            await page.screenshot(path=str(output), full_page=True)
            print(f'PASS {width}px: anonymous photos, team tabs, cancel/confirm, retry, persisted vote, results and Duels')
            await context.close()
        await browser.close()

if __name__ == '__main__':
    asyncio.run(main())
