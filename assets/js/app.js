// app.js - Handles global UI navigation and layout
document.addEventListener('DOMContentLoaded', () => {
    const navButtons = document.querySelectorAll('.nav-btn');
    const toolContainer = document.getElementById('toolContainer');
    const toolPanels = document.querySelectorAll('.tool-panel');
    const pageTitle = document.getElementById('pageTitle');
    const cloakBtn = document.getElementById('launchCloakBtn');

    if (window.location.href === 'about:blank') {
        if(cloakBtn) {
            cloakBtn.disabled = true;
            cloakBtn.textContent = "Currently Cloaked";
            cloakBtn.classList.replace('bg-purple-600', 'bg-slate-600');
            cloakBtn.classList.replace('hover:bg-purple-700', 'hover:bg-slate-600');
        }
    }

    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = e.currentTarget.getAttribute('data-target');
            
            navButtons.forEach(b => {
                b.classList.remove('bg-blue-600/10', 'text-blue-400', 'border-blue-600/20');
                b.classList.add('hover:bg-slate-800', 'text-slate-400', 'border-transparent');
            });

            e.currentTarget.classList.add('bg-blue-600/10', 'text-blue-400', 'border-blue-600/20');
            e.currentTarget.classList.remove('hover:bg-slate-800', 'text-slate-400', 'border-transparent');

            if (targetId === 'dashboardPanel') {
                pageTitle.textContent = "Dashboard Overview";
                toolContainer.classList.remove('grid-cols-1', 'xl:grid-cols-1');
                toolContainer.classList.add('xl:grid-cols-2');
                toolPanels.forEach(panel => {
                    // Hide Settings and Info tabs from the main dashboard overview
                    if(panel.id !== 'settingsPanel' && panel.id !== 'infoPanel') {
                        panel.classList.remove('hidden');
                    } else {
                        panel.classList.add('hidden');
                    }
                });
            } else {
                toolContainer.classList.remove('xl:grid-cols-2');
                toolContainer.classList.add('grid-cols-1', 'xl:grid-cols-1');
                
                toolPanels.forEach(panel => {
                    if (panel.id === targetId) {
                        panel.classList.remove('hidden');
                        pageTitle.textContent = panel.querySelector('h2').innerText;
                    } else {
                        panel.classList.add('hidden');
                    }
                });
            }
        });
    });

    if (cloakBtn) {
        cloakBtn.addEventListener('click', () => {
            let win = window.open();
            if (!win) { alert("Popup blocked! Please allow popups."); return; }
            let doc = win.document;
            let iframe = doc.createElement('iframe');
            iframe.style.width = '100vw'; iframe.style.height = '100vh';
            iframe.style.border = 'none'; iframe.style.margin = '0';
            iframe.src = window.location.href;
            doc.body.style.margin = '0'; doc.title = "Classes";
            let link = doc.createElement('link'); link.rel = 'icon';
            link.href = 'https://ssl.gstatic.com/classroom/favicon.png';
            doc.head.appendChild(link);
            doc.body.appendChild(iframe);
            window.location.replace("https://google.com");
        });
    }
});

function formatUrl(url) {
    if (!url) return '';
    if (!url.startsWith('http://') && !url.startsWith('https://')) return 'https://' + url;
    return url;
}
