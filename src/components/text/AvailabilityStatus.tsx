import { availability } from "@/data/availability";

export default function AvailabilityStatus() {
  return (
    <div className="flex flex-col gap-2 font-mono text-sm text-text bg-surface p-4 border border-border">
      <p>
        <span className="inline-block w-24 text-primary">status:</span> {availability.status}
      </p>
      <p>
        <span className="inline-block w-24 text-primary">role:</span> {availability.role}
      </p>
      <p>
        <span className="inline-block w-24 text-primary">mode:</span> [
        {availability.mode.join(", ")}]
      </p>
      <p>
        <span className="inline-block w-24 text-primary">location:</span> [
        {availability.location.join(", ")}]
      </p>
      <p>
        <span className="inline-block w-24 text-primary">available:</span>{" "}
        <span className="text-secondary">{availability.available}</span>
      </p>
    </div>
  );
}
