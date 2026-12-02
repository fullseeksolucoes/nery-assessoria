import { BarChart3, Lightbulb, Rocket, TrendingUp } from "lucide-react";
import MethodTimeline from "./method-timeline";
import { methodSteps } from "@/content/method";

const icons = [BarChart3, Lightbulb, Rocket, TrendingUp];

const steps = methodSteps.map((step, i) => {
  const Icon = icons[i];
  return { ...step, icon: <Icon className="h-5 w-5" aria-hidden="true" /> };
});

export default function MethodSection() {
  return (
    <section className="py-20 px-4 md:px-10 bg-muted" id="method">
      <div className="max-w-4xl mx-auto flex flex-col gap-12">
        <div className="text-center">
          <h2 className="font-manrope text-3xl md:text-4xl font-extrabold text-primary mb-4">
            O Método Nery
          </h2>
          <p className="text-ink-soft text-lg">
            Nossa forma prática e estratégica de gerar crescimento consistente.
          </p>
        </div>
        <MethodTimeline steps={steps} />
      </div>
    </section>
  );
}
