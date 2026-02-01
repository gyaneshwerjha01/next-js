"use client";

import { useEffect, useState, useRef } from "react";

type PollData = {
  value?: number;
  message?: string;
  timestamp: string;
};

export default function PollingDemo() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-10 flex flex-col gap-10 items-center justify-center font-sans">
      <h1 className="text-3xl font-bold mb-4">Next.js Polling Patterns</h1>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl">
        <ShortPollingCard />
        <LongPollingCard />
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// 1. Short Polling Component
// Uses setInterval to fetch every 3 seconds
// ----------------------------------------------------------------------
function ShortPollingCard() {
  const [data, setData] = useState<PollData | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/short-polling");
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Short polling error:", err);
      }
    };

    // Initial fetch
    fetchData();

    // Set interval for every 3 seconds
    const intervalId = setInterval(fetchData, 3000);

    // Cleanup on unmount
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex-1 bg-gray-900 border border-gray-700 p-6 rounded-xl shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-blue-400">Short Polling</h2>
        <span className="text-xs bg-blue-900 text-blue-200 px-2 py-1 rounded">
          Every 3s
        </span>
      </div>

      <div className="space-y-4">
        <p className="text-gray-400 text-sm">
          Fetches data strictly on a timer, even if data hasn't changed.
        </p>
        <div className="bg-black p-4 rounded-lg border border-gray-800">
          <p className="text-gray-500 text-xs uppercase tracking-wider">
            Current Stock Price
          </p>
          <p className="text-3xl font-mono text-green-400 mt-1">
            {data ? `$${data.value}` : "Loading..."}
          </p>
          <p className="text-xs text-gray-600 mt-2 text-right">
            Updated: {data?.timestamp}
          </p>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// 2. Long Polling Component
// Initiates a new fetch immediately after the previous one finishes
// ----------------------------------------------------------------------
function LongPollingCard() {
  const [data, setData] = useState<PollData | null>(null);
  const [status, setStatus] = useState<"Waiting" | "Received">("Waiting");
  const isMounted = useRef(true);

  useEffect(() => {
    isMounted.current = true;

    const longPoll = async () => {
      if (!isMounted.current) return;

      setStatus("Waiting");

      try {
        const res = await fetch("/api/long-polling");

        if (!res.ok) {
          // If error, wait a bit before retrying to avoid spamming
          await new Promise((resolve) => setTimeout(resolve, 5000));
          if (isMounted.current) longPoll();
          return;
        }

        const json = await res.json();

        if (isMounted.current) {
          setData(json);
          setStatus("Received");
          // IMMEDIATELY call longPoll again
          longPoll();
        }
      } catch (err) {
        console.error("Long polling error:", err);
        // Retry logic on fetch failure
        setTimeout(() => {
          if (isMounted.current) longPoll();
        }, 5000);
      }
    };

    longPoll();

    return () => {
      isMounted.current = false;
    };
  }, []);

  return (
    <div className="flex-1 bg-gray-900 border border-gray-700 p-6 rounded-xl shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-purple-400">Long Polling</h2>
        <span
          className={`text-xs px-2 py-1 rounded transition-colors duration-300 ${status === "Waiting" ? "bg-yellow-900 text-yellow-200" : "bg-green-900 text-green-200"}`}
        >
          {status === "Waiting" ? "Server Holding..." : "Update Received"}
        </span>
      </div>

      <div className="space-y-4">
        <p className="text-gray-400 text-sm">
          Connection stays open. As soon as server responds, we ask again.
        </p>
        <div className="bg-black p-4 rounded-lg border border-gray-800">
          <p className="text-gray-500 text-xs uppercase tracking-wider">
            Latest Notification
          </p>
          <p className="text-xl font-medium text-white mt-1">
            {data ? data.message : "Waiting for event..."}
          </p>
          <p className="text-xs text-gray-600 mt-2 text-right">
            Updated: {data?.timestamp}
          </p>
        </div>
      </div>
    </div>
  );
}
