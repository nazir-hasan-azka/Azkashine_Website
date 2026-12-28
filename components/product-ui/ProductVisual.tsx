import {
  AgentSiddhiVisual,
  AuditSiddhiVisual,
  IntentSiddhiVisual,
  ProSiddhiVisual,
  TahlilSiddhiVisual,
  VigilSiddhiVisual,
} from "./visuals";

/** Maps a product slug to its coded interface. */
const VISUALS: Record<string, () => React.JSX.Element> = {
  auditsiddhi: AuditSiddhiVisual,
  agentsiddhi: AgentSiddhiVisual,
  intentsiddhi: IntentSiddhiVisual,
  prosiddhi: ProSiddhiVisual,
  tahlilsiddhi: TahlilSiddhiVisual,
  vigilsiddhi: VigilSiddhiVisual,
};

export function hasVisual(slug: string): boolean {
  return slug in VISUALS;
}

export function ProductVisual({ slug }: { slug: string }) {
  const Visual = VISUALS[slug];
  if (!Visual) return null;
  return <Visual />;
}
