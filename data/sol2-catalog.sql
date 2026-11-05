-- SOL2 generated study material. Uses the existing catalogue, access and pricing rules.
-- Idempotent: preserve existing administrator edits. No schema or entitlement changes.
begin;
insert into public.app_subjects
  (code, name, description, category_id, accent, icon, emblem, path, flashcards_path, status, published, sort_order)
values
  ('SOL2', 'Markedsføring', '17 kapitteldekk og 9 eksamensrettede temadekk. 194 åpne kort, 54 quizspørsmål og caseøving.',
   'semester3', '#7c5bca', '◎', '../assets/emblems/SOL2.svg', '../sol2/', '../flashcards/?subject=sol2', 'active', true, 20)
on conflict (code) do nothing;

insert into public.subject_pages
  (subject_code, name, kicker, icon, accent, category_id, status_text, lead, next_step,
   memo_intro, memo_exam, memo_study_advice, visibility, flashcards_url, flashcards_kicker, is_published, origin)
values
  ('SOL2', 'Markedsføring', 'Modellbruk og caseanalyse · tredje semester', '◎', '#7c5bca', 'semester3', 'Klar',
   'Kompendium, 17 kapitteldekk, 9 temadekk, tre hele øvingssett, tolv minicaser og nettverksøving.',
   '', '', '', '',
   '{"overview":true,"radar":false,"answers":false,"notes":true,"tasks":true,"flashcards":true,"topics":false,"plan":false}'::jsonb,
   '../flashcards/?subject=sol2', '2 mapper · 26 dekk · 248 kort', true, 'builtin')
on conflict (subject_code) do nothing;
-- Refresh only the previous generated defaults; retain custom Studio copy.
update public.app_subjects set description = '17 kapitteldekk og 9 eksamensrettede temadekk. 194 åpne kort, 54 quizspørsmål og caseøving.'
where code = 'SOL2' and description = 'MODE, IN, posisjonering og nettverk. 90 åpne kort, 54 quizspørsmål og eksamensrettet caseøving.';
update public.subject_pages set lead = 'Kompendium, 17 kapitteldekk, 9 temadekk, tre hele øvingssett, tolv minicaser og nettverksøving.'
where subject_code = 'SOL2' and lead = 'Kompendium, 90 åpne kort, 54 quizspørsmål, tre hele øvingssett, tolv minicaser og nettverksøving.';
update public.subject_pages set flashcards_kicker = '2 mapper · 26 dekk · 248 kort'
where subject_code = 'SOL2' and flashcards_kicker = '9 temaer · 90 åpne kort · 54 quizspørsmål';
commit;
