import StatusBadge from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="flex gap-2 flex-wrap">
      <StatusBadge status="available" />
      <StatusBadge status="busy" />
      <StatusBadge status="maintenance" />
      <StatusBadge status="critical" />
      <StatusBadge status="moderate" />
      <StatusBadge status="minor" />
      <StatusBadge status="waiting" />
      <StatusBadge status="inprogress" />
      <StatusBadge status="completed" />
    </div>
  );
}
