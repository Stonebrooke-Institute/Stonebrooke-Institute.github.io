"""Read-only UI regression tests; no database writes or screenshots.

Run against a built preview or the dev server:
    TEST_BASE_URL=http://127.0.0.1:4173 python tests/browser-motion.test.py
Requires Python Playwright with a Chromium build. Set TEST_BROWSER_PATH to use
a specific browser executable; otherwise Playwright's default is used.
"""
import os
import unittest
from playwright.sync_api import sync_playwright, expect

BASE_URL = os.environ.get('TEST_BASE_URL', 'http://127.0.0.1:3000')
BROWSER_PATH = os.environ.get('TEST_BROWSER_PATH')
if BROWSER_PATH is None and os.path.exists('/usr/bin/chromium'):
    BROWSER_PATH = '/usr/bin/chromium'


class MotionWebsiteTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.playwright = sync_playwright().start()
        launch_options = {'headless': True, 'args': ['--no-sandbox']}
        if BROWSER_PATH:
            launch_options['executable_path'] = BROWSER_PATH
        cls.browser = cls.playwright.chromium.launch(**launch_options)

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()

    def setUp(self):
        self.context = self.browser.new_context(viewport={'width': 1280, 'height': 800}, reduced_motion='no-preference')
        self.page = self.context.new_page()
        self.errors = []
        self.page.on('pageerror', lambda error: self.errors.append(str(error)))

    def tearDown(self):
        self.context.close()
        self.assertEqual(self.errors, [], 'No uncaught browser runtime errors')

    def open(self, path='/'):
        self.page.goto(BASE_URL + path, wait_until='domcontentloaded')
        expect(self.page.locator('#content')).to_be_visible()
        # Web fonts can swap after first paint and shift element positions; let
        # layout settle before tests measure boxes for pointer interaction.
        self.page.evaluate("() => document.fonts.ready.then(() => true)")

    def test_scroll_reveal_progress_and_sticky_masthead(self):
        self.open()
        self.page.locator('#mission').scroll_into_view_if_needed()
        expect(self.page.locator('#mission .big')).to_have_class(__import__('re').compile('is-revealed'))
        expect(self.page.locator('#mission .big')).to_have_css('opacity', '1', timeout=4000)
        self.page.wait_for_function("Number(getComputedStyle(document.documentElement).getPropertyValue('--reading-progress')) > 0")
        self.assertAlmostEqual(self.page.locator('.site-masthead').bounding_box()['y'], 0, delta=2)
        self.page.get_by_role('navigation', name='Research page chapters').get_by_role('link', name='Research', exact=True).click()
        expect(self.page).to_have_url(__import__('re').compile('#research$'))
        expect(self.page.locator('.programme').first).to_have_class(__import__('re').compile('is-revealed'))

    def test_faq_keyboard_toggle_and_history(self):
        self.open()
        self.page.locator('.foot-col a[href="/faq"]').click()
        expect(self.page).to_have_url(BASE_URL + '/faq')
        questions = self.page.locator('.faq-question')
        expect(questions).to_have_count(7)
        question = questions.nth(1)
        expect(question).to_have_attribute('aria-expanded', 'false')
        question.focus()
        question.press('Space')
        expect(question).to_have_attribute('aria-expanded', 'true')
        answer = self.page.locator('[id="' + question.get_attribute('aria-controls') + '"]')
        expect(answer).to_have_attribute('aria-hidden', 'false')
        expect(answer).to_have_css('opacity', '1', timeout=3000)
        question.press('Enter')
        expect(question).to_have_attribute('aria-expanded', 'false')
        expect(answer).to_have_attribute('inert', '')
        self.page.go_back()
        expect(self.page.locator('#page-home')).to_be_visible()

    def test_reduced_motion_remains_readable(self):
        self.page.emulate_media(reduced_motion='reduce')
        self.open('/programmes')
        self.assertFalse(self.page.evaluate("document.documentElement.classList.contains('motion-ready')"))
        expect(self.page.locator('.programme-entry').last).to_have_css('opacity', '1')
        self.assertEqual(self.page.locator('.programme-entry').last.evaluate("el => getComputedStyle(el).transform"), 'none')
        self.page.locator('header a[href="/"]').first.click()
        expect(self.page.locator('#page-home h1')).to_be_visible()

    def test_touch_layout_and_direct_hash_routes(self):
        self.page.set_viewport_size({'width': 375, 'height': 812})
        self.open('/#research')
        expect(self.page.locator('.programme').first).to_have_class(__import__('re').compile('is-revealed'))
        self.assertLessEqual(self.page.evaluate('document.documentElement.scrollWidth'), 375)
        self.page.locator('header a[href="/programmes"]').click()
        expect(self.page.locator('h1')).to_have_text('Programmes')
        self.assertLessEqual(self.page.evaluate('document.documentElement.scrollWidth'), 375)

    def test_cinematic_hero_scroll_depth_and_exact_figures(self):
        self.open()
        stage = self.page.locator('.cinematic-hero__stage')
        expect(stage).to_be_visible()
        self.page.evaluate("""() => {
            const track = document.querySelector('.cinematic-hero');
            const stage = document.querySelector('.cinematic-hero__stage');
            const header = document.querySelector('.site-masthead');
            const start = track.getBoundingClientRect().top + scrollY - header.offsetHeight;
            window.scrollTo({top:start + (track.offsetHeight-stage.offsetHeight)*0.9, behavior:'instant'});
        }""")
        self.page.wait_for_function("Number(document.querySelector('.cinematic-hero__stage').style.getPropertyValue('--hero-progress')) > 0.8")
        self.assertGreater(float(stage.evaluate("el => el.style.getPropertyValue('--hero-mission-opacity')")), 0.8)
        self.assertLess(float(stage.evaluate("el => el.style.getPropertyValue('--hero-title-opacity')")), 0.4)
        self.page.locator('.cinematic-hero__cue').click()
        expect(self.page).to_have_url(BASE_URL + '/#mission')
        figures = self.page.locator('.animated-figure > span[aria-hidden="true"]')
        expect(figures).to_have_count(5)
        for index, value in enumerate(['25/27', '0.53', '2.2×', '504', '1.51']):
            figures.nth(index).scroll_into_view_if_needed()
            expect(figures.nth(index)).to_have_text(value, timeout=4000)
            expect(self.page.locator('.figure-readable').nth(index)).to_have_text(value)

    def test_atlas_search_zoom_selection_pan_and_reset(self):
        self.open('/atlas')
        expect(self.page.locator('.atlas-node')).to_have_count(140, timeout=10000)
        expect(self.page.locator('.atlas-source-circle')).to_have_count(420)
        expect(self.page.locator('.atlas-source-line')).to_have_count(140)
        self.page.get_by_role('button', name='Zoom in', exact=True).click()
        expect(self.page.locator('.atlas-zoom')).to_have_text('130%')
        self.page.get_by_label('Find a label').fill('TCGA')
        result = self.page.locator('.atlas-results button').first
        expect(result).to_be_visible()
        label = result.locator('span').first.inner_text()
        result.click()
        expect(result).to_have_attribute('aria-pressed', 'true')
        expect(self.page.locator('.atlas-inspector h3')).to_have_text(label)
        viewport = self.page.locator('.atlas-viewport')
        viewport.scroll_into_view_if_needed()
        box = viewport.bounding_box()
        start = self.page.locator('.atlas-world').get_attribute('style')
        self.page.mouse.move(box['x']+box['width']/2, box['y']+box['height']/2)
        self.page.mouse.down()
        self.page.mouse.move(box['x']+box['width']/2+80, box['y']+box['height']/2+20, steps=6)
        self.page.mouse.up()
        self.assertNotEqual(self.page.locator('.atlas-world').get_attribute('style'), start)
        expect(result).to_have_attribute('aria-pressed', 'true')
        self.page.get_by_role('button', name='Reset view').click()
        expect(self.page.locator('.atlas-zoom')).to_have_text('100%')
        self.page.set_viewport_size({'width':375,'height':812})
        self.assertLessEqual(self.page.evaluate('document.documentElement.scrollWidth'), 375)

    def test_real_downloads_prerendered_metadata_and_404_status(self):
        probe = self.page.request.get(BASE_URL + '/data/ewing-es002').text()
        if '<div id="root"></div>' in probe:
            self.skipTest('Packaging assertions require the production build (pnpm start).')

        for path, content_type, expected_bytes in [
            ('/preprints/ES-002/ES_002.pdf', 'application/pdf', 288115),
            ('/preprints/ES-004/ES_004.pdf', 'application/pdf', 576457),
            ('/preprints/ES-007/ES_007.pdf', 'application/pdf', 270872),
            ('/data/ewing-es002/q_ew2_es002.json', 'application/json', 52486),
            ('/data/ewing-es004/q_ew4_es004.json', 'application/json', 110578),
            ('/code/ewing-es004/es004_rerun.py', None, 19623),
        ]:
            response = self.page.request.get(BASE_URL + path)
            self.assertEqual(response.status, 200, path)
            if content_type:
                self.assertIn(content_type, response.headers.get('content-type', ''), path)
            self.assertEqual(len(response.body()), expected_bytes, path)

        response = self.page.request.get(BASE_URL + '/preprints/ES-007/preprint-ES-007.tex')
        self.assertEqual(response.status, 200)
        self.assertIn('doxorubicin', response.text())

        # Every route is pre-rendered with its own title and canonical URL.
        response = self.page.request.get(BASE_URL + '/data/ewing-es002')
        self.assertEqual(response.status, 200)
        html = response.text()
        self.assertIn('<title>Ewing ES-002 Data — Stonebrooke Institute for Life Sciences</title>', html)
        self.assertIn('<link rel="canonical" href="https://stonebrookeinstitute.org/data/ewing-es002" />', html)
        self.assertIn('Download results (JSON)', html)

        # Unknown paths answer with the 404 view and a real 404 status.
        response = self.page.goto(BASE_URL + '/this-page-does-not-exist')
        self.assertEqual(response.status, 404)
        expect(self.page.locator('h1')).to_have_text('Not Found')
        expect(self.page.locator('meta[name="robots"]')).to_have_attribute('content', 'noindex, nofollow')

        # The mobile masthead scrolls away with the page instead of sticking.
        self.page.set_viewport_size({'width': 390, 'height': 844})
        self.open('/')
        self.page.evaluate("document.querySelector('#research').scrollIntoView({behavior:'instant'})")
        self.page.wait_for_timeout(300)
        masthead = self.page.locator('.site-masthead').bounding_box()
        self.assertLess(masthead['y'] + masthead['height'], 0)


if __name__ == '__main__':
    unittest.main(verbosity=2)
