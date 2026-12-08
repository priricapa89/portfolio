-- Run against a scratch database after 0001. Each block must print "pass".
\set ON_ERROR_STOP on
insert into theses(id) values ('PC-001');
insert into thesis_revisions(thesis_id, revision_no, title, summary, change_note, author) values ('PC-001', 1, 't', 's', 'first', 'p');
insert into statements(revision_id, kind, claim, body) values (1, 'hypothesis', 'hypothesis', 'original');

create function pg_temp.must_fail(q text, label text) returns text language plpgsql as $$
begin
  execute q;
  raise exception 'FAIL: % was allowed', label;
exception
  when raise_exception then
    if sqlerrm like 'FAIL:%' then raise; end if;
    return 'pass: ' || label || ' blocked';
end $$;

select pg_temp.must_fail('update thesis_revisions set published_at = now() where id = 1', 'publish without review');
insert into reviews(revision_id, reviewer, approved) values (1, 'human', true);
update thesis_revisions set published_at = now() where id = 1;
select pg_temp.must_fail('update thesis_revisions set summary = ''x'' where id = 1', 'edit published revision');
select pg_temp.must_fail('delete from thesis_revisions where id = 1', 'delete published revision');
select pg_temp.must_fail('update statements set body = ''x'' where revision_id = 1', 'edit published statement');
select pg_temp.must_fail('insert into statements(revision_id, kind, claim, body) values (1, ''assumption'', ''model_assumption'', ''late'')', 'add to published revision');
select pg_temp.must_fail('delete from reviews', 'delete review');
insert into thesis_revisions(thesis_id, revision_no, title, summary, change_note, author) values ('PC-001', 2, 't', 's2', 'revised', 'p');
select 'pass: new revision allowed; revisions=' || count(*) from thesis_revisions;
