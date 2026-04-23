-- DogBreederDocs.online SaaS foundation
-- Multi-tenant Supabase/Postgres schema for breeder-specific legal document assembly.

create extension if not exists "pgcrypto";

create type public.organization_role as enum ('platform_owner', 'breeder_owner', 'breeder_staff');
create type public.subscription_status as enum ('trialing', 'active', 'past_due', 'canceled', 'incomplete');
create type public.document_status as enum ('draft', 'in_review', 'finalized', 'archived');
create type public.export_format as enum ('pdf', 'editable_html', 'docx');
create type public.delivery_status as enum ('queued', 'sent', 'failed', 'canceled');
create type public.sign_request_status as enum ('draft', 'sent', 'viewed', 'signed', 'declined', 'expired');

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.plans (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  name text not null,
  description text not null,
  monthly_price_cents integer not null default 0,
  stripe_price_id text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.plan_feature_limits (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.plans(id) on delete cascade,
  feature_key text not null,
  limit_value integer,
  enabled boolean not null default true,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (plan_id, feature_key)
);

create table public.staff_roles (
  id uuid primary key default gen_random_uuid(),
  role public.organization_role not null unique,
  label text not null,
  description text not null,
  permissions jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  primary_state text,
  owner_user_id uuid references auth.users(id) on delete set null,
  plan_id uuid references public.plans(id) on delete set null,
  stripe_customer_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organization_users (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.organization_role not null default 'breeder_staff',
  invited_by uuid references auth.users(id) on delete set null,
  invited_at timestamptz,
  accepted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, user_id)
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  plan_id uuid not null references public.plans(id) on delete restrict,
  stripe_subscription_id text unique,
  status public.subscription_status not null default 'trialing',
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  actor_user_id uuid references auth.users(id) on delete set null,
  action text not null,
  target_table text,
  target_id uuid,
  ip_address inet,
  user_agent text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.breeder_branding (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null unique references public.organizations(id) on delete cascade,
  business_name text not null,
  kennel_name text,
  logo_url text,
  address_line_1 text,
  address_line_2 text,
  city text,
  state text,
  postal_code text,
  phone text,
  email text,
  signature_block text,
  header_content text,
  footer_content text,
  legal_disclaimer text,
  brand_colors jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.breeder_settings (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null unique references public.organizations(id) on delete cascade,
  default_state text,
  default_currency text not null default 'USD',
  require_internal_review boolean not null default true,
  allow_staff_exports boolean not null default false,
  settings jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.document_types (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  name text not null,
  category text not null,
  description text not null,
  starter_eligible boolean not null default true,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.breeder_document_defaults (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  document_type_id uuid references public.document_types(id) on delete cascade,
  default_state text,
  guarantee_defaults jsonb not null default '{}'::jsonb,
  payment_defaults jsonb not null default '{}'::jsonb,
  return_policy_defaults jsonb not null default '{}'::jsonb,
  transportation_defaults jsonb not null default '{}'::jsonb,
  custom_policy_language text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, document_type_id, default_state)
);

create table public.breeder_feature_flags (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  feature_key text not null,
  enabled boolean not null default false,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, feature_key)
);

create table public.document_state_rules (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  document_type_id uuid references public.document_types(id) on delete cascade,
  state_code text not null,
  title text not null,
  notice text not null,
  rule_config jsonb not null default '{}'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.document_templates (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  document_type_id uuid not null references public.document_types(id) on delete cascade,
  name text not null,
  description text,
  version integer not null default 1,
  is_platform_template boolean not null default false,
  is_active boolean not null default true,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.document_template_sections (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references public.document_templates(id) on delete cascade,
  section_key text not null,
  title text not null,
  description text,
  base_text text not null,
  sort_order integer not null default 0,
  required boolean not null default false,
  conditional_expression jsonb not null default '{}'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (template_id, section_key)
);

create table public.document_clause_blocks (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.document_template_sections(id) on delete cascade,
  block_key text not null,
  title text not null,
  prompt text not null,
  helper_text text,
  input_type text not null,
  required boolean not null default false,
  sort_order integer not null default 0,
  default_value jsonb,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (section_id, block_key)
);

create table public.document_clause_options (
  id uuid primary key default gen_random_uuid(),
  block_id uuid not null references public.document_clause_blocks(id) on delete cascade,
  option_key text not null,
  label text not null,
  description text not null,
  clause_text text not null,
  required_plan_key text,
  sort_order integer not null default 0,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (block_id, option_key)
);

create table public.document_type_sections (
  id uuid primary key default gen_random_uuid(),
  document_type_id uuid not null references public.document_types(id) on delete cascade,
  section_key text not null,
  title text not null,
  sort_order integer not null default 0,
  required boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (document_type_id, section_key)
);

create table public.document_presets (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  document_type_id uuid not null references public.document_types(id) on delete restrict,
  name text not null,
  description text,
  state_code text,
  is_default boolean not null default false,
  source_document_id uuid,
  structured_answers jsonb not null default '{}'::jsonb,
  selected_clause_options jsonb not null default '{}'::jsonb,
  custom_clauses jsonb not null default '{}'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.generated_documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  document_type_id uuid not null references public.document_types(id) on delete restrict,
  template_id uuid references public.document_templates(id) on delete set null,
  preset_id uuid references public.document_presets(id) on delete set null,
  title text not null,
  state_code text not null,
  status public.document_status not null default 'draft',
  buyer_name text,
  puppy_reference text,
  internal_notes text,
  structured_answers jsonb not null default '{}'::jsonb,
  selected_clause_options jsonb not null default '{}'::jsonb,
  custom_clauses jsonb not null default '{}'::jsonb,
  rendered_html text,
  locked_snapshot jsonb,
  created_by uuid references auth.users(id) on delete set null,
  finalized_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.document_presets
  add constraint document_presets_source_document_id_fkey
  foreign key (source_document_id) references public.generated_documents(id) on delete set null;

create table public.generated_document_sections (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  generated_document_id uuid not null references public.generated_documents(id) on delete cascade,
  section_key text not null,
  title text not null,
  sort_order integer not null default 0,
  enabled boolean not null default true,
  rendered_text text not null,
  answers jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.generated_document_versions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  generated_document_id uuid not null references public.generated_documents(id) on delete cascade,
  version_number integer not null,
  title text not null,
  status public.document_status not null,
  structured_answers jsonb not null default '{}'::jsonb,
  rendered_html text,
  locked_snapshot jsonb not null default '{}'::jsonb,
  change_summary text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (generated_document_id, version_number)
);

create table public.document_exports (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  generated_document_id uuid not null references public.generated_documents(id) on delete cascade,
  version_id uuid references public.generated_document_versions(id) on delete set null,
  format public.export_format not null,
  storage_bucket text,
  storage_path text,
  file_name text not null,
  byte_size bigint,
  checksum text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.document_delivery_queue (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  generated_document_id uuid not null references public.generated_documents(id) on delete cascade,
  export_id uuid references public.document_exports(id) on delete set null,
  buyer_email text,
  buyer_name text,
  status public.delivery_status not null default 'queued',
  scheduled_for timestamptz,
  sent_at timestamptz,
  error_message text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.document_sign_requests (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  generated_document_id uuid not null references public.generated_documents(id) on delete cascade,
  buyer_email text not null,
  buyer_name text,
  status public.sign_request_status not null default 'draft',
  token_hash text unique,
  expires_at timestamptz,
  signed_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.document_sign_events (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  sign_request_id uuid not null references public.document_sign_requests(id) on delete cascade,
  event_type text not null,
  ip_address inet,
  user_agent text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.linked_buyer_documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  generated_document_id uuid not null references public.generated_documents(id) on delete cascade,
  buyer_external_id text,
  buyer_name text,
  buyer_email text,
  relationship_type text not null default 'buyer',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.linked_puppy_documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  generated_document_id uuid not null references public.generated_documents(id) on delete cascade,
  puppy_external_id text,
  puppy_name text,
  litter_reference text,
  microchip text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index organization_users_user_id_idx on public.organization_users(user_id);
create index subscriptions_organization_id_idx on public.subscriptions(organization_id);
create index audit_logs_organization_id_created_at_idx on public.audit_logs(organization_id, created_at desc);
create index breeder_document_defaults_org_idx on public.breeder_document_defaults(organization_id);
create index document_state_rules_lookup_idx on public.document_state_rules(state_code, document_type_id);
create index document_templates_type_idx on public.document_templates(document_type_id);
create index document_templates_org_idx on public.document_templates(organization_id);
create index document_template_sections_template_idx on public.document_template_sections(template_id, sort_order);
create index document_clause_blocks_section_idx on public.document_clause_blocks(section_id, sort_order);
create index document_clause_options_block_idx on public.document_clause_options(block_id, sort_order);
create index document_presets_org_type_idx on public.document_presets(organization_id, document_type_id, state_code);
create index generated_documents_org_status_idx on public.generated_documents(organization_id, status, updated_at desc);
create index generated_documents_org_type_idx on public.generated_documents(organization_id, document_type_id, state_code);
create index generated_document_sections_document_idx on public.generated_document_sections(generated_document_id, sort_order);
create index generated_document_versions_document_idx on public.generated_document_versions(generated_document_id, version_number desc);
create index document_exports_document_idx on public.document_exports(generated_document_id, format);
create index delivery_queue_org_status_idx on public.document_delivery_queue(organization_id, status, scheduled_for);
create index sign_requests_org_status_idx on public.document_sign_requests(organization_id, status);
create index sign_events_request_idx on public.document_sign_events(sign_request_id, created_at desc);

create trigger set_updated_at_plans before update on public.plans for each row execute function public.set_updated_at();
create trigger set_updated_at_plan_feature_limits before update on public.plan_feature_limits for each row execute function public.set_updated_at();
create trigger set_updated_at_staff_roles before update on public.staff_roles for each row execute function public.set_updated_at();
create trigger set_updated_at_organizations before update on public.organizations for each row execute function public.set_updated_at();
create trigger set_updated_at_organization_users before update on public.organization_users for each row execute function public.set_updated_at();
create trigger set_updated_at_subscriptions before update on public.subscriptions for each row execute function public.set_updated_at();
create trigger set_updated_at_breeder_branding before update on public.breeder_branding for each row execute function public.set_updated_at();
create trigger set_updated_at_breeder_settings before update on public.breeder_settings for each row execute function public.set_updated_at();
create trigger set_updated_at_breeder_document_defaults before update on public.breeder_document_defaults for each row execute function public.set_updated_at();
create trigger set_updated_at_breeder_feature_flags before update on public.breeder_feature_flags for each row execute function public.set_updated_at();
create trigger set_updated_at_document_types before update on public.document_types for each row execute function public.set_updated_at();
create trigger set_updated_at_document_state_rules before update on public.document_state_rules for each row execute function public.set_updated_at();
create trigger set_updated_at_document_templates before update on public.document_templates for each row execute function public.set_updated_at();
create trigger set_updated_at_document_template_sections before update on public.document_template_sections for each row execute function public.set_updated_at();
create trigger set_updated_at_document_clause_blocks before update on public.document_clause_blocks for each row execute function public.set_updated_at();
create trigger set_updated_at_document_clause_options before update on public.document_clause_options for each row execute function public.set_updated_at();
create trigger set_updated_at_document_type_sections before update on public.document_type_sections for each row execute function public.set_updated_at();
create trigger set_updated_at_document_presets before update on public.document_presets for each row execute function public.set_updated_at();
create trigger set_updated_at_generated_documents before update on public.generated_documents for each row execute function public.set_updated_at();
create trigger set_updated_at_generated_document_sections before update on public.generated_document_sections for each row execute function public.set_updated_at();
create trigger set_updated_at_document_delivery_queue before update on public.document_delivery_queue for each row execute function public.set_updated_at();
create trigger set_updated_at_document_sign_requests before update on public.document_sign_requests for each row execute function public.set_updated_at();
create trigger set_updated_at_linked_buyer_documents before update on public.linked_buyer_documents for each row execute function public.set_updated_at();
create trigger set_updated_at_linked_puppy_documents before update on public.linked_puppy_documents for each row execute function public.set_updated_at();

create or replace function public.is_platform_owner()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.organization_users ou
    where ou.user_id = auth.uid()
      and ou.role = 'platform_owner'
  );
$$;

create or replace function public.is_org_member(target_organization_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.organization_users ou
    where ou.organization_id = target_organization_id
      and ou.user_id = auth.uid()
  ) or public.is_platform_owner();
$$;

create or replace function public.can_manage_org(target_organization_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.organization_users ou
    where ou.organization_id = target_organization_id
      and ou.user_id = auth.uid()
      and ou.role in ('platform_owner', 'breeder_owner')
  ) or public.is_platform_owner();
$$;

alter table public.organizations enable row level security;
alter table public.organization_users enable row level security;
alter table public.subscriptions enable row level security;
alter table public.audit_logs enable row level security;
alter table public.breeder_branding enable row level security;
alter table public.breeder_settings enable row level security;
alter table public.breeder_document_defaults enable row level security;
alter table public.breeder_feature_flags enable row level security;
alter table public.document_state_rules enable row level security;
alter table public.document_templates enable row level security;
alter table public.document_presets enable row level security;
alter table public.generated_documents enable row level security;
alter table public.generated_document_sections enable row level security;
alter table public.generated_document_versions enable row level security;
alter table public.document_exports enable row level security;
alter table public.document_delivery_queue enable row level security;
alter table public.document_sign_requests enable row level security;
alter table public.document_sign_events enable row level security;
alter table public.linked_buyer_documents enable row level security;
alter table public.linked_puppy_documents enable row level security;
alter table public.plans enable row level security;
alter table public.plan_feature_limits enable row level security;
alter table public.staff_roles enable row level security;
alter table public.document_types enable row level security;
alter table public.document_template_sections enable row level security;
alter table public.document_clause_blocks enable row level security;
alter table public.document_clause_options enable row level security;
alter table public.document_type_sections enable row level security;

create policy "plans are readable" on public.plans for select to authenticated using (true);
create policy "plan feature limits are readable" on public.plan_feature_limits for select to authenticated using (true);
create policy "staff roles are readable" on public.staff_roles for select to authenticated using (true);
create policy "document types are readable" on public.document_types for select to authenticated using (true);
create policy "platform owners manage plans" on public.plans for all to authenticated using (public.is_platform_owner()) with check (public.is_platform_owner());
create policy "platform owners manage plan limits" on public.plan_feature_limits for all to authenticated using (public.is_platform_owner()) with check (public.is_platform_owner());
create policy "platform owners manage staff roles" on public.staff_roles for all to authenticated using (public.is_platform_owner()) with check (public.is_platform_owner());
create policy "platform owners manage document types" on public.document_types for all to authenticated using (public.is_platform_owner()) with check (public.is_platform_owner());

create policy "members read organizations" on public.organizations for select to authenticated using (public.is_org_member(id));
create policy "owners manage organizations" on public.organizations for update to authenticated using (public.can_manage_org(id)) with check (public.can_manage_org(id));
create policy "authenticated users create organizations" on public.organizations for insert to authenticated with check (owner_user_id = auth.uid() or public.is_platform_owner());

create policy "members read organization users" on public.organization_users for select to authenticated using (public.is_org_member(organization_id));
create policy "owners manage organization users" on public.organization_users for all to authenticated using (public.can_manage_org(organization_id)) with check (public.can_manage_org(organization_id));

create policy "members read subscriptions" on public.subscriptions for select to authenticated using (public.is_org_member(organization_id));
create policy "platform owners manage subscriptions" on public.subscriptions for all to authenticated using (public.is_platform_owner()) with check (public.is_platform_owner());

create policy "members read audit logs" on public.audit_logs for select to authenticated using (organization_id is null or public.is_org_member(organization_id));
create policy "members create audit logs" on public.audit_logs for insert to authenticated with check (organization_id is null or public.is_org_member(organization_id));

create policy "members read global and tenant state rules" on public.document_state_rules for select to authenticated using (organization_id is null or public.is_org_member(organization_id));
create policy "owners manage tenant state rules" on public.document_state_rules for all to authenticated using (organization_id is not null and public.can_manage_org(organization_id)) with check (organization_id is not null and public.can_manage_org(organization_id));

create policy "members read global and tenant templates" on public.document_templates for select to authenticated using (organization_id is null or public.is_org_member(organization_id));
create policy "owners manage tenant templates" on public.document_templates for all to authenticated using (organization_id is not null and public.can_manage_org(organization_id)) with check (organization_id is not null and public.can_manage_org(organization_id));

create policy "template sections readable" on public.document_template_sections for select to authenticated using (
  exists (
    select 1 from public.document_templates dt
    where dt.id = template_id and (dt.organization_id is null or public.is_org_member(dt.organization_id))
  )
);
create policy "platform owners manage template sections" on public.document_template_sections for all to authenticated using (public.is_platform_owner()) with check (public.is_platform_owner());

create policy "clause blocks readable" on public.document_clause_blocks for select to authenticated using (
  exists (
    select 1
    from public.document_template_sections dts
    join public.document_templates dt on dt.id = dts.template_id
    where dts.id = section_id and (dt.organization_id is null or public.is_org_member(dt.organization_id))
  )
);
create policy "platform owners manage clause blocks" on public.document_clause_blocks for all to authenticated using (public.is_platform_owner()) with check (public.is_platform_owner());

create policy "clause options readable" on public.document_clause_options for select to authenticated using (
  exists (
    select 1
    from public.document_clause_blocks dcb
    join public.document_template_sections dts on dts.id = dcb.section_id
    join public.document_templates dt on dt.id = dts.template_id
    where dcb.id = block_id and (dt.organization_id is null or public.is_org_member(dt.organization_id))
  )
);
create policy "platform owners manage clause options" on public.document_clause_options for all to authenticated using (public.is_platform_owner()) with check (public.is_platform_owner());

create policy "document type sections readable" on public.document_type_sections for select to authenticated using (true);
create policy "platform owners manage document type sections" on public.document_type_sections for all to authenticated using (public.is_platform_owner()) with check (public.is_platform_owner());

create policy "tenant branding access" on public.breeder_branding for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant settings access" on public.breeder_settings for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant document defaults access" on public.breeder_document_defaults for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant feature flags access" on public.breeder_feature_flags for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant presets access" on public.document_presets for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant generated documents access" on public.generated_documents for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant generated sections access" on public.generated_document_sections for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant generated versions access" on public.generated_document_versions for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant exports access" on public.document_exports for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant delivery queue access" on public.document_delivery_queue for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant sign requests access" on public.document_sign_requests for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant sign events access" on public.document_sign_events for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant linked buyer documents access" on public.linked_buyer_documents for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));
create policy "tenant linked puppy documents access" on public.linked_puppy_documents for all to authenticated using (public.is_org_member(organization_id)) with check (public.is_org_member(organization_id));

insert into public.staff_roles (role, label, description, permissions)
values
  ('platform_owner', 'Platform owner', 'Can manage platform templates, plans, and tenant support.', '["platform:manage","templates:manage","tenants:support"]'),
  ('breeder_owner', 'Breeder owner', 'Owns a breeder organization and can manage billing, users, branding, presets, and documents.', '["organization:manage","billing:manage","documents:manage","presets:manage","team:manage"]'),
  ('breeder_staff', 'Breeder staff', 'Can create and edit breeder documents within an assigned organization.', '["documents:create","documents:update","presets:read"]')
on conflict (role) do nothing;

insert into public.plans (key, name, description, monthly_price_cents, sort_order)
values
  ('starter', 'Starter', 'Core breeder documents, limited monthly generation, and basic PDF output.', 3900, 10),
  ('professional', 'Professional', 'More volume, more presets, editable exports, state library, and branding customization.', 8900, 20),
  ('elite', 'Elite', 'Unlimited generation, premium branding, team users, and future buyer portal delivery features.', 17900, 30)
on conflict (key) do update set
  name = excluded.name,
  description = excluded.description,
  monthly_price_cents = excluded.monthly_price_cents,
  sort_order = excluded.sort_order;

insert into public.plan_feature_limits (plan_id, feature_key, limit_value, enabled, metadata)
select p.id, feature_key, limit_value, enabled, metadata
from public.plans p
cross join (
  values
    ('starter', 'documents_per_month', 20, true, '{}'::jsonb),
    ('starter', 'presets', 3, true, '{}'::jsonb),
    ('starter', 'editable_exports', null, false, '{}'::jsonb),
    ('starter', 'team_users', 1, true, '{}'::jsonb),
    ('professional', 'documents_per_month', 150, true, '{}'::jsonb),
    ('professional', 'presets', 25, true, '{}'::jsonb),
    ('professional', 'editable_exports', null, true, '{}'::jsonb),
    ('professional', 'team_users', 3, true, '{}'::jsonb),
    ('elite', 'documents_per_month', null, true, '{"unlimited": true}'::jsonb),
    ('elite', 'presets', null, true, '{"unlimited": true}'::jsonb),
    ('elite', 'editable_exports', null, true, '{}'::jsonb),
    ('elite', 'team_users', 10, true, '{}'::jsonb)
) as limits(plan_key, feature_key, limit_value, enabled, metadata)
where p.key = limits.plan_key
on conflict (plan_id, feature_key) do update set
  limit_value = excluded.limit_value,
  enabled = excluded.enabled,
  metadata = excluded.metadata;

insert into public.document_types (key, name, category, description, starter_eligible, sort_order)
values
  ('puppy_purchase', 'Puppy Purchase Agreement', 'Sales', 'Full placement agreement with payment, health, pickup, and return language.', true, 10),
  ('deposit', 'Deposit Agreement', 'Sales', 'Reservation terms, refund rules, litter assignment, and transferability clauses.', true, 20),
  ('health_guarantee', 'Health Guarantee', 'Health', 'Veterinary exam window, genetic defect remedies, exclusions, and buyer care obligations.', true, 30),
  ('payment_plan', 'Payment Plan Agreement', 'Payments', 'Installments, due dates, default remedies, possession timing, and late-fee language.', true, 40),
  ('limited_registration', 'Limited Registration Agreement', 'Registration', 'Registry limitations, breeding restrictions, and proof-of-alteration triggers.', true, 50),
  ('full_breeding_rights', 'Full Breeding Rights Agreement', 'Registration', 'Premium placement terms for breeding prospects, approvals, and kennel obligations.', false, 60),
  ('spay_neuter', 'Spay / Neuter Agreement', 'Health', 'Alteration deadlines, proof requirements, deposits, and remedies for non-compliance.', true, 70),
  ('return_rehoming', 'Return / Rehoming Agreement', 'Ownership', 'First right of refusal, transfer consent, return logistics, and rehoming restrictions.', true, 80),
  ('stud_service', 'Stud Service Agreement', 'Breeding', 'Stud fee, live cover or shipped semen, repeat breeding, testing, and whelping terms.', false, 90),
  ('co_ownership', 'Co-Ownership Agreement', 'Ownership', 'Decision rights, expenses, show or breeding obligations, title, and exit terms.', false, 100),
  ('transportation_delivery', 'Transportation / Delivery Agreement', 'Delivery', 'Flight nanny, ground transport, pickup handoff, risk transfer, and delay language.', true, 110),
  ('waitlist', 'Waitlist Agreement', 'Sales', 'Application approval, list priority, preferences, deposits, and litter timing disclaimers.', true, 120),
  ('kennel_policy', 'General Kennel Policy Acknowledgment', 'Operations', 'Reusable acknowledgment for kennel policies, communication expectations, and buyer conduct.', true, 130)
on conflict (key) do update set
  name = excluded.name,
  category = excluded.category,
  description = excluded.description,
  starter_eligible = excluded.starter_eligible,
  sort_order = excluded.sort_order;

insert into public.document_state_rules (state_code, title, notice, rule_config)
values
  ('VA', 'Virginia Companion Animal Placement Notice', 'Virginia breeders should align written placement terms with applicable state and local companion animal, consumer, kennel, and animal welfare requirements.', '{"sections":["health"],"review_recommended":true}'::jsonb),
  ('TN', 'Tennessee Breeder Records Notice', 'Tennessee documents should be reviewed against applicable local kennel, animal care, and sales requirements before final use.', '{"sections":["transfer"],"review_recommended":true}'::jsonb),
  ('CA', 'California Buyer Review Notice', 'California placements may involve specific companion animal sale and disclosure requirements. Local counsel review is recommended before finalizing customer-facing terms.', '{"sections":["health"],"review_recommended":true}'::jsonb),
  ('FL', 'Florida Health Certificate Notice', 'Florida placements may require specific health certificate and consumer notice practices for dogs sold or transferred in the state.', '{"sections":["health"],"review_recommended":true}'::jsonb),
  ('TX', 'Texas Kennel Operations Notice', 'Texas breeders should account for applicable breeder licensing, animal care, local ordinance, and sales documentation obligations.', '{"sections":["ownership"],"review_recommended":true}'::jsonb);

insert into public.document_templates (document_type_id, name, description, version, is_platform_template)
select id, name || ' Core Template', description, 1, true
from public.document_types
on conflict do nothing;

insert into public.document_type_sections (document_type_id, section_key, title, sort_order, required)
select dt.id, section_key, title, sort_order, required
from public.document_types dt
cross join (
  values
    ('parties', 'Parties and Dog Identification', 10, true),
    ('payment', 'Purchase Price and Payment Terms', 20, false),
    ('health', 'Health Guarantee and Veterinary Review', 30, false),
    ('transfer', 'Transfer, Pickup, and Transportation', 40, false),
    ('ownership', 'Ownership Restrictions and Return Rights', 50, false),
    ('signatures', 'Signatures and Acknowledgment', 90, true)
) as sections(section_key, title, sort_order, required)
on conflict (document_type_id, section_key) do nothing;
