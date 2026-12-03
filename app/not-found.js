import { EmptyState } from "@/components/States";

export default function NotFound() {
  return (
    <div className="page">
      <EmptyState
        titleKey="state.notFoundTitle"
        textKey="state.notFoundText"
        actionHref="/"
        actionKey="state.goHome"
      />
    </div>
  );
}
