"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { Maximize2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts"
import { mockPatentData } from "@/lib/mock-data"

// --- Type Definitions ---
interface PatentData {
  date: string;
  filings: number;
  citations: number;
}

interface PatentChartProps {
  timeRange: string;
}

// --- Helper Functions (Moved outside component for stability) ---

const mergePatentData = (mock: PatentData[], db: PatentData[]): PatentData[] => {
  const mergedMap = new Map<string, PatentData>();
  (Array.isArray(mock) ? mock : []).forEach(item => {
    if (item?.date) mergedMap.set(item.date, item);
  });
  (Array.isArray(db) ? db : []).forEach(item => {
    if (item?.date) mergedMap.set(item.date, item);
  });
  return Array.from(mergedMap.values())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

const filterByTimeRange = (inputData: PatentData[], range: string): PatentData[] => {
  const days = range === "7d" ? 7 : range === "30d" ? 30 : 365;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);

  return (Array.isArray(inputData) ? inputData : []).filter(item => {
    try {
      const itemDate = new Date(item.date);
      return !isNaN(itemDate.getTime()) && itemDate >= cutoffDate;
    } catch {
      return false;
    }
  });
};

// --- Main Component ---
export default function PatentChart({ timeRange }: PatentChartProps) {
  const [data, setData] = useState<PatentData[]>(
    Array.isArray(mockPatentData) ? (mockPatentData as PatentData[]) : []
  );
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState<'mock' | 'database' | 'hybrid'>('mock');

  // 🐛 FIX 1: Initialize updatedAt to the server's expected placeholder ("—") 
  // to prevent hydration mismatch.
  const [updatedAt, setUpdatedAt] = useState<string>("—"); 
  
  // Memoized safe data access
  const safeData = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const fetchPatentData = useCallback(async () => {
    setLoading(true);

    try {
      const response = await fetch(`/api/dashboard/analytics/patents?timeRange=${timeRange}`);

      if (response.ok) {
        const result = await response.json();
        const dbData: PatentData[] = Array.isArray(result?.data) ? result.data : [];

        if (dbData.length > 0) {
          const merged = mergePatentData(mockPatentData as PatentData[], dbData);
          setData(filterByTimeRange(merged, timeRange));
          setSource('hybrid');
        } else {
          setData(filterByTimeRange(mockPatentData as PatentData[], timeRange));
          setSource('mock');
        }
      } else {
        console.warn('Patents API failed, using mock data');
        setData(filterByTimeRange(mockPatentData as PatentData[], timeRange));
        setSource('mock');
      }
    } catch (error) {
      console.error('Error fetching patent data:', error);
      setData(filterByTimeRange(mockPatentData as PatentData[], timeRange));
      setSource('mock');
    } finally {
      setLoading(false);
    }
  }, [timeRange]);

  // Effect to run the fetch when timeRange changes
  useEffect(() => {
    fetchPatentData();
  }, [fetchPatentData]);

  // 🐛 FIX 2 & 3: Initial time set after hydration, and then updated on data/timerange change.
  // We combine the two original effects into one for `updatedAt`.
  useEffect(() => {
    // Only set time if we are in the browser
    if (typeof window !== "undefined") {
      setUpdatedAt(new Date().toLocaleTimeString());
    }
  }, [data, timeRange]);

  // Optional: refresh updatedAt every minute to keep the label fresh
  useEffect(() => {
    const id = setInterval(() => {
      // Ensure we only run this in the browser
      if (typeof window !== "undefined") {
          setUpdatedAt(new Date().toLocaleTimeString());
      }
    }, 60_000);
    return () => clearInterval(id);
  }, []); // Runs once on mount

  // Calculate totals for summary (defensive, uses useMemo for efficiency)
  const { totalFilings, totalCitations } = useMemo(() => {
    const filings = safeData.reduce((sum, item) => sum + (Number(item?.filings) || 0), 0);
    const citations = safeData.reduce((sum, item) => sum + (Number(item?.citations) || 0), 0);
    return { totalFilings: filings, totalCitations: citations };
  }, [safeData]);


  return (
    <Card className="col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <CardTitle>Patent Filings & Citations</CardTitle>
              <Button variant="ghost" size="sm" aria-label="maximize chart">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
            <CardDescription>
              Weekly trends over the last {timeRange === "7d" ? "week" : timeRange === "30d" ? "month" : "year"}
            </CardDescription>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="flex gap-4 mt-2">
          <div className="text-xs">
            <span className="text-muted-foreground">Total Filings:</span>{' '}
            <span className="font-semibold text-blue-500">{totalFilings.toLocaleString()}</span>
          </div>
          <div className="text-xs">
            <span className="text-muted-foreground">Total Citations:</span>{' '}
            <span className="font-semibold text-green-500">{totalCitations.toLocaleString()}</span>
          </div>
          <div className="text-xs ml-auto">
            <span className="text-muted-foreground">Source:</span>{' '}
            <span className="font-medium">{source}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={safeData}>
            <defs>
              <linearGradient id="colorFilings" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorCitations" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="date"
              className="text-xs"
              tickFormatter={(value) => {
                try {
                  const date = new Date(value);
                  return `${date.getMonth() + 1}/${date.getDate()}`;
                } catch {
                  return String(value);
                }
              }}
              stroke="hsl(var(--foreground))"
              tick={{ fill: 'hsl(var(--foreground))' }}
            />
            <YAxis
              className="text-xs"
              stroke="hsl(var(--foreground))"
              tick={{ fill: 'hsl(var(--foreground))' }}
              width={50}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--popover))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                color: 'hsl(var(--popover-foreground))'
              }}
              labelFormatter={(value) => {
                try {
                  return new Date(value).toLocaleDateString();
                } catch {
                  return String(value);
                }
              }}
              labelStyle={{ color: 'hsl(var(--popover-foreground))', fontWeight: 600 }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="filings"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorFilings)"
              name="Patent Filings"
              opacity={loading ? 0.5 : 1}
            />
            <Area
              type="monotone"
              dataKey="citations"
              stroke="#10b981"
              fillOpacity={1}
              fill="url(#colorCitations)"
              name="Citations"
              opacity={loading ? 0.5 : 1}
            />
          </AreaChart>
        </ResponsiveContainer>

        {/* Data info - guarded and using client-side time state */}
        <div className="mt-2 text-xs text-muted-foreground text-center">
          Showing {safeData.length} data point{safeData.length !== 1 ? "s" : ""} • Updated {updatedAt || "—"}
        </div>
      </CardContent>
    </Card>
  )
}