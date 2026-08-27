import {
  BarChart,
  Callout,
  Card,
  CardBody,
  CardHeader,
  Grid,
  H1,
  H2,
  Link,
  Row,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

const PLAIN = "https://app.plain.com/workspace/w_01JQQ4MXYAYY2KN0TQSHYNXWF1/thread";

function T({
  ticket,
  id,
}: {
  ticket: string;
  id: string;
}) {
  return <Link href={`${PLAIN}/${id}/`}>{ticket}</Link>;
}

export default function BillingHandoffApacStart() {
  return (
    <Stack gap={24}>
      <Stack gap={6}>
        <H1>Billing shift handoff · APAC · start</H1>
        <Text tone="secondary">
          John Gerbabuena · Asia/Manila · captured 2026-08-27 08:32 PHT
          (00:32 UTC). Diffed vs WEST start 2026-08-26 17:38 UTC (Michael
          Salomon, 6.9h). Source: Plain Billing Ticket label, live TODO.
        </Text>
      </Stack>

      <Grid columns={4} gap={16}>
        <Stat value="844" label="Open billing TODO" tone="success" />
        <Stat value="353" label="Assigned to humans" />
        <Stat value="158" label="Sam queue" />
        <Stat value="333" label="Unassigned pool" tone="danger" />
      </Grid>

      <Callout tone="success" title="Pool shrank overnight">
        Open 962 → 844 (down 118). Net throughput +118 (552 implied exits /
        434 arrivals, ~80/hr). Unassigned did not come with it: 331 → 333
        (still red, &gt;300). Human assigned 472 → 353 (down 119) — WEST
        drained in-flight work; the leftover pool is almost all unassigned
        and old.
      </Callout>

      <H2>Shift-over-shift deltas vs WEST start</H2>
      <Table
        headers={[
          "Metric",
          "WEST start",
          "APAC start",
          "Delta",
          "Read",
        ]}
        columnAlign={["left", "right", "right", "right", "left"]}
        rows={[
          ["Open TODO", "962", "844", "−118", "Healthy shrink"],
          ["Unassigned", "331", "333", "+2", "Red, stalled"],
          ["Assigned human", "472", "353", "−119", "WEST closed in-flight"],
          ["Sam queue", "159", "158", "−1", "Flat"],
          ["Snoozed", "6,781", "6,992", "+211", "Sam auto-snooze"],
          ["48h+ count", "596", "554", "−42", "Barely moved"],
          ["48h+ share", "62.0%", "65.6%", "+3.6 pp", "Red, share up"],
          ["Net throughput", "−366", "+118", "", "This window positive"],
        ]}
        rowTone={[
          "success",
          "danger",
          "info",
          "neutral",
          "warning",
          "warning",
          "danger",
          "success",
        ]}
      />

      <H2>Aging</H2>
      <Grid columns={2} gap={16}>
        <Card>
          <CardHeader>Open TODO by age</CardHeader>
          <CardBody>
            <BarChart
              categories={["<4h", "4–24h", "24–48h", "48h+"]}
              series={[
                {
                  name: "Open TODO",
                  data: [40, 140, 113, 554],
                  tone: "danger",
                },
              ]}
              height={220}
            />
          </CardBody>
        </Card>
        <Stack gap={12}>
          <Callout tone="danger" title="48h+ is 65.6% of the queue">
            554 of 844 open billing TODO are older than 48h (red &gt;60%).
            Count fell only 42 while the total pool fell 118, so the share
            got worse. Unassigned 24h+ is 285 of 333 (85.6% density).
            Unassigned 7d+ is 110.
          </Callout>
          <Grid columns={2} gap={12}>
            <Stat value="285" label="Unassigned ≥24h" tone="danger" />
            <Stat value="137" label="Unassigned new-reply" tone="warning" />
            <Stat value="110" label="Unassigned ≥7d" tone="danger" />
            <Stat value="6" label="P0 billing TODO" tone="warning" />
          </Grid>
        </Stack>
      </Grid>

      <H2>Composition · newest unassigned (n=25, not scaled)</H2>
      <Text tone="secondary">
        Same method as yesterday APAC start. Do not treat these as queue-wide
        shares. WEST scaled mix was usage/on-demand heavy; the live claim
        lane is SuperGrok linking, access blocks, and refunds.
      </Text>
      <Table
        headers={["Theme", "Count / 25", "Share", "Vs yesterday APAC sample"]}
        columnAlign={["left", "right", "right", "left"]}
        rows={[
          ["refund", "8", "32%", "Was 17/25 — receded"],
          ["payment_state_bug (mostly SuperGrok linking)", "7", "28%", "Rising in the claim lane"],
          ["account_access / block", "7", "28%", "Rising (2FA, Access blocked, OAuth)"],
          ["other", "3", "12%", "Enterprise org_id, Grok plan questions"],
        ]}
        rowTone={["neutral", "warning", "warning", "neutral"]}
      />

      <H2>Top 5 — where to start now</H2>
      <Table
        headers={["#", "Ticket", "Theme", "Why this one"]}
        columnAlign={["right", "left", "left", "left"]}
        rows={[
          [
            "1",
            <T ticket="T-F1197" id="th_01M0GPQHM9542PAFD010QXA4MC" />,
            "payment_state_bug",
            "P0, still unassigned from yesterday huddle. SuperGrok Heavy claimed, account still Free.",
          ],
          [
            "2",
            <T ticket="T-F14314" id="th_01M0XK05ME7JWJWJJNVJF05TXW" />,
            "payment_state_bug",
            "Yesterday huddle still unassigned. Customer says the promised human never replied.",
          ],
          [
            "3",
            <T ticket="T-F17247" id="th_01M109N9QK72Y697PEA4WX6F6D" />,
            "refund",
            "Fresh unassigned. Unauthorized on-demand $138.94, already T&S labeled.",
          ],
          [
            "4",
            <T ticket="T-F17126" id="th_01M105MT6T0G84D039FFX9BNHW" />,
            "refund",
            "SuperGrok Heavy promo was supposed to include Cursor Ultra; customer paid Pro+ anyway.",
          ],
          [
            "5",
            <T ticket="T-F16823" id="th_01M0ZX0H858VQZYMWS307WEJ8N" />,
            "refund",
            "ATO / unauthorized ~$700. Sam ignored + T&S. Claim or confirm Atlas has it.",
          ],
        ]}
        rowTone={["danger", "danger", "warning", "warning", "warning"]}
      />

      <H2>APAC agent load (billing TODO, humans only)</H2>
      <Table
        headers={["Agent", "Open"]}
        columnAlign={["left", "right"]}
        rows={[
          ["Sheryll Letargo", "14"],
          ["John Gerbabuena", "13"],
          ["Faye Buenviaje", "11"],
          ["Kemp Anecito", "9"],
          ["Norie Esquebel", "8"],
          ["Vina Luad", "5"],
        ]}
      />
      <Text tone="secondary">
        Six named APAC agents hold 60 of 353 human-assigned billing TODO.
        The rest is other regions still holding work. Oliver / Chelo emails
        did not resolve in Plain this run. Karen Caneja user is deleted (0).
      </Text>

      <H2>Sam no-reply (sample n=25 newest unassigned)</H2>
      <Grid columns={4} gap={12}>
        <Stat value="14" label="Ignored in sample" tone="danger" />
        <Stat value="56%" label="Ignored rate" tone="danger" />
        <Stat value="11" label="Handed off" />
        <Stat value="7" label="Replied" />
      </Grid>
      <Callout tone="warning" title="Topic is not the Sam gap">
        Ignored 56% matches yesterday. Buckets describe what customers
        asked, not why Sam did not reply. Open one rep from each of the
        top three and read Sam's internal notes.
      </Callout>
      <Table
        headers={["Customer-question topic", "Ignored n", "Rep ticket"]}
        rows={[
          [
            "Refund / ATO / unauthorized charge",
            "7",
            <T ticket="T-F17247" id="th_01M109N9QK72Y697PEA4WX6F6D" />,
          ],
          [
            "Account access / block / 2FA / OAuth",
            "5",
            <T ticket="T-F17241" id="th_01M109BG53Y8W3BS4D2WV4JX34" />,
          ],
          [
            "SuperGrok linking / paid-not-active",
            "2",
            <T ticket="T-F16782" id="th_01M0ZW1NA7GA0K73KYSRWZ9C3Q" />,
          ],
        ]}
      />

      <H2>Rising themes</H2>
      <Stack gap={12}>
        <Callout tone="warning" title="SuperGrok linking cluster">
          7 of 25 newest unassigned are SuperGrok / Grok Bot entitlement
          (paid or linked, still Free or paywalled). Several already carry
          Technical Ticket + Reassigned to Grok Bot Technical. Do not
          re-investigate those as billing. Claim the ones still on Billing
          (T-F17126 promo, T-F1197 P0, T-F14314 follow-up). Tool: Sam
          config / product linking path, not a Stripe batch.
        </Callout>
        <Callout tone="danger" title="Yesterday huddle tickets still unassigned">
          T-F1197 (P0) and T-F14314 were on yesterday's APAC start-now
          list and are still unassigned. That is a process miss, not a
          volume miss. Claim both in the first 15 minutes.
        </Callout>
        <Callout tone="info" title="Refund receded in the fresh lane">
          Refund was 17/25 yesterday and 8/25 today. WEST scaled mix still
          had refund #2. Keep a refund lane, but do not staff the whole
          huddle as refund-only.
        </Callout>
      </Stack>

      <H2>P0 billing TODO (all 6)</H2>
      <Table
        headers={["Ticket", "Assignee", "APAC action"]}
        rows={[
          [
            <T ticket="T-F1197" id="th_01M0GPQHM9542PAFD010QXA4MC" />,
            "Unassigned",
            "Claim now. SuperGrok Heavy / Ultra not provisioned.",
          ],
          [
            <T ticket="T-F17001" id="th_01M101T0FYW33VE20YKFMV96ZG" />,
            "Meaghan Riley",
            "TSE cloud-agent. Leave it.",
          ],
          [
            <T ticket="T-F3215" id="th_01M0JKH4XTR09SGVNZSP1F7TVZ" />,
            "Omer Boysal",
            "TSE cloud environments. Leave it.",
          ],
          [
            <T ticket="T-E96979" id="th_01M0DHMCTCXC9W6PBMBKM8PJFY" />,
            "Niko Ignacio",
            "TSE GitLab. Customer already said thanks — Niko to close.",
          ],
          [
            <T ticket="T-E69819" id="th_01KZE4VFSXVQNS9ZGDJNENWZ1K" />,
            "Sam",
            "Waiting on customer verification. Skip.",
          ],
          [
            <T ticket="T-D14621" id="th_01KSJH2K3AA3VFZ03B0CSBB4R5" />,
            "Tyler Bernstein",
            "Nokia enterprise, ~93d. Senior TSE. Leave it.",
          ],
        ]}
        rowTone={["danger", "neutral", "neutral", "info", "neutral", "neutral"]}
      />

      <H2>Action for this shift</H2>
      <Stack gap={8}>
        <Text>
          1. Claim T-F1197 and T-F14314 before anything else. Both were on
          yesterday's huddle list and are still unassigned.
        </Text>
        <Text>
          2. SuperGrok linking — take T-F17126 (promo/Ultra). If a thread
          already has Reassigned to Grok Bot Technical, do not pull it back.
        </Text>
        <Text>
          3. Refund / ATO lane — T-F17247, T-F16823, T-F16167. Skip
          CN-only (no-human-cn-user). Confirm Atlas owns the T&S-labeled
          ones before writing the customer.
        </Text>
        <Text>
          4. Chip unassigned 24h+ (285). Pool is 333 and red; WEST left it
          flat. Target net ≥ 0 on the open pool and −30 in the unassigned
          ≥24h band.
        </Text>
        <Text>
          5. 48h+ share is 65.6% red. Do not let fresh arrivals (40 in
          &lt;4h) skip the old unassigned. Pair each new claim with one
          ≥24h unassigned.
        </Text>
        <Text>
          6. Protect net ≥ 0. Overnight inflow was 1,140 (16:00–08:00 PHT),
          down 58 vs yesterday. The pool can keep shrinking if unassigned
          actually moves.
        </Text>
      </Stack>

      <H2>Data notes</H2>
      <Text tone="secondary">
        Plain getThreads totalCounts at 2026-08-27T00:32:00Z. Billing Ticket
        label lt_01KAF3QHV1740G0BHS63B1Q9SB. assigned_human derived as
        open_todo − unassigned − assigned_sam (353). Age bands sum to 847
        vs 844 open (live drift + boundary). Themes from newest 25
        unassigned only — truncated. implied_done = 962 + 434 − 844.
        Snapshot: shift-snapshots/APAC/2026-08-27T00-32-00Z-start.json.
        Prior: 2026-08-26T17:38:00Z-west-start. Slack not sent.
      </Text>
    </Stack>
  );
}
