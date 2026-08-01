"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Field";

export interface FieldDef {
  key: string;
  label: string;
  type: "text" | "textarea" | "tags";
  placeholder?: string;
}

export function AdminCollection({
  collection,
  title,
  fields,
  titleKey
}: {
  collection: string;
  title: string;
  fields: FieldDef[];
  titleKey: string;
}) {
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [form, setForm] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  async function load() {
    const res = await fetch(`/api/admin/${collection}`);
    const { items } = await res.json();
    setItems(items);
    setLoading(false);
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collection]);

  async function handleAdd() {
    const payload: Record<string, unknown> = {};
    for (const f of fields) {
      if (f.type === "tags") {
        payload[f.key] = (form[f.key] || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
      } else {
        payload[f.key] = form[f.key] || "";
      }
    }
    await fetch(`/api/admin/${collection}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    setForm({});
    load();
  }

  async function handleDelete(id: string) {
    await fetch(`/api/admin/${collection}/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <Card className="animate-fade-in-up">
      <CardHeader>
        <h2 className="font-semibold text-white">{title}</h2>
      </CardHeader>
      <CardBody className="space-y-4">
        {loading ? (
          <p className="flex items-center gap-1.5 text-sm text-white/35">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/40" />
            Loading...
          </p>
        ) : (
          <div className="space-y-2">
            {items.length === 0 && <p className="text-sm text-white/35">Nothing here yet.</p>}
            {items.map((item, i) => (
              <div
                key={item.id as string}
                style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                className="group flex animate-fade-in-up items-start justify-between rounded-lg border border-white/10 p-3 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.03]"
              >
                <div className="text-sm">
                  <p className="font-medium text-white/90">{String(item[titleKey] ?? "")}</p>
                  {fields
                    .filter((f) => f.key !== titleKey)
                    .map((f) => (
                      <p key={f.key} className="mt-0.5 text-xs text-white/40">
                        <span className="font-medium text-white/55">{f.label}:</span>{" "}
                        {Array.isArray(item[f.key]) ? (item[f.key] as string[]).join(", ") : String(item[f.key] ?? "")}
                      </p>
                    ))}
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="opacity-0 transition-opacity group-hover:opacity-100 hover:!text-lit-pink"
                  onClick={() => handleDelete(item.id as string)}
                >
                  Delete
                </Button>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-2 border-t border-white/10 pt-4">
          {fields.map((f) => (
            <div key={f.key}>
              <Label>{f.label}</Label>
              {f.type === "textarea" ? (
                <Textarea
                  rows={2}
                  placeholder={f.placeholder}
                  value={form[f.key] || ""}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                />
              ) : (
                <Input
                  placeholder={f.placeholder}
                  value={form[f.key] || ""}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                />
              )}
            </div>
          ))}
          <Button size="sm" onClick={handleAdd}>
            + Add
          </Button>
        </div>
      </CardBody>
    </Card>
  );
}
