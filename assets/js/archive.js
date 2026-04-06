// archive.js - Handles Paywall & Block Bypass Logic
document.addEventListener('DOMContentLoaded', () => {
    const archiveForm = document.getElementById('archiveForm');
    const input = document.getElementById('archiveUrlInput');
    const methodSelect = document.getElementById('bypassMethod');
    const resultDiv = document.getElementById('archiveResult');
    const generatedLinkInput = document.getElementById('generatedLink');
    const openLinkBtn = document.getElementById('openLinkBtn');
    const copyLinkBtn = document.getElementById('copyLinkBtn');
    const copyToast = document.getElementById('copyToast');

    archiveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let url = formatUrl(input.value);
        if (!url) return;

        const method = methodSelect.value;
        let generatedUrl = "";
        const encodedUrl = encodeURIComponent(url);

        if (method === "wayback") generatedUrl = `https://web.archive.org/web/2/${url}`;
        else if (method === "archiveToday") generatedUrl = `https://archive.ph/latest/${url}`;
        else if (method === "googleCache") generatedUrl = `https://translate.google.com/translate?sl=auto&tl=en&u=${encodedUrl}`;

        resultDiv.classList.remove('hidden');
        generatedLinkInput.value = generatedUrl;
        openLinkBtn.href = generatedUrl;
        copyToast.classList.add('hidden');
    });

    copyLinkBtn.addEventListener('click', () => {
        generatedLinkInput.select();
        generatedLinkInput.setSelectionRange(0, 99999); 
        try { navigator.clipboard.writeText(generatedLinkInput.value).then(showToast); } 
        catch (err) { document.execCommand('copy'); showToast(); }
    });

    function showToast() {
        copyToast.classList.remove('hidden');
        setTimeout(() => { copyToast.classList.add('hidden'); }, 3000);
    }
});
