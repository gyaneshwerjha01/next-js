// Option 2: The "Mix-and-Match" Precision Approach (Per-Fetch Config)
// This is where it gets exciting! You can fine-tune caching for different
// data fetches on the same page, blending static and dynamic elements seamlessly.

async function getDynamicData() {
  const res = await fetch(
    "https://timeapi.io/api/Time/current/zone?timeZone=UTC",
    {
      next: { revalidate: 10 },
    },
  );
  return res.json();
}

async function getStaticData() {
  const res = await fetch(
    "https://timeapi.io/api/Time/current/zone?timeZone=UTC",
    {
      cache: "force-cache",
    },
  );
  return res.json();
}

export default async function FetchConfigPage() {
  const dynamicData = await getDynamicData();
  const staticData = await getStaticData();

  return (
    <main className="grid gap-2 p-4">
      <h1>Option B: Per-fetch Config</h1>

      <section>
        <h3>Dynamic (10s Revalidate):</h3>
        <p>{dynamicData.dateTime}</p>
      </section>

      <hr />

      <section>
        <h3>Static (Cached Forever):</h3>
        <p>{staticData.dateTime}</p>
      </section>

      <p>
        Notice how the first time updates every 10s, but the second stays
        frozen!
      </p>
    </main>
  );
}
