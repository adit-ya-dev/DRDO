// components/dashboard/charts/FundingChart.tsx
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts"
import { mockFundingData } from "@/lib/mock-data"

interface FundingData {
  month: string;
  amount: number;
}

interface FundingChartProps {
  timeRange: string;
}

export default function FundingChart({ timeRange }: FundingChartProps) {
  const [data, setData] = useState<FundingData[]>(mockFundingData);
  const [loading, setLoading] = useState(false);
  const [source, setSource] = useState<'mock' | 'database' | 'hybrid'>('mock');

  useEffect(() => {
    async function fetchFundingData() {
      setLoading(true);
      
      try {
        // Try to fetch from database
        const response = await fetch(`/api/dashboard/analytics/funding?timeRange=${timeRange}`);
        
        if (response.ok) {
          const result = await response.json();
          const dbData = result.data || [];
          
          if (dbData.length > 0) {
            // Database data available - merge with mock data
            const merged = mergeFundingData(mockFundingData, dbData);
            setData(merged);
            setSource('hybrid');
          } else {
            // No database data - use mock
            setData(filterByTimeRange(mockFundingData, timeRange));
            setSource('mock');
          }
        } else {
          // API failed - fallback to mock data
          console.warn('Funding API failed, using mock data');
          setData(filterByTimeRange(mockFundingData, timeRange));
          setSource('mock');
        }
      } catch (error) {
        console.error('Error fetching funding data:', error);
        // Error - fallback to mock data
        setData(filterByTimeRange(mockFundingData, timeRange));
        setSource('mock');
      } finally {
        setLoading(false);
      }
    }

    fetchFundingData();
  }, [timeRange]);

  // Helper function to merge mock and database data
  const mergeFundingData = (mock: FundingData[], db: FundingData[]): FundingData[] => {
    const mergedMap = new Map<string, number>();
    
    // Add mock data
    mock.forEach(item => {
      mergedMap.set(item.month, item.amount);
    });
    
    // Override/add database data
    db.forEach(item => {
      mergedMap.set(item.month, item.amount);
    });
    
    // Convert back to array and sort by date
    return Array.from(mergedMap.entries())
      .map(([month, amount]) => ({ month, amount }))
      .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());
  };

  // Filter data based on time range
  const filterByTimeRange = (data: FundingData[], range: string): FundingData[] => {
    const months = range === "7d" ? 3 : range === "30d" ? 6 : 12;
    return data.slice(-months);
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Funding & Investment Trends</CardTitle>
            <CardDescription>
              Venture capital and R&D investments (in millions)
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis 
              dataKey="month" 
              className="text-xs"
              stroke="hsl(var(--foreground))"
              tick={{ fill: 'hsl(var(--foreground))' }}
            />
            <YAxis 
              className="text-xs"
              tickFormatter={(value) => `$${(value / 1000000).toFixed(0)}M`}
              stroke="hsl(var(--foreground))"
              tick={{ fill: 'hsl(var(--foreground))' }}
              width={60}
            />
            <Tooltip 
              formatter={(value: number) => [`$${(value / 1000000).toFixed(1)}M`, 'Investment']}
              contentStyle={{ 
                backgroundColor: 'hsl(var(--popover))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                color: 'hsl(var(--popover-foreground))'
              }}
              cursor={{ fill: 'hsl(var(--accent))' }}
              labelStyle={{ color: 'hsl(var(--popover-foreground))', fontWeight: 600 }}
            />
            <Bar 
              dataKey="amount" 
              fill="#8b5cf6" 
              radius={[8, 8, 0, 0]}
              opacity={loading ? 0.5 : 1}
            />
          </BarChart>
        </ResponsiveContainer>
        
        {/* Show data count */}
        <div className="mt-2 text-xs text-muted-foreground text-center">
          Showing {data.length} months of data
        </div>
      </CardContent>
    </Card>
  )
}