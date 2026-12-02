const copyButton = document.querySelector('#copy-address');
const address = document.querySelector('#visit-address');
const status = document.querySelector('#copy-status');

copyButton.hidden = false;

copyButton.addEventListener('click', async () => {
  status.textContent = '';

  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    status.textContent = '地址已复制';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = '请长按或使用键盘复制地址';
  }
});
