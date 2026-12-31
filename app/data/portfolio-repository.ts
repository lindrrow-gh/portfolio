import { createClient } from "@supabase/supabase-js";
import { cacheLife } from "next/cache";
import { cvExperiences, cvProjects } from "./cv-content";
import type { Experience, Project } from "./portfolio";
import type { Database, EmploymentClientRow } from "./database.types";

function createSupabaseClient() {
  const url = process.env.SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    throw new Error(
      "Missing Supabase configuration. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY.",
    );
  }

  return createClient<Database>(url, publishableKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
    // Retries would multiply the timeout below. The CV copy is the backup.
    db: { retry: false },
    global: {
      fetch: (input, init) =>
        fetch(input, { ...init, signal: AbortSignal.timeout(5000) }),
    },
  });
}

/**
 * Projects and jobs for the page. Database content is cached for an hour and
 * the fallback only for minutes. A recruiter should never
 * see an error page because the database is paused, so any failure falls back
 * to the CV copy that ships with the site.
 */
export async function getPortfolioContent(): Promise<{
  projects: Project[];
  experiences: Experience[];
}> {
  "use cache";

  try {
    const [projects, experiences] = await Promise.all([
      getProjects(),
      getExperiences(),
    ]);

    if (projects.length > 0 && experiences.length > 0) {
      cacheLife("hours");
      return { projects, experiences };
    }

    console.warn("Supabase returned no portfolio content. Using the CV copy.");
  } catch (error) {
    console.warn(
      "Using the CV copy instead of Supabase:",
      error instanceof Error ? error.message : error,
    );
  }

  // Try the database again soon instead of keeping the fallback for an hour.
  cacheLife("minutes");
  return { projects: cvProjects, experiences: cvExperiences };
}

function requireHighlights(highlights: string[] | undefined): string[] {
  if (!highlights) {
    throw new Error(
      "The database is missing the CV update. Apply supabase/cv-update.sql.",
    );
  }

  return highlights;
}

async function getProjects(): Promise<Project[]> {
  const supabase = createSupabaseClient();
  const [projectResult, companyResult] = await Promise.all([
    supabase
      .from("projects")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("id", { ascending: true }),
    supabase.from("companies").select("id, name"),
  ]);

  if (projectResult.error) {
    throw new Error(
      `Unable to load projects from Supabase: ${projectResult.error.message}`,
      { cause: projectResult.error },
    );
  }

  if (companyResult.error) {
    throw new Error(
      `Unable to load project companies from Supabase: ${companyResult.error.message}`,
      { cause: companyResult.error },
    );
  }

  const companiesById = new Map(
    companyResult.data.map((company) => [company.id, company]),
  );

  return projectResult.data.map((project) => {
    const company =
      project.company_id === null
        ? null
        : companiesById.get(project.company_id);

    if (project.company_id !== null && !company) {
      throw new Error(
        `Project ${project.id} references an unreadable company (${project.company_id}).`,
      );
    }

    return {
      number: project.number,
      name: project.name,
      company: company?.name ?? null,
      type: project.category,
      description: project.description,
      highlights: requireHighlights(project.highlights),
      tags: project.tags,
      url: project.url ?? null,
      mark: project.mark,
    };
  });
}

function formatMonth(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

function formatPeriod(startDate: string, endDate: string | null): string {
  return `${formatMonth(startDate)} – ${endDate ? formatMonth(endDate) : "Present"}`;
}

function getOverlap(
  first: { start_date: string; end_date: string | null },
  second: { start_date: string; end_date: string | null },
): { startDate: string; endDate: string | null } | null {
  const startDate =
    first.start_date > second.start_date ? first.start_date : second.start_date;
  const endDates = [first.end_date, second.end_date].filter(
    (date): date is string => date !== null,
  );
  const endDate = endDates.length > 0 ? endDates.sort()[0] : null;

  if (endDate && endDate < startDate) {
    return null;
  }

  return { startDate, endDate };
}

async function getExperiences(): Promise<Experience[]> {
  const supabase = createSupabaseClient();
  const [
    positionResult,
    employmentResult,
    employmentClientResult,
    companyResult,
  ] = await Promise.all([
    supabase
      .from("positions")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("id", { ascending: true }),
    supabase
      .from("employments")
      .select(
        "id, company_id, display_order, employment_type, start_date, end_date",
      )
      .order("display_order", { ascending: true })
      .order("id", { ascending: true }),
    supabase
      .from("employment_clients")
      .select(
        "id, employment_id, client_company_id, display_order, start_date, end_date",
      )
      .order("display_order", { ascending: true })
      .order("start_date", { ascending: true })
      .order("id", { ascending: true }),
    supabase.from("companies").select("id, name, address"),
  ]);

  if (positionResult.error) {
    throw new Error(
      `Unable to load positions from Supabase: ${positionResult.error.message}`,
      { cause: positionResult.error },
    );
  }

  if (employmentResult.error) {
    throw new Error(
      `Unable to load employments from Supabase: ${employmentResult.error.message}`,
      { cause: employmentResult.error },
    );
  }

  if (employmentClientResult.error) {
    throw new Error(
      `Unable to load client assignments from Supabase: ${employmentClientResult.error.message}`,
      { cause: employmentClientResult.error },
    );
  }

  if (companyResult.error) {
    throw new Error(
      `Unable to load companies from Supabase: ${companyResult.error.message}`,
      { cause: companyResult.error },
    );
  }

  if (positionResult.data.length === 0) {
    return [];
  }

  const companiesById = new Map(
    companyResult.data.map((company) => [company.id, company]),
  );
  const employmentsById = new Map(
    employmentResult.data.map((employment) => [employment.id, employment]),
  );
  const clientAssignmentsByEmployment = new Map<
    number,
    typeof employmentClientResult.data
  >();

  for (const assignment of employmentClientResult.data) {
    const assignments =
      clientAssignmentsByEmployment.get(assignment.employment_id) ?? [];
    assignments.push(assignment);
    clientAssignmentsByEmployment.set(assignment.employment_id, assignments);
  }

  const experiencesByCompany = new Map<number, Experience>();
  const clientsByCompany = new Map<
    number,
    Map<number, Experience["clients"][number]>
  >();

  for (const position of positionResult.data) {
    const employment = employmentsById.get(position.employment_id);

    if (!employment) {
      throw new Error(
        `Position ${position.id} references a missing employment (${position.employment_id}).`,
      );
    }

    const employer = companiesById.get(employment.company_id);

    if (!employer) {
      throw new Error(
        `Employment ${employment.id} references a missing company (${employment.company_id}).`,
      );
    }

    let companyExperience = experiencesByCompany.get(employer.id);

    if (!companyExperience) {
      companyExperience = {
        companyId: employer.id,
        company: employer.name,
        companyAddress: employer.address,
        positions: [],
        clients: [],
      };
      experiencesByCompany.set(employer.id, companyExperience);
    }

    const experiencePosition = {
      id: position.id,
      period: formatPeriod(position.start_date, position.end_date),
      role: position.title,
      location: position.location,
      detail: position.description,
      highlights: requireHighlights(position.highlights),
    };
    const overlappingAssignments = (
      clientAssignmentsByEmployment.get(employment.id) ?? []
    )
      .map((assignment) => ({
        assignment,
        overlap: getOverlap(position, assignment),
      }))
      .filter(
        (
          match,
        ): match is {
          assignment: EmploymentClientRow;
          overlap: { startDate: string; endDate: string | null };
        } => match.overlap !== null,
      );

    if (overlappingAssignments.length === 0) {
      companyExperience.positions.push(experiencePosition);
      continue;
    }

    let companyClients = clientsByCompany.get(employer.id);

    if (!companyClients) {
      companyClients = new Map();
      clientsByCompany.set(employer.id, companyClients);
    }

    for (const { assignment, overlap } of overlappingAssignments) {
      const clientCompany = companiesById.get(assignment.client_company_id);

      if (!clientCompany) {
        throw new Error(
          `Employment client ${assignment.id} references an unreadable client company (${assignment.client_company_id}).`,
        );
      }

      let client = companyClients.get(clientCompany.id);

      if (!client) {
        client = {
          id: clientCompany.id,
          displayOrder: assignment.display_order,
          name: clientCompany.name,
          address: clientCompany.address,
          positions: [],
        };
        companyClients.set(clientCompany.id, client);
        companyExperience.clients.push(client);
      } else {
        client.displayOrder = Math.min(
          client.displayOrder,
          assignment.display_order,
        );
      }

      const positionPeriod = formatPeriod(overlap.startDate, overlap.endDate);

      if (
        client.positions.some(
          (existingPosition) =>
            existingPosition.id === experiencePosition.id &&
            existingPosition.period === positionPeriod,
        )
      ) {
        continue;
      }

      client.positions.push({
        ...experiencePosition,
        period: positionPeriod,
      });
    }
  }

  for (const companyExperience of experiencesByCompany.values()) {
    companyExperience.clients.sort(
      (first, second) =>
        first.displayOrder - second.displayOrder ||
        first.name.localeCompare(second.name),
    );
  }

  return [...experiencesByCompany.values()];
}
