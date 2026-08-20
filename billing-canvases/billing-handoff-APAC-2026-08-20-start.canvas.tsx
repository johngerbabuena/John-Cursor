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
  ["refund", 254],
  ["dispute_legal", 203],
  ["other", 136],
  ["subscription_mgmt", 51],
  ["payment_failure", 39],
  ["teams_billing", 34],
  ["invoice_tax", 28],
  ["usage_on_demand", 23],
];

const AGES: [string, number][] = [
  ["<4h", 51],
  ["4–24h", 267],
  ["24–48h", 109],
  ["48h+", 374],
];

const POD: [string, number][] = [
  ["Faye Buenviaje", 19],
  ["Karen Caneja", 17],
  ["John Gerbabuena", 16],
  ["Kemp Anecito", 15],
  ["Oliver San Juan", 13],
  ["Sheryll Letargo", 13],
  ["Norie Esquebel", 13],
  ["Chelo Almazan", 11],
  ["Vina Luad", 11],
];

const START_NOW = [
  {
    ref: "T-E82167",
    id: "th_01KZYVVGRAHJY99758X0F67QJX",
    why: "Sam Ignored + atlas-fraud. Gray-market SuperGrok/Play mismatch. ~6.0d unassigned.",
  },
  {
    ref: "T-E82534",
    id: "th_01KZZ8CEMD828NDWRJ3ZY10GQF",
    why: "Sam Ignored + atlas-fraud. Abnormal overnight Auto usage + cancel. CN. ~5.8d.",
  },
  {
    ref: "T-E82632",
    id: "th_01KZZC0G6RPZ881C173DMVRVM4",
    why: "Sam Ignored + atlas-fraud. Company-admin legal notice sitting with T&S. ~5.8d.",
  },
  {
    ref: "T-E83668",
    id: "th_01M006WSRED2JNJY66EYEWXFS9",
    why: "Sam Ignored + atlas-fraud. Compromise + unauthorized on-demand. CN. ~5.5d.",
  },
  {
    ref: "T-E83804",
    id: "th_01M00C00NENDRKG72WWT5HKYNW",
    why: "Sam Ignored + atlas-fraud. Repeat unauthorized upgrade after a prior T&S case. ~5.4d.",
  },
];

const OLDEST = [
  ["T-D31572", "th_01KT5DZZVKKQXTGAG2CTK2K0E4", "1872.1h"],
  ["T-D37442", "th_01KTAYPVGXQSDG1C27Y7WRQ9RH", "1820.6h"],
  ["T-D94903", "th_01KWBFV00T2AFAEW9ZWMANHWMZ", "1219.1h"],
  ["T-E1344", "th_01KWH94N0C37VFZWV7S92SRCD4", "1165.1h"],
  ["T-E6239", "th_01KWRKEZ5YS8Y843HS8213Y0HK", "1096.9h"],
  ["T-E23472", "th_01KXDC2V2MQHN9M8ZSE0ES7PMM", "903.3h"],
  ["T-E28447", "th_01KXKHX529CB8080856TDSQZF3", "845.7h"],
  ["T-E34349", "th_01KXWK10ZAP9TDWSK4F0DX4AHT", "761.5h"],
  ["T-E39878", "th_01KY28EKTA5FB3XQS830B0CJCP", "708.6h"],
  ["T-E46716", "th_01KY8PMFRSAWPH4DJNC2AEFRMJ", "648.6h"],
  ["T-E49094", "th_01KYD8SBTRM7V060B6G48CQZR5", "606.0h"],
  ["T-E50633", "th_01KYH3J57WH46TMYSQKF3BAAVQ", "570.2h"],
  ["T-E52387", "th_01KYKMJG5RW3TNNJRNYRHEGVF3", "546.6h"],
  ["T-E52859", "th_01KYM3FNY180ZC5GHYJVRRJ4XN", "542.3h"],
  ["T-E54147", "th_01KYP17TC32NKNV909W70XEY5E", "524.3h"],
  ["T-E54530", "th_01KYPG7AF46JAE79B6XBXQQ1CG", "519.9h"],
  ["T-E55551", "th_01KYQMJ1A2GMX4CF9R3CPRABYW", "509.4h"],
  ["T-E56388", "th_01KYS1WS8MT96FRPH989BKZ13E", "496.2h"],
  ["T-E58622", "th_01KYWBFEYGXZSN7PVA8QWB8ZKF", "465.4h"],
  ["T-E59059", "th_01KYX0Y2HSZ4VHR8DM4NX98GJF", "459.2h"],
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
          Captured 2026-08-20 08:32 Asia/Manila (00:32Z) · vs EAST end
          2026-08-19 19:32Z · window 5.00h · data: plain-mcp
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
        <Kpi label="Open TODO" value={801} delta="−82 vs EAST end" tone="ok" />
        <Kpi
          label="Unassigned"
          value={167}
          delta="−23 vs EAST end"
          tone="warn"
        />
        <Kpi label="Sam queue" value={119} delta="−1 vs EAST end" />
        <Kpi
          label="Assigned human"
          value={515}
          delta="−58 vs EAST end"
          tone="ok"
        />
        <Kpi label="Snoozed" value={7814} delta="+159 vs EAST end" />
        <Kpi
          label="Net throughput"
          value={82}
          delta="368 done / 286 in"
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
            Overnight drain was assigned work finishing, not pool pickup:
            humans −58, unassigned only −23, Sam flat, snooze +159. APAC
            inherits 167 unassigned (watch), 96 of them 24h+. 5 URGENT and 65
            P1 sit in the open TODO set.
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
            <Kpi label="Resolves (inferred)" value={368} />
            <Kpi label="Arrivals (created)" value={286} />
            <Kpi label="Resolves / hour" value="73.6" />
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
            374 tickets (47%) are 48h+. Down from 54% at yesterday’s APAC
            start and 399 at EAST end — still a watch, not healthy.
          </div>
        </Card>

        <Card title="4. Theme mix (sampled, scaled to 801)">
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
            Refund ~32% is a concentration flag. dispute_legal is likely
            high because unassigned + 48h+ samples are T&S-heavy. Do not
            treat usage_on_demand vs EAST-end as a real drain.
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
            <Kpi label="T1" value={147} />
            <Kpi label="T2" value={158} />
            <Kpi label="T3" value={485} />
            <Kpi label="T4" value={11} />
          </div>
          <div style={{ color: T.mute, fontSize: 11, marginTop: 8 }}>
            This pass treats Teams / enterprise / T&S / complex as T3. Do
            not compare to yesterday’s APAC start (T3=8).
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
            <Kpi label="Raw unassigned" value={167} />
            <Kpi label="Human ARR" value={136} tone="warn" />
            <Kpi label="Human ARR 24h+" value={71} tone="bad" />
            <Kpi label="Excluded grok∪xai∪cn" value={31} />
          </div>
          <div style={{ color: T.mute, fontSize: 12, marginTop: 8 }}>
            24h+ sample n=50 of 96: grok 6%, xai 0, cn 20%, union 26%. Fresh
            unassigned is cleaner (union ~8%). xAI volume is not in this pool.
          </div>
        </Card>

        <Card title="7. Sam no-reply">
          <p style={{ margin: 0, color: T.mute, fontSize: 13, lineHeight: 1.5 }}>
            Newest-50 sample: Sam touched 49 / no-reply 33 = 67% (red).
            Unassigned no-reply estimate ~107. Top customer-question buckets:
            refund / cancel-and-refund (12), activation / billing-state (7),
            usage / quota / throttle (6). Topic ≠ Sam gap — spot-check reps.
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
            Faye is already at 19. Chelo / Vina have room. Pull T&S /
            Sam-ignored from unassigned before topping anyone off.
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
        <Card title="10. Oldest 20 still open (pre-Aug 1 complete set)">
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
              Assign the 5 Sam-ignored atlas-fraud threads above (5.4–6.0d)
              before huddle ends. Two are CN.
            </li>
            <li>
              Sweep remaining unassigned 24h+ (96). Exclude grok/xai/cn;
              human ARR 24h+ is ~71.
            </li>
            <li>
              Do not add to Faye (19). Chelo and Vina (11) pick from the T&S
              five / human ARR first.
            </li>
            <li>
              Each agent takes one of the 20 pre-Aug 1 TODOs after the T&S
              five. T-E52387 and T-E54530 are still unassigned.
            </li>
            <li>
              Confirm owners on 5 URGENT + 65 P1 in the first 30 minutes.
            </li>
            <li>
              Spot-check one Sam no-reply from refund, activation/billing-state,
              and usage/throttle — 67% no-reply on newest sample is red.
            </li>
          </ol>
        </Card>

        <Card title="12. Flags">
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6 }}>
            <li>Aging: 47% of open TODO is 48h+ (374). Watch.</li>
            <li>
              Unassigned 167 is watch (healthy is &lt;150). Human ARR 136.
            </li>
            <li>
              Sam no-reply ~67% on newest sample; refunds dominate the miss.
            </li>
            <li>
              Refund share ~32% is a concentration flag. Treat sampled
              dispute_legal (~25%) as an upper bound.
            </li>
            <li>5 URGENT still open. Confirm owners in first 30 minutes.</li>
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
