// src/lib/cmsStore.ts
import { promises as fs } from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import { neon as createNeonClient } from '@neondatabase/serverless';
import { projectsData } from '@/data/projectsData';

function neon(dbUrl: string) {
  return createNeonClient(dbUrl, { fetchOptions: { cache: 'no-store' } });
}
import { clubData } from '@/data/clubData';
import { hashPassword, verifyPassword } from './adminAuth';
import type {
  AdminRole,
  CmsAdmin,
  CmsAvenue,
  CmsEvent,
  CmsGalleryPhoto,
  CmsMedia,
  CmsProject,
} from './cmsTypes';

type LocalCmsPayload = {
  projects: CmsProject[];
  events: CmsEvent[];
  media: CmsMedia[];
  admins: CmsAdmin[];
  avenues?: CmsAvenue[];
};

const INITIAL_AVENUES: Array<{ name: string; description?: string; displayOrder: number }> = [
  { name: 'Community Service', description: 'Grassroots welfare, health, and civic impact drives.', displayOrder: 1 },
  { name: 'Club Service', description: 'Fellowship, member bonding, and club traditions.', displayOrder: 2 },
  { name: 'Professional Development', description: 'Career skills, workshops, and leadership growth.', displayOrder: 3 },
  { name: 'International Service', description: 'Global understanding, twin clubs, and cross-border initiatives.', displayOrder: 4 },
  { name: 'Sports', description: 'Tournaments, fitness initiatives, and sporting fellowships.', displayOrder: 5 },
  { name: 'Public Image & Marketing', description: 'Brand visibility, outreach, and public relations.', displayOrder: 6 },
  { name: 'PRM', description: 'Public Relations and Marketing initiatives.', displayOrder: 7 },
  { name: 'Social Media', description: 'Digital storytelling, campaigns, and online engagement.', displayOrder: 8 },
  { name: 'Fundraising', description: 'Resource mobilisation for community causes.', displayOrder: 9 },
  { name: 'Events & Fellowship', description: 'Cultural nights, celebrations, and community gatherings.', displayOrder: 10 },
];

const LOCAL_CMS_PATH = path.join(process.cwd(), '.cms-data', 'cms.json');

function getDatabaseUrl(): string | undefined {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.NEON_DATABASE_URL;
}

export function isPostgresConfigured(): boolean {
  return Boolean(getDatabaseUrl());
}

export function slugifyTitle(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 70) || `project-${randomUUID().slice(0, 6)}`
  );
}

function buildSeedPayload(): LocalCmsPayload {
  const now = new Date().toISOString();
  const mediaList: CmsMedia[] = [];
  const seenUrls = new Set<string>();

  const seededProjects: CmsProject[] = projectsData.map((p) => {
    const gallery: CmsGalleryPhoto[] = p.galleryImages.map((url, idx) => {
      let mediaId = `seed-media-${p.slug}-${idx}`;
      if (!seenUrls.has(url)) {
        seenUrls.add(url);
        mediaList.push({
          id: mediaId,
          filename: path.basename(url),
          url,
          mimeType: url.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg',
          sizeBytes: 0,
          associatedProject: p.title,
          createdAt: now,
        });
      } else {
        const existing = mediaList.find((m) => m.url === url);
        if (existing) mediaId = existing.id;
      }

      return {
        id: `${p.slug}-photo-${idx}`,
        url,
        mediaId,
      };
    });

    return {
      id: p.id,
      slug: p.slug,
      title: p.title,
      category: p.category,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      date: p.date,
      year: p.year,
      location: p.location,
      mode: 'On Ground',
      objective: p.objective,
      coverImage: p.coverImage,
      galleryImages: gallery,
      featured: Boolean(p.featured),
      showOnHomepage: Boolean(p.featured),
      status: 'published',
      createdAt: now,
      updatedAt: now,
    };
  });

  const seededEvents: CmsEvent[] = clubData.events.map((ev, idx) => ({
    id: `seed-event-${idx + 1}`,
    title: ev.title.trim(),
    shortDescription: ev.description,
    fullDescription: ev.description,
    eventDate: ev.date,
    displayDate: ev.displayDate,
    category: ev.category || 'Fellowship',
    eventStatus: 'Upcoming',
    publishStatus: 'published',
    createdAt: now,
    updatedAt: now,
  }));

  const seededAvenues: CmsAvenue[] = INITIAL_AVENUES.map((av) => ({
    id: `ave-${slugifyTitle(av.name)}`,
    name: av.name,
    slug: slugifyTitle(av.name),
    description: av.description,
    displayOrder: av.displayOrder,
    isActive: true,
    createdAt: now,
    updatedAt: now,
  }));

  const avenueIdByName = new Map(seededAvenues.map((a) => [a.name.toLowerCase(), a.id]));

  const seededProjectsWithAvenue = seededProjects.map((p) => ({
    ...p,
    avenueId: avenueIdByName.get(p.category.toLowerCase()),
  }));

  return {
    projects: seededProjectsWithAvenue,
    events: seededEvents,
    media: mediaList,
    admins: [],
    avenues: seededAvenues,
  };
}

let pgInitPromise: Promise<void> | null = null;

async function ensurePostgresReady() {
  const dbUrl = getDatabaseUrl();
  if (!dbUrl) throw new Error('DATABASE_URL is not configured.');

  if (!pgInitPromise) {
    pgInitPromise = (async () => {
      const sql = neon(dbUrl);

      await sql`
        CREATE TABLE IF NOT EXISTS cms_projects (
          id TEXT PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          title TEXT NOT NULL,
          category TEXT NOT NULL,
          short_description TEXT NOT NULL,
          full_description TEXT NOT NULL,
          date_label TEXT NOT NULL,
          year_label TEXT NOT NULL,
          location TEXT,
          mode TEXT NOT NULL DEFAULT 'On Ground',
          organising_team TEXT,
          objective TEXT,
          outcomes TEXT,
          cover_image TEXT NOT NULL,
          gallery_images JSONB NOT NULL DEFAULT '[]'::jsonb,
          featured BOOLEAN NOT NULL DEFAULT FALSE,
          status TEXT NOT NULL DEFAULT 'draft',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS cms_events (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          poster_image TEXT,
          short_description TEXT NOT NULL,
          full_description TEXT NOT NULL,
          event_date TEXT NOT NULL,
          display_date TEXT,
          start_time TEXT,
          end_time TEXT,
          venue TEXT,
          category TEXT NOT NULL DEFAULT 'Fellowship',
          registration_link TEXT,
          contact_person TEXT,
          contact_details TEXT,
          event_status TEXT NOT NULL DEFAULT 'Upcoming',
          publish_status TEXT NOT NULL DEFAULT 'draft',
          linked_project_id TEXT,
          linked_project_slug TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS cms_media (
          id TEXT PRIMARY KEY,
          filename TEXT NOT NULL,
          url TEXT UNIQUE NOT NULL,
          mime_type TEXT NOT NULL,
          size_bytes INTEGER NOT NULL DEFAULT 0,
          width INTEGER,
          height INTEGER,
          associated_project TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS cms_admins (
          id TEXT PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          name TEXT NOT NULL,
          role TEXT NOT NULL DEFAULT 'PRESIDENT',
          assigned_avenue_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
          password_hash TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        ALTER TABLE cms_admins
        ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'PRESIDENT'
      `;
      await sql`
        ALTER TABLE cms_admins
        ADD COLUMN IF NOT EXISTS assigned_avenue_ids JSONB NOT NULL DEFAULT '[]'::jsonb
      `;
      await sql`
        ALTER TABLE cms_admins
        ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE
      `;
      await sql`
        ALTER TABLE cms_admins
        ADD COLUMN IF NOT EXISTS token_version INTEGER NOT NULL DEFAULT 1
      `;
      await sql`
        UPDATE cms_admins
        SET role = 'PRESIDENT'
        WHERE role IS NULL OR role NOT IN ('PRESIDENT', 'SECRETARY', 'BOD_MEMBER')
      `;
      await sql`
        DO $$
        BEGIN
          IF NOT EXISTS (
            SELECT 1 FROM pg_constraint WHERE conname = 'cms_admins_role_check'
          ) THEN
            ALTER TABLE cms_admins
            ADD CONSTRAINT cms_admins_role_check
            CHECK (role IN ('PRESIDENT', 'SECRETARY', 'BOD_MEMBER'));
          END IF;
        END $$;
      `;

      await sql`
        ALTER TABLE cms_projects
        ADD COLUMN IF NOT EXISTS created_by_admin_id TEXT
      `;
      await sql`
        ALTER TABLE cms_projects
        ADD COLUMN IF NOT EXISTS created_by_name TEXT
      `;
      await sql`
        ALTER TABLE cms_projects
        ADD COLUMN IF NOT EXISTS approval_note TEXT
      `;
      await sql`
        ALTER TABLE cms_projects
        ADD COLUMN IF NOT EXISTS reviewed_by_admin_id TEXT
      `;
      await sql`
        ALTER TABLE cms_projects
        ADD COLUMN IF NOT EXISTS reviewed_at TIMESTAMPTZ
      `;
      await sql`
        ALTER TABLE cms_projects
        ADD COLUMN IF NOT EXISTS show_on_homepage BOOLEAN NOT NULL DEFAULT FALSE
      `;
      await sql`
        ALTER TABLE cms_media
        ADD COLUMN IF NOT EXISTS uploaded_by_admin_id TEXT
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS cms_avenues (
          id TEXT PRIMARY KEY,
          name TEXT UNIQUE NOT NULL,
          slug TEXT UNIQUE NOT NULL,
          description TEXT,
          display_order INTEGER NOT NULL DEFAULT 0,
          is_active BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        ALTER TABLE cms_projects
        ADD COLUMN IF NOT EXISTS avenue_id TEXT REFERENCES cms_avenues(id) ON DELETE RESTRICT
      `;

      const existingAvenues = await sql`SELECT COUNT(*)::int AS cnt FROM cms_avenues`;
      if ((existingAvenues[0]?.cnt ?? 0) === 0) {
        const nowIso = new Date().toISOString();
        for (const av of INITIAL_AVENUES) {
          const avSlug = slugifyTitle(av.name);
          const avId = `ave-${avSlug}`;
          await sql`
            INSERT INTO cms_avenues (id, name, slug, description, display_order, is_active, created_at, updated_at)
            VALUES (${avId}, ${av.name}, ${avSlug}, ${av.description ?? null}, ${av.displayOrder}, TRUE, ${nowIso}, ${nowIso})
            ON CONFLICT DO NOTHING
          `;
        }
      }

      const existingCount = await sql`SELECT COUNT(*)::int AS cnt FROM cms_projects`;
      if ((existingCount[0]?.cnt ?? 0) === 0) {
        const seed = buildSeedPayload();
        for (const m of seed.media) {
          await sql`
            INSERT INTO cms_media (id, filename, url, mime_type, size_bytes, associated_project, created_at)
            VALUES (${m.id}, ${m.filename}, ${m.url}, ${m.mimeType}, ${m.sizeBytes}, ${m.associatedProject ?? null}, ${m.createdAt})
            ON CONFLICT (url) DO NOTHING
          `;
        }
        for (const p of seed.projects) {
          await sql`
            INSERT INTO cms_projects (
              id, slug, title, category, short_description, full_description,
              date_label, year_label, location, mode, objective, cover_image,
              gallery_images, featured, status, created_at, updated_at
            )
            VALUES (
              ${p.id}, ${p.slug}, ${p.title}, ${p.category}, ${p.shortDescription}, ${p.fullDescription},
              ${p.date}, ${p.year}, ${p.location ?? null}, ${p.mode}, ${p.objective ?? null}, ${p.coverImage},
              ${JSON.stringify(p.galleryImages)}::jsonb, ${p.featured}, ${p.status}, ${p.createdAt}, ${p.updatedAt}
            )
            ON CONFLICT (slug) DO NOTHING
          `;
        }
      }

      const existingEvents = await sql`SELECT COUNT(*)::int AS cnt FROM cms_events`;
      if ((existingEvents[0]?.cnt ?? 0) === 0) {
        const seed = buildSeedPayload();
        for (const ev of seed.events) {
          await sql`
            INSERT INTO cms_events (
              id, title, short_description, full_description, event_date, display_date,
              category, event_status, publish_status, created_at, updated_at
            )
            VALUES (
              ${ev.id}, ${ev.title}, ${ev.shortDescription}, ${ev.fullDescription},
              ${ev.eventDate}, ${ev.displayDate ?? null}, ${ev.category},
              ${ev.eventStatus}, ${ev.publishStatus}, ${ev.createdAt}, ${ev.updatedAt}
            )
            ON CONFLICT DO NOTHING
          `;
        }
      }

      // Safely backfill avenue_id for any existing projects without overwriting existing assignments
      const unlinkedCategories = await sql`
        SELECT DISTINCT category FROM cms_projects WHERE avenue_id IS NULL AND category IS NOT NULL AND TRIM(category) <> ''
      `;
      for (const row of unlinkedCategories) {
        const catName = String(row.category).trim();
        const catSlug = slugifyTitle(catName);
        const existingAve = await sql`
          SELECT id FROM cms_avenues WHERE LOWER(name) = LOWER(${catName}) OR slug = ${catSlug} LIMIT 1
        `;
        if (!existingAve[0]) {
          await sql`
            INSERT INTO cms_avenues (id, name, slug, display_order, is_active)
            VALUES (${`ave-${catSlug}`}, ${catName}, ${catSlug}, 99, TRUE)
            ON CONFLICT DO NOTHING
          `;
        }
      }

      await sql`
        UPDATE cms_projects p
        SET avenue_id = a.id
        FROM cms_avenues a
        WHERE p.avenue_id IS NULL
          AND (LOWER(TRIM(p.category)) = LOWER(TRIM(a.name)) OR p.category = a.slug)
      `;
    })();
  }

  try {
    await pgInitPromise;
  } catch (err) {
    pgInitPromise = null;
    throw err;
  }
}

async function readLocalCms(): Promise<LocalCmsPayload> {
  try {
    const raw = await fs.readFile(LOCAL_CMS_PATH, 'utf8');
    return JSON.parse(raw) as LocalCmsPayload;
  } catch {
    const seed = buildSeedPayload();
    if (process.env.VERCEL !== '1') {
      await fs.mkdir(path.dirname(LOCAL_CMS_PATH), { recursive: true });
      await fs.writeFile(LOCAL_CMS_PATH, JSON.stringify(seed, null, 2), 'utf8');
    }
    return seed;
  }
}

async function writeLocalCms(data: LocalCmsPayload): Promise<void> {
  if (process.env.VERCEL === '1') {
    throw new Error('DATABASE_URL is not configured in Vercel Environment Variables.');
  }
  await fs.mkdir(path.dirname(LOCAL_CMS_PATH), { recursive: true });
  await fs.writeFile(LOCAL_CMS_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function mapPgProject(row: Record<string, unknown>): CmsProject {
  const galleryRaw = row.gallery_images;
  const galleryImages = Array.isArray(galleryRaw)
    ? (galleryRaw as CmsGalleryPhoto[])
    : typeof galleryRaw === 'string'
    ? (JSON.parse(galleryRaw) as CmsGalleryPhoto[])
    : [];

  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    category: row.avenue_name ? String(row.avenue_name) : String(row.category),
    avenueId: row.avenue_id ? String(row.avenue_id) : undefined,
    shortDescription: String(row.short_description),
    fullDescription: String(row.full_description),
    date: String(row.date_label),
    year: String(row.year_label),
    location: row.location ? String(row.location) : undefined,
    mode: (row.mode as CmsProject['mode']) || 'On Ground',
    organisingTeam: row.organising_team ? String(row.organising_team) : undefined,
    objective: row.objective ? String(row.objective) : undefined,
    outcomes: row.outcomes ? String(row.outcomes) : undefined,
    coverImage: String(row.cover_image),
    galleryImages,
    featured: Boolean(row.featured),
    showOnHomepage: Boolean(row.show_on_homepage),
    status: (row.status as CmsProject['status']) || 'draft',
    createdByAdminId: row.created_by_admin_id ? String(row.created_by_admin_id) : undefined,
    createdByName: row.created_by_name ? String(row.created_by_name) : undefined,
    approvalNote: row.approval_note ? String(row.approval_note) : undefined,
    reviewedByAdminId: row.reviewed_by_admin_id ? String(row.reviewed_by_admin_id) : undefined,
    reviewedAt: row.reviewed_at ? new Date(String(row.reviewed_at)).toISOString() : undefined,
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString(),
  };
}

function mapPgAvenue(row: Record<string, unknown>): CmsAvenue {
  return {
    id: String(row.id),
    name: String(row.name),
    slug: String(row.slug),
    description: row.description ? String(row.description) : undefined,
    displayOrder: Number(row.display_order ?? 0),
    isActive: Boolean(row.is_active),
    projectCount: row.project_count !== undefined ? Number(row.project_count) : undefined,
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString(),
  };
}

function mapPgEvent(row: Record<string, unknown>): CmsEvent {
  return {
    id: String(row.id),
    title: String(row.title),
    posterImage: row.poster_image ? String(row.poster_image) : undefined,
    shortDescription: String(row.short_description),
    fullDescription: String(row.full_description),
    eventDate: String(row.event_date),
    displayDate: row.display_date ? String(row.display_date) : undefined,
    startTime: row.start_time ? String(row.start_time) : undefined,
    endTime: row.end_time ? String(row.end_time) : undefined,
    venue: row.venue ? String(row.venue) : undefined,
    category: String(row.category || 'Fellowship'),
    registrationLink: row.registration_link ? String(row.registration_link) : undefined,
    contactPerson: row.contact_person ? String(row.contact_person) : undefined,
    contactDetails: row.contact_details ? String(row.contact_details) : undefined,
    eventStatus: (row.event_status as CmsEvent['eventStatus']) || 'Upcoming',
    publishStatus: (row.publish_status as CmsEvent['publishStatus']) || 'draft',
    linkedProjectId: row.linked_project_id ? String(row.linked_project_id) : undefined,
    linkedProjectSlug: row.linked_project_slug ? String(row.linked_project_slug) : undefined,
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString(),
  };
}

function mapPgMedia(row: Record<string, unknown>): CmsMedia {
  return {
    id: String(row.id),
    filename: String(row.filename),
    url: String(row.url),
    mimeType: String(row.mime_type),
    sizeBytes: Number(row.size_bytes || 0),
    width: row.width !== null && row.width !== undefined ? Number(row.width) : undefined,
    height: row.height !== null && row.height !== undefined ? Number(row.height) : undefined,
    associatedProject: row.associated_project ? String(row.associated_project) : undefined,
    uploadedByAdminId: row.uploaded_by_admin_id ? String(row.uploaded_by_admin_id) : undefined,
    createdAt: new Date(String(row.created_at)).toISOString(),
  };
}

// ============================================================================
// PUBLIC READ FUNCTIONS (Published only — drafts never leak)
// ============================================================================

export async function getPublishedProjects(): Promise<CmsProject[]> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    try {
      await ensurePostgresReady();
      const sql = neon(dbUrl);
      const rows = await sql`
        SELECT p.*, a.name AS avenue_name
        FROM cms_projects p
        LEFT JOIN cms_avenues a ON p.avenue_id = a.id
        WHERE p.status = 'published'
        ORDER BY p.featured DESC, p.created_at DESC
      `;
      return rows.map((r) => mapPgProject(r as Record<string, unknown>));
    } catch (err) {
      console.error('[CMS] Postgres getPublishedProjects failed, falling back:', err);
    }
  }
  const local = await readLocalCms();
  return local.projects.filter((p) => p.status === 'published');
}

export async function getPublishedProjectBySlug(slug: string): Promise<CmsProject | null> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    try {
      await ensurePostgresReady();
      const sql = neon(dbUrl);
      const rows = await sql`
        SELECT p.*, a.name AS avenue_name
        FROM cms_projects p
        LEFT JOIN cms_avenues a ON p.avenue_id = a.id
        WHERE p.slug = ${slug} AND p.status = 'published'
        LIMIT 1
      `;
      return rows[0] ? mapPgProject(rows[0] as Record<string, unknown>) : null;
    } catch (err) {
      console.error('[CMS] Postgres getPublishedProjectBySlug failed:', err);
    }
  }
  const local = await readLocalCms();
  return local.projects.find((p) => p.slug === slug && p.status === 'published') ?? null;
}

export async function getPublicAvenues(): Promise<CmsAvenue[]> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    try {
      await ensurePostgresReady();
      const sql = neon(dbUrl);
      const rows = await sql`
        SELECT * FROM cms_avenues
        WHERE is_active = TRUE
        ORDER BY display_order ASC, name ASC
      `;
      return rows.map((r) => mapPgAvenue(r as Record<string, unknown>));
    } catch (err) {
      console.error('[CMS] Postgres getPublicAvenues failed:', err);
    }
  }
  const local = await readLocalCms();
  const avenues = local.avenues ?? buildSeedPayload().avenues ?? [];
  return avenues
    .filter((a) => a.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
}

export async function getPublishedEvents(): Promise<CmsEvent[]> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    try {
      await ensurePostgresReady();
      const sql = neon(dbUrl);
      const rows = await sql`
        SELECT * FROM cms_events
        WHERE publish_status = 'published'
        ORDER BY event_date ASC, created_at ASC
      `;
      return rows.map((r) => mapPgEvent(r as Record<string, unknown>));
    } catch (err) {
      console.error('[CMS] Postgres getPublishedEvents failed:', err);
    }
  }
  const local = await readLocalCms();
  return local.events
    .filter((e) => e.publishStatus === 'published')
    .sort((a, b) => a.eventDate.localeCompare(b.eventDate));
}

// ============================================================================
// ADMIN AUTHENTICATION
// ============================================================================

function normalizeAdminRole(raw: unknown): AdminRole {
  return raw === 'SECRETARY' || raw === 'BOD_MEMBER' ? raw : 'PRESIDENT';
}

function parseAvenueIds(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map((x) => String(x)).filter(Boolean);
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map((x) => String(x)).filter(Boolean) : [];
    } catch {
      return [];
    }
  }
  return [];
}

export async function authenticateAdmin(
  emailInput: string,
  password: string
): Promise<{
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  assignedAvenueIds: string[];
  tokenVersion: number;
} | null> {
  const email = emailInput.trim().toLowerCase();

  // Check DB admins first
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`SELECT * FROM cms_admins WHERE LOWER(email) = ${email} LIMIT 1`;
    if (rows[0]) {
      const admin = rows[0] as Record<string, unknown>;
      if (admin.is_active === false) return null;
      if (verifyPassword(password, String(admin.password_hash))) {
        return {
          id: String(admin.id),
          email: String(admin.email),
          name: String(admin.name),
          role: normalizeAdminRole(admin.role),
          assignedAvenueIds: parseAvenueIds(admin.assigned_avenue_ids),
          tokenVersion: Number(admin.token_version ?? 1),
        };
      }
      return null;
    }
  } else {
    const local = await readLocalCms();
    const found = local.admins.find((a) => a.email.toLowerCase() === email);
    if (found) {
      if (found.isActive === false) return null;
      return verifyPassword(password, found.passwordHash)
        ? {
            id: found.id,
            email: found.email,
            name: found.name,
            role: normalizeAdminRole(found.role),
            assignedAvenueIds: found.assignedAvenueIds ?? [],
            tokenVersion: found.tokenVersion ?? 1,
          }
        : null;
    }
  }

  // Fallback / bootstrap check against environment variables (never hardcoded!)
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const envPlain = process.env.ADMIN_PASSWORD;

  if (envEmail && email === envEmail) {
    const valid = envHash
      ? verifyPassword(password, envHash)
      : Boolean(envPlain && password === envPlain);

    if (!valid) return null;

    const adminName = process.env.ADMIN_NAME?.trim() || 'RCTE Administrator';
    const role: AdminRole = 'PRESIDENT';
    const newId = `admin-${randomUUID().slice(0, 8)}`;
    const storedHash = envHash || hashPassword(password);

    if (dbUrl) {
      const sql = neon(dbUrl);
      await sql`
        INSERT INTO cms_admins (id, email, name, role, assigned_avenue_ids, is_active, token_version, password_hash)
        VALUES (${newId}, ${email}, ${adminName}, ${role}, '[]'::jsonb, TRUE, 1, ${storedHash})
        ON CONFLICT (email) DO NOTHING
      `;
    } else if (process.env.VERCEL !== '1') {
      const local = await readLocalCms();
      local.admins.push({
        id: newId,
        email,
        name: adminName,
        role,
        assignedAvenueIds: [],
        isActive: true,
        tokenVersion: 1,
        passwordHash: storedHash,
        createdAt: new Date().toISOString(),
      });
      await writeLocalCms(local);
    }

    return { id: newId, email, name: adminName, role, assignedAvenueIds: [], tokenVersion: 1 };
  }

  return null;
}

export async function getAdminByIdSafe(id: string): Promise<{
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  assignedAvenueIds: string[];
  isActive: boolean;
  tokenVersion: number;
} | null> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`
      SELECT id, email, name, role, assigned_avenue_ids, is_active, token_version
      FROM cms_admins WHERE id = ${id} LIMIT 1
    `;
    if (!rows[0]) return null;
    const r = rows[0] as Record<string, unknown>;
    return {
      id: String(r.id),
      email: String(r.email),
      name: String(r.name),
      role: normalizeAdminRole(r.role),
      assignedAvenueIds: parseAvenueIds(r.assigned_avenue_ids),
      isActive: r.is_active !== false,
      tokenVersion: Number(r.token_version ?? 1),
    };
  }
  const local = await readLocalCms();
  const a = local.admins.find((x) => x.id === id);
  return a
    ? {
        id: a.id,
        email: a.email,
        name: a.name,
        role: normalizeAdminRole(a.role),
        assignedAvenueIds: a.assignedAvenueIds ?? [],
        isActive: a.isActive !== false,
        tokenVersion: a.tokenVersion ?? 1,
      }
    : null;
}

export async function revokeAdminSessions(id: string): Promise<void> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    await sql`UPDATE cms_admins SET token_version = token_version + 1 WHERE id = ${id}`;
    return;
  }
  const local = await readLocalCms();
  const target = local.admins.find((a) => a.id === id);
  if (target) {
    target.tokenVersion = (target.tokenVersion ?? 1) + 1;
    await writeLocalCms(local);
  }
}

export async function listAdminsSafe(): Promise<
  Array<{
    id: string;
    email: string;
    name: string;
    role: AdminRole;
    assignedAvenueIds: string[];
    isActive: boolean;
    createdAt: string;
  }>
> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`
      SELECT id, email, name, role, assigned_avenue_ids, is_active, created_at
      FROM cms_admins ORDER BY created_at ASC
    `;
    return rows.map((r) => ({
      id: String(r.id),
      email: String(r.email),
      name: String(r.name),
      role: normalizeAdminRole(r.role),
      assignedAvenueIds: parseAvenueIds(r.assigned_avenue_ids),
      isActive: r.is_active !== false,
      createdAt: new Date(String(r.created_at)).toISOString(),
    }));
  }
  const local = await readLocalCms();
  return local.admins.map((a) => ({
    id: a.id,
    email: a.email,
    name: a.name,
    role: normalizeAdminRole(a.role),
    assignedAvenueIds: a.assignedAvenueIds ?? [],
    isActive: a.isActive !== false,
    createdAt: a.createdAt,
  }));
}

export async function createAdminAccount(input: {
  email: string;
  name: string;
  password: string;
  role: AdminRole;
  assignedAvenueIds?: string[];
}): Promise<{
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  assignedAvenueIds: string[];
}> {
  const email = input.email.trim().toLowerCase();
  const role = normalizeAdminRole(input.role);
  const assignedAvenueIds =
    role === 'BOD_MEMBER'
      ? Array.from(new Set((input.assignedAvenueIds ?? []).map((x) => x.trim()).filter(Boolean)))
      : [];

  if (role === 'BOD_MEMBER' && assignedAvenueIds.length === 0) {
    throw new Error('A BOD Member must be assigned at least one avenue.');
  }

  const id = `admin-${randomUUID().slice(0, 8)}`;
  const passwordHash = hashPassword(input.password);
  const createdAt = new Date().toISOString();

  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    await sql`
      INSERT INTO cms_admins (id, email, name, role, assigned_avenue_ids, password_hash, created_at)
      VALUES (${id}, ${email}, ${input.name.trim()}, ${role}, ${JSON.stringify(assignedAvenueIds)}::jsonb, ${passwordHash}, ${createdAt})
    `;
    return { id, email, name: input.name.trim(), role, assignedAvenueIds };
  }

  const local = await readLocalCms();
  if (local.admins.some((a) => a.email.toLowerCase() === email)) {
    throw new Error('An administrator with this email already exists.');
  }
  local.admins.push({
    id,
    email,
    name: input.name.trim(),
    role,
    assignedAvenueIds,
    passwordHash,
    createdAt,
  });
  await writeLocalCms(local);
  return { id, email, name: input.name.trim(), role, assignedAvenueIds };
}

export async function updateAdminAccount(
  id: string,
  patch: { role?: AdminRole; assignedAvenueIds?: string[]; isActive?: boolean }
): Promise<{
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  assignedAvenueIds: string[];
  isActive: boolean;
  createdAt: string;
} | null> {
  const existing = await getAdminByIdSafe(id);
  if (!existing) return null;

  const nextRole = patch.role ? normalizeAdminRole(patch.role) : existing.role;
  const nextActive = patch.isActive !== undefined ? Boolean(patch.isActive) : existing.isActive;
  const nextAvenues =
    nextRole === 'BOD_MEMBER'
      ? Array.from(
          new Set(
            (patch.assignedAvenueIds ?? existing.assignedAvenueIds)
              .map((x) => x.trim())
              .filter(Boolean)
          )
        )
      : [];

  if (nextRole === 'BOD_MEMBER' && nextAvenues.length === 0) {
    throw new Error('A BOD Member must be assigned at least one avenue.');
  }

  const shouldBumpToken = patch.isActive === false;

  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`
      UPDATE cms_admins
      SET role = ${nextRole},
          assigned_avenue_ids = ${JSON.stringify(nextAvenues)}::jsonb,
          is_active = ${nextActive},
          token_version = CASE WHEN ${shouldBumpToken} THEN token_version + 1 ELSE token_version END
      WHERE id = ${id}
      RETURNING id, email, name, role, assigned_avenue_ids, is_active, created_at
    `;
    if (!rows[0]) return null;
    const r = rows[0] as Record<string, unknown>;
    return {
      id: String(r.id),
      email: String(r.email),
      name: String(r.name),
      role: normalizeAdminRole(r.role),
      assignedAvenueIds: parseAvenueIds(r.assigned_avenue_ids),
      isActive: r.is_active !== false,
      createdAt: new Date(String(r.created_at)).toISOString(),
    };
  }

  const local = await readLocalCms();
  const target = local.admins.find((a) => a.id === id);
  if (!target) return null;
  target.role = nextRole;
  target.assignedAvenueIds = nextAvenues;
  target.isActive = nextActive;
  if (shouldBumpToken) target.tokenVersion = (target.tokenVersion ?? 1) + 1;
  await writeLocalCms(local);
  return {
    id: target.id,
    email: target.email,
    name: target.name,
    role: nextRole,
    assignedAvenueIds: nextAvenues,
    isActive: nextActive,
    createdAt: target.createdAt,
  };
}

export async function updateAdminPassword(email: string, newPassword: string): Promise<void> {
  const passwordHash = hashPassword(newPassword);
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    await sql`
      UPDATE cms_admins
      SET password_hash = ${passwordHash},
          token_version = token_version + 1
      WHERE LOWER(email) = ${email.toLowerCase()}
    `;
    return;
  }
  const local = await readLocalCms();
  const target = local.admins.find((a) => a.email.toLowerCase() === email.toLowerCase());
  if (!target) {
    local.admins.push({
      id: `admin-${randomUUID().slice(0, 8)}`,
      email: email.toLowerCase(),
      name: 'RCTE Administrator',
      role: 'PRESIDENT',
      assignedAvenueIds: [],
      isActive: true,
      tokenVersion: 1,
      passwordHash,
      createdAt: new Date().toISOString(),
    });
  } else {
    target.passwordHash = passwordHash;
    target.tokenVersion = (target.tokenVersion ?? 1) + 1;
  }
  await writeLocalCms(local);
}

// ============================================================================
// ADMIN CRUD: AVENUES
// ============================================================================

export async function listAllAvenuesAdmin(): Promise<CmsAvenue[]> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`
      SELECT a.*,
        (
          SELECT COUNT(*)::int FROM cms_projects p
          WHERE p.avenue_id = a.id
             OR (p.avenue_id IS NULL AND LOWER(TRIM(p.category)) = LOWER(TRIM(a.name)))
        ) AS project_count
      FROM cms_avenues a
      ORDER BY a.display_order ASC, a.name ASC
    `;
    return rows.map((r) => mapPgAvenue(r as Record<string, unknown>));
  }

  const local = await readLocalCms();
  const avenues = local.avenues ?? buildSeedPayload().avenues ?? [];
  return avenues
    .map((a) => ({
      ...a,
      projectCount: local.projects.filter(
        (p) => p.avenueId === a.id || p.category.toLowerCase() === a.name.toLowerCase()
      ).length,
    }))
    .sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
}

export async function createAvenueAdmin(input: {
  name: string;
  description?: string;
  displayOrder?: number;
  isActive?: boolean;
}): Promise<CmsAvenue> {
  const name = input.name.trim();
  const slug = slugifyTitle(name);
  const id = `ave-${slug}-${randomUUID().slice(0, 4)}`;
  const now = new Date().toISOString();
  const displayOrder = Number.isFinite(input.displayOrder) ? Number(input.displayOrder) : 0;
  const isActive = input.isActive !== undefined ? Boolean(input.isActive) : true;

  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const dup = await sql`
      SELECT id FROM cms_avenues WHERE LOWER(name) = LOWER(${name}) OR slug = ${slug} LIMIT 1
    `;
    if (dup[0]) {
      throw new Error('An avenue with this name already exists.');
    }
    const rows = await sql`
      INSERT INTO cms_avenues (id, name, slug, description, display_order, is_active, created_at, updated_at)
      VALUES (${id}, ${name}, ${slug}, ${input.description ?? null}, ${displayOrder}, ${isActive}, ${now}, ${now})
      RETURNING *, 0 AS project_count
    `;
    return mapPgAvenue(rows[0] as Record<string, unknown>);
  }

  const local = await readLocalCms();
  const avenues = local.avenues ?? buildSeedPayload().avenues ?? [];
  if (avenues.some((a) => a.name.toLowerCase() === name.toLowerCase() || a.slug === slug)) {
    throw new Error('An avenue with this name already exists.');
  }
  const created: CmsAvenue = {
    id,
    name,
    slug,
    description: input.description,
    displayOrder,
    isActive,
    projectCount: 0,
    createdAt: now,
    updatedAt: now,
  };
  local.avenues = [...avenues, created];
  await writeLocalCms(local);
  return created;
}

export async function updateAvenueAdmin(
  id: string,
  patch: { name?: string; description?: string | null; displayOrder?: number; isActive?: boolean }
): Promise<CmsAvenue | null> {
  const now = new Date().toISOString();
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const existingRows = await sql`SELECT * FROM cms_avenues WHERE id = ${id} LIMIT 1`;
    if (!existingRows[0]) return null;
    const existing = mapPgAvenue(existingRows[0] as Record<string, unknown>);

    const nextName = patch.name !== undefined ? patch.name.trim() : existing.name;
    const nextSlug = patch.name !== undefined ? slugifyTitle(nextName) : existing.slug;
    if (patch.name !== undefined) {
      const dup = await sql`
        SELECT id FROM cms_avenues
        WHERE id <> ${id} AND (LOWER(name) = LOWER(${nextName}) OR slug = ${nextSlug})
        LIMIT 1
      `;
      if (dup[0]) {
        throw new Error('Another avenue with this name already exists.');
      }
    }

    const nextDesc =
      patch.description !== undefined ? patch.description || null : existing.description ?? null;
    const nextOrder =
      patch.displayOrder !== undefined ? Number(patch.displayOrder) : existing.displayOrder;
    const nextActive = patch.isActive !== undefined ? Boolean(patch.isActive) : existing.isActive;

    const rows = await sql`
      UPDATE cms_avenues
      SET name = ${nextName},
          slug = ${nextSlug},
          description = ${nextDesc},
          display_order = ${nextOrder},
          is_active = ${nextActive},
          updated_at = ${now}
      WHERE id = ${id}
      RETURNING *
    `;

    if (patch.name !== undefined && nextName !== existing.name) {
      await sql`
        UPDATE cms_projects
        SET category = ${nextName}, updated_at = ${now}
        WHERE avenue_id = ${id} OR (avenue_id IS NULL AND LOWER(TRIM(category)) = LOWER(TRIM(${existing.name})))
      `;
    }

    const countRow = await sql`
      SELECT COUNT(*)::int AS project_count FROM cms_projects WHERE avenue_id = ${id}
    `;
    return rows[0]
      ? mapPgAvenue({ ...(rows[0] as Record<string, unknown>), project_count: countRow[0]?.project_count ?? 0 })
      : null;
  }

  const local = await readLocalCms();
  const avenues = local.avenues ?? buildSeedPayload().avenues ?? [];
  const idx = avenues.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  const existing = avenues[idx];
  const nextName = patch.name !== undefined ? patch.name.trim() : existing.name;
  const nextSlug = patch.name !== undefined ? slugifyTitle(nextName) : existing.slug;
  if (
    patch.name !== undefined &&
    avenues.some((a) => a.id !== id && (a.name.toLowerCase() === nextName.toLowerCase() || a.slug === nextSlug))
  ) {
    throw new Error('Another avenue with this name already exists.');
  }
  const updated: CmsAvenue = {
    ...existing,
    name: nextName,
    slug: nextSlug,
    description:
      patch.description !== undefined ? patch.description || undefined : existing.description,
    displayOrder: patch.displayOrder !== undefined ? Number(patch.displayOrder) : existing.displayOrder,
    isActive: patch.isActive !== undefined ? Boolean(patch.isActive) : existing.isActive,
    updatedAt: now,
  };
  avenues[idx] = updated;
  local.avenues = avenues;
  if (patch.name !== undefined && nextName !== existing.name) {
    local.projects = local.projects.map((p) =>
      p.avenueId === id || p.category.toLowerCase() === existing.name.toLowerCase()
        ? { ...p, category: nextName, avenueId: id }
        : p
    );
  }
  await writeLocalCms(local);
  return {
    ...updated,
    projectCount: local.projects.filter((p) => p.avenueId === id).length,
  };
}

export async function deleteAvenueAdmin(
  id: string
): Promise<{ ok: true } | { ok: false; reason: 'not_found' | 'in_use'; projectCount?: number }> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const existing = await sql`SELECT id, name FROM cms_avenues WHERE id = ${id} LIMIT 1`;
    if (!existing[0]) return { ok: false, reason: 'not_found' };

    const aveName = String(existing[0].name);
    const usage = await sql`
      SELECT COUNT(*)::int AS cnt FROM cms_projects
      WHERE avenue_id = ${id} OR (avenue_id IS NULL AND LOWER(TRIM(category)) = LOWER(TRIM(${aveName})))
    `;
    const count = Number(usage[0]?.cnt ?? 0);
    if (count > 0) {
      return { ok: false, reason: 'in_use', projectCount: count };
    }

    await sql`DELETE FROM cms_avenues WHERE id = ${id}`;
    return { ok: true };
  }

  const local = await readLocalCms();
  const avenues = local.avenues ?? buildSeedPayload().avenues ?? [];
  const target = avenues.find((a) => a.id === id);
  if (!target) return { ok: false, reason: 'not_found' };
  const count = local.projects.filter(
    (p) => p.avenueId === id || p.category.toLowerCase() === target.name.toLowerCase()
  ).length;
  if (count > 0) return { ok: false, reason: 'in_use', projectCount: count };

  local.avenues = avenues.filter((a) => a.id !== id);
  await writeLocalCms(local);
  return { ok: true };
}

// ============================================================================
// ADMIN CRUD: PROJECTS
// ============================================================================

export async function listAllProjectsAdmin(): Promise<CmsProject[]> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`
      SELECT p.*, a.name AS avenue_name
      FROM cms_projects p
      LEFT JOIN cms_avenues a ON p.avenue_id = a.id
      ORDER BY p.updated_at DESC, p.created_at DESC
    `;
    return rows.map((r) => mapPgProject(r as Record<string, unknown>));
  }
  const local = await readLocalCms();
  return [...local.projects].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getProjectByIdAdmin(id: string): Promise<CmsProject | null> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`
      SELECT p.*, a.name AS avenue_name
      FROM cms_projects p
      LEFT JOIN cms_avenues a ON p.avenue_id = a.id
      WHERE p.id = ${id}
      LIMIT 1
    `;
    return rows[0] ? mapPgProject(rows[0] as Record<string, unknown>) : null;
  }
  const local = await readLocalCms();
  return local.projects.find((p) => p.id === id) ?? null;
}

export async function createProjectAdmin(
  input: Omit<CmsProject, 'id' | 'slug' | 'createdAt' | 'updatedAt'> & { slug?: string }
): Promise<CmsProject> {
  const now = new Date().toISOString();
  const id = `proj-${randomUUID().slice(0, 8)}`;
  const baseSlug = slugifyTitle(input.slug || input.title);

  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    let resolvedAvenueId = input.avenueId ?? null;
    let resolvedCategory = input.category;

    if (resolvedAvenueId) {
      const avRows = await sql`SELECT id, name FROM cms_avenues WHERE id = ${resolvedAvenueId} LIMIT 1`;
      if (avRows[0]) {
        resolvedCategory = String(avRows[0].name);
      } else {
        resolvedAvenueId = null;
      }
    } else if (resolvedCategory) {
      const avRows = await sql`
        SELECT id, name FROM cms_avenues WHERE LOWER(TRIM(name)) = LOWER(TRIM(${resolvedCategory})) LIMIT 1
      `;
      if (avRows[0]) {
        resolvedAvenueId = String(avRows[0].id);
        resolvedCategory = String(avRows[0].name);
      }
    }

    const existing = await sql`SELECT id FROM cms_projects WHERE slug = ${baseSlug} LIMIT 1`;
    const slug = existing[0] ? `${baseSlug}-${randomUUID().slice(0, 4)}` : baseSlug;

    const rows = await sql`
      INSERT INTO cms_projects (
        id, slug, title, category, avenue_id, short_description, full_description,
        date_label, year_label, location, mode, organising_team, objective, outcomes,
        cover_image, gallery_images, featured, show_on_homepage, status, created_by_admin_id, created_by_name,
        approval_note, reviewed_by_admin_id, reviewed_at, created_at, updated_at
      )
      VALUES (
        ${id}, ${slug}, ${input.title}, ${resolvedCategory}, ${resolvedAvenueId}, ${input.shortDescription}, ${input.fullDescription},
        ${input.date}, ${input.year}, ${input.location ?? null}, ${input.mode},
        ${input.organisingTeam ?? null}, ${input.objective ?? null}, ${input.outcomes ?? null},
        ${input.coverImage}, ${JSON.stringify(input.galleryImages)}::jsonb,
        ${input.featured}, ${Boolean(input.showOnHomepage)}, ${input.status}, ${input.createdByAdminId ?? null}, ${input.createdByName ?? null},
        ${input.approvalNote ?? null}, ${input.reviewedByAdminId ?? null}, ${input.reviewedAt ?? null},
        ${now}, ${now}
      )
      RETURNING *
    `;
    return mapPgProject({ ...(rows[0] as Record<string, unknown>), avenue_name: resolvedCategory });
  }

  const local = await readLocalCms();
  const slug = local.projects.some((p) => p.slug === baseSlug)
    ? `${baseSlug}-${randomUUID().slice(0, 4)}`
    : baseSlug;

  const project: CmsProject = {
    ...input,
    id,
    slug,
    createdAt: now,
    updatedAt: now,
  };
  local.projects.unshift(project);
  await writeLocalCms(local);
  return project;
}

export async function updateProjectAdmin(
  id: string,
  patch: Partial<Omit<CmsProject, 'id' | 'createdAt'>>
): Promise<CmsProject | null> {
  const now = new Date().toISOString();
  const existing = await getProjectByIdAdmin(id);
  if (!existing) return null;

  const merged: CmsProject = {
    ...existing,
    ...patch,
    id: existing.id,
    slug: patch.slug ? slugifyTitle(patch.slug) : existing.slug,
    updatedAt: now,
  };

  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    let resolvedAvenueId = merged.avenueId ?? null;
    let resolvedCategory = merged.category;

    if (patch.avenueId !== undefined && patch.avenueId) {
      const avRows = await sql`SELECT id, name FROM cms_avenues WHERE id = ${patch.avenueId} LIMIT 1`;
      if (avRows[0]) {
        resolvedAvenueId = String(avRows[0].id);
        resolvedCategory = String(avRows[0].name);
      }
    } else if (patch.category !== undefined && patch.category) {
      const avRows = await sql`
        SELECT id, name FROM cms_avenues WHERE LOWER(TRIM(name)) = LOWER(TRIM(${patch.category})) LIMIT 1
      `;
      if (avRows[0]) {
        resolvedAvenueId = String(avRows[0].id);
        resolvedCategory = String(avRows[0].name);
      }
    }

    const rows = await sql`
      UPDATE cms_projects SET
        slug = ${merged.slug},
        title = ${merged.title},
        category = ${resolvedCategory},
        avenue_id = ${resolvedAvenueId},
        short_description = ${merged.shortDescription},
        full_description = ${merged.fullDescription},
        date_label = ${merged.date},
        year_label = ${merged.year},
        location = ${merged.location ?? null},
        mode = ${merged.mode},
        organising_team = ${merged.organisingTeam ?? null},
        objective = ${merged.objective ?? null},
        outcomes = ${merged.outcomes ?? null},
        cover_image = ${merged.coverImage},
        gallery_images = ${JSON.stringify(merged.galleryImages)}::jsonb,
        featured = ${merged.featured},
        show_on_homepage = ${Boolean(merged.showOnHomepage)},
        status = ${merged.status},
        approval_note = ${merged.approvalNote ?? null},
        reviewed_by_admin_id = ${merged.reviewedByAdminId ?? null},
        reviewed_at = ${merged.reviewedAt ?? null},
        updated_at = ${now}
      WHERE id = ${id}
      RETURNING *
    `;
    return rows[0]
      ? mapPgProject({ ...(rows[0] as Record<string, unknown>), avenue_name: resolvedCategory })
      : null;
  }

  const local = await readLocalCms();
  const idx = local.projects.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  local.projects[idx] = merged;
  await writeLocalCms(local);
  return merged;
}

export async function deleteProjectAdmin(id: string): Promise<boolean> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`DELETE FROM cms_projects WHERE id = ${id} RETURNING id`;
    return rows.length > 0;
  }
  const local = await readLocalCms();
  const before = local.projects.length;
  local.projects = local.projects.filter((p) => p.id !== id);
  if (local.projects.length === before) return false;
  await writeLocalCms(local);
  return true;
}

// ============================================================================
// ADMIN CRUD: UPCOMING EVENTS
// ============================================================================

export async function listAllEventsAdmin(): Promise<CmsEvent[]> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`SELECT * FROM cms_events ORDER BY event_date ASC, created_at DESC`;
    return rows.map((r) => mapPgEvent(r as Record<string, unknown>));
  }
  const local = await readLocalCms();
  return [...local.events].sort((a, b) => a.eventDate.localeCompare(b.eventDate));
}

export async function createEventAdmin(
  input: Omit<CmsEvent, 'id' | 'createdAt' | 'updatedAt'>
): Promise<CmsEvent> {
  const now = new Date().toISOString();
  const id = `evt-${randomUUID().slice(0, 8)}`;

  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`
      INSERT INTO cms_events (
        id, title, poster_image, short_description, full_description,
        event_date, display_date, start_time, end_time, venue, category,
        registration_link, contact_person, contact_details, event_status,
        publish_status, created_at, updated_at
      )
      VALUES (
        ${id}, ${input.title}, ${input.posterImage ?? null}, ${input.shortDescription},
        ${input.fullDescription}, ${input.eventDate}, ${input.displayDate ?? null},
        ${input.startTime ?? null}, ${input.endTime ?? null}, ${input.venue ?? null},
        ${input.category}, ${input.registrationLink ?? null}, ${input.contactPerson ?? null},
        ${input.contactDetails ?? null}, ${input.eventStatus}, ${input.publishStatus},
        ${now}, ${now}
      )
      RETURNING *
    `;
    return mapPgEvent(rows[0] as Record<string, unknown>);
  }

  const local = await readLocalCms();
  const ev: CmsEvent = { ...input, id, createdAt: now, updatedAt: now };
  local.events.push(ev);
  await writeLocalCms(local);
  return ev;
}

export async function updateEventAdmin(
  id: string,
  patch: Partial<Omit<CmsEvent, 'id' | 'createdAt'>>
): Promise<CmsEvent | null> {
  const now = new Date().toISOString();
  const all = await listAllEventsAdmin();
  const existing = all.find((e) => e.id === id);
  if (!existing) return null;

  const merged: CmsEvent = { ...existing, ...patch, id: existing.id, updatedAt: now };

  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`
      UPDATE cms_events SET
        title = ${merged.title},
        poster_image = ${merged.posterImage ?? null},
        short_description = ${merged.shortDescription},
        full_description = ${merged.fullDescription},
        event_date = ${merged.eventDate},
        display_date = ${merged.displayDate ?? null},
        start_time = ${merged.startTime ?? null},
        end_time = ${merged.endTime ?? null},
        venue = ${merged.venue ?? null},
        category = ${merged.category},
        registration_link = ${merged.registrationLink ?? null},
        contact_person = ${merged.contactPerson ?? null},
        contact_details = ${merged.contactDetails ?? null},
        event_status = ${merged.eventStatus},
        publish_status = ${merged.publishStatus},
        linked_project_id = ${merged.linkedProjectId ?? null},
        linked_project_slug = ${merged.linkedProjectSlug ?? null},
        updated_at = ${now}
      WHERE id = ${id}
      RETURNING *
    `;
    return rows[0] ? mapPgEvent(rows[0] as Record<string, unknown>) : null;
  }

  const local = await readLocalCms();
  const idx = local.events.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  local.events[idx] = merged;
  await writeLocalCms(local);
  return merged;
}

export async function deleteEventAdmin(id: string): Promise<boolean> {
  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`DELETE FROM cms_events WHERE id = ${id} RETURNING id`;
    return rows.length > 0;
  }
  const local = await readLocalCms();
  const before = local.events.length;
  local.events = local.events.filter((e) => e.id !== id);
  if (local.events.length === before) return false;
  await writeLocalCms(local);
  return true;
}

export async function convertEventToProjectAdmin(eventId: string): Promise<CmsProject | null> {
  const all = await listAllEventsAdmin();
  const ev = all.find((e) => e.id === eventId);
  if (!ev) return null;

  const fallbackImage =
    ev.posterImage || '/images/Projects/club service/aapli_pahat/IMG-20261108-WA0021.jpg';

  const created = await createProjectAdmin({
    title: ev.title,
    category: ev.category || 'Club Service',
    shortDescription: ev.shortDescription,
    fullDescription: ev.fullDescription || ev.shortDescription,
    date: ev.displayDate || ev.eventDate,
    year: 'RY 2026–27',
    location: ev.venue,
    mode: 'On Ground',
    organisingTeam: ev.contactPerson,
    coverImage: fallbackImage,
    galleryImages: [{ id: `photo-${randomUUID().slice(0, 6)}`, url: fallbackImage }],
    featured: false,
    status: 'draft',
  });

  await updateEventAdmin(eventId, {
    eventStatus: 'Completed',
    linkedProjectId: created.id,
    linkedProjectSlug: created.slug,
  });

  return created;
}

// ============================================================================
// ADMIN CRUD: MEDIA LIBRARY
// ============================================================================

export async function listMediaWithUsageAdmin(): Promise<
  Array<CmsMedia & { usedByProjects: Array<{ id: string; title: string; status: string }> }>
> {
  const [media, projects, events] = await Promise.all([
    (async () => {
      const dbUrl = getDatabaseUrl();
      if (dbUrl) {
        await ensurePostgresReady();
        const sql = neon(dbUrl);
        const rows = await sql`SELECT * FROM cms_media ORDER BY created_at DESC`;
        return rows.map((r) => mapPgMedia(r as Record<string, unknown>));
      }
      const local = await readLocalCms();
      return [...local.media].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    })(),
    listAllProjectsAdmin(),
    listAllEventsAdmin(),
  ]);

  return media.map((m) => {
    const usedByProjects = projects
      .filter(
        (p) =>
          p.coverImage === m.url || p.galleryImages.some((g) => g.url === m.url)
      )
      .map((p) => ({ id: p.id, title: p.title, status: p.status }));

    const usedByEvents = events
      .filter((e) => e.posterImage === m.url)
      .map((e) => ({ id: e.id, title: `Event: ${e.title}`, status: e.publishStatus }));

    return {
      ...m,
      usedByProjects: [...usedByProjects, ...usedByEvents],
    };
  });
}

export async function registerMediaAdmin(
  input: Omit<CmsMedia, 'id' | 'createdAt'>
): Promise<CmsMedia> {
  const id = `media-${randomUUID().slice(0, 8)}`;
  const createdAt = new Date().toISOString();

  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    const rows = await sql`
      INSERT INTO cms_media (
        id, filename, url, mime_type, size_bytes, width, height, associated_project, uploaded_by_admin_id, created_at
      )
      VALUES (
        ${id}, ${input.filename}, ${input.url}, ${input.mimeType},
        ${input.sizeBytes}, ${input.width ?? null}, ${input.height ?? null},
        ${input.associatedProject ?? null}, ${input.uploadedByAdminId ?? null}, ${createdAt}
      )
      ON CONFLICT (url) DO UPDATE SET associated_project = EXCLUDED.associated_project
      RETURNING *
    `;
    return mapPgMedia(rows[0] as Record<string, unknown>);
  }

  const local = await readLocalCms();
  const item: CmsMedia = { ...input, id, createdAt };
  local.media.unshift(item);
  await writeLocalCms(local);
  return item;
}

export async function deleteMediaAdmin(
  id: string
): Promise<{ deleted: boolean; url?: string; inPublishedUse?: boolean }> {
  const all = await listMediaWithUsageAdmin();
  const target = all.find((m) => m.id === id);
  if (!target) return { deleted: false };

  const inPublishedUse = target.usedByProjects.some((u) => u.status === 'published');

  const dbUrl = getDatabaseUrl();
  if (dbUrl) {
    await ensurePostgresReady();
    const sql = neon(dbUrl);
    await sql`DELETE FROM cms_media WHERE id = ${id}`;
    return { deleted: true, url: target.url, inPublishedUse };
  }

  const local = await readLocalCms();
  local.media = local.media.filter((m) => m.id !== id);
  await writeLocalCms(local);
  return { deleted: true, url: target.url, inPublishedUse };
}

export async function getAdminDashboardOverview(scope?: {
  role: AdminRole;
  adminId: string;
  assignedAvenueIds: string[];
}) {
  const [allProjects, events, allMedia] = await Promise.all([
    listAllProjectsAdmin(),
    listAllEventsAdmin(),
    listMediaWithUsageAdmin(),
  ]);

  const isFull = !scope || scope.role === 'PRESIDENT' || scope.role === 'SECRETARY';
  const allowedSet = new Set(scope?.assignedAvenueIds ?? []);

  const projects = isFull
    ? allProjects
    : allProjects.filter(
        (p) =>
          p.createdByAdminId === scope.adminId ||
          (p.avenueId && allowedSet.has(p.avenueId))
      );

  const visibleProjectUrls = new Set(
    projects.flatMap((p) => [p.coverImage, ...p.galleryImages.map((g) => g.url)])
  );
  const media = isFull
    ? allMedia
    : allMedia.filter(
        (m) => m.uploadedByAdminId === scope.adminId || visibleProjectUrls.has(m.url)
      );

  const publishedProjects = projects.filter((p) => p.status === 'published');
  const pendingApprovalProjects = projects.filter((p) => p.status === 'pending_approval');
  const draftProjects = projects.filter((p) => p.status === 'draft');
  const rejectedProjects = projects.filter((p) => p.status === 'rejected');
  const upcomingEvents = events.filter((e) => e.eventStatus === 'Upcoming');

  const recentlyAdded = [...projects]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);
  const recentlyUpdated = [...projects]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 5);

  return {
    counts: {
      publishedProjects: publishedProjects.length,
      pendingApprovalProjects: pendingApprovalProjects.length,
      draftProjects: draftProjects.length,
      rejectedProjects: rejectedProjects.length,
      totalProjects: projects.length,
      upcomingEvents: isFull ? upcomingEvents.length : 0,
      totalMedia: media.length,
    },
    recentlyAdded,
    recentlyUpdated,
    storageMode: isPostgresConfigured() ? 'postgres' : 'local-file',
    blobConfigured: Boolean(process.env.BLOB_PUBLIC_READ_WRITE_TOKEN),
  };
}
