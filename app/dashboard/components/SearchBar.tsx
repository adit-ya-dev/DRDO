// app/dashboard/components/SearchBar.tsx
"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface SearchBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const recentSearches = [
  "Quantum Computing",
  "CRISPR",
  "Solid-State Batteries"
]

export default function SearchBar({ searchQuery, setSearchQuery }: SearchBarProps) {
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  // Optional: Fetch search suggestions from API
  const fetchSuggestions = async (query: string) => {
    if (query.length < 3) {
      setSuggestions([])
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`/api/dashboard/search/suggestions?q=${encodeURIComponent(query)}`)
      if (response.ok) {
        const data = await response.json()
        setSuggestions(data.suggestions || [])
      } else {
        // Fallback to recent searches if API fails
        setSuggestions(recentSearches.filter(s => 
          s.toLowerCase().includes(query.toLowerCase())
        ))
      }
    } catch (error) {
      console.error('Search suggestions error:', error)
      // Fallback to recent searches
      setSuggestions(recentSearches.filter(s => 
        s.toLowerCase().includes(query.toLowerCase())
      ))
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)
    
    // Optional: Trigger suggestions fetch with debounce
    // For now, just show recent searches
    if (value.length >= 3) {
      fetchSuggestions(value)
    } else {
      setSuggestions([])
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion)
    setSuggestions([])
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search technologies, patents, organizations... (semantic & keyword)"
            value={searchQuery}
            onChange={handleInputChange}
            className="pl-10 h-12 text-base"
          />
          
          {/* Loading indicator */}
          {loading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-t-transparent border-primary" />
            </div>
          )}
        </div>

        {/* Search Suggestions */}
        {suggestions.length > 0 && (
          <div className="mt-2 p-2 rounded-md border bg-card">
            <div className="text-xs text-muted-foreground mb-2">Suggestions:</div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <Badge 
                  key={suggestion} 
                  variant="secondary"
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Recent Searches (when no query) */}
        {!searchQuery && !loading && (
          <div className="mt-2 flex gap-2">
            <span className="text-xs text-muted-foreground">Recent:</span>
            {recentSearches.map((search) => (
              <Badge 
                key={search} 
                variant="secondary"
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => setSearchQuery(search)}
              >
                {search}
              </Badge>
            ))}
          </div>
        )}

        {/* Search Query Display */}
        {searchQuery && (
          <div className="mt-2 text-sm text-muted-foreground">
            Searching for: <span className="font-medium text-foreground">"{searchQuery}"</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}