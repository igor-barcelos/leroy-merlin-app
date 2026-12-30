import { Project } from "../components/project.js";
import { useToolInfo } from "../helpers.js";

export default function Painting() {
  const { output } = useToolInfo<"plan-painting">();
  return <Project plan={output} />;
}
