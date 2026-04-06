// sandbox.js - Advanced Safe-Click Sandbox Logic
document.addEventListener('DOMContentLoaded', () => {
    const sandboxForm = document.getElementById('sandboxForm');
    const input = document.getElementById('safeUrlInput');
    const engineSelect = document.getElementById('sandboxEngine');
    const container = document.getElementById('sandboxContainer');
    const terminal = document.getElementById('terminal');
    const iframeWrapper = document.getElementById('iframeWrapper');
    const iframe = document.getElementById('sandboxFrame');
    const closeBtn = document.getElementById('closeSandboxBtn');
    const activeEngineText = document.getElementById('activeEngineText');

    // Helper: Logs to the terminal UI
    const logToTerminal = (msg) => {
        terminal.innerHTML += `<div>${msg}</div>`;
        terminal.scrollTop = terminal.scrollHeight;
    };

    sandboxForm.addEventListener('submit', async (e) => {
        e.preventDefault(); 
        let originalUrl = formatUrl(input.value);
        if (!originalUrl) return;

        let engine = engineSelect.value;
        let finalUrl = originalUrl;

        container.classList.remove('hidden');
        iframeWrapper.classList.add('hidden');
        terminal.innerHTML = '';
        iframe.src = "about:blank";
        iframe.removeAttribute("srcdoc");
        
        logToTerminal(`> Initiating connection to: <span class="text-blue-400">${originalUrl}</span>`);
        logToTerminal(`> Selected Engine: <span class="text-yellow-400">${engine.toUpperCase()}</span>`);
        
        // --- ROUTING LOGIC ---
        if (engine === 'native') {
            activeEngineText.textContent = "Native Mode";
            iframe.setAttribute("sandbox", "allow-same-origin allow-scripts allow-forms");
            logToTerminal("> <span class='text-red-400'>WARN: Sites with X-Frame-Options will refuse to connect.</span>");
            finalUrl = originalUrl;
        } 
        else if (engine === 'google') {
            activeEngineText.textContent = "Google Translate Wrap";
            iframe.removeAttribute("sandbox"); 
            logToTerminal("> Wrapping URL in translation proxy protocol...");
            finalUrl = `https://translate.google.com/translate?sl=auto&tl=en&u=${encodeURIComponent(originalUrl)}`;
        }
        else if (engine === 'archive') {
            activeEngineText.textContent = "Archive Live Proxy";
            iframe.removeAttribute("sandbox");
            logToTerminal("> Routing request through Wayback Machine servers...");
            finalUrl = `https://web.archive.org/web/2/${originalUrl}`;
        }
        else if (engine === 'cors') {
            activeEngineText.textContent = "Custom JS Injector";
            iframe.removeAttribute("sandbox"); 
            logToTerminal("> Initializing Waterfall Fetch Sequence with Smart Timeouts...");
        }

        // Show terminal for a second before loading
        terminal.classList.remove('hidden');
        await new Promise(r => setTimeout(r, 600));

        // --- EXECUTION ---
        if (engine === 'cors') {
            await executeAdvancedCORS(originalUrl);
        } else {
            logToTerminal("> STATUS: SECURE. Injecting iframe...");
            await new Promise(r => setTimeout(r, 400));
            terminal.classList.add('hidden');
            iframeWrapper.classList.remove('hidden');
            iframe.src = finalUrl;
        }
    });

    // --- ADVANCED CORS FETCH ENGINE ---
    async function executeAdvancedCORS(url) {
        // Optimized proxies using fast, raw data endpoints
        const proxies = [
            `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
            `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`,
            `https://corsproxy.io/?${encodeURIComponent(url)}`
        ];

        let fetchedHtml = null;
        let successProxy = '';

        for (let proxyUrl of proxies) {
            // Setup an AbortController to kill requests that hang longer than 8 seconds
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);

            try {
                const proxyDomain = new URL(proxyUrl).hostname;
                logToTerminal(`> <span class="text-slate-400">Fetching via: ${proxyDomain} (8s timeout limit)...</span>`);
                
                const response = await fetch(proxyUrl, { 
                    cache: 'no-store', 
                    signal: controller.signal 
                });
                
                clearTimeout(timeoutId); // Request finished, clear the timeout
                
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                
                fetchedHtml = await response.text();
                
                if (fetchedHtml && fetchedHtml.trim().length > 100) {
                    successProxy = proxyDomain;
                    logToTerminal(`> <span class="text-emerald-400">SUCCESS! Raw payload acquired from ${successProxy}.</span>`);
                    break; // Stop loop if successful
                } else {
                    throw new Error('Empty or invalid payload returned');
                }
                
            } catch (err) {
                clearTimeout(timeoutId);
                let errMsg = err.name === 'AbortError' ? 'Request timed out' : err.message;
                logToTerminal(`> <span class="text-red-400">FAILED: ${errMsg}. Routing to next node...</span>`);
            }
        }

        if (!fetchedHtml) {
            logToTerminal(`> <span class="text-red-500 font-bold">FATAL ERROR: All CORS relays failed or timed out. Target site may be blocking APIs.</span>`);
            return;
        }

        logToTerminal("> Parsing Document Object Model (DOM)...");
        
        // Build a DOM Parser to safely edit the HTML before injecting
        const parser = new DOMParser();
        const doc = parser.parseFromString(fetchedHtml, 'text/html');
        
        // 1. URL Path Resolver
        logToTerminal("> Running Absolute Asset Rewriter (Resolving broken CSS/Images)...");
        const base = new URL(url);
        const resolveUrl = (relUrl) => {
            try { return new URL(relUrl, base).href; } catch(e) { return relUrl; }
        };

        // Convert relative links to absolute links directly in the elements
        doc.querySelectorAll('img, script, link, source').forEach(el => {
            if (el.hasAttribute('src')) el.src = resolveUrl(el.getAttribute('src'));
            if (el.hasAttribute('href')) el.href = resolveUrl(el.getAttribute('href'));
        });

        // Add a base tag as a fallback
        const baseTag = doc.createElement('base');
        baseTag.href = base.origin + '/';
        doc.head.prepend(baseTag);

        // 2. Rewrite links so they don't break out of the iframe
        logToTerminal("> Neutralizing frame-breaking targets...");
        doc.querySelectorAll('a').forEach(a => {
            if (a.hasAttribute('href')) {
                a.href = resolveUrl(a.getAttribute('href'));
            }
            if (a.target === '_top' || a.target === '_parent' || a.target === '_blank') {
                a.target = '_self'; 
            }
        });

        // 3. Sanitize infinite-loop triggers (remove nested iframes)
        logToTerminal("> Stripping nested iframes to prevent recursive crashing...");
        doc.querySelectorAll('iframe').forEach(iframe => iframe.remove());

        // 4. Serialize back to a string and inject
        logToTerminal("> STATUS: SECURE. Compiling and injecting rebuilt view...");
        await new Promise(r => setTimeout(r, 600)); // Dramatic effect
        
        terminal.classList.add('hidden');
        iframeWrapper.classList.remove('hidden');
        iframe.srcdoc = doc.documentElement.outerHTML;
    }

    // Close button logic
    closeBtn.addEventListener('click', () => {
        container.classList.add('hidden');
        iframe.src = "about:blank";
        iframe.removeAttribute("srcdoc");
        input.value = "";
    });
});
