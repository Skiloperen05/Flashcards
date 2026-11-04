-- SOL2 generated study material. Uses the existing catalogue, access and pricing rules.
-- Idempotent: preserve existing administrator edits. No schema or entitlement changes.
begin;
insert into public.app_subjects
  (code, name, description, category_id, accent, icon, emblem, path, flashcards_path, status, published, sort_order)
values
  ('SOL2', 'Markedsføring', 'MODE, IN, posisjonering og nettverk. 90 åpne kort, 54 quizspørsmål og eksamensrettet caseøving.',
   'semester3', '#7c5bca', '◎', '../assets/emblems/SOL2.svg', '../sol2/', '../flashcards/?subject=sol2', 'active', true, 20)
on conflict (code) do nothing;

insert into public.subject_pages
  (subject_code, name, kicker, icon, accent, category_id, status_text, lead, next_step,
   memo_intro, memo_exam, memo_study_advice, visibility, flashcards_url, flashcards_kicker, is_published, origin)
values
  ('SOL2', 'Markedsføring', 'Modellbruk og caseanalyse · tredje semester', '◎', '#7c5bca', 'semester3', 'Klar',
   'Kompendium, 90 åpne kort, 54 quizspørsmål, tre hele øvingssett, tolv minicaser og nettverksøving.',
   '', '', '', '',
   '{"overview":true,"radar":false,"answers":false,"notes":true,"tasks":true,"flashcards":true,"topics":false,"plan":false}'::jsonb,
   '../flashcards/?subject=sol2', '9 temaer · 90 åpne kort · 54 quizspørsmål', true, 'builtin')
on conflict (subject_code) do nothing;
commit;
