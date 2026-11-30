import { expect, test } from 'playwright/test'

const routes = [
  ['/', 'Educational Travel in China'],
  ['/programs/school-immersion/', 'Experience Real School Life in China'],
  ['/programs/travel-to-china/', 'Discover China. Learn by Experience.'],
  ['/programs/chinese-language/', 'Build Real Mandarin Skills'],
  ['/services/accommodation/', 'A Place to Settle In'],
] as const

test.describe('static route delivery and SEO', () => {
  for (const [route, heading] of routes) {
    test(`${route} serves its page-specific content and canonical URL`, async ({ page }) => {
      const response = await page.goto(route)
      expect(response?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toContainText(heading)
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://www.mapleleafedutravel.com${route}`,
      )
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/)
      await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(2)
    })
  }

  test('robots and sitemap are emitted with canonical site routes', async ({ request }) => {
    const robots = await request.get('/robots.txt')
    expect(robots.status()).toBe(200)
    expect(await robots.text()).toContain('Sitemap: https://www.mapleleafedutravel.com/sitemap.xml')
    const sitemap = await request.get('/sitemap.xml')
    expect(sitemap.status()).toBe(200)
    expect(await sitemap.text()).toContain('/programs/school-immersion/')
  })

  test('uses the responsive optimized Travel hero and high-priority image hint', async ({ page }) => {
    await page.goto('/programs/travel-to-china/')
    const hero = page.locator('.cultural-hero img.immersion-hero-image')
    await expect(hero).toHaveAttribute('fetchpriority', 'high')
    await expect(hero).toHaveAttribute('sizes', '100vw')
    await expect(hero).toHaveAttribute('srcset', /BJ2A0683-960\.webp 960w/)
  })

  test('desktop program navigation is keyboard reachable and routes correctly', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'PROGRAMS' }).focus()
    const schoolLink = page.locator('.nav-dropdown a[href="/programs/school-immersion"]')
    await expect(schoolLink).toBeVisible()
    await schoolLink.click()
    await expect(page).toHaveURL(/\/programs\/school-immersion\/?$/)
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Experience Real School Life')
  })

  test('site-wide internal navigation destinations resolve in the production build', async ({ page, request }) => {
    const destinations = new Set<string>()
    for (const [route] of routes) {
      await page.goto(route)
      const hrefs = await page.locator('a[href^="/"]').evaluateAll((anchors) =>
        anchors.map((anchor) => (anchor as HTMLAnchorElement).getAttribute('href')).filter(Boolean),
      )
      hrefs.forEach((href) => destinations.add(new URL(href!, 'http://127.0.0.1:4173').pathname))
    }

    const broken: string[] = []
    for (const destination of destinations) {
      const response = await request.get(destination)
      if (response.status() >= 400) broken.push(`${response.status()} ${destination}`)
    }
    expect(broken).toEqual([])
  })
})

test.describe('campus map and accessible photo gallery', () => {
  test('verified campus website links open in a new tab safely', async ({ page }) => {
    await page.goto('/programs/school-immersion/')
    const campusLinks = page.locator('a.campus-network-external[href^="https://"]')
    const links = await campusLinks.all()
    const hrefs = await campusLinks.evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href))
    const directory = 'https://www.mapleleafworldschool.com/china/schools'
    expect(new Set(hrefs.filter((href) => href !== directory)).size).toBe(21)
    for (const link of links) {
      await expect(link).toHaveAttribute('target', '_blank')
      await expect(link).toHaveAttribute('rel', /noopener/)
    }
  })

  test('switches the campus profile without navigating away', async ({ page }) => {
    await page.goto('/programs/school-immersion/')
    await expect(page.locator('.campus-network-status')).toContainText('Shenzhen')
    await page.getByRole('button', { name: 'Chongqing', exact: true }).click()
    await expect(page.locator('.campus-network-status')).toContainText('Chongqing')
    await expect(page).not.toHaveURL(/#/)

    const campusChoice = page.getByLabel('Find a campus')
    await campusChoice.selectOption('tianjin-teda')
    await expect(page.locator('.campus-network-status')).toContainText('Tianjin TEDA')
    const activeCampus = page.locator('.campus-network-card[aria-hidden="false"]')
    await expect(activeCampus.locator('h3')).toContainText('Tianjin TEDA')
    await expect(activeCampus.locator('.campus-network-explore')).toHaveCount(0)
    await expect(activeCampus.locator('.campus-network-focus')).toHaveCount(0)
  })

  test('opens, navigates and closes the Campus Life lightbox from the keyboard', async ({ page }) => {
    await page.goto('/programs/school-immersion/')
    await page.getByRole('button', { name: 'Enlarge Classrooms & Learning Spaces' }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await expect(page.getByText('1 / 7')).toBeVisible()
    await page.keyboard.press('ArrowRight')
    await expect(page.getByText('2 / 7')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })

  test('does not preload the full-resolution home page program video', async ({ page }) => {
    const requestedVideo: string[] = []
    page.on('request', (request) => {
      if (request.url().endsWith('/programs-in-action-web.mp4')) requestedVideo.push(request.url())
    })
    await page.goto('/')
    await expect(page.locator('.program-video-frame video')).toHaveAttribute('preload', 'none')
    expect(requestedVideo).toEqual([])
  })
})

test.describe('responsive layout and runtime errors', () => {
  for (const width of [390, 768, 1440]) {
    test(`primary pages fit a ${width}px viewport`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      for (const [route] of routes) {
        const errors: string[] = []
        page.on('pageerror', (error) => errors.push(error.message))
        page.on('console', (message) => {
          if (message.type() === 'error') errors.push(message.text())
        })
        const response = await page.goto(route)
        expect(response?.status(), route).toBe(200)
        const metrics = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          h1Count: document.querySelectorAll('h1').length,
        }))
        expect(metrics.overflow, route).toBe(false)
        expect(metrics.h1Count, route).toBe(1)
        expect(errors, route).toEqual([])
      }
    })
  }
})
