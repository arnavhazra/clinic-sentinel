import { readFileSync } from "node:fs";
import { json } from "@/lib/http";
import { ALLOWLIST } from "@/lib/firewall";
import { HANDOFF_PRESETS } from "@/lib/handoff-presets";

export function GET() {
  try {
    const workflow = JSON.parse(readFileSync("public/sentinel-n8n-guardrails.json", "utf8")) as { nodes?: unknown[] };
    const ready = ALLOWLIST.length === 4 && HANDOFF_PRESETS.length >= 3 && Array.isArray(workflow.nodes);
    return json({
      status: ready ? "ready" : "not_ready",
      checks: {
        allowlisted_hosts: ALLOWLIST.length,
        handoff_presets: HANDOFF_PRESETS.length,
        workflow_nodes: Array.isArray(workflow.nodes) ? workflow.nodes.length : 0,
      },
    }, ready ? 200 : 503);
  } catch {
    return json({ status: "not_ready", error: "workflow_artifact_unavailable" }, 503);
  }
}
