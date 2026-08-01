"use client";

import { AdminCollection } from "@/components/AdminCollection";

export default function AdminPage() {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-lit-pink">Content Library</p>
      <h1 className="mt-1.5 text-3xl font-medium tracking-tight text-white">
        Admin <span className="font-serif italic text-lit-orange">Panel</span>
      </h1>
      <p className="mt-2 max-w-xl text-sm text-white/45">
        Manage the shared content library and brand claims used by the AI content generator and brand validator.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <AdminCollection
          collection="testimonials"
          title="Testimonials"
          titleKey="name"
          fields={[
            { key: "name", label: "Name", type: "text", placeholder: "Harsh Sathepatil" },
            { key: "role", label: "Role", type: "text", placeholder: "Content Creator, WLDD" },
            { key: "quote", label: "Quote", type: "textarea", placeholder: "The testimonial quote" },
            { key: "resultMetric", label: "Result Metric", type: "text", placeholder: "42% salary hike" },
            { key: "audience", label: "Audience (comma separated)", type: "tags", placeholder: "student, beginner" },
            { key: "courseId", label: "Program ID", type: "text", placeholder: "creator-marketer | creatorpreneur | next-gen-business" }
          ]}
        />

        <AdminCollection
          collection="curriculum"
          title="Curriculum Modules"
          titleKey="title"
          fields={[
            { key: "title", label: "Module Title", type: "text", placeholder: "Foundations" },
            { key: "description", label: "Description", type: "textarea" },
            { key: "order", label: "Order", type: "text", placeholder: "1" },
            { key: "courseId", label: "Program ID", type: "text", placeholder: "creator-marketer | creatorpreneur | next-gen-business" }
          ]}
        />

        <AdminCollection
          collection="faqs"
          title="FAQs"
          titleKey="question"
          fields={[
            { key: "question", label: "Question", type: "text" },
            { key: "answer", label: "Answer", type: "textarea" },
            { key: "audience", label: "Audience (comma separated)", type: "tags", placeholder: "student, parent" }
          ]}
        />

        <AdminCollection
          collection="claims"
          title="Forbidden Claims (Brand Validator Rules)"
          titleKey="phrase"
          fields={[
            { key: "phrase", label: "Forbidden Phrase", type: "text", placeholder: "guaranteed job" },
            { key: "reason", label: "Reason", type: "textarea" },
            { key: "suggestion", label: "Approved Replacement", type: "text", placeholder: "career support" }
          ]}
        />
      </div>
    </div>
  );
}
