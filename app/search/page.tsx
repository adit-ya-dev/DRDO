// app/search/page.tsx
"use client"

import { useState, useEffect } from "react"
import SearchHeader from "./components/SearchHeader"
import SearchBar from "./components/SearchBar"
import FilterPanel from "./components/FilterPanel"
import ResultsList from "./components/ResultsList"
import PreviewDrawer from "./components/PreviewDrawer"
import MapView from "./components/MapView"
import { SearchResult, SearchFilters } from "@/types/search"
import { 
  searchTechnologies, 
  saveSearchHistory, 
  saveSearchAlert,
  exportSearchResults 
} from "@/lib/search-api"

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [searchMode, setSearchMode] = useState<"semantic" | "keyword">("semantic")
  const [filters, setFilters] = useState<SearchFilters>({
    domain: [],
    trl: [],
    dateRange: { from: null, to: null },
    country: [],
    sourceType: [],
    organization: [],
    fundingRange: { min: null, max: null },
    confidence: [0, 100]
  })
  const [sortBy, setSortBy] = useState<"relevance" | "date" | "trl" | "citations">("relevance")
  const [viewMode, setViewMode] = useState<"list" | "map">("list")
  const [results, setResults] = useState<SearchResult[]>([])
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [total, setTotal] = useState(0)

  const handleSearch = async (searchQuery: string) => {
    setIsLoading(true)
    setPage(1)
    
    try {
      const response = await searchTechnologies({
        query: searchQuery,
        mode: searchMode,
        filters,
        sortBy,
        page: 1,
        limit: 20,
      })
      
      setResults(response.results)
      setTotal(response.total)
      setHasMore(response.hasMore)
      
      // Save to search history (optional - requires user ID)
      // await saveSearchHistory('user-id', searchQuery, filters)
      
    } catch (error) {
      console.error("Search failed:", error)
      setResults([])
      setTotal(0)
      setHasMore(false)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLoadMore = async () => {
    if (!hasMore || isLoading || !query) return
    
    setIsLoading(true)
    const nextPage = page + 1
    
    try {
      const response = await searchTechnologies({
        query,
        mode: searchMode,
        filters,
        sortBy,
        page: nextPage,
        limit: 20,
      })
      
      setResults(prev => [...prev, ...response.results])
      setPage(nextPage)
      setHasMore(response.hasMore)
      
    } catch (error) {
      console.error("Load more failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleApplyFilters = () => {
    if (query) {
      handleSearch(query)
    }
  }

  const handleSaveQuery = async () => {
    if (!query) return
    
    const alertName = prompt("Name this search alert:")
    if (!alertName) return
    
    const frequency = prompt("Frequency (daily/weekly/monthly):", "weekly") as any
    
    try {
      const result = await saveSearchAlert(
        'user-id', // Replace with actual user ID
        alertName,
        query,
        filters,
        frequency
      )
      
      if (result.success) {
        alert("Search alert created successfully!")
      }
    } catch (error) {
      console.error("Failed to save alert:", error)
      alert("Failed to create search alert")
    }
  }

  const handleExport = async () => {
    if (results.length === 0) {
      alert("No results to export")
      return
    }
    
    const format = prompt("Export format (csv/json):", "csv") as 'csv' | 'json'
    if (!format) return
    
    try {
      const blob = await exportSearchResults(results, format)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `search-results-${Date.now()}.${format}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Export failed:", error)
      alert("Failed to export results")
    }
  }

  // Update results when sort changes
  useEffect(() => {
    if (query && results.length > 0) {
      handleSearch(query)
    }
  }, [sortBy])

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <SearchHeader 
          viewMode={viewMode}
          setViewMode={setViewMode}
          onSaveQuery={handleSaveQuery}
          onExport={handleExport}
        />

        {/* Search Bar */}
        <div className="border-b p-4">
          <SearchBar
            query={query}
            setQuery={setQuery}
            searchMode={searchMode}
            setSearchMode={setSearchMode}
            onSearch={handleSearch}
            isLoading={isLoading}
          />
          
          {/* Search Stats */}
          {total > 0 && (
            <div className="mt-2 text-sm text-muted-foreground">
              Found {total.toLocaleString()} results in {searchMode} mode
            </div>
          )}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Filter Panel */}
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            onApply={handleApplyFilters}
          />

          {/* Results Area */}
          <div className="flex-1 overflow-auto">
            {viewMode === "list" ? (
              <ResultsList
                results={results}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onSelectResult={setSelectedResult}
                isLoading={isLoading}
                onLoadMore={handleLoadMore}
                hasMore={hasMore}
                searchMode={searchMode}
              />
            ) : (
              <MapView results={results} />
            )}
          </div>
        </div>
      </div>

      {/* Preview Drawer */}
      <PreviewDrawer
        result={selectedResult}
        onClose={() => setSelectedResult(null)}
      />
    </div>
  )
}