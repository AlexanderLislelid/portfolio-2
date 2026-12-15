import { availability } from "@/data/availability";

export default function AvailabilityStatus() {
  return (
    <div className="flex flex-col gap-2 font-mono  bg-surface p-4">
      <p>
        <span className="text-primary">status:</span> {availability.status}
      </p>
      <p>
        <span className="text-primary">role:</span> {availability.role}
      </p>
      <p>
        <span className="text-primary">mode:</span> [
        {availability.mode.join(", ")}]
      </p>
      <p>
        <span className="text-primary">location:</span> [
        {availability.location.join(", ")}]
      </p>
      <p>
        <span className="text-primary">available:</span>{" "}
        {availability.available}
      </p>
    </div>
  );
}
