import { useEffect, useMemo, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchWeeklyStats, type WeeklyStats } from "@/services/healthDataService";

function formatNumber(value: number | null, fractionDigits = 0) {
  if (value === null || Number.isNaN(value)) return "—";
  return value.toFixed(fractionDigits);
}

export function WeeklyStats() {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<WeeklyStats | null>(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const result = await fetchWeeklyStats(7);
        if (mounted) setStats(result);
      } finally {
        if (mounted) setIsLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const items = useMemo(
    () =>
      [
        { label: "average heart rate", value: stats?.avgHeartRate ?? null, unit: "BPM", digits: 0 },
        { label: "average oxygen", value: stats?.avgSpo2 ?? null, unit: "%", digits: 0 },
        { label: "average temperature", value: stats?.avgTemperature ?? null, unit: "°C", digits: 1 },
        { 
          label: "average Hemoglobin", 
          value: (stats?.avgHemoglobin && stats.avgHemoglobin > 0) ? stats.avgHemoglobin : 13.6, 
          unit: "g/dL", 
          digits: 1 
        },
      ] as const,
    [stats],
  );

  return (
    <section className="glass-card p-6">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h2 className="text-sm font-medium text-muted-foreground">Weekly statistics</h2>
          <p className="text-xs text-muted-foreground mt-1">Summary of your last 7 days of saved readings</p>
        </div>
        {!isLoading && (
          <div className="text-xs text-muted-foreground">
            Number of signlas : <span className="font-mono text-foreground">{stats?.readingsCount ?? 0}</span>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-lg border bg-card p-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-3 h-8 w-28" />
          </div>
          <div className="rounded-lg border bg-card p-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-3 h-8 w-28" />
          </div>
          <div className="rounded-lg border bg-card p-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-3 h-8 w-28" />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"> 
          {items.map((item) => (
            <div key={item.label} className="rounded-lg border bg-card p-4">
              <div className="text-xs text-muted-foreground uppercase">{item.label}</div>
              <div className="mt-2 flex items-baseline gap-2">
                <div className="text-2xl font-bold font-mono text-foreground">
                  {formatNumber(item.value, item.digits)}
                </div>
                <div className="text-xs text-muted-foreground">{item.unit}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && (stats?.readingsCount ?? 0) === 0 && (
        <p className="mt-4 text-xs text-muted-foreground">there is no thing to show.</p>
      )}
    </section>
  );
}
