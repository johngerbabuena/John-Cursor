import React from "react";

const PLAIN =
  "https://app.plain.com/workspace/w_01JQQ4MXYAYY2KN0TQSHYNXWF1/thread";

const T = {
  bg: "#0b1220",
  card: "#121a2b",
  line: "#1f2a40",
  text: "#e7eefc",
  mute: "#93a4c3",
  ok: "#3dd68c",
  warn: "#f5c542",
  bad: "#ff6b6b",
  info: "#6aa8ff",
};

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        background: T.card,
        border: `1px solid ${T.line}`,
        borderRadius: 12,
        padding: 16,
      }}
    >
      <h2
        style={{
          margin: "0 0 12px",
          fontSize: 15,
          letterSpacing: 0.3,
          color: T.text,
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function Kpi({
  label,
  value,
  delta,
  tone,
}: {
  label: string;
  value: string | number;
  delta?: string;
  tone?: "ok" | "warn" | "bad" | "info";
}) {
  const color =
    tone === "ok"
      ? T.ok
      : tone === "warn"
        ? T.warn
        : tone === "bad"
          ? T.bad
          : tone === "info"
            ? T.info
            : T.text;
  return (
    <div
      style={{
        background: "#0d1524",
        border: `1px solid ${T.line}`,
        borderRadius: 10,
        padding: "10px 12px",
      }}
    >
      <div style={{ color: T.mute, fontSize: 11 }}>{label}</div>
      <div style={{ color, fontSize: 22, fontWeight: 700 }}>{value}</div>
      {delta ? (
        <div style={{ color: T.mute, fontSize: 11, marginTop: 2 }}>{delta}</div>
      ) : null}
    </div>
  );
}

function ThreadLink({
  refId,
  threadId,
}: {
  refId: string;
  threadId: string;
}) {
  return (
    <a
      href={`${PLAIN}/${threadId}/`}
      style={{ color: T.info, textDecoration: "none" }}
    >
      {refId}
    </a>
  );
}

const THEMES: [string, number][] = [
  ["refund", 224],
  ["subscription_mgmt", 160],
  ["other", 148],
  ["duplicate_charge", 93],
  ["dispute_legal", 87],
  ["cancellation", 53],
  ["teams_billing", 16],
  ["payment_failure", 7],
];

const AGES: [string, number][] = [
  ["<4h", 35],
  ["4–24h", 193],
  ["24–48h", 135],
  ["48h+", 425],
];

const POD: [string, number][] = [
  ["Chelo Almazan", 16],
  ["Vina Luad", 16],
  ["Kemp Anecito", 16],
  ["Sheryll Letargo", 16],
  ["Faye Buenviaje", 16],
  ["Norie Esquebel", 16],
  ["Oliver San Juan", 15],
  ["Karen Caneja", 15],
  ["John Gerbabuena", 9],
];

const START_NOW = [
  {
    ref: "T-E89686",
    id: "th_01M07JEH4RRXY97RA0VGHQ05JT",
    why: "Sam Ignored + atlas-fraud. Unauthorized annual charge. CN. 39.5h unassigned.",
  },
  {
    ref: "T-E89697",
    id: "th_01M07JSHMBHD1WQVT86GA0M1RS",
    why: "Sam Ignored + atlas-fraud. Unauthorized $150+. 39.4h unassigned.",
  },
  {
    ref: "T-E89966",
    id: "th_01M07T75AK6ER20QYPNFJFSKYH",
    why: "Sam Ignored + atlas-fraud. Unassigned 37.3h. Start before it ages into 48h+.",
  },
  {
    ref: "T-E90218",
    id: "th_01M07ZJZ2D33GE4AY7B84YCE8J",
    why: "Sam Ignored + atlas-fraud. Repeated unauthorized usage. 35.7h.",
  },
  {
    ref: "T-E90279",
    id: "th_01M0813C28AXJHDJ2ZFBQ157A5",
    why: "Sam Ignored + atlas-fraud. UK resident dispute. 35.3h.",
  },
];

const OLDEST = [
  ["T-D31572", "th_01KT5DZZVKKQXTGAG2CTK2K0E4", "1849.1h"],
  ["T-E23472", "th_01KXDC2V2MQHN9M8ZSE0ES7PMM", "880.3h"],
  ["T-E23906", "th_01KXDTG9H32A51VMEGQ4E8CBNF", "876.1h"],
  ["T-E27091", "th_01KXJ1YMZST3MGRDR7A3GYVA0X", "836.6h"],
  ["T-E34349", "th_01KXWK10ZAP9TDWSK4F0DX4AHT", "738.5h"],
  ["T-E36760", "th_01KXZPDQ2EPBQ5GGQY6EP26R0E", "709.5h"],
  ["T-E39878", "th_01KY28EKTA5FB3XQS830B0CJCP", "685.6h"],
  ["T-E46917", "th_01KY90E8GH0RKNWPF1MHB2QTNS", "622.7h"],
  ["T-E49094", "th_01KYD8SBTRM7V060B6G48CQZR5", "583.0h"],
  ["T-E52046", "th_01KYK1614Z700YYYSV7APEZJV7", "529.3h"],
  ["T-E52387", "th_01KYKMJG5RW3TNNJRNYRHEGVF3", "523.6h"],
  ["T-E53754", "th_01KYN9NSSH2NP4W951XB206JP4", "508.2h"],
  ["T-E54147", "th_01KYP17TC32NKNV909W70XEY5E", "501.3h"],
  ["T-E54504", "th_01KYPF8R26S66GBBTKYGFTCQ2P", "497.2h"],
  ["T-E54530", "th_01KYPG7AF46JAE79B6XBXQQ1CG", "496.9h"],
  ["T-E55551", "th_01KYQMJ1A2GMX4CF9R3CPRABYW", "486.4h"],
  ["T-E56388", "th_01KYS1WS8MT96FRPH989BKZ13E", "473.2h"],
  ["T-E58372", "th_01KYVYT912K9VE2S5PFS6QVZDJ", "446.1h"],
  ["T-E58622", "th_01KYWBFEYGXZSN7PVA8QWB8ZKF", "442.4h"],
  ["T-E59880", "th_01KYZ0ZCPVC88RR4CG35MHWQ8S", "417.5h"],
];

export default function BillingHandoffApacStart() {
  return (
    <div
      style={{
        background: T.bg,
        color: T.text,
        minHeight: "100%",
        padding: 20,
        fontFamily:
          "ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",
      }}
    >
      <header style={{ marginBottom: 16 }}>
        <div style={{ color: T.mute, fontSize: 12 }}>
          billing-regional-handoff · APAC start · 8am PHT
        </div>
        <h1 style={{ margin: "4px 0 0", fontSize: 26 }}>
          APAC 8am start — John Gerbabuena
        </h1>
        <div style={{ color: T.mute, fontSize: 13 }}>
          Captured 2026-08-19 09:32 Asia/Manila (01:32Z) · vs EAST end
          2026-08-18 19:31Z · window 6.01h · data: plain-mcp
        </div>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: 10,
          marginBottom: 16,
        }}
      >
        <Kpi label="Open TODO" value={788} delta="−88 vs EAST end" tone="ok" />
        <Kpi label="Unassigned" value={150} delta="−144 vs EAST end" tone="ok" />
        <Kpi label="Sam queue" value={94} delta="+3 vs EAST end" />
        <Kpi label="Assigned human" value={544} delta="+53 vs EAST end" />
        <Kpi label="Snoozed" value={7224} delta="+150 vs EAST end" />
        <Kpi
          label="Net throughput"
          value={88}
          delta="377 done / 289 in"
          tone="ok"
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 12,
        }}
      >
        <Card title="1. Queue snapshot">
          <p style={{ margin: 0, color: T.mute, fontSize: 13, lineHeight: 1.5 }}>
            Queue is smaller and more assigned than EAST left it. Pool drop is
            assignment, not drain: humans picked up 53, Sam +3, snooze +150.
            Unassigned 24h+ is still 123 of 150. 4 URGENT and 45 P1 sit in the
            open TODO set.
          </p>
        </Card>

        <Card title="2. Throughput vs EAST end">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 8,
            }}
          >
            <Kpi label="Resolves (inferred)" value={377} />
            <Kpi label="Arrivals (created)" value={289} />
            <Kpi label="Resolves / hour" value="62.7" />
            <Kpi label="Oldest carried" value={20} />
          </div>
        </Card>

        <Card title="3. Age mix">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <tbody>
              {AGES.map(([k, v]) => (
                <tr key={k}>
                  <td style={{ padding: "4px 0", color: T.mute }}>{k}</td>
                  <td style={{ textAlign: "right", fontWeight: 600 }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ color: T.warn, fontSize: 12, marginTop: 8 }}>
            425 tickets (54%) are 48h+. That is the APAC aging problem, not
            inbound volume.
          </div>
        </Card>

        <Card title="4. Theme mix (sampled, scaled to 788)">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <tbody>
              {THEMES.map(([k, v]) => (
                <tr key={k}>
                  <td style={{ padding: "4px 0", color: T.mute }}>{k}</td>
                  <td style={{ textAlign: "right", fontWeight: 600 }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ color: T.mute, fontSize: 11, marginTop: 8 }}>
            Rule-based from issue_type_l2 + T&S/refund labels. Do not treat
            usage_on_demand vs EAST-end as a real drain — different keyword pass.
          </div>
        </Card>

        <Card title="5. Tiers (sampled)">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 8,
            }}
          >
            <Kpi label="T1" value={263} />
            <Kpi label="T2" value={517} />
            <Kpi label="T3" value={8} />
            <Kpi label="T4" value={0} />
          </div>
        </Card>

        <Card title="6. ARR (unassigned, grok/xai/cn excluded)">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 8,
            }}
          >
            <Kpi label="Raw unassigned" value={150} />
            <Kpi label="Human ARR" value={84} tone="warn" />
            <Kpi label="Human ARR 24h+" value={69} tone="bad" />
            <Kpi label="Excluded grok∪xai∪cn" value={66} />
          </div>
          <div style={{ color: T.mute, fontSize: 12, marginTop: 8 }}>
            Rates from unassigned n=50: grok 40% (~60), xai 20% (~30), cn 8%
            (~12). Union ~44% excluded.
          </div>
        </Card>

        <Card title="7. Sam no-reply">
          <p style={{ margin: 0, color: T.mute, fontSize: 13, lineHeight: 1.5 }}>
            Newest-50 sample: Sam touched 50 / no-reply 30 = 60%. Unassigned
            no-reply estimate ~87. Dominant bucket is refund / cancel-and-refund
            (16 of 29 classified). Next: multi-account duplicate (5).
          </p>
        </Card>

        <Card title="8. APAC pod load (TODO assigned)">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <tbody>
              {POD.map(([k, v]) => (
                <tr key={k}>
                  <td style={{ padding: "4px 0", color: T.mute }}>{k}</td>
                  <td style={{ textAlign: "right", fontWeight: 600 }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ color: T.mute, fontSize: 12, marginTop: 8 }}>
            Load is even except lead (9). Pull from unassigned T&S / Sam-ignored
            before topping off personal queues.
          </div>
        </Card>
      </div>

      <div style={{ marginTop: 12 }}>
        <Card title="9. Start now (5)">
          <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
            {START_NOW.map((t) => (
              <li key={t.ref}>
                <ThreadLink refId={t.ref} threadId={t.id} /> — {t.why}
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <div style={{ marginTop: 12 }}>
        <Card title="10. Oldest 20 still open (pre-Aug 1 + next)">
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: 12,
            }}
          >
            <thead>
              <tr style={{ color: T.mute, textAlign: "left" }}>
                <th style={{ padding: "4px 8px 4px 0" }}>#</th>
                <th style={{ padding: "4px 8px 4px 0" }}>Thread</th>
                <th style={{ padding: "4px 0", textAlign: "right" }}>Age</th>
              </tr>
            </thead>
            <tbody>
              {OLDEST.map(([refId, id, age], i) => (
                <tr key={refId}>
                  <td style={{ padding: "3px 8px 3px 0", color: T.mute }}>
                    {i + 1}
                  </td>
                  <td style={{ padding: "3px 8px 3px 0" }}>
                    <ThreadLink refId={refId} threadId={id} />
                  </td>
                  <td style={{ padding: "3px 0", textAlign: "right" }}>{age}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 12,
          marginTop: 12,
        }}
      >
        <Card title="11. Action items">
          <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
            <li>
              Assign the 5 Sam-ignored atlas-fraud threads above before they
              cross 48h.
            </li>
            <li>
              Sweep remaining unassigned 24h+ (123). Exclude grok/xai/cn; human
              ARR 24h+ is ~69.
            </li>
            <li>
              Keep personal queues at 15–16. Lead stays lighter and unblocks
              T&S / refunds.
            </li>
            <li>
              Do not chase theme-delta vs EAST-end usage_on_demand — sampling
              method changed.
            </li>
            <li>
              20 tickets older than ~17d are still TODO. Pull one aging thread
              per agent after the T&S five.
            </li>
          </ol>
        </Card>

        <Card title="12. Flags">
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
            <li>Aging: 54% of open TODO is 48h+ (425).</li>
            <li>
              Sam ignored + T&S: 5 unassigned dispute_legal threads at 35–40h.
            </li>
            <li>
              Sam no-reply ~60% on newest sample; refunds dominate the miss.
            </li>
            <li>4 URGENT still open. Confirm owners in first 30 minutes.</li>
            <li>
              Slack MCP not connected this run — paste the chat summary
              manually.
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
