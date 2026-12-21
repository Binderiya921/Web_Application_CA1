import type { Config } from "@netlify/functions";
import { and, asc, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "../../db/index.js";
import { categories, patterns, yarns } from "../../db/schema.js";

// Serves the same /api routes that server.js serves with Express and MongoDB,
// returning the same JSON shapes (including `_id`) so the front end works unchanged.

type PatternRow = typeof patterns.$inferSelect;
type YarnRow = typeof yarns.$inferSelect;
type CategoryRow = typeof categories.$inferSelect;

const json = (body: unknown, status = 200) => Response.json(body, { status });

const isValidId = (id: string) => /^[0-9a-fA-F]{24}$/.test(id);

const roundCost = (yarnQuantity: number, pricePer50g: number) =>
  Number(((yarnQuantity / 50) * pricePer50g).toFixed(2));

const toPattern = ({ id, ...rest }: PatternRow) => ({ _id: id, ...rest });
const toYarn = ({ id, ...rest }: YarnRow) => ({ _id: id, ...rest });
const toCategory = ({ id, ...rest }: CategoryRow) => ({ _id: id, ...rest });

async function listPatterns(params: URLSearchParams) {
  const conditions: SQL[] = [];

  const search = params.get("search");
  if (search) {
    // Escape LIKE wildcards so the search matches the text literally
    const escaped = search.replace(/[\\%_]/g, "\\$&");
    conditions.push(ilike(patterns.name, `%${escaped}%`));
  }
  const craftType = params.get("craftType");
  if (craftType) conditions.push(eq(patterns.craftType, craftType));
  const difficulty = params.get("difficulty");
  if (difficulty) conditions.push(eq(patterns.difficulty, difficulty));
  const category = params.get("category");
  if (category) conditions.push(eq(patterns.category, category));
  const yarnType = params.get("yarnType");
  if (yarnType) conditions.push(eq(patterns.yarnType, yarnType));

  const sort = params.get("sort");
  const order =
    sort === "shortest"
      ? [asc(patterns.estimatedHours), asc(patterns.name)]
      : sort === "longest"
        ? [desc(patterns.estimatedHours), asc(patterns.name)]
        : [asc(patterns.name)];

  const rows = await db
    .select()
    .from(patterns)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(...order);
  return json(rows.map(toPattern));
}

async function findPattern(id: string) {
  const [project] = await db.select().from(patterns).where(eq(patterns.id, id)).limit(1);
  return project;
}

async function getPattern(id: string) {
  if (!isValidId(id)) return json({ message: "Invalid project id" }, 400);
  const project = await findPattern(id);
  if (!project) return json({ message: "project not found" }, 404);

  const [yarn] = await db.select().from(yarns).where(eq(yarns.name, project.yarnType)).limit(1);
  const estimatedCost = yarn ? roundCost(project.yarnQuantity, yarn.pricePer50g) : null;
  return json({ ...toPattern(project), estimatedCost });
}

async function getPatternCosts(id: string) {
  if (!isValidId(id)) return json({ message: "Invalid pattern ID" }, 400);
  const project = await findPattern(id);
  if (!project) return json({ message: "project not found" }, 404);

  const allYarns = await db.select().from(yarns);
  const costs = allYarns
    .map((yarn) => ({
      yarnType: yarn.name,
      estimatedCost: roundCost(project.yarnQuantity, yarn.pricePer50g),
    }))
    .sort((a, b) => a.estimatedCost - b.estimatedCost);
  return json(costs);
}

export default async (req: Request) => {
  if (req.method !== "GET") return json({ message: "Method not allowed" }, 405);

  const url = new URL(req.url);
  // Express matches routes case-insensitively and the front end calls /api/Patterns,
  // so the route names are compared in lower case (IDs are left as they are).
  const segments = url.pathname.replace(/\/+$/, "").split("/").slice(2);
  const [resource = "", id, sub] = segments;
  const route = resource.toLowerCase();

  try {
    if (route === "patterns" && segments.length === 1) return await listPatterns(url.searchParams);
    if (route === "patterns" && segments.length === 2) return await getPattern(decodeURIComponent(id));
    if (route === "patterns" && segments.length === 3 && sub.toLowerCase() === "costs") {
      return await getPatternCosts(decodeURIComponent(id));
    }
    if (route === "yarns" && segments.length === 1) {
      const rows = await db.select().from(yarns).orderBy(asc(yarns.name));
      return json(rows.map(toYarn));
    }
    if (route === "categories" && segments.length === 1) {
      const rows = await db.select().from(categories).orderBy(asc(categories.name));
      return json(rows.map(toCategory));
    }
  } catch (error) {
    console.error(error);
    return json({ message: "Error retrieving data" }, 500);
  }

  return json({ message: "Not found" }, 404);
};

export const config: Config = {
  path: "/api/*",
};
