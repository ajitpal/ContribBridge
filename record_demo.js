import { chromium } from 'playwright';
import say from 'say';

/**
 * Automates the ContribBridge demo video using Playwright.
 * Adds dynamic subtitles AND system audio Voiceover mapping to the script.
 * 
 * IMPORTANT FOR AUDIO: Playwright does not natively record your computer's audio
 * to the .webm / .mp4 file. It only records the browser visuals.
 * 
 * To capture this voiceover alongside the video, please run this script
 * and record your screen with OBS Studio, Loom, or the Windows Game Bar (Win + G).
 */
async function recordDemo() {
  console.log('🎬 Starting ContribBridge Demo Recording...');
  
  const browser = await chromium.launch({ headless: false, slowMo: 40 });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    recordVideo: { dir: 'videos/', size: { width: 1280, height: 720 } }
  });

  const page = await context.newPage();

  // Helper to show cinematic subtitles and speak over system audio
  async function speak(text, durationMs) {
    console.log(`🗣️ Voiceover: "${text}"`);
    
    // Play the audio asynchronously through the system speakers
    say.speak(text, null, 1.0, (err) => {
      if (err) console.error("Audio error:", err);
    });

    await page.evaluate((msg) => {
      let sub = document.getElementById('pw-subtitle');
      if (!sub) {
        sub = document.createElement('div');
        sub.id = 'pw-subtitle';
        Object.assign(sub.style, {
          position: 'fixed', bottom: '40px', left: '10%', right: '10%',
          backgroundColor: 'rgba(0, 0, 0, 0.84)', color: '#fff',
          padding: '16px 32px', borderRadius: '12px', fontSize: '28px',
          fontFamily: 'sans-serif', textAlign: 'center', zIndex: '999999',
          boxShadow: '0 8px 24px rgba(0,0,0,0.6)', transition: 'opacity 0.3s'
        });
        document.body.appendChild(sub);
      }
      sub.style.opacity = '1';
      sub.innerHTML = msg;
    }, text);

    await page.waitForTimeout(durationMs);
    
    // Hide subtitle
    await page.evaluate(() => {
      const sub = document.getElementById('pw-subtitle');
      if (sub) sub.style.opacity = '0';
    });
    
    // Tiny gap between subs
    await page.waitForTimeout(400); 
  }

  // --- Phase 1: Hook & Problem (~40 seconds) ---
  console.log('🌐 Navigating to Live Site...');
  await page.goto('https://ajitpal.github.io/ContribBridge');
  
  await speak("57 percent. That's how many of the world's developers don't write English fluently.", 6500);
  await speak("Every single day, critical bug reports and brilliant feature ideas are completely ignored simply because of the language barrier.", 8000);
  await speak("ContribBridge fixes this instantly.", 4000);
  await speak("It wires Lingo.dev directly into GitHub's webhooks. Every single issue filed in 87 languages is automatically translated for the maintainer.", 9000);
  await speak("And every reply goes back in the contributor's language. Bidirectional. Real-time.", 7000);

  // --- Phase 2: Architecture (~35 seconds) ---
  console.log('📜 Scrolling to Architecture...');
  const archSection = await page.locator('#arch');
  await archSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  
  await speak("Let me show you how simple the architecture is.", 4000);
  await speak("When a contributor opens an issue, GitHub sends a webhook to our Express Server.", 6000);
  await speak("We verify the signature and immediately pass the event data to our Translation Pipeline powered entirely by the Lingo.dev SDK.", 9000);
  await speak("The translated payload is then posted back to GitHub and simultaneously broadcasted via WebSockets to our Dashboard.", 8000);

  // --- Phase 3: Live Dashboard Demo (~45 seconds) ---
  console.log('💻 Scrolling to Live Dashboard...');
  const demoSection = await page.locator('#demo');
  await demoSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  
  await speak("Let's see this in action on our Live Feed dashboard. Watch carefully what happens when a contributor files an issue in Spanish.", 8000);

  const simulateBtn = page.locator('button.tb-btn.primary', { hasText: '+ Simulate Issue' });
  await simulateBtn.click();
  
  // The Silence!
  console.log('🤫 Silence for visual impact...');
  await page.waitForTimeout(5000);

  await speak("Original text in Spanish... preserved exactly as it was filed.", 5000);
  await speak("Below it, Lingo.dev's translation—highly context-aware, with all formatting completely intact.", 7000);

  console.log('▶ Simulating a burst of issues...');
  const burstBtn = page.locator('button.tb-btn', { hasText: '⚡ Burst ×3' });
  await burstBtn.click();
  
  await speak("The maintainer sees a perfect English bug report. The contributor filed it in Spanish. Neither of them had to change their workflow.", 8500);

  // --- Phase 4: Code Walkthrough (GitHub Repo) (~40 seconds) ---
  console.log('👨‍💻 Navigating to GitHub Repo...');
  await page.goto('https://github.com/ajitpal/ContribBridge/blob/main/src/translate.js');
  await page.waitForTimeout(3000);
  
  await speak("Under the hood, we rely completely on the excellent Lingo.dev SDK for these accurate, code-aware translations.", 8000);
  
  await speak("First, recognizeLocale auto-detects incoming languages. If it's English, we safely skip it to save API costs.", 7500);
  
  // Scroll down a bit in GitHub
  await page.evaluate(() => window.scrollBy({ top: 400, behavior: 'smooth' }));
  await speak("Second, localizeHtml converts the markdown to HTML before translating.", 6000);
  await speak("This is the magic that ensures code blocks, stack traces, and URLs remain completely untouched and never get mangled.", 7500);
  
  // Scroll down more
  await page.evaluate(() => window.scrollBy({ top: 300, behavior: 'smooth' }));
  await speak("Finally, localizeChat handles the entire bidirectionality sequence for thread replies, preserving author names intact.", 7500);

  // --- Close (20 seconds) ---
  console.log('⬆️ Navigating back to Hero...');
  await page.goto('https://ajitpal.github.io/ContribBridge');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));

  await speak("ContribBridge is open source and forever free for public repositories.", 5500);
  await speak("For too long, 57 percent of developers have remained invisible...", 4500);
  await speak("ContribBridge—powered by Lingo.dev—makes them visible. Across 87 languages.", 6500);

  console.log('✅ Recording complete. Closing browser...');
  await page.waitForTimeout(2000);
  await context.close();
  await browser.close();
  
  console.log('🎥 Video saved! Check the /videos folder in your project root.');
}

recordDemo().catch(console.error);
