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
          John Gerbabuena · Asia/Manila · captured 2026-08-28 08:10 PHT
          (00:10 UTC). Diffed vs yesterday APAC start 2026-08-27 00:32 UTC
          (23.6h). No WEST snapshot after yesterday's APAC start. Source:
          Plain Billing Ticket label, live TODO.
        </Text>
      </Stack>

      <Grid columns={4} gap={16}>
        <Stat value="734" label="Open billing TODO" tone="success" />
        <Stat value="228" label="Assigned to humans" />
        <Stat value="165" label="Sam queue" />
        <Stat value="341" label="Unassigned pool" tone="danger" />
      </Grid>

      <Callout tone="warning" title="Open pool shrank; unassigned did not">
        Open 844 → 734 (down 110). Net throughput +110 (1,970 implied exits /
        1,860 arrivals, ~83/hr over 23.6h). Unassigned 333 → 341 (still red,
        &gt;300). Human assigned 353 → 228 (down 125). Yesterday's P0 huddle
        ticket T-F1197 was claimed overnight; T-F14314 is still sitting
        unassigned.
      </Callout>

      <H2>Shift-over-shift deltas vs yesterday APAC start</H2>
      <Table
        headers={[
          "Metric",
          "APAC start 8/27",
          "APAC start 8/28",
          "Delta",
          "Read",
        ]}
        columnAlign={["left", "right", "right", "right", "left"]}
        rows={[
          ["Open TODO", "844", "734", "−110", "Healthy shrink"],
          ["Unassigned", "333", "341", "+8", "Red, grew"],
          ["Assigned human", "353", "228", "−125", "In-flight drained"],
          ["Sam queue", "158", "165", "+7", "Flat"],
          ["Snoozed", "6,992", "6,757", "−235", "Snooze drain"],
          ["48h+ count", "554", "509", "−45", "Barely moved"],
          ["48h+ share", "65.6%", "69.3%", "+3.7 pp", "Red, share up"],
          ["Net throughput", "+118", "+110", "", "Still positive"],
        ]}
        rowTone={[
          "success",
          "danger",
          "info",
          "neutral",
          "info",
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
                  data: [22, 119, 86, 509],
                  tone: "danger",
                },
              ]}
              height={220}
            />
          </CardBody>
        </Card>
        <Stack gap={12}>
          <Callout tone="danger" title="48h+ is 69.3% of the queue">
            509 of 734 open billing TODO are older than 48h (red &gt;60%).
            Count fell only 45 while the total pool fell 110, so the share
            got worse. Unassigned 24h+ is 296 of 341 (86.8% density).
            Unassigned 7d+ is 111.
          </Callout>
          <Grid columns={2} gap={12}>
            <Stat value="296" label="Unassigned ≥24h" tone="danger" />
            <Stat value="156" label="Unassigned new-reply" tone="warning" />
            <Stat value="111" label="Unassigned ≥7d" tone="danger" />
            <Stat value="5" label="P0 billing TODO" />
          </Grid>
        </Stack>
      </Grid>

      <H2>Composition · newest unassigned (n=25, not scaled)</H2>
      <Text tone="secondary">
        Same method as yesterday APAC start. Do not treat these as queue-wide
        shares. Refund is back in the claim lane after receding yesterday.
      </Text>
      <Table
        headers={["Theme", "Count / 25", "Share", "Vs yesterday APAC sample"]}
        columnAlign={["left", "right", "right", "left"]}
        rows={[
          ["refund", "12", "48%", "Was 8/25 — rising, concentration red"],
          ["account_access / block", "6", "24%", "Was 7/25 — still large"],
          ["payment_state_bug (mostly SuperGrok linking)", "5", "20%", "Was 7/25 — still in the claim lane"],
          ["other", "2", "8%", "DSAR + unclassified"],
        ]}
        rowTone={["danger", "warning", "warning", "neutral"]}
      />

      <H2>Top 5 — where to start now</H2>
      <Table
        headers={["#", "Ticket", "Theme", "Why this one"]}
        columnAlign={["right", "left", "left", "left"]}
        rows={[
          [
            "1",
            <T ticket="T-F14314" id="th_01M0XK05ME7JWJWJJNVJF05TXW" />,
            "payment_state_bug",
            "Yesterday huddle still unassigned. SuperGrok Plus linked, Grok Bot usage not resetting. Customer asked for a human more than once.",
          ],
          [
            "2",
            <T ticket="T-F20482" id="th_01M12QTMV4D8Z0P2YKKWMVHMV8" />,
            "refund",
            "Customer rejected the prior outcome. Sam Ignored, not TSE. Fresh unassigned.",
          ],
          [
            "3",
            <T ticket="T-F19765" id="th_01M1261BBKJGA0GA9TNDD2KQWQ" />,
            "refund",
            "Urgent fraud / stolen-card payment abuse. Confirm Atlas owns it before writing the customer.",
          ],
          [
            "4",
            <T ticket="T-F19680" id="th_01M1244Z0ZMS9SE371N2VBMTFD" />,
            "refund",
            "Unexpected disputed charges. Sam Ignored + handed off.",
          ],
          [
            "5",
            <T ticket="T-F19283" id="th_01M11VG6ED8ZXKFNCKEEPSD03W" />,
            "refund",
            "Unauthorized charge / account verification. Sam Ignored + handed off.",
          ],
        ]}
        rowTone={["danger", "warning", "danger", "warning", "warning"]}
      />

      <H2>APAC agent load (billing TODO, humans only)</H2>
      <Table
        headers={["Agent", "Open"]}
        columnAlign={["left", "right"]}
        rows={[
          ["Sheryll Letargo", "10"],
          ["John Gerbabuena", "9"],
          ["Chelo Almazan", "5"],
          ["Kemp Anecito", "5"],
          ["Vina Luad", "5"],
          ["Faye Buenviaje", "4"],
        ]}
      />
      <Text tone="secondary">
        Six named APAC agents hold 38 of 228 human-assigned billing TODO.
        The rest is other regions still holding work. Norie Esquebel email
        did not resolve in Plain this run.
      </Text>

      <H2>Sam no-reply (sample n=25 newest unassigned)</H2>
      <Grid columns={4} gap={12}>
        <Stat value="22" label="Ignored in sample" tone="danger" />
        <Stat value="88%" label="Ignored rate" tone="danger" />
        <Stat value="15" label="Handed off" />
        <Stat value="2" label="Replied" />
      </Grid>
      <Callout tone="danger" title="Ignored rate jumped 56% → 88%">
        Topic is not the Sam gap. Buckets describe what customers asked, not
        why Sam did not reply. Open one rep from each of the top three and
        read Sam's internal notes. Red threshold is &gt;40% of Sam-touched.
      </Callout>
      <Table
        headers={["Customer-question topic", "Ignored n", "Rep ticket"]}
        rows={[
          [
            "Refund / ATO / unauthorized charge",
            "11",
            <T ticket="T-F20482" id="th_01M12QTMV4D8Z0P2YKKWMVHMV8" />,
          ],
          [
            "Account access / block / 2FA / OAuth",
            "6",
            <T ticket="T-F20564" id="th_01M12TNB0NQTJK2G87Y2XYVGYT" />,
          ],
          [
            "SuperGrok linking / paid-not-active",
            "3",
            <T ticket="T-F19568" id="th_01M121F53ZG2A5V5TR285490FW" />,
          ],
        ]}
      />

      <H2>Rising themes</H2>
      <Stack gap={12}>
        <Callout tone="danger" title="Refund is back in the fresh lane">
          Refund was 8/25 yesterday and 12/25 today (48%, concentration red
          ≥30%). Staff a refund batch lane in the first hour. Skip CN-only
          (T-F18732). Tool: Stripe batch / refund macros, not Sam config.
        </Callout>
        <Callout tone="danger" title="Yesterday huddle ticket still unassigned">
          T-F14314 was on yesterday's APAC start-now list and is still
          unassigned. T-F1197 (yesterday's P0) is now snoozed with Deacon
          Linkhorn — do not reclaim. T-F17247 closed overnight.
        </Callout>
        <Callout tone="warning" title="SuperGrok linking still in the claim lane">
          5 of 25 newest unassigned are SuperGrok / Grok Bot entitlement.
          Several already carry Technical Ticket + Reassigned to Grok Bot
          Technical (T-F20383, T-F19568, T-F19552). Do not pull those back
          to billing. Claim T-F14314; leave TSE-labeled linking threads.
        </Callout>
      </Stack>

      <H2>P0 billing TODO (all 5)</H2>
      <Table
        headers={["Ticket", "Assignee", "APAC action"]}
        rows={[
          [
            <T ticket="T-F19209" id="th_01M11SX26H6KGV9XKH9K7YAT8V" />,
            "Alesia McGhee",
            "Tifin cloud-agent credits. TSE. Leave it.",
          ],
          [
            <T ticket="T-F17001" id="th_01M101T0FYW33VE20YKFMV96ZG" />,
            "Meaghan Riley",
            "TSE cloud-agent. Leave it.",
          ],
          [
            <T ticket="T-F14123" id="th_01M0XBHM5VATYM5C859NK6G4RS" />,
            "Morgan Gautho",
            "GM spend-limit / identity. TSE Premium. Leave it.",
          ],
          [
            <T ticket="T-F3215" id="th_01M0JKH4XTR09SGVNZSP1F7TVZ" />,
            "Omer Boysal",
            "TSE cloud environments. Leave it.",
          ],
          [
            <T ticket="T-E69819" id="th_01KZE4VFSXVQNS9ZGDJNENWZ1K" />,
            "Sam",
            "Waiting on customer verification. Skip.",
          ],
        ]}
        rowTone={["neutral", "neutral", "neutral", "neutral", "neutral"]}
      />
      <Text tone="secondary">
        Zero unassigned P0s. The only unassigned P1 is T-F10415 (SuperGrok
        link), already reassigned to Grok Bot Technical — leave it.
      </Text>

      <H2>Action for this shift</H2>
      <Stack gap={8}>
        <Text>
          1. Claim T-F14314 before anything else. It was on yesterday's
          huddle list and is still unassigned.
        </Text>
        <Text>
          2. Refund batch lane — T-F20482, T-F19765, T-F19680, T-F19283.
          Skip CN-only. Confirm Atlas owns the T&S-labeled fraud row
          (T-F19765) before writing the customer.
        </Text>
        <Text>
          3. SuperGrok linking — take T-F14314 only. If a thread already has
          Reassigned to Grok Bot Technical, do not pull it back.
        </Text>
        <Text>
          4. Chip unassigned 24h+ (296). Pool is 341 and red; it grew +8
          overnight. Target net ≥ 0 on the open pool and −30 in the
          unassigned ≥24h band.
        </Text>
        <Text>
          5. 48h+ share is 69.3% red. Do not let fresh arrivals (22 in
          &lt;4h) skip the old unassigned. Pair each new claim with one
          ≥24h unassigned.
        </Text>
        <Text>
          6. Protect net ≥ 0. Overnight inflow was 1,305 (16:00–08:00 PHT),
          up 165 vs yesterday. The open pool can keep shrinking if
          unassigned actually moves.
        </Text>
      </Stack>

      <H2>Data notes</H2>
      <Text tone="secondary">
        Plain getThreads totalCounts at 2026-08-28T00:10:00Z. Billing Ticket
        label lt_01KAF3QHV1740G0BHS63B1Q9SB. assigned_human derived as
        open_todo − unassigned − assigned_sam (228). Age bands sum to 736
        vs 734 open (live drift + boundary). Themes from newest 25
        unassigned only — truncated. implied_done = 844 + 1,860 − 734.
        Snapshot: shift-snapshots/APAC/2026-08-28T00-10-00Z-start.json.
        Prior: 2026-08-27T00:32:00Z-apac-start. Slack not sent.
      </Text>
    </Stack>
  );
}
