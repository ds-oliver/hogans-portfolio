import HomePage from "@/components/home/HomePage";
import { getDiagrams, getShapesLegend } from "@/lib/diagrams";

export default function Home() {
  return <HomePage diagrams={getDiagrams()} legend={getShapesLegend()} />;
}
