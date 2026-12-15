/* ==========================================================================
   SITE THEME SWITCH: change this ONE line to re-theme every page.
   Options: 'northfall' | 'chalk-mint' | 'forest-lab' (or any theme you add
   to theme.css). After changing it, run tools/build.py again so the Blogger
   exports use the new theme too.
   ========================================================================== */
window.SITE_THEME = 'northfall';

/* Applies the theme to the whole page. A page can choose its own theme by
   putting data-theme="..." on its <html> tag; that page is then left as is. */
(function () {
  var html = document.documentElement;
  if (!html.hasAttribute('data-theme')) html.setAttribute('data-theme', window.SITE_THEME);
})();
