-- Read-only Supabase review queries. Run in the Supabase SQL Editor with a
-- project owner account. This file makes no database changes.

-- 1. RLS state for application tables.
select n.nspname as schema_name,
       c.relname as table_name,
       c.relrowsecurity as rls_enabled,
       c.relforcerowsecurity as force_rls
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relkind in ('r', 'p')
order by c.relname;

-- 2. Policies and their command/check expressions.
select schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
order by tablename, policyname;

-- 3. Direct API grants. Compare anon and authenticated access with the policies
-- above; RLS does not replace the need for least-privilege SQL grants.
select table_schema, table_name, grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and grantee in ('anon', 'authenticated')
order by table_name, grantee, privilege_type;

-- 4. Security-definer functions callable by API roles need careful review.
select n.nspname as schema_name,
       p.proname as function_name,
       pg_get_function_identity_arguments(p.oid) as arguments,
       p.prosecdef as security_definer,
       p.proconfig as function_settings,
       has_function_privilege('anon', p.oid, 'EXECUTE') as anon_can_execute,
       has_function_privilege('authenticated', p.oid, 'EXECUTE') as authenticated_can_execute
from pg_proc p
join pg_namespace n on n.oid = p.pronamespace
where n.nspname in ('public', 'storage')
order by n.nspname, p.proname;

-- 5. Public Storage buckets. Confirm that only intended public assets are
-- public and that uploads/deletes require a restricted storage.objects policy.
select id, name, public, file_size_limit, allowed_mime_types
from storage.buckets
order by name;
