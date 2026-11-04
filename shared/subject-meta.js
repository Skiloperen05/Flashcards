(function (window) {
  var categories = [
    { id: 'semester1', label: 'Første semester', shortLabel: '1. semester', order: 10 },
    { id: 'semester2', label: 'Andre semester', shortLabel: '2. semester', order: 20 },
    { id: 'semester3', label: 'Tredje semester', shortLabel: '3. semester', order: 30 },
    { id: 'semester4', label: 'Fjerde semester', shortLabel: '4. semester', order: 40 },
    { id: 'semester5', label: 'Femte semester', shortLabel: '5. semester', order: 50 },
    { id: 'semester6', label: 'Sjette semester', shortLabel: '6. semester', order: 60 },
    { id: 'electives', label: 'Valgfag', shortLabel: 'Valgfag', order: 90 },
    { id: 'master', label: 'Masterfag', shortLabel: 'Master', order: 95 }
  ];

  var categoryById = categories.reduce(function (out, category) {
    out[category.id] = category;
    return out;
  }, {});

  function withCategory(subject, categoryId, sortOrder) {
    var category = categoryById[categoryId] || categories[0];
    subject.categoryId = category.id;
    subject.categoryLabel = category.label;
    subject.categoryShortLabel = category.shortLabel;
    subject.categoryOrder = category.order;
    subject.sortOrder = sortOrder;
    return subject;
  }

  var subjects = [
    withCategory({
      id: 'sol2', code: 'SOL2', name: 'Markedsføring', icon: '◎',
      emblem: '../assets/emblems/SOL2.svg', accent: '#7c5bca', status: 'active',
      statusText: 'Klar', progress: 0, decks: '9', cards: '144', tools: '5',
      path: '../sol2/', flashcards: '../flashcards/?subject=sol2',
      description: 'MODE, IN, posisjonering og nettverk. 90 åpne kort, 54 quizspørsmål og eksamensrettet caseøving.'
    }, 'semester3', 20),
    withCategory({
      id: 'met3',
      code: 'MET3',
      name: 'Databehandling for økonomer',
      icon: 'ƒ',
      emblem: '../assets/emblems/MET3.png?v=20261022-2',
      accent: '#15803d',
      status: 'active',
      statusText: 'Klar',
      progress: 0,
      decks: '13',
      cards: '146',
      tools: '3',
      path: '../met3/',
      flashcards: '../flashcards/?subject=met3',
      description: 'Excel-formler, formelvalg, praktiske modeller og Power Query fra MET3-oversikten.'
    }, 'semester3', 30),
    withCategory({
      id: 'ret14',
      code: 'RET14',
      name: 'Skatterett',
      icon: '⚖️',
      emblem: '../assets/emblems/RET14.png?v=20261022-2',
      accent: '#2f62ff',
      status: 'active',
      statusText: 'Aktiv',
      progress: 0,
      decks: '15+',
      cards: '1450',
      tools: '4',
      path: '../ret14/',
      flashcards: '../flashcards/?subject=ret14',
      description: 'Skatt, fradrag, aksjer, personinntekt, arv og eksamensanalyse.'
    }, 'electives', 20),
    withCategory({
      id: 'subj_sol1',
      aliases: ['sol1'],
      code: 'SOL1',
      name: 'Organisasjonsatferd',
      icon: '🧠',
      emblem: '../assets/emblems/SOL1.png?v=20261022-2',
      accent: '#20b97a',
      status: 'active',
      statusText: 'Aktiv',
      progress: 0,
      decks: '13+',
      cards: '438',
      tools: '4',
      path: '../sol1/',
      flashcards: '../flashcards/?subject=subj_sol1',
      description: 'Begreper, teorier, modeller, caseforståelse og teoriskriving.'
    }, 'semester2', 30),
    withCategory({
      id: 'sam2',
      code: 'SAM2',
      name: 'Mikroøkonomi',
      icon: '📈',
      emblem: '../assets/emblems/SAM2.png?v=20261022-2',
      accent: '#f09828',
      status: 'exam',
      statusText: 'Eksamen',
      progress: 0,
      decks: '24',
      cards: '66',
      tools: '4',
      path: '../sam2/',
      flashcards: '../sam2/oppgaver-klikkbar/',
      description: 'Memoar, oppgaveprioritering, eksamensradar, figurer og modellvalg.'
    }, 'semester2', 20),
    withCategory({
      id: 'sam3',
      code: 'SAM3',
      name: 'Makroøkonomi',
      icon: '🌍',
      emblem: '../assets/emblems/SAM3.png?v=20261022-2',
      accent: '#ef4444',
      status: 'active',
      statusText: 'Aktiv',
      progress: 0,
      decks: '12+',
      cards: '—',
      tools: '6',
      path: '../sam3/',
      flashcards: '../sam3/flashcards.html',
      description: 'Makromodeller, formler, quiz, eksamensradar og mock-eksamen.'
    }, 'semester4', 10),
    withCategory({
      id: 'met2',
      code: 'MET2',
      name: 'Metode',
      icon: 'Σ',
      emblem: '../assets/emblems/MET2.png?v=20261022-2',
      accent: '#7c3aed',
      status: 'active',
      statusText: 'Øving',
      progress: 0,
      decks: '5',
      cards: '5+',
      tools: '3',
      path: '../met2/',
      flashcards: '../flashcards/?subject=met2',
      description: 'Metode, statistikk, hypotesetesting, konfidensintervall og regresjon.'
    }, 'semester2', 10),
    withCategory({
      id: 'mat10',
      code: 'MAT10',
      name: 'Matematikk',
      icon: '∫',
      emblem: '../assets/emblems/MAT10.png?v=20261022-2',
      accent: '#0891b2',
      status: 'active',
      statusText: 'Øving',
      progress: 0,
      decks: '6',
      cards: '4+',
      tools: '3',
      path: '../mat10/',
      flashcards: '../flashcards/?subject=mat10',
      description: 'Metodekort og oversikt for matematikk.'
    }, 'electives', 10),
    withCategory({
      id: 'sam1a',
      code: 'SAM1A',
      name: 'Etikk, økonomi og bærekraft',
      icon: '↗',
      emblem: '../assets/emblems/SAM1A.png?v=20261022-2',
      accent: '#f09828',
      status: 'active',
      statusText: 'Ny',
      progress: 0,
      decks: '3',
      cards: '4+',
      tools: '3',
      path: '../sam1a/',
      flashcards: '#',
      description: 'Personlig memoar om etikk, økonomi, bærekraft og begrepslæring.'
    }, 'semester1', 30),
    withCategory({
      id: 'met1',
      code: 'MET1',
      name: 'Matematikk for økonomer',
      icon: '%',
      emblem: '../assets/emblems/MET1.png?v=20261022-2',
      accent: '#06b6d4',
      status: 'active',
      statusText: 'Ny',
      progress: 0,
      decks: '3',
      cards: '4+',
      tools: '3',
      path: '../met1/',
      flashcards: '../flashcards/?subject=met1',
      description: 'Første semester: rente, nåverdi, annuitet, rekker og formelvalg.'
    }, 'semester1', 20),
    withCategory({
      id: 'kom1',
      code: 'KOM1',
      name: 'Kommunikasjon og kunstig intelligens',
      icon: '✎',
      emblem: '../assets/emblems/KOM1.png?v=20261022-2',
      accent: '#e8bc68',
      status: 'active',
      statusText: 'Ny',
      progress: 0,
      decks: '3',
      cards: '4+',
      tools: '3',
      path: '../kom1/',
      flashcards: '../flashcards/?subject=kom1',
      description: 'Første semester: rapportstruktur, presentasjon, akademisk språk og refleksjon.'
    }, 'semester1', 50),
    withCategory({
      id: 'ret1a',
      code: 'RET1A',
      name: 'Rettslære for økonomer',
      icon: '§',
      emblem: '../assets/emblems/RET1A.png?v=20261022-2',
      accent: '#3b82f6',
      status: 'exam',
      statusText: 'Eksamen',
      progress: 0,
      decks: '4',
      cards: '4+',
      tools: '3',
      path: '../ret1a/',
      flashcards: '../flashcards/?subject=ret1a',
      description: 'Første semester: avtalerett, selskapsrett, pengekrav og juridisk metode.'
    }, 'semester1', 10),
    withCategory({
      id: 'bed1',
      code: 'BED1',
      name: 'Grunnleggende bedriftsøkonomi',
      icon: '◆',
      emblem: '../assets/emblems/BED1.png?v=20261022-2',
      accent: '#20b97a',
      status: 'exam',
      statusText: 'Eksamen',
      progress: 0,
      decks: '4',
      cards: '4+',
      tools: '3',
      path: '../bed1/',
      flashcards: '../flashcards/?subject=bed1',
      description: 'Første semester: kalkyler, resultat, investering, budsjettering og eksamenstrening.'
    }, 'semester1', 40)
  ];

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function learningContent() {
    return window.HaugnesLearningContent || null;
  }

  function code(value) {
    return String(value || '').toUpperCase().replace(/[\s-]+/g, '');
  }

  function selectedCodes() {
    if (window.HaugnesSubjectAccess) return window.HaugnesSubjectAccess.getSelected();
    try {
      var raw = window.localStorage.getItem('hf_enabled_subjects');
      var parsed = raw ? JSON.parse(raw) : null;
      if (Array.isArray(parsed) && parsed.length) return parsed.map(code);
    } catch (e) {}
    return ['RET14', 'SOL1', 'SOL2', 'SAM2', 'SAM3', 'MET2', 'MET3', 'MAT10', 'SAM1A', 'MET1', 'KOM1', 'RET1A', 'BED1'];
  }

  function decorateSubject(subject) {
    var authored = window.HaugnesFirstSemester?.subjects.find((item) => code(item.code) === code(subject.code));
    if (authored) {
      subject.name = authored.name;
      subject.description = authored.summary;
      subject.path = '../' + authored.id + '/';
      subject.status = 'active';
      subject.statusText = 'Første semester';
      if (authored.studyEnabled === false || subject.code === 'KOM1') subject.flashcards = '#';
      return subject;
    }
    var learning = learningContent();
    if (!learning || typeof learning.qualityFor !== 'function' || typeof learning.toolsFor !== 'function') return subject;
    var quality = learning.qualityFor(subject.id || subject.code);
    if (!quality) return subject;
    var tools = learning.toolsFor(subject.id || subject.code) || [];
    subject.qualityStatus = quality.status;
    subject.qualityTarget = quality.target;
    subject.decks = String(quality.deckCount || subject.decks);
    subject.cards = String(quality.cardCount || subject.cards);
    subject.tools = String(tools.length || subject.tools);
    if (quality.status === 'exam_ready') {
      subject.status = 'active';
      subject.statusText = 'Eksamensklar';

    }
    return subject;
  }

  var CUSTOM_SUBJECTS_KEY = 'hf_custom_subjects_v1';
  var DB_CONTENT_KEY = 'custom_subjects';

  function getSupabaseClient() {
    if (window.AuthGuard && typeof window.AuthGuard.getClient === 'function') {
      var authClient = window.AuthGuard.getClient();
      if (authClient) return authClient;
    }
    if (window.HaugnesAuth && typeof window.HaugnesAuth.getClient === 'function') {
      var client = window.HaugnesAuth.getClient();
      if (client) return client;
    }
    if (window.supabase && typeof window.supabase.createClient === 'function' && window.SUPABASE_URL && window.SUPABASE_ANON_KEY) {
      return window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
    }
    return null;
  }

  function loadCustomSubjectsLocal() {
    try {
      var raw = window.localStorage.getItem(CUSTOM_SUBJECTS_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomSubjectsLocal(list) {
    try {
      window.localStorage.setItem(CUSTOM_SUBJECTS_KEY, JSON.stringify(list || []));
    } catch (e) {}
  }

  var DEDICATED_EMBLEMS = {
    BED1: '../assets/emblems/BED1.png?v=20261022-2',
    KOM1: '../assets/emblems/KOM1.png?v=20261022-2',
    MAT10: '../assets/emblems/MAT10.png?v=20261022-2',
    MET1: '../assets/emblems/MET1.png?v=20261022-2',
    MET2: '../assets/emblems/MET2.png?v=20261022-2',
    MET3: '../assets/emblems/MET3.png?v=20261022-2',
    RET14: '../assets/emblems/RET14.png?v=20261022-2',
    RET1A: '../assets/emblems/RET1A.png?v=20261022-2',
    RRR11: '../assets/emblems/RRR11.png?v=20261022-2',
    SAM1A: '../assets/emblems/SAM1A.png?v=20261022-2',
    SAM2: '../assets/emblems/SAM2.png?v=20261022-2',
    SAM3: '../assets/emblems/SAM3.png?v=20261022-2',
    SOL1: '../assets/emblems/SOL1.png?v=20261022-2',
    SOL2: '../assets/emblems/SOL2.svg'
  };

  function resolveSubjectEmblem(subjectCode, candidate, fallback) {
    var clean = code(subjectCode);
    var dedicated = DEDICATED_EMBLEMS[clean];
    if (dedicated && (!candidate || /haugnes-logo-mark\.svg$|Flashcardslogo\.png$|\/assets\/emblems\/[A-Z0-9]+\.png/i.test(String(candidate)))) {
      return dedicated;
    }
    return candidate || dedicated || fallback || '../assets/Flashcardslogo.png';
  }

  function allSubjectList() {
    var custom = loadCustomSubjectsLocal();
    var map = {};
    var list = [];
    subjects.forEach(function (s) {
      map[code(s.code)] = true;
      list.push(s);
    });
    custom.forEach(function (c) {
      var cCode = code(c.code);
      var patched = Object.assign({}, c, { emblem: resolveSubjectEmblem(cCode, c.emblem) });
      if (!map[cCode]) {
        map[cCode] = true;
        var decorated = withCategory(patched, c.categoryId || 'electives', c.sortOrder || 99);
        list.push(decorated);
      } else {
        var idx = list.findIndex(function (item) { return code(item.code) === cCode; });
        if (idx !== -1) {
          list[idx] = withCategory(Object.assign({}, list[idx], patched), c.categoryId || list[idx].categoryId || 'electives', c.sortOrder || list[idx].sortOrder || 99);
        }
      }
    });
    return list;
  }

  function saveCustomSubject(data) {
    if (!data || !data.code || !data.name) return Promise.reject(new Error('Fagkode og fagnavn er påkrevd.'));
    var cleanCode = String(data.code).trim().toUpperCase();
    var cleanId = (data.id ? String(data.id) : cleanCode.toLowerCase()).trim().toLowerCase();
    var cleanName = String(data.name).trim();
    var categoryId = data.categoryId || 'electives';
    var accent = data.accent || '#2563eb';
    var iconStr = data.icon || '📚';
    var path = data.path || ('../subject/?id=' + cleanId);
    var flashcards = data.flashcards || ('../flashcards/?subject=' + cleanId);
    var description = data.description || ('Fagside og læringsløp for ' + cleanName + '.');
    var kicker = data.kicker || (cleanName + ' · ' + cleanCode);

    var subjectItem = Object.assign({}, data, {
      id: cleanId,
      code: cleanCode,
      name: cleanName,
      categoryId: categoryId,
      accent: accent,
      icon: iconStr,
      emblem: resolveSubjectEmblem(cleanCode, data.emblem),
      path: path,
      flashcards: flashcards,
      status: data.status || 'active',
      statusText: data.statusText || 'Aktiv',
      progress: data.progress || 0,
      decks: data.decks || '0',
      cards: data.cards || '0',
      tools: data.tools || '5',
      kicker: kicker,
      description: description,
      updated_at: new Date().toISOString()
    });

    var custom = loadCustomSubjectsLocal();
    var existingIndex = custom.findIndex(function (s) { return code(s.code) === cleanCode || s.id === cleanId; });
    if (existingIndex !== -1) {
      custom[existingIndex] = Object.assign({}, custom[existingIndex], subjectItem);
    } else {
      custom.push(subjectItem);
    }
    saveCustomSubjectsLocal(custom);

    try {
      var currentSelected = selectedCodes();
      if (currentSelected.indexOf(cleanCode) === -1) {
        currentSelected.push(cleanCode);
        window.localStorage.setItem(SELECTED_STORAGE_KEY, JSON.stringify(currentSelected));
      }
    } catch (e) {}

    if (typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(new CustomEvent('haugnes:subjects-updated', { detail: subjectItem }));
      window.dispatchEvent(new CustomEvent('haugnes:subject-access-changed'));
    }

    var sb = getSupabaseClient();
    if (!sb) return Promise.resolve(subjectItem);

    var session = window.AuthGuard && typeof window.AuthGuard.getSession === 'function' ? window.AuthGuard.getSession() : null;
    return Promise.resolve(sb.from('admin_content').upsert({
      key: DB_CONTENT_KEY,
      content: { subjects: custom },
      updated_by: session && session.user ? session.user.id : null,
      updated_at: new Date().toISOString()
    })).then(function (result) {
      if (result && result.error) console.warn('[subject-meta] Cloud persist warning:', result.error);
      return subjectItem;
    }).catch(function (err) {
      console.warn('[subject-meta] Cloud persist error:', err);
      return subjectItem;
    });
  }

  function deleteCustomSubject(id) {
    var needle = String(id || '').trim().toLowerCase();
    var custom = loadCustomSubjectsLocal();
    var filtered = custom.filter(function (s) {
      return s.id.toLowerCase() !== needle && code(s.code) !== needle.toUpperCase();
    });
    saveCustomSubjectsLocal(filtered);

    if (typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(new CustomEvent('haugnes:subjects-updated', { detail: { id: needle, deleted: true } }));
      window.dispatchEvent(new CustomEvent('haugnes:subject-access-changed'));
    }

    var sb = getSupabaseClient();
    if (!sb) return Promise.resolve(true);

    var session = window.AuthGuard && typeof window.AuthGuard.getSession === 'function' ? window.AuthGuard.getSession() : null;
    return Promise.resolve(sb.from('admin_content').upsert({
      key: DB_CONTENT_KEY,
      content: { subjects: filtered },
      updated_by: session && session.user ? session.user.id : null,
      updated_at: new Date().toISOString()
    })).then(function () { return true; }).catch(function () { return true; });
  }

  // Legacy status_text → status/statusText mapping used by list-card renderers.
  function deriveStatus(statusText) {
    var t = String(statusText || '').toLowerCase();
    if (t.indexOf('eksamen') === 0) return 'exam';
    if (t === 'ny') return 'active';
    if (t === 'mvp') return 'active';
    return 'active';
  }

  // subject_pages row → legacy HaugnesSubjects entry. Kept in sync with the
  // fields that FALLBACK_CATALOG / decorateSubject / user pages actually
  // read, so custom subjects rendered by Fagstudio look identical to
  // built-ins in the sidebar, butikk, dashboard, and subject/ shell.
  function subjectPageRowToLegacy(row) {
    if (!row || !row.subject_code) return null;
    var cleanCode = String(row.subject_code).trim().toUpperCase();
    var cleanId = cleanCode.toLowerCase();
    return {
      id: cleanId,
      code: cleanCode,
      name: row.name || cleanCode,
      kicker: row.kicker || '',
      icon: row.icon || '📚',
      emblem: resolveSubjectEmblem(cleanCode, row.emblem),
      accent: row.accent || '#2563eb',
      categoryId: row.category_id || 'electives',
      status: deriveStatus(row.status_text),
      statusText: row.status_text || 'Aktiv',
      progress: Number(row.progress_percent) || 0,
      decks: '0',
      cards: '0',
      tools: '5',
      path: '../subject/?id=' + cleanId,
      flashcards: row.flashcards_url || ('../flashcards/?subject=' + cleanId),
      description: row.lead || '',
      is_published: row.is_published !== false,
      origin: row.origin === 'builtin' ? 'builtin' : 'custom',
      updated_at: row.updated_at || null
    };
  }

  function syncCustomSubjects() {
    var sb = getSupabaseClient();
    if (!sb) return Promise.resolve(loadCustomSubjectsLocal());

    var jobs = [
      Promise.resolve(sb.from('admin_content').select('content').eq('key', DB_CONTENT_KEY).maybeSingle())
        .then(function (result) {
          if (!result || !result.data || !result.data.content) return [];
          var arr = result.data.content.subjects;
          return Array.isArray(arr) ? arr : [];
        }).catch(function () { return []; }),
      // Fagstudio (subject_pages) is the current source of truth. RLS returns
      // published subjects to any authenticated user; admins see unpublished
      // too. Filtering origin='custom' avoids double-listing the 11 built-ins
      // that already live in the hardcoded `subjects` array above.
      Promise.resolve(sb.from('subject_pages')
        .select('subject_code,name,kicker,icon,accent,category_id,status_text,progress_percent,lead,flashcards_url,is_published,origin,updated_at')
        .eq('origin', 'custom'))
        .then(function (result) {
          if (!result || !Array.isArray(result.data)) return [];
          return result.data.map(subjectPageRowToLegacy).filter(Boolean);
        }).catch(function () { return []; })
    ];

    return Promise.all(jobs).then(function (results) {
      var legacyCloud = results[0];
      var studioCloud = results[1];
      var local = loadCustomSubjectsLocal();
      var byCode = {};
      var merged = [];

      // Studio wins on conflicts because it's the current authoring surface.
      studioCloud.forEach(function (s) {
        var k = code(s.code);
        if (!k) return;
        byCode[k] = true;
        merged.push(s);
      });
      legacyCloud.forEach(function (s) {
        var k = code(s.code);
        if (!k || byCode[k]) return;
        byCode[k] = true;
        merged.push(s);
      });
      local.forEach(function (s) {
        var k = code(s.code);
        if (!k || byCode[k]) return;
        byCode[k] = true;
        merged.push(s);
      });

      // Only broadcast when the merged list actually changed. Avoids
      // firing a sidebar re-render loop on every syncCustomSubjects tick.
      var prev = local;
      var changed = merged.length !== prev.length || merged.some(function (row, idx) {
        var p = prev[idx];
        if (!p) return true;
        return code(row.code) !== code(p.code)
          || row.name !== p.name
          || row.icon !== p.icon
          || row.accent !== p.accent
          || row.categoryId !== p.categoryId
          || row.statusText !== p.statusText
          || row.is_published !== p.is_published;
      });

      saveCustomSubjectsLocal(merged);
      if (changed && typeof window.dispatchEvent === 'function') {
        window.dispatchEvent(new CustomEvent('haugnes:subjects-updated'));
        // Sidebar / dashboard / butikk / Mine fag listen for these to redraw.
        window.dispatchEvent(new CustomEvent('haugnes:subject-access-changed'));
        window.dispatchEvent(new CustomEvent('haugnes:subject-catalog-changed'));
      }
      return merged;
    }).catch(function () {
      return loadCustomSubjectsLocal();
    });
  }

  // Fagstudio broadcasts studio-changed after every admin save. Refresh the
  // catalog so the sidebar/butikk/dashboard pick up new fags without a
  // hard reload.
  if (typeof window.addEventListener === 'function') {
    window.addEventListener('haugnes:subject-studio-changed', function () {
      syncCustomSubjects();
    });
  }

  function decorateSubjects(list) {
    return list.map(decorateSubject);
  }

  function getCatalog() {
    return decorateSubjects(clone(allSubjectList())).sort(sortSubjects);
  }

  function getAll() {
    var selected = selectedCodes();
    return decorateSubjects(clone(allSubjectList().filter(function (subject) {
      return selected.indexOf(code(subject.code)) !== -1;
    }))).sort(sortSubjects);
  }

  function sortSubjects(a, b) {
    return (a.categoryOrder - b.categoryOrder) || (a.sortOrder - b.sortOrder) || String(a.code).localeCompare(String(b.code));
  }

  function getCategories() {
    return clone(categories);
  }

  function groupByCategory(list) {
    var subjectsToGroup = (list || getAll()).slice().sort(sortSubjects);
    return getCategories().map(function (category) {
      return {
        id: category.id,
        label: category.label,
        shortLabel: category.shortLabel,
        subjects: subjectsToGroup.filter(function (subject) { return subject.categoryId === category.id; })
      };
    }).filter(function (group) { return group.subjects.length; });
  }

  function findById(id) {
    var needle = String(id || '').toLowerCase();
    var subject = allSubjectList().find(function (s) {
      return s.id.toLowerCase() === needle || s.code.toLowerCase() === needle || (s.aliases || []).some(function (alias) { return alias.toLowerCase() === needle; });
    });
    return subject ? decorateSubject(clone(subject)) : null;
  }

  function getFlashcardSubjectId(id) {
    var subject = findById(id);
    return subject ? subject.id : id;
  }

  // The embedded list keeps the public site usable without a network request.
  // On signed-in pages it is extended from the admin-managed catalogue so a new
  // course appears in "Mine fag" without a static-site deployment.
  function applyRemoteCatalog(rows) {
    var byCode = {};
    subjects.forEach(function (subject) { byCode[code(subject.code)] = subject; });
    (rows || []).forEach(function (row) {
      var subjectCode = code(row.code);
      if (!subjectCode) return;
      var previous = byCode[subjectCode] || {};
      var categoryId = categoryById[row.category_id] ? row.category_id : (previous.categoryId || 'electives');
      byCode[subjectCode] = withCategory({
        id: previous.id || subjectCode.toLowerCase(),
        aliases: previous.aliases || [],
        code: subjectCode,
        name: row.name || previous.name || subjectCode,
        icon: row.icon || previous.icon || '✦',
        emblem: resolveSubjectEmblem(subjectCode, row.emblem || previous.emblem, ''),
        accent: row.accent || previous.accent || '#2f62ff',
        status: row.status || previous.status || 'active',
        statusText: previous.statusText || 'Aktiv',
        progress: previous.progress || 0,
        decks: previous.decks || '—',
        cards: previous.cards || '—',
        tools: previous.tools || '3',
        path: row.path || previous.path || ('../flashcards/?subject=' + encodeURIComponent(subjectCode.toLowerCase())),
        flashcards: row.flashcards_path || previous.flashcards || ('../flashcards/?subject=' + encodeURIComponent(subjectCode.toLowerCase())),
        description: row.description || previous.description || 'Fagressurser, flashcards og eksamensforberedelser.'
      }, categoryId, Number(row.sort_order || previous.sortOrder || 999));
    });
    subjects = Object.keys(byCode).map(function (key) { return byCode[key]; });
    try { window.dispatchEvent(new CustomEvent('haugnes:subject-catalog-changed')); } catch (e) {}
  }

  function loadRemoteCatalog(attempt) {
    if (!/\/user\//.test(window.location.pathname)) return;
    var client = window.AuthGuard && typeof window.AuthGuard.getClient === 'function' ? window.AuthGuard.getClient() : null;
    if (!client) {
      if ((attempt || 0) < 30) window.setTimeout(function () { loadRemoteCatalog((attempt || 0) + 1); }, 150);
      return;
    }
    // subject-meta is loaded before AuthGuard on several pages. Once the
    // authenticated client finally exists, refresh both catalog sources so
    // Fagstudio-created courses do not depend on a manual page reload.
    Promise.all([
      syncCustomSubjects(),
      client.from('app_subjects').select('code,name,description,category_id,accent,icon,emblem,path,flashcards_path,status,published,sort_order').eq('published', true).order('sort_order')
    ]).then(function (results) {
      var result = results[1];
      if (!result || result.error || !result.data) return;
      applyRemoteCatalog(result.data);
    });
  }

  window.HaugnesSubjects = {
    getAll: getAll,
    getCatalog: getCatalog,
    getAllOriginal: getCatalog,
    getCategories: getCategories,
    groupByCategory: groupByCategory,
    findById: findById,
    getFlashcardSubjectId: getFlashcardSubjectId,
    getCustomSubjects: loadCustomSubjectsLocal,
    saveCustomSubject: saveCustomSubject,
    deleteCustomSubject: deleteCustomSubject,
    syncCustomSubjects: syncCustomSubjects
  };

  syncCustomSubjects();

  function loadRatingAdminEditor() {
    if (!/\/user\/subjects\.html$/.test(window.location.pathname)) return;
    if (document.getElementById('haugnes-rating-admin-js')) return;
    var current = document.currentScript || Array.prototype.slice.call(document.scripts).filter(function (script) {
      return /shared\/subject-meta\.js(?:\?|$)/.test(script.src || '');
    }).pop();
    var script = document.createElement('script');
    script.id = 'haugnes-rating-admin-js';
    script.defer = true;
    script.src = current && current.src ? new URL('haugnes-rating-admin.js?v=20261020-cleanup', current.src).href : '../shared/haugnes-rating-admin.js?v=20261020-cleanup';
    document.head.appendChild(script);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loadRatingAdminEditor);
  else loadRatingAdminEditor();
  window.setTimeout(function () { loadRemoteCatalog(0); }, 0);
})(window);
