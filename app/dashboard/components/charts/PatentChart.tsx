// components/dashboard/charts/PatentChart.tsx
"use client"

import { useState, useEffect } from "react"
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

interface PatentData {
  date: string;
  filings: number;
  citations: number;
}

interface PatentChartProps {
  timeRange: string;
}

export default function PatentChart({ timeRange }: PatentChartProps) {
  const [data, setData] = useState<PatentData[]>(mockPatentData);
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState<'mock' | 'database' | 'hybrid'>('mock');

  useEffect(() => {
    async function fetchPatentData() {
      setLoading(true);
      
      try {
        // Try to fetch from database
        const response = await fetch(`/api/dashboard/analytics/patents?timeRange=${timeRange}`);
        
        if (response.ok) {
          const result = await response.json();
          const dbData = result.data || [];
          
          if (dbData.length > 0) {
            // Database data available - merge with mock data
            const merged = mergePatentData(mockPatentData, dbData);
            setData(filterByTimeRange(merged, timeRange));
            setSource('hybrid');
          } else {
            // No database data - use mock
            setData(filterByTimeRange(mockPatentData, timeRange));
            setSource('mock');
          }
        } else {
          // API failed - fallback to mock data
          console.warn('Patents API failed, using mock data');
          setData(filterByTimeRange(mockPatentData, timeRange));
          setSource('mock');
        }
      } catch (error) {
        console.error('Error fetching patent data:', error);
        // Error - fallback to mock data
        setData(filterByTimeRange(mockPatentData, timeRange));
        setSource('mock');
      } finally {
        setLoading(false);
      }
    }

    fetchPatentData();
  }, [timeRange]);

  // Helper function to merge mock and database data
  const mergePatentData = (mock: PatentData[], db: PatentData[]): PatentData[] => {
    const mergedMap = new Map<string, PatentData>();
    
    // Add mock data
    mock.forEach(item => {
      mergedMap.set(item.date, item);
    });
    
    // Override/add database data
    db.forEach(item => {
      mergedMap.set(item.date, item);
    });
    
    // Convert back to array and sort by date
    return Array.from(mergedMap.values())
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  };

  // Filter data based on time range
  const filterByTimeRange = (data: PatentData[], range: string): PatentData[] => {
    const days = range === "7d" ? 7 : range === "30d" ? 30 : 365;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    return data.filter(item => new Date(item.date) >= cutoffDate);
  };

  // Calculate totals for summary
  const totalFilings = data.reduce((sum, item) => sum + item.filings, 0);
  const totalCitations = data.reduce((sum, item) => sum + item.citations, 0);

  return (
    <Card className="col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <CardTitle>Patent Filings & Citations</CardTitle>
              <Button variant="ghost" size="sm">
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
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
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
                const date = new Date(value);
                return `${date.getMonth() + 1}/${date.getDate()}`;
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
              labelFormatter={(value) => new Date(value).toLocaleDateString()}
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
        
        {/* Data info */}
        <div className="mt-2 text-xs text-muted-foreground text-center">
          Showing {data.length} data points • Updated {new Date().toLocaleTimeString()}
        </div>
      </CardContent>
    </Card>
  )
}