# ContribBridge — Demo Video Script (Optimized)

**Optimized for Lingo.dev hackathon judging criteria**
**Total Time:** ~3:00 min
**Scenes:** 5
**Record:** One take — no cuts needed
**URL:** [ajitpal.github.io/ContribBridge](https://ajitpal.github.io/ContribBridge)

---

## Phase 1 — Hook & Problem (0:00–0:40)

### Scene 1 · The Insight (0:00)
**Goal:** Open with the staggering number, not the product.
> **"57 percent."** That's how many of the world's developers don't write English fluently. Every day, critical bug reports, security flaws, and brilliant feature ideas are ignored by open-source maintainers—simply because of the language barrier. 
> 
> ContribBridge fixes this instantly. It wires **Lingo.dev's** translation engine directly into GitHub's webhook system. Every issue filed in 87 languages is automatically translated for the maintainer, and every reply goes back in the contributor's language. Bidirectional. Real-time.

🖥 **Visual:** Show your live site — `ajitpal.github.io/ContribBridge` — focused on the hero section.

---

## Phase 2 — Architecture & Business Impact (0:40–1:15)

### Scene 2 · Architecture Overview (0:40)
**Goal:** Explain how simple and scalable the system is.
> Let me show you how simple the architecture is. When a contributor opens an issue, GitHub sends a webhook to our Express Server. We verify the signature and immediately pass the data to our Translation Pipeline powered entirely by the Lingo.dev SDK. 
> 
> The translated payload is then posted back to GitHub via Octokit and simultaneously broadcasted via WebSockets to our Live Dashboard.

🖥 **Visual:** Show the "Architecture" Mermaid diagram from your README (or scroll to an architecture section if you have one on the landing page). 

### Scene 3 · Business Impact (1:00)
**Goal:** Highlight why Lingo.dev is crucial here.
> For maintainers, this means zero friction. For contributors, it means they are finally heard. By leveraging Lingo.dev, we've essentially unlocked the remaining 57% of the world's developer talent for the open-source ecosystem.

🖥 **Visual:** Maintain the visual on the architecture diagram, or switch smoothly to the Dashboard UI.

---

## Phase 3 — Live Demo (1:15–2:00)

### Scene 4 · The Dashboard & The Money Shot (1:15)
**Goal:** Show the dashboard translating in real time.
> Let's see it in action on our Live Feed dashboard. Watch what happens when a contributor files an issue in Spanish on our connected GitHub repo.

🖥 **Visual:** Use the actual GitHub UI (on your test repo) to file a test issue (`¡Hola! El sistema no funciona...`). Then immediately switch back to your Localhost Dashboard.
🎙 **Delivery:** Go completely silent for 2–3 seconds as the new issue card slides into the feed — let the visual do the work. Do not narrate over the animation.

> Original text in Spanish — preserved exactly as filed. Below it, Lingo.dev's translation — context-aware, formatting intact. The maintainer sees a perfect English bug report. The contributor filed it in Spanish. Neither of them had to change their workflow.
>
> You can even paste real issues directly into our playground to simulate this instantly.

🖥 **Visual:** Briefly show the translation playground on your landing page.

---

## Phase 4 — Code Walkthrough & Close (2:00–3:00)

### Scene 5 · SDK Deep Dive — How It Actually Works (2:00)
**Goal:** Show the exact Lingo.dev SDK calls — judges need to see this.
> Under the hood, we rely completely on the **Lingo.dev SDK** for accurate, code-aware translations.

🖥 **Visual:** Switch to VS Code — have [src/translate.js](file:///c:/Projects/ContribBridge/src/translate.js) open and highlight each method as you speak.

> 1. `lingo.recognizeLocale()` auto-detects incoming languages. If it's English, we safely skip it. Zero API cost, zero noise.
> 2. `lingo.localizeHtml()` — this is the magic. We convert the markdown to HTML, then translate. Lingo.dev's HTML mode ensures that code blocks, stack traces, and URLs remain completely untouched. The code never gets mangled.
> 3. `lingo.localizeChat()` handles the bidirectionality, translating the entire thread back to the contributor's language while preserving author names.
> 4. `lingo.localizeObject()` translates our structured AI-enriched metadata.

### Scene 6 · Close (2:45)
**Goal:** Reiterate open-source nature.
> ContribBridge is open source and forever free for public repos, with an open-core enterprise tier for private analytics. 
> 
> 57 percent of developers have been invisible to the open-source world. ContribBridge — powered by Lingo.dev — makes them visible. In 87 languages.

🖥 **Visual:** End on the live site — scrolled back to the hero section with the live feed.
🎙 **Delivery:** Drop your voice slightly on the final sentence.

---

### 🎬 Recording Checklist & Pro-Tips
1. **The Silence:** When you pull up the live dashboard to show the translated card arriving, **say nothing**. Let the visual land for 2–3 full seconds.
2. **SDK Accuracy:** Highlighting `recognizeLocale`, `localizeHtml` (specifically for code blocks), `localizeChat`, and `localizeObject` perfectly aligns with what judges want to see.
3. **Pacing:** Since you are omitting the CLI setup, you have more breathing room to slowly emphasize the code walkthrough and the business impact.
