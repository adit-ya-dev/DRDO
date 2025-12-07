// components/dashboard/charts/TRLDistributionChart.tsx
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts"
import { mockTRLDistribution } from "@/lib/mock-data"

interface TRLData {
  name: string;
  value: number;
  color: string;
}

export default function TRLDistributionChart() {
  const [data, setData] = useState<TRLData[]>(mockTRLDistribution);
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState<'mock' | 'database' | 'hybrid'>('mock');

  useEffect(() => {
    async function fetchTRLData() {
      setLoading(true);
      
      try {
        // Try to fetch from database
        const response = await fetch('/api/dashboard/analytics/trl');
        
        if (response.ok) {
          const result = await response.json();
          const dbData = result.data || [];
          
          if (dbData.length > 0) {
            // Database data available - merge with mock data
            const merged = mergeTRLData(mockTRLDistribution, dbData);
            setData(merged);
            setSource('hybrid');
          } else {
            // No database data - use mock
            setData(mockTRLDistribution);
            setSource('mock');
          }
        } else {
          // API failed - fallback to mock data
          console.warn('TRL API failed, using mock data');
          setData(mockTRLDistribution);
          setSource('mock');
        }
      } catch (error) {
        console.error('Error fetching TRL data:', error);
        // Error - fallback to mock data
        setData(mockTRLDistribution);
        setSource('mock');
      } finally {
        setLoading(false);
      }
    }

    fetchTRLData();
  }, []);

  // Helper function to merge mock and database data
  const mergeTRLData = (mock: TRLData[], db: TRLData[]): TRLData[] => {
    const mergedMap = new Map<string, TRLData>();
    
    // Add mock data with colors
    mock.forEach(item => {
      mergedMap.set(item.name, item);
    });
    
    // Override values from database (keep mock colors)
    db.forEach(item => {
      const existing = mergedMap.get(item.name);
      if (existing) {
        mergedMap.set(item.name, { ...existing, value: item.value });
      } else {
        mergedMap.set(item.name, item);
      }
    });
    
    return Array.from(mergedMap.values());
  };

  // Calculate total for percentage
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>TRL Distribution</CardTitle>
        <CardDescription>Technology Readiness Levels</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              opacity={loading ? 0.5 : 1}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number) => [
                `${value} (${((value / total) * 100).toFixed(1)}%)`,
                'Technologies'
              ]}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--popover))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                color: 'hsl(var(--popover-foreground))'
              }}
              labelStyle={{ color: 'hsl(var(--popover-foreground))', fontWeight: 600 }}
            />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Legend with values */}
        <div className="mt-4 space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span>{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium">{item.value}</span>
                <span className="text-xs text-muted-foreground">
                  ({total > 0 ? ((item.value / total) * 100).toFixed(0) : 0}%)
                </span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Total count */}
        <div className="mt-3 pt-3 border-t text-xs text-muted-foreground">
          Total Technologies: <span className="font-semibold">{total}</span>
        </div>
      </CardContent>
    </Card>
  )
}