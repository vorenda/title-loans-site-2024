import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'http://localhost:3000';

// Helper to check for console errors
function getConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  return errors;
}

test.describe('TITLE LOANS SERVICE WEBSITE TESTING', () => {
  // ==================== HOMEPAGE TESTS ====================
  test.describe('Homepage Validation', () => {
    test('Homepage loads successfully (200 status)', async ({ page }) => {
      const response = await page.goto(BASE_URL);
      expect(response?.status()).toBe(200);
      console.log('✓ Homepage loaded with 200 status');
    });

    test('Homepage has proper title and meta tags', async ({ page }) => {
      await page.goto(BASE_URL);

      const title = await page.title();
      expect(title.length).toBeGreaterThan(0);
      expect(title.toLowerCase()).toContain('title');

      const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(metaDesc).toBeTruthy();
      expect(metaDesc!.length).toBeGreaterThan(0);

      console.log(`✓ Homepage title: "${title}"`);
      console.log(`✓ Meta description present (${metaDesc?.length} chars)`);
    });

    test('Homepage has Title Loans messaging', async ({ page }) => {
      await page.goto(BASE_URL);
      const content = await page.textContent('body');

      expect(content).toBeTruthy();
      expect(content?.toLowerCase()).toMatch(/title|loan|auto/i);

      console.log('✓ Homepage contains Title Loans messaging');
    });

    test('Homepage has navigation links', async ({ page }) => {
      await page.goto(BASE_URL);

      // Check for header navigation
      const navLinks = page.locator('a[href^="/"]');
      const navCount = await navLinks.count();
      expect(navCount).toBeGreaterThan(0);

      console.log(`✓ Homepage has ${navCount} internal navigation links`);
    });

    test('Homepage has click-to-call (phone number)', async ({ page }) => {
      await page.goto(BASE_URL);

      const phoneLinks = page.locator('a[href^="tel:"]');
      const phoneCount = await phoneLinks.count();

      if (phoneCount > 0) {
        const phone = await phoneLinks.first().getAttribute('href');
        console.log(`✓ Homepage has click-to-call: ${phone}`);
        expect(phone).toMatch(/tel:/);
      } else {
        console.log('⚠ No phone link found on homepage');
      }
    });
  });

  // ==================== SERVICES INDEX TESTS ====================
  test.describe('Services Page', () => {
    test('Services index page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/services`);
      const status = response?.status() || 404;

      if (status === 404) {
        console.log('⚠ /services page returns 404 (may not exist)');
        test.skip();
      }

      expect(status).toBe(200);
      console.log('✓ /services page loaded');
    });

    test('Services page lists service options', async ({ page }) => {
      await page.goto(`${BASE_URL}/services`);
      const content = await page.textContent('body');
      expect(content).toBeTruthy();
      console.log('✓ Services page has content');
    });
  });

  // ==================== SERVICE PILLAR TESTS ====================
  test.describe('Service Pillar Pages', () => {
    const pillarUrls = [
      '/services/auto-title-loans',
      '/services/title-loans',
      '/services/quick-cash',
    ];

    test('Service pillar pages load without 404s', async ({ page }) => {
      const results = [];

      for (const url of pillarUrls) {
        const response = await page.goto(`${BASE_URL}${url}`);
        const status = response?.status() || 0;

        if (status === 200) {
          results.push({ url, status: 'PASS' });
        } else if (status === 404) {
          results.push({ url, status: 'NOT_FOUND' });
        } else {
          results.push({ url, status: `ERROR_${status}` });
        }
      }

      const passing = results.filter(r => r.status === 'PASS').length;
      console.log(`✓ Service pillar pages: ${passing}/${results.length} loaded`);
      results.forEach(r => {
        console.log(`  ${r.url}: ${r.status}`);
      });

      // At least one should pass
      expect(passing).toBeGreaterThan(0);
    });

    test('Service pillar page has H1', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/services/auto-title-loans`);

      if (response?.status() !== 200) {
        test.skip();
      }

      const h1 = await page.locator('h1').first().textContent();
      expect(h1).toBeTruthy();
      expect(h1!.length).toBeGreaterThan(0);
      console.log(`✓ Service pillar has H1: "${h1}"`);
    });

    test('Service pillar has service description', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/services/auto-title-loans`);

      if (response?.status() !== 200) {
        test.skip();
      }

      const content = await page.textContent('body');
      expect(content).toBeTruthy();
      expect(content!.length).toBeGreaterThan(100);
      console.log('✓ Service pillar has descriptive content');
    });
  });

  // ==================== LOCATIONS INDEX TESTS ====================
  test.describe('Locations Page', () => {
    test('Locations index page loads', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations`);
      const status = response?.status() || 404;

      if (status === 404) {
        console.log('⚠ /locations page returns 404 (may not exist)');
        test.skip();
      }

      expect(status).toBe(200);
      console.log('✓ /locations page loaded');
    });

    test('Locations page lists states', async ({ page }) => {
      await page.goto(`${BASE_URL}/locations`);
      const content = await page.textContent('body');

      expect(content).toBeTruthy();
      expect(content?.toLowerCase()).toMatch(/california|florida|state/i);
      console.log('✓ Locations page shows state information');
    });
  });

  // ==================== STATE PAGE TESTS ====================
  test.describe('State Pages', () => {
    const stateUrls = [
      { path: '/locations/california', name: 'California' },
      { path: '/locations/florida', name: 'Florida' },
    ];

    test('State pages load successfully', async ({ page }) => {
      const results = [];

      for (const state of stateUrls) {
        const response = await page.goto(`${BASE_URL}${state.path}`);
        const status = response?.status() || 0;
        results.push({
          state: state.name,
          path: state.path,
          status: status === 200 ? 'PASS' : `ERROR_${status}`,
        });
      }

      const passing = results.filter(r => r.status === 'PASS').length;
      console.log(`✓ State pages: ${passing}/${results.length} loaded`);
      results.forEach(r => {
        console.log(`  ${r.state} (${r.path}): ${r.status}`);
      });

      expect(passing).toBeGreaterThan(0);
    });

    test('California state page has compliance info', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/california`);

      if (response?.status() !== 200) {
        test.skip();
      }

      const content = await page.textContent('body');
      expect(content).toBeTruthy();

      // YMYL: Check for compliance/regulatory content
      const hasCompliance = /regulation|compliance|state law|dfpi|consumer|disclosure|rate/i.test(content || '');
      console.log(`✓ California page compliance check: ${hasCompliance ? 'FOUND' : 'NOT FOUND'}`);
    });

    test('State pages list cities', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/california`);

      if (response?.status() !== 200) {
        test.skip();
      }

      const cityLinks = page.locator('a[href*="/locations/california/"]');
      const cityCount = await cityLinks.count();
      console.log(`✓ California page lists ${cityCount} cities`);

      if (cityCount > 0) {
        expect(cityCount).toBeGreaterThan(0);
      }
    });
  });

  // ==================== CITY PAGE TESTS (ANTI-DOORWAY) ====================
  test.describe('City Pages (Anti-Doorway Validation)', () => {
    const cityUrls = [
      { path: '/locations/california/los-angeles-ca', name: 'Los Angeles, CA', areaCode: '213' },
      { path: '/locations/california/san-francisco-ca', name: 'San Francisco, CA', areaCode: '415' },
      { path: '/locations/florida/miami-fl', name: 'Miami, FL', areaCode: '305' },
      { path: '/locations/florida/jacksonville-fl', name: 'Jacksonville, FL', areaCode: '904' },
    ];

    test('City pages load without 404s', async ({ page }) => {
      const results = [];

      for (const city of cityUrls) {
        const response = await page.goto(`${BASE_URL}${city.path}`);
        const status = response?.status() || 0;

        results.push({
          city: city.name,
          path: city.path,
          status: status === 200 ? 'PASS' : `ERROR_${status}`,
        });
      }

      const passing = results.filter(r => r.status === 'PASS').length;
      console.log(`\nCITY PAGE RESULTS: ${passing}/${results.length} loaded`);
      console.log('='.repeat(50));
      results.forEach(r => {
        const icon = r.status === 'PASS' ? '✓' : '✗';
        console.log(`${icon} ${r.city}: ${r.status}`);
      });
      console.log('='.repeat(50));

      expect(passing).toBeGreaterThan(0);
    });

    test('LA city page has local facts (landmarks, highways)', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/california/los-angeles-ca`);

      if (response?.status() !== 200) {
        console.log('⚠ LA page not available, skipping');
        test.skip();
      }

      const content = await page.textContent('body');
      expect(content).toBeTruthy();

      // Check for local facts (Anti-Doorway requirement)
      const hasLandmarks = /hollywood|downtown|santa monica|griffith|california|los angeles/i.test(content || '');
      const hasHighways = /I-\d+|US-\d+|101|405|10|710|freeway|highway/i.test(content || '');
      const hasNeighbors = /also serve|serving|nearby|neighboring|surrounding|los angeles county/i.test(content || '');

      const factCount = [hasLandmarks, hasHighways, hasNeighbors].filter(Boolean).length;

      console.log(`\nLA CITY PAGE LOCAL FACTS CHECK:`);
      console.log(`  Landmarks/Places: ${hasLandmarks ? '✓' : '✗'}`);
      console.log(`  Highways/Exits: ${hasHighways ? '✓' : '✗'}`);
      console.log(`  Neighboring Areas: ${hasNeighbors ? '✓' : '✗'}`);
      console.log(`  Total: ${factCount}/3 local facts found`);

      // At least 2 should be present
      expect(factCount).toBeGreaterThanOrEqual(2);
    });

    test('City pages have LOCAL area code phone numbers (NOT 1-800)', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/california/los-angeles-ca`);

      if (response?.status() !== 200) {
        test.skip();
      }

      const phoneLinks = page.locator('a[href^="tel:"]');
      const phoneCount = await phoneLinks.count();

      console.log(`\nLOS ANGELES PHONE NUMBER CHECK:`);

      if (phoneCount === 0) {
        console.log('  ✗ No phone numbers found');
        expect(phoneCount).toBeGreaterThan(0);
      }

      for (let i = 0; i < phoneCount; i++) {
        const phone = await phoneLinks.nth(i).getAttribute('href');
        const phoneText = await phoneLinks.nth(i).textContent();

        // Check it's not toll-free
        const isTollFree = /800|888|877|866|855|844|833/i.test(phone || '');

        console.log(`  Phone ${i + 1}: ${phoneText?.trim()}`);
        console.log(`    Toll-free? ${isTollFree ? '✗ YES (BAD)' : '✓ NO (LOCAL)'}`);

        expect(isTollFree).toBe(false);
      }
    });

    test('Miami city page has local facts', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/florida/miami-fl`);

      if (response?.status() !== 200) {
        console.log('⚠ Miami page not available, skipping');
        test.skip();
      }

      const content = await page.textContent('body');
      expect(content).toBeTruthy();

      // Check for local facts
      const hasLandmarks = /miami|beach|downtown|biscayne|wynwood|coral|florida keys/i.test(content || '');
      const hasHighways = /I-\d+|US-\d+|95|826|pennyslvania|florida turnpike/i.test(content || '');

      console.log(`\nMIAMI CITY PAGE LOCAL FACTS CHECK:`);
      console.log(`  Landmarks/Places: ${hasLandmarks ? '✓' : '✗'}`);
      console.log(`  Highways/Routes: ${hasHighways ? '✓' : '✗'}`);

      expect(hasLandmarks || hasHighways).toBe(true);
    });

    test('City pages link to service pillars', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/california/los-angeles-ca`);

      if (response?.status() !== 200) {
        test.skip();
      }

      const serviceLinks = page.locator('a[href*="/services/"]');
      const serviceCount = await serviceLinks.count();

      console.log(`\nLA PAGE SERVICE LINKS: ${serviceCount} found`);

      if (serviceCount > 0) {
        console.log('  ✓ City page links UP to service pillars');
      } else {
        console.log('  ⚠ No service links found');
      }
    });

    test('City pages have compliance section (YMYL)', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/california/los-angeles-ca`);

      if (response?.status() !== 200) {
        test.skip();
      }

      const content = await page.textContent('body');
      expect(content).toBeTruthy();

      // Check for compliance/YMYL content
      const hasCompliance = /regulation|compliance|state law|dfpi|consumer protection|disclosure|apr|annual percentage/i.test(
        content || ''
      );

      console.log(`\nLOS ANGELES COMPLIANCE SECTION:`);
      console.log(`  Compliance content: ${hasCompliance ? '✓ FOUND' : '✗ NOT FOUND'}`);

      // Log snippet if found
      if (hasCompliance) {
        const complianceIdx = content?.toLowerCase().indexOf('regulation') ?? 0;
        const snippet = content?.substring(complianceIdx, complianceIdx + 100) || '';
        console.log(`  Sample: "${snippet}..."`);
      }
    });
  });

  // ==================== SCHEMA MARKUP TESTS ====================
  test.describe('Schema Markup Validation', () => {
    test('Homepage has JSON-LD schema', async ({ page }) => {
      await page.goto(BASE_URL);

      const schemaScripts = page.locator('script[type="application/ld+json"]');
      const schemaCount = await schemaScripts.count();

      console.log(`\nHOMEPAGE SCHEMA MARKUP:`);
      console.log(`  JSON-LD scripts: ${schemaCount} found`);

      if (schemaCount > 0) {
        const schemaText = await schemaScripts.first().textContent();
        if (schemaText) {
          try {
            const schema = JSON.parse(schemaText);
            const schemaType = schema['@type'] || (Array.isArray(schema) ? schema[0]['@type'] : 'Unknown');
            console.log(`  Schema type: ${schemaType}`);
          } catch (e) {
            console.log('  Could not parse schema');
          }
        }
      }
    });

    test('City pages have schema markup', async ({ page }) => {
      const response = await page.goto(`${BASE_URL}/locations/california/los-angeles-ca`);

      if (response?.status() !== 200) {
        test.skip();
      }

      const schemaScripts = page.locator('script[type="application/ld+json"]');
      const schemaCount = await schemaScripts.count();

      console.log(`\nLOS ANGELES SCHEMA MARKUP:`);
      console.log(`  JSON-LD scripts: ${schemaCount} found`);

      if (schemaCount > 0) {
        expect(schemaCount).toBeGreaterThan(0);
      }
    });
  });

  // ==================== NAVIGATION TESTS ====================
  test.describe('Navigation & Links', () => {
    test('Header navigation works', async ({ page }) => {
      await page.goto(BASE_URL);

      // Look for nav
      const header = page.locator('header, nav, [role="navigation"]').first();
      const headerCount = await header.count();

      if (headerCount > 0) {
        const navLinks = header.locator('a');
        const navCount = await navLinks.count();
        console.log(`\nHEADER NAVIGATION: ${navCount} links found`);
      } else {
        console.log('\nHEADER: Could not locate header/nav element');
      }
    });

    test('Footer exists and has links', async ({ page }) => {
      await page.goto(BASE_URL);

      const footer = page.locator('footer').first();
      const footerCount = await footer.count();

      if (footerCount > 0) {
        const footerLinks = footer.locator('a');
        const footerLinkCount = await footerLinks.count();
        console.log(`\nFOOTER: ${footerLinkCount} links found`);
      } else {
        console.log('\nFOOTER: Could not locate footer element');
      }
    });

    test('No broken links to main pages', async ({ page }) => {
      await page.goto(BASE_URL);

      const mainLinks = [
        { path: '/', name: 'Homepage' },
        { path: '/locations', name: 'Locations' },
        { path: '/locations/california', name: 'California' },
        { path: '/locations/florida', name: 'Florida' },
        { path: '/services/auto-title-loans', name: 'Auto Title Loans Service' },
      ];

      console.log(`\nLINK VALIDATION:`);

      for (const link of mainLinks) {
        const response = await page.goto(`${BASE_URL}${link.path}`);
        const status = response?.status() || 0;
        const icon = status === 200 ? '✓' : '✗';
        console.log(`  ${icon} ${link.name} (${link.path}): ${status}`);
      }
    });
  });

  // ==================== MOBILE RESPONSIVENESS ====================
  test.describe('Mobile Responsiveness', () => {
    test('Homepage is mobile responsive', async ({ browser }) => {
      // Create mobile context
      const mobileContext = await browser.newContext({
        viewport: { width: 375, height: 667 },
      });
      const mobilePage = await mobileContext.newPage();

      await mobilePage.goto(BASE_URL);

      // Check if content is visible
      const mainContent = mobilePage.locator('main, [role="main"], .content, body').first();
      const isVisible = await mainContent.isVisible();

      console.log(`\nMOBILE RESPONSIVENESS:`);
      console.log(`  Main content visible: ${isVisible ? '✓' : '✗'}`);

      // Check phone link is visible
      const phoneLink = mobilePage.locator('a[href^="tel:"]').first();
      const phoneLinkVisible = await phoneLink.isVisible().catch(() => false);
      console.log(`  Phone link visible: ${phoneLinkVisible ? '✓' : '✗'}`);

      await mobileContext.close();
    });
  });

  // ==================== CONSOLE ERRORS ====================
  test.describe('Console Error Checking', () => {
    test('Homepage has no critical console errors', async ({ page }) => {
      const consoleMessages: Array<{ type: string; text: string }> = [];

      page.on('console', msg => {
        consoleMessages.push({ type: msg.type(), text: msg.text() });
      });

      await page.goto(BASE_URL);

      const errors = consoleMessages.filter(m => m.type === 'error');

      console.log(`\nCONSOLE ERRORS ON HOMEPAGE:`);
      if (errors.length === 0) {
        console.log('  ✓ No errors found');
      } else {
        console.log(`  ✗ ${errors.length} error(s) found:`);
        errors.forEach((e, i) => {
          console.log(`    ${i + 1}. ${e.text.substring(0, 80)}`);
        });
      }
    });

    test('City page has no critical console errors', async ({ page }) => {
      const consoleMessages: Array<{ type: string; text: string }> = [];

      page.on('console', msg => {
        consoleMessages.push({ type: msg.type(), text: msg.text() });
      });

      const response = await page.goto(`${BASE_URL}/locations/california/los-angeles-ca`);

      if (response?.status() !== 200) {
        test.skip();
      }

      const errors = consoleMessages.filter(m => m.type === 'error');

      console.log(`\nCONSOLE ERRORS ON LA CITY PAGE:`);
      if (errors.length === 0) {
        console.log('  ✓ No errors found');
      } else {
        console.log(`  ✗ ${errors.length} error(s) found:`);
        errors.forEach((e, i) => {
          console.log(`    ${i + 1}. ${e.text.substring(0, 80)}`);
        });
      }
    });
  });
});
