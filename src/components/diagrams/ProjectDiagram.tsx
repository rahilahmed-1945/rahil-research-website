import type { DiagramKey } from "@/content/projects";
import { Box, Diagram, Edge } from "./primitives";

function IncidentMindDiagram({ caption }: { caption: string }) {
  const m = "im-arrow";
  return (
    <Diagram
      id="im"
      width={900}
      height={395}
      caption={caption}
      title="IncidentMind architecture"
      desc="An active incident and its alternative recovery actions feed two components: incident-memory retrieval using all-MiniLM-L6-v2 embeddings in ChromaDB, and forward BFS over the dependency graph. Both feed a statistical estimator, which outputs per-action duration, blast radius and affected services with intervals, presented to an operator who decides."
    >
      <Box x={20} y={145} w={160} h={110} label="INPUT" title="Active incident" lines={["current fault", "alternative", "recovery actions"]} />
      <Box x={230} y={30} w={235} h={110} label="PRECEDENT" title="Incident-memory retrieval" lines={["all-MiniLM-L6-v2 embeddings", "ChromaDB incident store"]} />
      <Box x={230} y={260} w={235} h={110} label="PROPAGATION" title="Dependency-graph reasoning" lines={["forward BFS from the fault", "reachable services"]} />
      <Box x={515} y={120} w={175} h={160} label="ESTIMATION" variant="accent" title="Statistical estimator" lines={["robust estimation", "novelty-aware fallback", "moderated dispersion"]} />
      <Box x={740} y={120} w={140} h={160} label="PER ACTION" title="Estimates" lines={["duration", "blast radius", "affected services", "with intervals"]} />
      <Box x={700} y={318} w={180} h={62} title="Operator decides" lines={["operator-in-the-loop"]} />
      <Edge marker={m} points={[[180, 180], [205, 180], [205, 85], [228, 85]]} />
      <Edge marker={m} points={[[180, 220], [205, 220], [205, 315], [228, 315]]} />
      <Edge marker={m} points={[[465, 85], [490, 85], [490, 170], [513, 170]]} />
      <Edge marker={m} points={[[465, 315], [490, 315], [490, 230], [513, 230]]} />
      <Edge marker={m} points={[[690, 200], [738, 200]]} />
      <Edge marker={m} points={[[810, 280], [810, 316]]} />
    </Diagram>
  );
}

function ArgusDiagram({ caption }: { caption: string }) {
  const m = "ar-arrow";
  return (
    <Diagram
      id="ar"
      width={900}
      height={430}
      caption={caption}
      title="ARGUS architecture"
      desc="Untrusted proposers (LLM agents, graph heuristics such as PageRank, runbooks) explore a readable digital twin, a FalkorDB property graph, through MCP tools. Candidate actions are generated from call paths around the fault. A server-side bounded audit runs each candidate as a 16-rollout ensemble on a forked twin and checks recovery, error-budget and no-harm conditions, committing the cheapest qualifying action or NO_SAFE_ACTION. A hidden world graph is not queryable by proposers."
    >
      <Box x={20} y={30} w={210} h={150} label="UNTRUSTED" title="Proposers" lines={["LLM agents", "graph heuristics (PageRank)", "runbooks"]} />
      <Box x={275} y={70} w={120} h={70} label="INTERFACE" title="MCP tools" />
      <Box x={440} y={30} w={230} h={150} label="KNOWLEDGE GRAPH" title="Readable digital twin" lines={["FalkorDB property graph", "services and call edges", "retry · timeout · breaker"]} />
      <Box x={715} y={30} w={165} h={150} label="ACTION SPACE" title="Candidate actions" lines={["from call paths", "around the fault"]} />
      <Box
        x={275}
        y={260}
        w={395}
        h={150}
        label="SERVER-SIDE"
        variant="accent"
        title="Bounded audit"
        lines={[
          "each candidate: 16-rollout ensemble on a forked twin",
          "conditions: recovery · error budget · no harm",
          "commits the cheapest qualifying action",
        ]}
      />
      <Box x={715} y={280} w={165} h={110} label="OUTPUT" title="Decision" lines={["cheapest safe action", "or NO_SAFE_ACTION"]} />
      <Box x={20} y={300} w={210} h={110} variant="dashed" label="HIDDEN" title="World graph" lines={["not queryable", "by proposers"]} />
      <Edge marker={m} points={[[230, 105], [273, 105]]} />
      <Edge marker={m} points={[[395, 105], [438, 105]]} />
      <Edge marker={m} points={[[670, 105], [713, 105]]} />
      <Edge marker={m} points={[[125, 180], [125, 225], [330, 225], [330, 258]]} label="proposals" labelAt={[136, 217]} />
      <Edge marker={m} points={[[520, 180], [520, 258]]} label="fork" labelAt={[528, 222]} />
      <Edge marker={m} points={[[797, 180], [797, 225], [620, 225], [620, 258]]} />
      <Edge marker={m} points={[[670, 335], [713, 335]]} />
    </Diagram>
  );
}

function RetryDiagram({ caption }: { caption: string }) {
  const m = "rt-arrow";
  return (
    <Diagram
      id="rt"
      width={900}
      height={415}
      caption={caption}
      title="Retry-induced overload feedback loop"
      desc="A retry-rate controller (a counterfactual learner, compared against EXP3 and UCB1) sets the retry rate of clients with per-attempt deadlines and capped retries. Attempts enter a FIFO queue that serves work whose deadline has already expired. Missed deadlines trigger retries, which return to the clients, scaled by the attempt multiplier. Cancelling expired work is an intervention on the queue."
    >
      <Box x={250} y={20} w={400} h={80} label="RETRY CONTROL" variant="accent" title="Retry-rate controller" lines={["counterfactual learner vs. EXP3 / UCB1 baselines"]} />
      <Box x={20} y={150} w={200} h={110} label="CLIENTS" title="Retrying clients" lines={["per-attempt deadlines", "capped retries"]} />
      <Box x={330} y={150} w={240} h={110} label="SERVER" title="FIFO queue" lines={["serves work whose deadline", "has already expired"]} />
      <Box x={680} y={150} w={200} h={110} label="OUTCOME" title="Completion or timeout" lines={["missed deadlines", "trigger retries"]} />
      <Box x={330} y={320} w={240} h={75} variant="dashed" label="INTERVENTION" title="Cancel expired work" />
      <Edge marker={m} points={[[250, 60], [120, 60], [120, 148]]} label="sets retry rate" labelAt={[132, 52]} />
      <Edge marker={m} points={[[220, 205], [328, 205]]} label="attempts" labelAt={[242, 197]} />
      <Edge marker={m} points={[[570, 205], [678, 205]]} />
      <Edge marker={m} points={[[780, 260], [780, 292], [120, 292], [120, 262]]} label="retries × attempt multiplier" labelAt={[560, 284]} />
      <Edge marker={m} dashed points={[[450, 320], [450, 262]]} />
    </Diagram>
  );
}

function ParallelEarthDiagram({ caption }: { caption: string }) {
  const m = "pe-arrow";
  return (
    <Diagram
      id="pe"
      width={900}
      height={430}
      caption={caption}
      title="ParallelEarthDAO decision workflow"
      desc="A proposal is encoded by an LLM into structured impact, cost and risk scores. Six stakeholder agents with distinct perspectives, preferences and sensitivities evaluate and deliberate; their final positions feed a DAO-inspired stake-weighted quorum and super-majority vote. A digital-twin simulation scores outcomes against a no-action baseline with weight-sensitivity analysis. The output is a recommendation whose explanation trace is tied to computed quantities; the LLM only verbalises it."
    >
      <Box x={20} y={40} w={150} h={90} label="INPUT" title="Proposal" />
      <Box x={215} y={40} w={230} h={90} label="LLM" title="Structured encoding" lines={["impact · cost · risk scores"]} />
      <Box x={490} y={40} w={390} h={90} label="SIX STAKEHOLDER AGENTS" title="Evaluation and deliberation" lines={["distinct perspectives, preferences and sensitivities"]} />
      <Box x={215} y={190} w={230} h={100} label="SIMULATION" title="Digital twin" lines={["outcomes vs. no-action baseline", "weight-sensitivity analysis"]} />
      <Box x={490} y={190} w={390} h={100} label="DECISION" title="DAO-inspired vote" lines={["stake-weighted · quorum · super-majority"]} />
      <Box
        x={215}
        y={330}
        w={665}
        h={80}
        label="OUTPUT"
        variant="accent"
        title="Recommendation with explanation trace"
        lines={["tied to computed quantities; the LLM only verbalises"]}
      />
      <Edge marker={m} points={[[170, 85], [213, 85]]} />
      <Edge marker={m} points={[[445, 85], [488, 85]]} />
      <Edge marker={m} points={[[685, 130], [685, 188]]} label="final positions" labelAt={[695, 164]} />
      <Edge marker={m} points={[[95, 130], [95, 240], [213, 240]]} />
      <Edge marker={m} points={[[330, 290], [330, 328]]} />
      <Edge marker={m} points={[[685, 290], [685, 328]]} />
    </Diagram>
  );
}

export function ProjectDiagram({ kind, caption }: { kind: DiagramKey; caption: string }) {
  switch (kind) {
    case "incidentmind":
      return <IncidentMindDiagram caption={caption} />;
    case "argus":
      return <ArgusDiagram caption={caption} />;
    case "retry":
      return <RetryDiagram caption={caption} />;
    case "parallelearth":
      return <ParallelEarthDiagram caption={caption} />;
  }
}
