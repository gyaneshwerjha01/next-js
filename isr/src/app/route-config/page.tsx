// Option 1: The "One-Size-Fits-All" Blanket Approach (via Route Segment Config)
// This one's straightforward: Set a single revalidation rule for the whole page.
// Great for simplicity, but it might feel a bit too "all or nothing" if you have mixed data needs.

import { WorldTime } from "@/types/worldtime";

export const revalidate: number = 60;

export default async function RouteConfigPage() {
  const res = await fetch(
    "https://timeapi.io/api/Time/current/zone?timeZone=UTC",
  );
  const data: WorldTime = await res.json();

  return (
    <main className="p-2">
      <h1>Option A: Route Segment Config</h1>
      <div className="bg-amber-400 p-2">
        <strong>Current UTC Time:</strong> {data.dateTime}
      </div>
      <p>This entire page is cached for 60 seconds.</p>
    </main>
  );
}
