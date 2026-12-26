export function initCopy(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-copy]');
  const command = document.querySelector<HTMLElement>('[data-command]');
  const status = document.querySelector<HTMLElement>('[data-copy-status]');
  if (!button || !command || !status) return;
  const label = button.textContent ?? '';
  let timer = 0;
  button.hidden = false;
  button.addEventListener('click', async () => {
    let message = button.dataset.copied ?? '';
    try {
      await navigator.clipboard.writeText(command.textContent ?? '');
    } catch {
      getSelection()?.selectAllChildren(command);
      message = button.dataset.selected ?? '';
    }
    button.textContent = message;
    status.textContent = message;
    clearTimeout(timer);
    timer = window.setTimeout(() => { button.textContent = label; status.textContent = ''; }, 2200);
  });
}
