'use strict';

// NexT includes a demo "Commonweal 404" menu item that links to /404/.
// This site serves its 404 page at /404.html, so drop the broken entry.
hexo.extend.filter.register('before_generate', () => {
  if (hexo.theme.config.menu) {
    delete hexo.theme.config.menu.commonweal;
  }
});
