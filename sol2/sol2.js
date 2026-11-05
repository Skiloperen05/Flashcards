(function (window, document) {
  'use strict';
  var data = window.Sol2Material;
  var $ = function (id) { return document.getElementById(id); };
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function inline(value) {
    return esc(value).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
  }
  // Static course markdown only. Escape raw HTML; permit only our generated figure assets.
  function markdown(value) {
    var lines = String(value).split('\n'), out = [], i = 0;
    while (i < lines.length) {
      var line = lines[i].trim();
      if (!line) { i++; continue; }
      var image = line.match(/^!\[([^\]]*)\]\((figurer\/[a-z0-9-]+\.png)\)$/i);
      if (image) { out.push('<figure><img src="' + esc(image[2]) + '" alt="' + esc(image[1]) + '"><figcaption>' + inline(image[1]) + '</figcaption></figure>'); i++; continue; }
      var heading = line.match(/^(#{1,4})\s+(.+)$/);
      if (heading) { var h = Math.min(4, heading[1].length + 1); out.push('<h' + h + '>' + inline(heading[2]) + '</h' + h + '>'); i++; continue; }
      if (line.startsWith('|')) {
        var rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          var cells = lines[i++].trim().replace(/^\||\|$/g, '').split('|').map(function (cell) { return cell.trim(); });
          if (cells.every(function (cell) { return /^:?-{2,}:?$/.test(cell); })) continue;
          rows.push(cells);
        }
        out.push('<div class="sol2-table-wrap"><table><thead><tr>' + rows[0].map(function (c) { return '<th scope="col">' + inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.slice(1).map(function (row) { return '<tr>' + row.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'); continue;
      }
      if (/^[-*]\s/.test(line) || /^\d+\.\s/.test(line)) {
        var ordered = /^\d+\.\s/.test(line), tag = ordered ? 'ol' : 'ul', items = [];
        var pattern = ordered ? /^\d+\.\s/ : /^[-*]\s/;
        while (i < lines.length && pattern.test(lines[i].trim())) items.push('<li>' + inline(lines[i++].trim().replace(pattern, '')) + '</li>');
        out.push('<' + tag + '>' + items.join('') + '</' + tag + '>'); continue;
      }
      var paragraph = [line]; i++;
      while (i < lines.length && lines[i].trim() && !/^(#|\||!\[|[-*]\s|\d+\.\s)/.test(lines[i].trim())) paragraph.push(lines[i++].trim());
      out.push('<p>' + inline(paragraph.join('\n')).replace(/\n/g, '<br>') + '</p>');
    }
    return out.join('\n');
  }
  function chapter(item) { return '<section><h2>' + esc(item.title) + '</h2>' + markdown(item.body) + '</section>'; }
  function download(name, content, type) {
    var url = URL.createObjectURL(new Blob([content], { type: type })), link = document.createElement('a');
    link.href = url; link.download = name; link.click(); window.setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }
  function word(name, html) {
    download(name + '.doc', '\ufeff<!DOCTYPE html><html lang="nb"><head><meta charset="utf-8"><title>' + esc(name) + '</title></head><body>' + html + '</body></html>', 'application/msword;charset=utf-8');
  }
  var modelIndex = 0;
  var mobileReader = window.matchMedia ? window.matchMedia('(max-width: 760px)') : null;
  if (mobileReader) {
    function sizeReader() { $('modelNavigation').open = !mobileReader.matches; }
    sizeReader();
    mobileReader.addEventListener('change', sizeReader);
  }
  function renderModelList() {
    var query = $('modelSearch').value.toLocaleLowerCase('nb'), count = 0, previousGroup = '';
    $('modelList').innerHTML = data.models.map(function (item, i) {
      if ((item.title + ' ' + item.body).toLocaleLowerCase('nb').indexOf(query) === -1) return '';
      count++;
      var group = i < 3 ? 'Arbeidsmåte og modellvalg' : i < 36 ? 'Modeller og metoder' : 'Eksamen og kilder';
      var heading = group !== previousGroup ? '<span class="sol2-toc-group">' + group + '</span>' : '';
      previousGroup = group;
      return heading + '<button type="button" data-model="' + i + '" aria-current="' + (i === modelIndex) + '">' + esc(item.title) + '</button>';
    }).join('');
    $('modelCount').textContent = count ? count + ' av ' + data.models.length + ' kapitler' : 'Ingen treff. Prøv et annet begrep.';
  }
  function renderModel(index, focus) {
    modelIndex = Math.max(0, Math.min(data.models.length - 1, index));
    $('modelArticle').innerHTML = chapter(data.models[modelIndex]) + '<div class="sol2-chapter-nav"><button class="sol2-button" type="button" data-model="' + (modelIndex - 1) + '"' + (modelIndex === 0 ? ' disabled' : '') + '>← Forrige</button><span class="sol2-muted">' + (modelIndex + 1) + ' / ' + data.models.length + '</span><button class="sol2-button" type="button" data-model="' + (modelIndex + 1) + '"' + (modelIndex === data.models.length - 1 ? ' disabled' : '') + '>Neste →</button></div>';
    renderModelList();
    if (focus) {
      $('modelArticle').focus({ preventScroll: true });
      if (mobileReader && mobileReader.matches) {
        $('modelNavigation').open = false;
        $('modelArticle').scrollIntoView({ block: 'start', behavior: 'auto' });
      }
    }
  }
  $('modelSearch').addEventListener('input', renderModelList);
  $('modeller').addEventListener('click', function (event) { var button = event.target.closest('[data-model]'); if (button) renderModel(Number(button.dataset.model), true); });
  renderModel(0);
  $('sol2Decks').innerHTML = window.HaugnesSol2Study.map(function (deck, i) {
    return '<a class="sol2-deck-link" href="../flashcards/?subject=sol2&deck=' + esc(deck.id) + '"><span>' + String(i + 1).padStart(2, '0') + '</span><span><strong>' + esc(deck.title) + '</strong><small>10 åpne kort · 6 quizspørsmål</small></span><span aria-hidden="true">→</span></a>';
  }).join('');
  $('sol2ChapterDecks').innerHTML = (window.HaugnesSol2Chapters || []).map(function (deck) {
    return '<a class="sol2-deck-link" href="../flashcards/?subject=sol2&deck=' + esc(deck.id) + '"><span aria-hidden="true">▱</span><span><strong>' + esc(deck.title) + '</strong><small>' + deck.cards.length + ' spørsmål · forslag til svar</small></span><span aria-hidden="true">→</span></a>';
  }).join('');

  var pageLinks = Array.from(document.querySelectorAll('.sol2-jumps a'));
  function activeSection(id) {
    if (id === 'studio-notes' || id === 'studio-tasks') id = 'papir';
    pageLinks.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', function () { activeSection(window.location.hash.slice(1) || 'oving'); });
  if (window.location.hash) activeSection(window.location.hash.slice(1));
  if (window.IntersectionObserver) {
    var sections = new window.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) activeSection(entry.target.id); });
    }, { rootMargin: '-10% 0px -70% 0px' });
    ['oving', 'modeller', 'caseverksted', 'nettverk', 'papir'].forEach(function (id) { sections.observe($(id)); });
    // Direct study links select the matching navigation item without leaving the subject.
    document.addEventListener('click', function (event) {
      var link = event.target.closest('a[href="#flashcards"]');
      if (link) activeSection('flashcards');
    });
  }

  var groups = {
    loype: { tasks: [0, 1], answers: [15, 16] },
    matro: { tasks: [2, 3], answers: [17, 18, 19] },
    krets: { tasks: [4, 5], answers: [20, 21, 22] },
    mini: { tasks: [6], answers: [7] },
    aura: { tasks: [9, 10, 11, 12, 13, 14], answers: [] },
    rubric: { tasks: [8], answers: [] },
  };
  var draftKey = null;
  function wordCount() { var text = $('caseDraft').value.trim(); $('wordCount').textContent = (text ? text.split(/\s+/).length : 0) + ' ord'; }
  function draftStorageKey() { return draftKey && draftKey + ':' + $('caseSelect').value; }
  function renderCase() {
    var group = groups[$('caseSelect').value];
    $('caseArticle').innerHTML = group.tasks.map(function (index) { return chapter(data.cases[index]); }).join('') + (group.answers.length ? '<details><summary>Åpne løsningsskisse og sjekkpunkter</summary><p class="sol2-muted">Et forslag til begrunnet analyse. Andre svar kan være gode når de underbygges.</p>' + group.answers.map(function (index) { return chapter(data.cases[index]); }).join('') + '</details>' : '');
    try { $('caseDraft').value = draftStorageKey() ? window.localStorage.getItem(draftStorageKey()) || '' : ''; } catch (e) { $('caseDraft').value = ''; }
    wordCount();
  }
  $('caseSelect').addEventListener('change', renderCase);
  $('caseDraft').addEventListener('input', function () {
    wordCount();
    if (!draftKey) return;
    try { window.localStorage.setItem(draftStorageKey(), $('caseDraft').value); $('draftStatus').textContent = 'Lagret i denne nettleseren. Last ned utkastet for å ta vare på en kopi.'; }
    catch (e) { $('draftStatus').textContent = 'Nettleseren kunne ikke lagre. Last ned utkastet for å ta vare på det.'; }
  });
  window.AuthGuard.requireAuth().then(function (auth) { if (auth && auth.user) { draftKey = 'hf_sol2_draft:' + auth.user.id; renderCase(); } });
  $('draftDownload').addEventListener('click', function () { word('SOL2-utkast-' + $('caseSelect').value, '<h1>' + esc($('caseSelect').selectedOptions[0].textContent) + '</h1><p>' + esc($('caseDraft').value).replace(/\n/g, '<br>') + '</p>'); });
  renderCase();

  var remaining = 20 * 60, deadline = null, ticker = null;
  function showTime() {
    var h = Math.floor(remaining / 3600), m = Math.floor(remaining % 3600 / 60), s = remaining % 60;
    $('timerOutput').textContent = (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0');
  }
  function pauseTimer() { window.clearInterval(ticker); ticker = null; deadline = null; $('timerToggle').textContent = 'Start'; }
  function resetTimer() { pauseTimer(); remaining = Number($('timerLength').value) * 60; showTime(); }
  $('timerToggle').addEventListener('click', function () {
    if (ticker) { remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000)); pauseTimer(); showTime(); return; }
    if (!remaining) resetTimer();
    deadline = Date.now() + remaining * 1000; $('timerToggle').textContent = 'Pause';
    ticker = window.setInterval(function () { remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000)); showTime(); if (!remaining) { pauseTimer(); $('timerOutput').textContent = 'Tiden er ute'; } }, 250);
  });
  $('timerReset').addEventListener('click', resetTimer); $('timerLength').addEventListener('change', resetTimer);

  $('networkBranches').innerHTML = [1, 2, 3, 4].map(function (i) {
    return '<details class="sol2-branch"' + (i === 1 ? ' open' : '') + '><summary>Gren ' + i + '<span data-branch-label="' + i + '">Legg til assosiasjon</span></summary><div class="sol2-branch-fields"><label>Primær assosiasjon<input name="primary' + i + '" placeholder="F.eks. kvalitet" maxlength="32"></label><label>Kobling<select name="strength' + i + '"><option value="strong">Sterk / ønsket</option><option value="weak">Svak / planlagt</option></select></label><label>Rolle i idealbildet<select name="role' + i + '"><option value="">Ikke klassifisert</option><option>POP</option><option>POD</option></select></label><label>Sekundære assosiasjoner<input name="secondary' + i + '" placeholder="To stikkord, skilt med komma" maxlength="65"></label></div></details>';
  }).join('');
  function wrappedText(x, y, label, max, fill) {
    var words = String(label).split(/\s+/), rows = [''];
    words.forEach(function (word) { var n = rows.length - 1; if ((rows[n] + ' ' + word).trim().length > max && rows[n]) rows.push(word); else rows[n] = (rows[n] + ' ' + word).trim(); });
    return '<text x="' + x + '" y="' + (y - (rows.length - 1) * 10) + '" text-anchor="middle" fill="' + (fill || '#243044') + '" font-family="Arial,sans-serif" font-size="17">' + rows.map(function (row, i) { return '<tspan x="' + x + '" dy="' + (i ? 21 : 0) + '">' + esc(row) + '</tspan>'; }).join('') + '</text>';
  }
  function networkSvg(blank, ideal) {
    var form = $('networkForm').elements;
    if (ideal === undefined) ideal = $('networkType').value === 'ideal';
    var title = ideal ? 'Idealnettverk · ønsket posisjon' : 'Assosiasjonsnettverk · nåbilde';
    var parts = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 700" role="img" aria-label="' + title + '"><rect width="1000" height="700" fill="white"/>', wrappedText(500, 40, title, 60), wrappedText(500, 72, blank ? 'Kategori og målgruppe: __________________________' : $('networkContext').value, 90)];
    [[290,210,100,150,100,285],[710,210,900,150,900,285],[290,480,100,415,100,555],[710,480,900,415,900,555]].forEach(function (p, index) {
      var i = index + 1, weak = !blank && form['strength' + i].value === 'weak';
      var primary = blank ? 'Primær ' + i : form['primary' + i].value || 'Primær ' + i;
      var role = !blank && ideal ? form['role' + i].value : '';
      var secondary = blank ? ['Sekundær', 'Sekundær'] : form['secondary' + i].value.split(',').map(function (s) { return s.trim(); });
      parts.push('<line x1="500" y1="345" x2="' + p[0] + '" y2="' + p[1] + '" stroke="#7999c8" stroke-width="' + (weak ? 2 : 4) + '"' + (weak ? ' stroke-dasharray="8 7"' : '') + '/>');
      [0,1].forEach(function (j) { var x = p[2 + j * 2], y = p[3 + j * 2]; parts.push('<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + x + '" y2="' + y + '" stroke="#bac8dc" stroke-width="2"/><rect x="' + (x - 83) + '" y="' + (y - 29) + '" width="166" height="58" rx="15" fill="#f3f6fb" stroke="#ccd7e6"/>', wrappedText(x, y + 4, secondary[j] || 'Sekundær', 18)); });
      parts.push('<rect x="' + (p[0] - 90) + '" y="' + (p[1] - 40) + '" width="180" height="80" rx="20" fill="#e9eff9" stroke="#8aa7cf"/>', wrappedText(p[0], p[1] + 4, primary + (role ? ' · ' + role : ''), 20));
    });
    parts.push('<rect x="402" y="304" width="196" height="82" rx="25" fill="#173e7a"/>', wrappedText(500, 348, blank ? 'MERKE' : $('networkBrand').value || 'MERKE', 20, '#fff'), wrappedText(500, 644, blank ? 'Datagrunnlag / antakelser: __________________________' : $('networkEvidence').value, 100), '<text x="500" y="680" text-anchor="middle" font-size="14" font-family="Arial,sans-serif" fill="#687083">SOL2 · Begrunn koblingene og vis hva som må undersøkes eller utvikles.</text></svg>');
    return parts.join('');
  }
  function renderNetwork() {
    $('networkPreview').innerHTML = networkSvg(false);
    $('networkForm').querySelectorAll('[name^="role"]').forEach(function (select) { select.disabled = $('networkType').value !== 'ideal'; });
    [1, 2, 3, 4].forEach(function (i) { $('networkBranches').querySelector('[data-branch-label="' + i + '"]').textContent = $('networkForm').elements['primary' + i].value || 'Legg til assosiasjon'; });
  }
  $('networkForm').addEventListener('input', renderNetwork); $('networkForm').addEventListener('submit', function (event) { event.preventDefault(); }); renderNetwork();
  $('networkDownload').addEventListener('click', function () {
    var url = URL.createObjectURL(new Blob([networkSvg(false)], { type: 'image/svg+xml;charset=utf-8' })), image = new Image();
    image.onload = function () { var canvas = document.createElement('canvas'); canvas.width = 2000; canvas.height = 1400; canvas.getContext('2d').drawImage(image, 0, 0, 2000, 1400); URL.revokeObjectURL(url); canvas.toBlob(function (blob) { if (blob) download('SOL2-' + $('networkType').value + '-nettverk.png', blob, 'image/png'); }); };
    image.onerror = function () { URL.revokeObjectURL(url); window.alert('Kunne ikke lage PNG. Prøv utskriftsvisningen.'); };
    image.src = url;
  });

  function printContent(kind) {
    var html = '';
    if (kind === 'models' || kind === 'cases') html = data[kind].map(function (item) { return '<article>' + chapter(item) + '</article>'; }).join('');
    else if (kind === 'network') html = [false, true].map(function (ideal) { return '<article><h1>SOL2 · Nettverksark</h1>' + networkSvg(true, ideal) + '<h2>Begrunnelse og kontroll</h2><p>Kategori, segment og tidspunkt? Datagrunnlag eller antakelser? Hva begrunner styrken i koblingene? For idealbildet: hvilke POP/POD er relevante, troverdige og gjennomførbare?</p><div class="writing-space"></div></article>'; }).join('');
    else html = markdown(data.print[kind]);
    $('sol2Print').innerHTML = html;
    Promise.all(Array.from($('sol2Print').querySelectorAll('img')).map(function (image) { return image.decode ? image.decode().catch(function () {}) : Promise.resolve(); })).then(function () { window.print(); });
  }
  document.querySelectorAll('[data-print]').forEach(function (button) { button.addEventListener('click', function () { printContent(button.dataset.print); }); });
  $('templateDownload').addEventListener('click', function () { word('SOL2-besvarelsesmal', markdown(data.print.template)); });
  $('sourceDownload').addEventListener('click', function () {
    var fields = ['code', 'file', 'type', 'pages', 'use', 'review'];
    function cell(value) { return '"' + String(value == null ? '' : value).replace(/"/g, '""') + '"'; }
    download('SOL2-filregister.csv', '\ufeff' + [fields.map(cell).join(';')].concat(data.sources.map(function (source) { return fields.map(function (field) { return cell(source[field]); }).join(';'); })).join('\r\n'), 'text/csv;charset=utf-8');
  });
  window.Sol2Course = { markdown: markdown, printContent: printContent, networkSvg: networkSvg };
})(window, document);
