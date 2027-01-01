export function initMenus(): void {
  document.querySelectorAll<HTMLDetailsElement>('[data-menu]').forEach(menu => {
    const close = (): void => { menu.open = false; };
    document.addEventListener('click', event => { if (menu.open && !menu.contains(event.target as Node)) close(); });
    menu.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !menu.open) return;
      close();
      menu.querySelector<HTMLElement>('summary')?.focus();
    });
    menu.addEventListener('focusout', event => {
      const next = event.relatedTarget as Node | null;
      if (next && !menu.contains(next)) close();
    });
  });
}
