(() => {
  if (window.top !== window) return;
  const own = e => {
    const g = globalThis.wkpGuard;
    return g && e.composedPath().includes(g.host) ? g : null;
  };
  [ "keydown", "keyup", "keypress", "beforeinput", "paste", "cut", "copy" ].forEach(type => addEventListener(type, e => {
    const g = own(e);
    if (!g) return;
    e.stopImmediatePropagation();
    if (g[type]) g[type](e);
  }, true));
})();
