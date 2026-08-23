import { useState } from "react";
import type { ReactNode } from "react";
import { GraduationCap, Sparkles } from "lucide-react";
import {
  Button,
  Input,
  Card,
  CardHeader,
  CardContent,
  Badge,
  Modal,
  useToast,
  LoadingSkeleton,
  TableSkeleton,
  EmptyState,
  Table,
} from "../shared/components";

interface DemoRow {
  id: string;
  name: string;
  email: string;
  status: string;
}

const DEMO_ROWS: DemoRow[] = [
  { id: "1", name: "Ada Lovelace", email: "ada@campusos.dev", status: "Active" },
  { id: "2", name: "Alan Turing", email: "alan@campusos.dev", status: "Pending" },
];

const SECTIONS = [
  "Button",
  "Input",
  "Card",
  "Badge",
  "Table",
  "LoadingSkeleton",
  "EmptyState",
  "Modal",
  "Toast",
];

export function DesignSystemPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const { showToast } = useToast();

  return (
    <div className="mx-auto flex max-w-6xl gap-12">
      {/* In-page nav — makes this read as a real reference surface, not a scroll dump */}
      <aside className="sticky top-6 hidden h-fit w-44 shrink-0 lg:block">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">
          On this page
        </p>
        <nav className="space-y-1">
          {SECTIONS.map((s) => (
            <a
              key={s}
              href={`#${s.toLowerCase()}`}
              className="block rounded-md px-2 py-1 text-sm text-neutral-600 transition-colors hover:bg-primary-50 hover:text-primary-700"
            >
              {s}
            </a>
          ))}
        </nav>
      </aside>

      <div className="min-w-0 flex-1 space-y-14 pb-24">
        {/* Hero */}
        <div className="rounded-xl border border-neutral-200 bg-white p-8">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
            <Sparkles className="h-3.5 w-3.5" />
            Foundation module
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
            CampusOS Design System
          </h1>
          <p className="mt-2 max-w-xl text-sm text-neutral-600">
            Every shared component, live and interactive. Import everything from{" "}
            <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs text-neutral-800">
              shared/components
            </code>{" "}
            — do not rebuild these in a module.
          </p>
        </div>

        <Section id="button" eyebrow="01" title="Button" description="4 variants, consistent h-10 height.">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button isLoading>Loading</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Section>

        <Section id="input" eyebrow="02" title="Input" description="Always pair with a real <label>, never a placeholder-only field.">
          <div className="grid max-w-md gap-5">
            <div>
              <label htmlFor="demo-email" className="mb-1.5 block text-sm font-medium text-neutral-900">
                Email
              </label>
              <Input id="demo-email" type="email" placeholder="you@campusos.dev" />
            </div>
            <div>
              <label htmlFor="demo-error" className="mb-1.5 block text-sm font-medium text-neutral-900">
                Email (with error)
              </label>
              <Input id="demo-error" defaultValue="not-an-email" error="Enter a valid email address" />
            </div>
          </div>
        </Section>

        <Section id="card" eyebrow="03" title="Card" description="White bg, subtle border, never a heavy shadow.">
          <Card className="max-w-sm">
            <CardHeader>
              <h3 className="font-semibold text-neutral-900">Course enrollment</h3>
            </CardHeader>
            <CardContent className="text-sm text-neutral-600">
              CS301 — Data Structures, Fall 2026.
            </CardContent>
          </Card>
        </Section>

        <Section id="badge" eyebrow="04" title="Badge" description="Soft 100-bg / 500-text pairing for status.">
          <div className="flex flex-wrap gap-2">
            <Badge variant="neutral">Draft</Badge>
            <Badge variant="primary">Faculty</Badge>
            <Badge variant="success">Admitted</Badge>
            <Badge variant="warning">Pending review</Badge>
            <Badge variant="danger">Rejected</Badge>
          </div>
        </Section>

        <Section id="table" eyebrow="05" title="Table" description="Sticky header, sortable columns, pagination footer.">
          <Table<DemoRow>
            columns={[
              { key: "name", label: "Name", sortable: true },
              { key: "email", label: "Email" },
              { key: "status", label: "Status" },
            ]}
            data={DEMO_ROWS}
            renderCell={(row, key) =>
              key === "status" ? <Badge variant="success">{row.status}</Badge> : row[key]
            }
          />
        </Section>

        <Section id="loadingskeleton" eyebrow="06" title="LoadingSkeleton" description="Never a spinner for full-page loads.">
          <div className="space-y-4">
            <LoadingSkeleton className="h-4 w-48" />
            <TableSkeleton rows={3} columns={3} />
          </div>
        </Section>

        <Section id="emptystate" eyebrow="07" title="EmptyState" description="Required whenever a list/table has no data.">
          <EmptyState
            icon={GraduationCap}
            title="No courses yet"
            description="Courses will appear here once academics adds them."
            actionLabel="Add course"
            onAction={() => showToast({ variant: "info", message: "This is a demo action" })}
          />
        </Section>

        <Section id="modal" eyebrow="08" title="Modal" description="Required for every destructive action.">
          <Button variant="secondary" onClick={() => setModalOpen(true)}>
            Open modal
          </Button>
          <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Delete student record?">
            <p className="text-sm text-neutral-600">
              This action can't be undone. The student's enrollment history will be permanently removed.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={() => {
                  setModalOpen(false);
                  showToast({ variant: "success", message: "Record deleted" });
                }}
              >
                Delete
              </Button>
            </div>
          </Modal>
        </Section>

        <Section id="toast" eyebrow="09" title="Toast" description="Bottom-right, auto-dismiss after 4s.">
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => showToast({ variant: "success", message: "Saved successfully" })}>
              Trigger success
            </Button>
            <Button variant="secondary" onClick={() => showToast({ variant: "error", message: "Something went wrong" })}>
              Trigger error
            </Button>
            <Button variant="secondary" onClick={() => showToast({ variant: "info", message: "Heads up — new update" })}>
              Trigger info
            </Button>
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-6">
      <div className="mb-4 flex items-baseline gap-3 border-b border-neutral-200 pb-3">
        <span className="font-mono text-xs text-neutral-400">{eyebrow}</span>
        <h2 className="text-lg font-semibold text-neutral-900">{title}</h2>
      </div>
      {description && <p className="mb-4 text-sm text-neutral-600">{description}</p>}
      <div className="rounded-lg border border-neutral-100 bg-neutral-50/50 p-6">{children}</div>
    </section>
  );
}