import { Project } from "../components/project.js";
import { useToolInfo } from "../helpers.js";

export default function Flooring() {
  const { output } = useToolInfo<"plan-flooring">();
  return <Project plan={output} />;
}
