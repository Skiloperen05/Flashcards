import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const data = JSON.parse(read('data/sol2-material.json'));
const dom = new JSDOM(read('sol2/index.html'), { url: 'https://bhflashcards.no/sol2/', runScripts: 'outside-only' });
const w = dom.window, document = w.document;
w.AuthGuard = { requireAuth: async () => ({ user: { id: 'sol2-student-a' } }), getRootPath: () => '/' };
w.eval(read('sol2/material.js'));
w.eval(read('shared/sol2-study.js'));
w.eval(read('shared/flashcard-library.js'));
w.eval(read('shared/flashcard-study-session.js'));
w.eval(read('shared/subject-meta.js'));
w.eval(read('sol2/sol2.js'));
await new Promise(resolve => setTimeout(resolve, 0));
const $ = id => document.getElementById(id);
const change = el => el.dispatchEvent(new w.Event('change', { bubbles: true }));
const input = el => el.dispatchEvent(new w.Event('input', { bubbles: true }));

const decks = w.HaugnesFlashcardLibrary.decksFor('sol2');
assert.equal(decks.length, 9);
assert.equal(decks.flatMap(d => d.cards).length, 144);
assert.equal(w.HaugnesFlashcardLibrary.quizDecksFor('sol2').flatMap(d => d.questions).length, 54);
const combined = w.HaugnesStudySession.combine(decks, decks.map(d => d.id));
assert.equal(new Set(combined.cards.map(c => c.sourceDeckId + ':' + c.sourceIndex)).size, 144, 'Each source retains distinct progress');
assert.equal(w.HaugnesSubjects.findById('sol2').path, '../sol2/');
assert.match(read('flashcards/index.html'), /sol2-study\.js[\s\S]*flashcard-library\.js/);
assert.match(read('shared/subject-flashcards.js'), /subject === 'sol2'.*sol2-study/);
assert.match(read('shared/auth-guard.js'), /sol1\|sol2\|/);
assert.match(read('shared/subject-studio-live.js'), /sol1\|sol2\|/);
w.eval(read('shared/subject-gate.js'));
assert.equal(w.HaugnesSubjectGate.detectSubject(), 'SOL2');

for (let i = 0; i < data.models.length; i++) {
  document.querySelector(`[data-model="${i}"]`).click();
  assert.equal($('modelArticle').querySelector('h2').textContent, data.models[i].title);
}
$('modelSearch').value = 'zzzz-no-match'; input($('modelSearch'));
assert.equal($('modelList').children.length, 0);
assert.match($('modelCount').textContent, /Ingen treff/);
$('modelSearch').value = 'MODE'; input($('modelSearch'));
assert.ok($('modelList').children.length > 0);

$('caseDraft').value = 'MODE anvendes på kundens valgsituasjon'; input($('caseDraft'));
assert.equal($('wordCount').textContent, '5 ord');
assert.equal(w.localStorage.getItem('hf_sol2_draft:sol2-student-a:loype'), $('caseDraft').value);
$('caseSelect').value = 'matro'; change($('caseSelect'));
assert.equal($('caseDraft').value, '');
assert.match($('caseArticle').querySelector('h2').textContent, /MATRO/);
assert.equal($('caseArticle').querySelector('details').open, false, 'Solutions stay hidden until requested');
$('caseSelect').value = 'loype'; change($('caseSelect'));
assert.match($('caseDraft').value, /^MODE/);
for (const value of ['krets','mini','aura','rubric']) { $('caseSelect').value = value; change($('caseSelect')); assert.ok($('caseArticle').textContent.trim()); }

const form = $('networkForm').elements;
form.primary1.value = 'Reparasjon'; form.role1.value = 'POD'; form.secondary1.value = 'Reservedeler, Service';
assert.doesNotMatch(w.Sol2Course.networkSvg(false, false), /Reparasjon · POD/);
assert.match(w.Sol2Course.networkSvg(false, true), /Reparasjon · POD/);
form.primary1.value = '<script>alert(1)</script>';
assert.doesNotMatch(w.Sol2Course.networkSvg(false, true), /<script>/);
assert.doesNotMatch(w.Sol2Course.markdown('<img src=x onerror=alert(1)>'), /<img/);
for (const item of [...data.models, ...data.cases]) {
  const content = new JSDOM(w.Sol2Course.markdown(item.body));
  for (const image of content.window.document.images) assert.ok(existsSync(new URL('../sol2/' + image.getAttribute('src'), import.meta.url)));
  content.window.close();
}
let prints = 0; w.print = () => { prints++; };
for (const kind of ['models','cases','quick','template','network']) {
  w.Sol2Course.printContent(kind);
  assert.ok($('sol2Print').textContent.trim().length > 100);
  if (kind === 'models') assert.equal($('sol2Print').querySelectorAll('article').length, 42);
  if (kind === 'cases') assert.equal($('sol2Print').querySelectorAll('article').length, 23);
  if (kind === 'network') assert.equal($('sol2Print').querySelectorAll('svg').length, 2);
  await new Promise(resolve => setTimeout(resolve, 0));
}
assert.equal(prints, 5);
$('timerLength').value = '360'; change($('timerLength'));
assert.equal($('timerOutput').textContent, '6:00:00');
$('timerToggle').click(); assert.equal($('timerToggle').textContent, 'Pause');
$('timerToggle').click(); assert.equal($('timerToggle').textContent, 'Start');
dom.window.close();
console.log('SOL2: catalogue, route gate, study registration, source identities, all reading sections, cases, draft isolation, networks, printing and timer passed.');
