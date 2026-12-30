document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const target = document.getElementById(button.dataset.copy);
    const status = document.getElementById('copy-status');
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(target.textContent);
      status.textContent = 'คัดลอกแล้ว';
    } catch {
      const field = document.createElement('textarea');
      field.value = target.textContent;
      field.style.position = 'fixed'; field.style.opacity = '0';
      document.body.append(field); field.select();
      const copied = document.execCommand('copy'); field.remove();
      status.textContent = copied ? 'คัดลอกแล้ว' : 'กรุณาเลือกข้อความเพื่อคัดลอก';
      if (!copied) { const range = document.createRange(); range.selectNodeContents(target); const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range); }
    }
  });
});
