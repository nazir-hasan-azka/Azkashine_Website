import { AppFrame, Kpi, Pill, Row } from "./AppFrame";

/**
 * One representative interface per product, built in markup. See AppFrame for why these
 * are coded rather than screenshotted. Labels are drawn from what each product's page
 * already claims — nothing here asserts a capability the deck does not.
 */

export function AuditSiddhiVisual() {
  const rules = [
    ["Auditor opinion present", "pass"],
    ["Signatures & stamps detected", "pass"],
    ["Assets = liabilities + equity", "pass"],
    ["Notes cross-reference", "warn"],
    ["Reporting currency", "pass"],
  ] as const;
  return (
    <AppFrame title="AuditSiddhi — FY2026 filing validation">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium text-muted">Compliance score</p>
          <p className="text-2xl font-bold leading-none text-ink">96%</p>
        </div>
        <div className="flex flex-wrap justify-end gap-1.5">
          <Pill tone="brand">IFRS</Pill>
          <Pill tone="brand">SOCPA</Pill>
          <Pill tone="brand">Tadawul</Pill>
        </div>
      </div>

      <div className="mt-3 rounded-xl border border-border px-3">
        {rules.map(([label, tone]) => (
          <Row key={label}>
            <span className="min-w-0 truncate text-xs text-ink">{label}</span>
            <Pill tone={tone === "pass" ? "pass" : "warn"}>
              {tone === "pass" ? "Pass" : "Review"}
            </Pill>
          </Row>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-lg bg-surface-2 px-3 py-2">
        <span className="text-[11px] font-semibold text-brand">Evidence</span>
        <span className="min-w-0 truncate text-[11px] text-muted">
          statement-of-financial-position.pdf — page 14, highlighted
        </span>
      </div>
    </AppFrame>
  );
}

export function AgentSiddhiVisual() {
  return (
    <AppFrame title="AgentSiddhi — enterprise discovery">
      <div className="grid grid-cols-3 gap-2">
        {["ERP", "CRM", "Workflow", "Policy store", "Data lake", "Service desk"].map(
          (s, i) => (
            <div
              key={s}
              data-live-step=""
              className={
                i === 3
                  ? "rounded-lg border border-brand/50 bg-brand/10 px-2.5 py-2 text-[11px] font-semibold text-blue-900"
                  : "rounded-lg border border-border bg-surface-2 px-2.5 py-2 text-[11px] text-ink"
              }
            >
              {s}
            </div>
          ),
        )}
      </div>
      <div className="mt-3 rounded-xl border border-border px-3">
        <Row>
          <span className="text-xs text-ink">Goal: resolve exception EX-441</span>
          <Pill tone="brand">Executing</Pill>
        </Row>
        <Row>
          <span className="text-xs text-muted">Policy check — procurement threshold</span>
          <Pill tone="pass">Applied</Pill>
        </Row>
        <Row>
          <span className="text-xs text-muted">Approval — finance controller</span>
          <Pill tone="warn">Pending</Pill>
        </Row>
      </div>
      <p className="mt-2 text-[11px] text-muted">
        Full execution trace retained for audit
      </p>
    </AppFrame>
  );
}

export function IntentSiddhiVisual() {
  const stages = [
    ["Requirements", "done"],
    ["Architecture", "done"],
    ["Policy check", "done"],
    ["Infrastructure as code", "running"],
    ["Deploy", "idle"],
  ] as const;
  return (
    <AppFrame title="IntentSiddhi — work order WO-3391">
      <ol className="space-y-2">
        {stages.map(([name, state], i) => (
          <li key={name} data-live-step="" className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={
                state === "done"
                  ? "grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-green text-[11px] font-bold text-ink"
                  : state === "running"
                    ? "grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-[11px] font-bold text-white"
                    : "grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border-strong text-[11px] font-bold text-muted"
              }
            >
              {state === "done" ? "✓" : i + 1}
            </span>
            <span className="min-w-0 flex-1 truncate text-xs font-medium text-ink">{name}</span>
            <span className="text-[11px] capitalize text-muted">{state}</span>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-border pt-3">
        <Pill tone="brand">AWS</Pill>
        <Pill tone="brand">Azure</Pill>
        <Pill tone="brand">GCP</Pill>
        <span className="ml-auto text-[11px] text-muted">Approval before deploy</span>
      </div>
    </AppFrame>
  );
}

export function ProSiddhiVisual() {
  const rows = [
    ["Machine operator", "Pune", "26 applicants"],
    ["Electrician", "Chennai", "18 applicants"],
    ["Warehouse associate", "Bhiwandi", "41 applicants"],
    ["Delivery executive", "Bengaluru", "63 applicants"],
  ];
  return (
    <AppFrame title="ProSiddhi — employer dashboard">
      <div className="grid grid-cols-3 gap-2">
        <Kpi label="Active jobs" value="12" />
        <Kpi label="Unlocked" value="148" />
        <Kpi label="Credits" value="2,400" />
      </div>
      <div className="mt-3 rounded-xl border border-border px-3">
        {rows.map(([role, city, applicants]) => (
          <Row key={role}>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-medium text-ink">{role}</span>
              <span className="block text-[11px] text-muted">{city}</span>
            </span>
            <span className="shrink-0 text-[11px] text-muted">{applicants}</span>
            <Pill tone="brand">Unlock</Pill>
          </Row>
        ))}
      </div>
      <p className="mt-2 text-[11px] text-muted">English &amp; हिन्दी · pay per unlock</p>
    </AppFrame>
  );
}

/** Every element is a feature from the VigilSiddhi deck: PPE and hygiene rules, evidence
 *  snapshot, severity, acknowledgement, on-site processing. */
export function VigilSiddhiVisual() {
  const checks = [
    ["Hair cap", "pass"],
    ["Face mask", "pass"],
    ["Gloves", "warn"],
    ["Hand-wash duration", "pass"],
  ] as const;
  return (
    <AppFrame title="VigilSiddhi — kitchen, camera 02">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-muted">Active zone</p>
          <p className="truncate text-sm font-bold text-ink">Preparation area</p>
        </div>
        <Pill tone="brand">Live monitoring</Pill>
      </div>
      <div className="mt-3 rounded-xl border border-border px-3">
        {checks.map(([label, tone]) => (
          <Row key={label}>
            <span className="min-w-0 truncate text-xs text-ink">{label}</span>
            <Pill tone={tone}>{tone === "pass" ? "Compliant" : "Missing"}</Pill>
          </Row>
        ))}
      </div>
      <div
        data-live-step=""
        className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-surface-2 px-3 py-2"
      >
        <span className="min-w-0 truncate text-[11px] text-ink">
          Alert raised — snapshot saved
        </span>
        <Pill tone="warn">Acknowledge</Pill>
      </div>
      <p className="mt-2 text-[11px] text-muted">
        Processed on site · no face recognition
      </p>
    </AppFrame>
  );
}

/** Every element is from the TahlilSiddhi (SAVANT) deck: an uploaded CSV, the domain read
 *  from its column names, KPI cards with a change badge, the chart grid, and the chat that
 *  answers from the data with a table and a chart. */
export function TahlilSiddhiVisual() {
  return (
    <AppFrame title="TahlilSiddhi — sales-export.csv">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-muted">Domain, from the column names</p>
          <p className="truncate text-sm font-bold text-ink">Retail &amp; e-commerce</p>
        </div>
        <Pill tone="brand">No setup</Pill>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Kpi label="Revenue" value="4.2M" delta="+8.1%" />
        <Kpi label="Avg order value" value="1,240" delta="+2.4%" />
        <Kpi label="Units sold" value="3,386" delta="+5.7%" />
      </div>
      <div className="mt-3 rounded-xl border border-border p-3">
        <p className="text-[11px] font-medium text-muted">Daily sales trend</p>
        {/* Drawn here rather than with BarChart, whose fixed height would push the chat
            line out of the home page's panel. */}
        <div className="mt-2 flex h-12 items-end gap-1.5" aria-hidden="true">
          {[38, 46, 41, 58, 52, 64, 60, 72, 68, 81, 76, 88].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-[3px] bg-brand/70"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
      <div
        data-live-step=""
        className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-surface-2 px-3 py-2"
      >
        <span className="min-w-0 truncate text-[11px] text-ink">
          Which category grew fastest this quarter?
        </span>
        <Pill tone="pass">Answered from the data</Pill>
      </div>
    </AppFrame>
  );
}
