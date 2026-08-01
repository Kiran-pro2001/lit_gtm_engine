import type { BrandIssue, ForbiddenClaim, PageContent } from "./types";

function getByPath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc == null) return acc;
    return (acc as Record<string, unknown>)[key];
  }, obj);
}

function setByPath(obj: unknown, path: string, value: unknown): void {
  const keys = path.split(".");
  let cur = obj as Record<string, unknown>;
  for (let i = 0; i < keys.length - 1; i++) {
    cur = cur[keys[i]] as Record<string, unknown>;
  }
  cur[keys[keys.length - 1]] = value;
}

function collectStringPaths(value: unknown, prefix: string, out: string[]) {
  if (typeof value === "string") {
    out.push(prefix);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((v, i) => collectStringPaths(v, prefix ? `${prefix}.${i}` : `${i}`, out));
    return;
  }
  if (value && typeof value === "object") {
    Object.entries(value as Record<string, unknown>).forEach(([k, v]) =>
      collectStringPaths(v, prefix ? `${prefix}.${k}` : k, out)
    );
  }
}

export function validateContent(content: PageContent, claims: ForbiddenClaim[]): BrandIssue[] {
  const paths: string[] = [];
  collectStringPaths(content, "", paths);
  // theme is not user copy, skip it
  const copyPaths = paths.filter((p) => !p.startsWith("theme."));

  const issues: BrandIssue[] = [];
  for (const path of copyPaths) {
    const text = getByPath(content, path) as string;
    const lower = text.toLowerCase();
    for (const claim of claims) {
      if (lower.includes(claim.phrase.toLowerCase())) {
        issues.push({
          field: path,
          original: text,
          matchedPhrase: claim.phrase,
          reason: claim.reason,
          suggestion: claim.suggestion,
          resolved: false
        });
      }
    }
  }
  return issues;
}

export function applyAutoFix(content: PageContent, issue: BrandIssue): PageContent {
  const clone = JSON.parse(JSON.stringify(content)) as PageContent;
  const current = getByPath(clone, issue.field) as string;
  const re = new RegExp(issue.matchedPhrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
  const fixed = current.replace(re, issue.suggestion);
  setByPath(clone, issue.field, fixed);
  return clone;
}
