import { chromium } from 'playwright'

// Uses Playwright's own browser if it is installed, otherwise Chrome or Edge
export async function launchBrowser() {
  for (const channel of [undefined, 'chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel })
    } catch {
      // Not installed, try the next one
    }
  }
  throw new Error('No browser found. Run: npx playwright install chromium')
}
