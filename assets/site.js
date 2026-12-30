document.querySelectorAll('#copyurl, .copybtn').forEach(btn => {
  btn.addEventListener('click', async function () {
    const targetId = this.dataset.copy || 'repourl';
    const code = document.getElementById(targetId);
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
    const prev = this.textContent;
    this.textContent = 'Copied';
    setTimeout(() => { this.textContent = prev; }, 1600);
  });
});
