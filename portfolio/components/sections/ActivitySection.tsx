"use client";

import ActivityTerrain from "@/components/ui/activity-terrain";
import { fetchGitHubContributionsClient, type ContributionData } from "@/lib/github-contributions";
import { useEffect, useState } from "react";

export default function ActivitySection() {
  const [data, setData] = useState<ContributionData | null>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let mounted = true;
    fetchGitHubContributionsClient().then(result => {
      if (mounted) setData(result);
    });
    return () => { mounted = false; };
  }, [attempt]);

  return (
    <section id="activity" className="chapter">
      <div className="wrap split">
        <div>
          <h2>GitHub activity</h2>
          <a className="label" href="https://github.com/AlenSony">Visit my GitHub ↗</a>
        </div>
        {data ? (
          <ActivityTerrain title="Contributions" data={data.data} endDate={data.endDate} className="terrain" />
        ) : (
          <div className="activity-status" role="status">
            {data === undefined ? "Loading contributions…" : (
              <>
                <p>Contribution data is unavailable.</p>
                <button className="label" onClick={() => { setData(undefined); setAttempt(n => n + 1); }}>Try again ↻</button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
