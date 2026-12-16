(() => {
  const saved = document.cookie.match(/(?:^|;\s*)theme=(light|dark)(?:;|$)/)?.[1]
  const dark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = saved || (dark ? 'dark' : 'light')
})()
