(function (window, document) {
  var SUPABASE_URL = 'https://qnwjhheoekpqqqhevztw.supabase.co';
  var SUPABASE_ANON_KEY = [
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9',
    'eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6In' + 'Fud2poaGVvZWtwcXFxaGV2enR3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3MTg1NTEsImV4cCI6MjA5MjI5NDU1MX0',
    'gHBvEH' + '-L-zyiW4' + 'UnsCxOY2q' + '-HmeIYe5' + 'OHSvxhFt7PQ8'
  ].join('.');

  var sb = null;
  var session = null;

  function getRootPath() {
    var current = document.currentScript;
    var script = current && /shared\/auth-guard\.js(?:\?|$)/.test(current.src || '') ? current : Array.prototype.slice.call(document.scripts).filter(function (s) {
      return /shared\/auth-guard\.js(?:\?|$)/.test(s.src || '');
    }).pop();

    if (script && script.src) {
      var scriptUrl = new URL(script.src, window.location.href);
      return new URL('../', scriptUrl).pathname;
    }

    var path = window.location.pathname;
    var match = path.match(/^(.*?)(?:ret14|sol1|sol2|sam2|sam3|mat10|met2|met3|sam1a|met1|kom1|ret1a|bed1|flashcards|subject|user)\//);
    return match ? match[1] : path.replace(/[^/]*$/, '');
  }

  function rootRelative(filePath) {
    return getRootPath().replace(/\/$/, '/') + filePath.replace(/^\//, '');
  }

  function getAssetPath(fileName) {
    return rootRelative('assets/' + fileName);
  }

  function addIconLink(rel, href) {
    var existing = document.querySelector('link[rel="' + rel + '"]');
    if (!existing) {
      existing = document.createElement('link');
      existing.rel = rel;
      document.head.appendChild(existing);
    }
    existing.href = href;
    if (/icon/i.test(rel)) existing.type = 'image/png';
  }

  function addStylesheet(id, href) {
    if (document.getElementById(id)) return;
    var link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  }

  function addScript(id, src, onload) {
    var existing = document.getElementById(id);
    if (existing) {
      if (onload) {
        if (id === 'haugnes-first-semester-js' && window.HaugnesFirstSemester) onload();
        else if (id === 'haugnes-subject-meta-js' && window.HaugnesSubjects) onload();
        else if (id === 'haugnes-learning-content-js' && window.HaugnesLearningContent) onload();
        else if (id === 'haugnes-subject-access-js' && window.HaugnesSubjectAccess) onload();
        else if (id === 'haugnes-functional-enhancements-js' && window.HaugnesFunctionalEnhancements) onload();
        else if (id === 'haugnes-dashboard-progress-js' && window.HaugnesDashboardProgress) onload();
        else if (id === 'haugnes-entitlements-js' && window.HaugnesEntitlements) onload();
        else if (id === 'haugnes-subject-gate-js' && window.HaugnesSubjectGate) onload();
        else if (id === 'haugnes-admin-preview-toggle-js' && window.HaugnesAdminPreviewToggle) onload();
        else if (id === 'haugnes-user-sidebar-js' && window.HaugnesUserSidebar) onload();
        else if (id === 'haugnes-user-settings-js' && window.HaugnesUserSettings) onload();
        else existing.addEventListener('load', onload, { once: true });
      }
      return;
    }
    var script = document.createElement('script');
    script.id = id;
    script.src = src;
    script.defer = true;
    if (onload) script.onload = onload;
    if (onload) script.onerror = onload;
    document.head.appendChild(script);
  }

  function applyBranding() {
    var logoPath = getAssetPath('Flashcardslogo.png');
    if (/StudieHub/i.test(document.title)) document.title = document.title.replace(/StudieHub/gi, 'Haugnes Flashcards');
    addIconLink('icon', logoPath);
    addIconLink('shortcut icon', logoPath);
    addIconLink('apple-touch-icon', logoPath);

    document.querySelectorAll('.logo-mark').forEach(function (mark) {
      mark.textContent = '';
      mark.setAttribute('aria-hidden', 'true');
      mark.style.background = "#0b244e url('" + logoPath + "') center center/contain no-repeat";
      mark.style.border = '1px solid rgba(255,255,255,.16)';
      mark.style.boxShadow = '0 8px 22px rgba(0,0,0,.24)';
      mark.style.overflow = 'hidden';
    });

    document.querySelectorAll('.logo-text').forEach(function (text) {
      if (/StudieHub/i.test(text.textContent)) text.textContent = 'Haugnes';
    });

    document.querySelectorAll('.brand,.logo').forEach(function (brand) {
      if (/StudieHub/i.test(brand.textContent)) {
        var label = brand.querySelector('span:last-child');
        if (label) label.textContent = 'Haugnes';
      }
    });

    document.querySelectorAll('.footer,footer').forEach(function (footer) {
      if (/^StudieHub\s*·/i.test(footer.textContent.trim())) footer.textContent = footer.textContent.replace(/StudieHub/gi, 'Haugnes Flashcards');
    });
  }

  function isFlashcardsPage() {
    return /\/flashcards\/?(?:index\.html)?$/.test(window.location.pathname);
  }

  function isRet14QuizPage() {
    return /\/ret14\/quiz\/?(?:index\.html)?$/.test(window.location.pathname);
  }

  function isRet14ExamPage() {
    return /\/ret14\/eksamen\/?(?:index\.html)?$/.test(window.location.pathname);
  }

  function isRet14PensumPage() {
    return /\/ret14\/pensum\/?(?:index\.html)?$/.test(window.location.pathname);
  }

  function isUserAreaPage() {
    return /\/user\//.test(window.location.pathname);
  }

  function normalizeFlashcardsRoute() {
    if (!isFlashcardsPage()) return;
    var params = new URLSearchParams(window.location.search);
    var original = params.toString();
    var subject = (params.get('subject') || '').trim().toLowerCase();
    var subjectAliases = {
      'ret': 'ret14',
      'ret-14': 'ret14',
      'skatt': 'ret14',
      'skatterett': 'ret14',
      'sol1': 'subj_sol1',
      'sol-1': 'subj_sol1',
      'sol': 'subj_sol1',
      'organisasjonsatferd': 'subj_sol1',
      'organisasjonsrett': 'subj_sol1',
      'subj-sol1': 'subj_sol1',
      'sam2': 'sam2',
      'mikro': 'sam2',
      'mikroøkonomi': 'sam2',
      'sam3': 'sam3',
      'makro': 'sam3',
      'makroøkonomi': 'sam3'
    };
    if (subjectAliases[subject]) params.set('subject', subjectAliases[subject]);
    if ((params.get('tool') || '').toLowerCase() === 'quiz' && !params.get('mode')) params.set('mode', 'quiz');
    if (params.toString() !== original) {
      window.history.replaceState(null, '', window.location.pathname + '?' + params.toString() + window.location.hash);
    }
  }

  function loadSubjectAccess(callback) {
    addScript('haugnes-first-semester-js', rootRelative('shared/first-semester-content.js?v=20261020-cleanup'), () => {
      addScript('haugnes-learning-content-js', rootRelative('shared/learning-content.js?v=20261020-cleanup'), function () {
        addScript('haugnes-subject-meta-js', rootRelative('shared/subject-meta.js?v=20261104-sol2'), function () {
          addScript('haugnes-subject-access-js', rootRelative('shared/subject-access.js?v=20261027-archive-1'), function () {
            if (window.HaugnesSubjectAccess && typeof window.HaugnesSubjectAccess.enhanceCurrentPage === 'function') window.HaugnesSubjectAccess.enhanceCurrentPage();
            if (callback) callback();
          });
        });
      });
    });
  }

  function enhanceFlashcardsPage() {
    if (!isFlashcardsPage()) return;
    normalizeFlashcardsRoute();
    addStylesheet('haugnes-flashcards-css', rootRelative('shared/haugnes-flashcards.css'));
    loadSubjectAccess(function () {
      addScript('haugnes-flashcards-structure-js', rootRelative('shared/haugnes-flashcards-structure.js'));
    });
    document.title = 'Alle flashcards — Haugnes';
  }

  function enhanceRet14QuizPage() {
    if (!isRet14QuizPage()) return;
    addStylesheet('haugnes-ret14-quiz-css', rootRelative('shared/haugnes-ret14-quiz.css'));
    document.title = 'RET14 Quiz — Haugnes';
    window.setTimeout(function () {
      applyBranding();
      var brandLabel = document.querySelector('.brand span:last-child');
      if (brandLabel) brandLabel.textContent = 'Haugnes';
    }, 0);
  }

  function ensureToolBackdrop() {
    if (!document.body) {
      window.setTimeout(ensureToolBackdrop, 0);
      return;
    }
    if (!document.querySelector('.haugnes-tool-backdrop')) {
      var backdrop = document.createElement('div');
      backdrop.className = 'haugnes-tool-backdrop';
      document.body.insertBefore(backdrop, document.body.firstChild);
    }
  }

  function enhanceRet14ExamPage() {
    if (!isRet14ExamPage()) return;
    if (!document.body) {
      window.setTimeout(enhanceRet14ExamPage, 0);
      return;
    }
    addStylesheet('haugnes-ret14-eksamen-css', rootRelative('shared/haugnes-ret14-eksamen.css'));
    document.title = 'RET14 Eksamensradar — Haugnes';
    if (document.querySelector('.hf-tool-header')) return;
    if (!document.querySelector('.haugnes-tool-nav')) {
      var nav = document.createElement('nav');
      nav.className = 'haugnes-tool-nav';
      nav.innerHTML = '<a class="haugnes-tool-brand" href="' + rootRelative('user/index.html') + '"><span class="haugnes-tool-logo"></span><span>Haugnes</span></a><div class="haugnes-tool-links"><a class="haugnes-tool-link primary" href="' + rootRelative('ret14/') + '">← RET14</a><a class="haugnes-tool-link" href="' + rootRelative('ret14/quiz/') + '">Quiz</a><a class="haugnes-tool-link" href="' + rootRelative('flashcards/?subject=ret14') + '">Flashcards</a><a class="haugnes-tool-link" href="' + rootRelative('user/index.html') + '">Dashboard</a></div>';
      document.body.insertBefore(nav, document.body.firstChild);
    }
    ensureToolBackdrop();
  }

  function enhanceRet14PensumPage() {
    if (!isRet14PensumPage()) return;
    addStylesheet('haugnes-ret14-pensum-css', rootRelative('shared/haugnes-ret14-pensum.css'));
    document.title = 'RET14 Pensumoversikt — Haugnes';
    window.setTimeout(function () {
      applyBranding();
      var logoLabel = document.querySelector('.logo span:last-child');
      if (logoLabel) logoLabel.textContent = 'Haugnes';
    }, 0);
    ensureToolBackdrop();
  }

  function enhanceUserAreaPages() {
    if (!isUserAreaPage()) return;
    loadSubjectAccess(function () {
      addScript('haugnes-functional-enhancements-js', rootRelative('shared/haugnes-functional-enhancements.js'), function () {
        if (window.HaugnesFunctionalEnhancements && typeof window.HaugnesFunctionalEnhancements.run === 'function') {
          window.HaugnesFunctionalEnhancements.run();
        }
        if (window.HaugnesSubjectAccess && typeof window.HaugnesSubjectAccess.filterVisibleDom === 'function') window.HaugnesSubjectAccess.filterVisibleDom();
      });
      addScript('haugnes-dashboard-progress-js', rootRelative('shared/haugnes-dashboard-progress.js?v=20261027-active-subjects'), function () {
        if (window.HaugnesDashboardProgress && typeof window.HaugnesDashboardProgress.run === 'function') {
          window.HaugnesDashboardProgress.run();
        }
        if (window.HaugnesSubjectAccess && typeof window.HaugnesSubjectAccess.filterVisibleDom === 'function') window.HaugnesSubjectAccess.filterVisibleDom();
      });
    });
  }

  function loadGlobalPolish() {
    addScript('haugnes-subject-flashcards-js', rootRelative('shared/subject-flashcards.js?v=20261105-kapittel'));
    addStylesheet('haugnes-mobile-css', rootRelative('shared/haugnes-mobile.css'));
    addScript('haugnes-mobile-bottom-nav-js', rootRelative('shared/mobile-bottom-nav.js?v=20261104-polish'));
    addScript('haugnes-user-settings-js', rootRelative('shared/user-settings.js'), function () {
      if (window.HaugnesUserSettings && typeof window.HaugnesUserSettings.apply === 'function') window.HaugnesUserSettings.apply();
    });
    addScript('haugnes-logo-normalizer-js', rootRelative('shared/logo-normalizer.js'), function () {
      if (window.HaugnesLogoNormalizer && typeof window.HaugnesLogoNormalizer.run === 'function') window.HaugnesLogoNormalizer.run();
    });
    addScript('haugnes-tool-header-js', rootRelative('shared/tool-header.js'), function () {
      if (window.HaugnesToolHeader && typeof window.HaugnesToolHeader.run === 'function') window.HaugnesToolHeader.run();
    });
    addScript('haugnes-user-sidebar-js', rootRelative('shared/user-sidebar.js?v=20261104-polish'), function () {
      if (window.HaugnesUserSidebar && typeof window.HaugnesUserSidebar.run === 'function') window.HaugnesUserSidebar.run();
    });
  }

  function loadEntitlements(callback) {
    addScript('haugnes-entitlements-js', rootRelative('shared/entitlements.js'), function () {
      if (window.HaugnesEntitlements && typeof window.HaugnesEntitlements.load === 'function') {
        window.HaugnesEntitlements.load().then(function () {
          loadSubjectsStudio();
          if (callback) callback();
        }, function () {
          loadSubjectsStudio();
          if (callback) callback();
        });
        return;
      }
      loadSubjectsStudio();
      if (callback) callback();
    });
  }

  function loadSubjectsStudio() {
    addScript('haugnes-subjects-studio-js', rootRelative('shared/subjects-studio.js?v=20261104-sol2'), function () {
      if (window.SubjectsStudio && typeof window.SubjectsStudio.migrateLegacyIfNeeded === 'function') {
        window.SubjectsStudio.migrateLegacyIfNeeded();
      }
      if (/\/(met3|sam2|sam3|sol1|sol2|ret14|bed1|ret1a|met1|sam1a|kom1)\/(?:index\.html)?$/i.test(window.location.pathname)) {
        addScript('haugnes-subject-layout-js', rootRelative('shared/subject-studio-layout.js?v=20261028-canvas'), function () {
          addScript('haugnes-studio-live-js', rootRelative('shared/subject-studio-live.js?v=20261104-polish'));
        });
      }
    });
  }

  function loadSubjectGate() {
    addScript('haugnes-subject-gate-js', rootRelative('shared/subject-gate.js?v=20261104-sol2'), function () {
      if (window.HaugnesSubjectGate && typeof window.HaugnesSubjectGate.gate === 'function') window.HaugnesSubjectGate.gate();
    });
  }

  function loadAdminPreviewToggle() {
    addScript('haugnes-admin-preview-toggle-js', rootRelative('shared/admin-preview-toggle.js'), function () {
      if (window.HaugnesAdminPreviewToggle && typeof window.HaugnesAdminPreviewToggle.update === 'function') window.HaugnesAdminPreviewToggle.update();
    });
  }

  function installHtmlSafetyGuards() {
    if (window.__haugnesHtmlSafetyGuardsInstalled) return;
    window.__haugnesHtmlSafetyGuardsInstalled = true;

    var descriptor = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    if (!descriptor || typeof descriptor.set !== 'function' || typeof DOMParser === 'undefined') return;
    var originalSetter = descriptor.set;

    function isUnsafeUrl(value) {
      return /^\s*(?:javascript|data):/i.test(String(value || ''));
    }

    function sanitizeHtml(html) {
      var doc = new DOMParser().parseFromString(String(html), 'text/html');
      doc.querySelectorAll('script,iframe,object,embed,meta,base,link[rel="import"]').forEach(function (node) {
        node.remove();
      });
      doc.body.querySelectorAll('*').forEach(function (node) {
        Array.prototype.slice.call(node.attributes).forEach(function (attr) {
          var name = attr.name.toLowerCase();
          var value = attr.value || '';
          if (name.indexOf('on') === 0) node.removeAttribute(attr.name);
          else if ((name === 'href' || name === 'src' || name === 'xlink:href') && isUnsafeUrl(value)) node.removeAttribute(attr.name);
          else if (name === 'style' && /(?:expression\s*\(|url\s*\(|javascript:|@import)/i.test(value)) node.removeAttribute(attr.name);
        });
      });
      return doc.body.innerHTML;
    }

    Object.defineProperty(Element.prototype, 'innerHTML', {
      configurable: descriptor.configurable,
      enumerable: descriptor.enumerable,
      get: descriptor.get,
      set: function (value) {
        originalSetter.call(this, sanitizeHtml(value));
      }
    });
  }

  function enhancePages() {
    applyBranding();
    loadGlobalPolish();
    loadEntitlements(function () { loadSubjectGate(); loadAdminPreviewToggle(); });
    enhanceFlashcardsPage();
    enhanceRet14QuizPage();
    enhanceRet14ExamPage();
    enhanceRet14PensumPage();
    enhanceUserAreaPages();
  }

  installHtmlSafetyGuards();
  normalizeFlashcardsRoute();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhancePages);
  } else {
    enhancePages();
  }

  window.addEventListener('haugnes:subject-access-changed', function () {
    if (window.HaugnesDashboardProgress && typeof window.HaugnesDashboardProgress.run === 'function') window.HaugnesDashboardProgress.run();
    if (window.HaugnesFunctionalEnhancements && typeof window.HaugnesFunctionalEnhancements.run === 'function') window.HaugnesFunctionalEnhancements.run();
    if (window.HaugnesSubjectAccess && typeof window.HaugnesSubjectAccess.filterVisibleDom === 'function') window.HaugnesSubjectAccess.filterVisibleDom();
  });

  function getLoginPath() {
    return rootRelative('login.html');
  }

  function getLoginUrlWithNext() {
    return getLoginPath() + '?next=' + encodeURIComponent(window.location.href);
  }

  function getClient() {
    if (!window.supabase) throw new Error('Supabase client is not loaded');
    if (!sb) sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    return sb;
  }

  function reveal() {
    document.documentElement.style.visibility = '';
  }

  function isLocalDevBypass() {
    return /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname) && new URLSearchParams(window.location.search).get('dev') === '1';
  }

  function requireAuth() {
    document.documentElement.style.visibility = 'hidden';
    if (isLocalDevBypass()) {
      session = { user: { email: 'dev@student.local' } };
      reveal();
      enhancePages();
      return Promise.resolve(session);
    }
    try {
      return getClient().auth.getSession().then(function (result) {
        session = result.data && result.data.session;
        if (!session) {
          window.location.replace(getLoginUrlWithNext());
          return null;
        }
        reveal();
        enhancePages();
        return session;
      }).catch(function () {
        window.location.replace(getLoginUrlWithNext());
        return null;
      });
    } catch (e) {
      window.location.replace(getLoginUrlWithNext());
      return Promise.resolve(null);
    }
  }

  function bindUserInfo(labelId, chipId, avatarId) {
    if (!session || !session.user) return;
    var email = session.user.email || '';
    var username = email.split('@')[0] || 'student';
    var initial = username.charAt(0).toUpperCase();
    var label = labelId ? document.getElementById(labelId) : null;
    var chip = chipId ? document.getElementById(chipId) : null;
    var avatar = avatarId ? document.getElementById(avatarId) : null;
    if (label) label.textContent = username;
    if (avatar) avatar.textContent = initial;
    if (chip) chip.style.display = 'flex';
  }

  function logout(confirmMessage) {
    if (confirmMessage && !window.confirm(confirmMessage)) return;
    return getClient().auth.signOut().finally(function () {
      window.location.replace(getLoginPath());
    });
  }

  window.AuthGuard = {
    requireAuth: requireAuth,
    bindUserInfo: bindUserInfo,
    logout: logout,
    getClient: getClient,
    getSession: function () { return session; },
    getLoginPath: getLoginPath,
    getAssetPath: getAssetPath,
    getRootPath: getRootPath,
    applyBranding: applyBranding,
    normalizeFlashcardsRoute: normalizeFlashcardsRoute,
    enhanceFlashcardsPage: enhanceFlashcardsPage,
    enhanceRet14QuizPage: enhanceRet14QuizPage,
    enhanceRet14ExamPage: enhanceRet14ExamPage,
    enhanceRet14PensumPage: enhanceRet14PensumPage,
    enhanceUserAreaPages: enhanceUserAreaPages
  };
})(window, document);
