"use client";

export default function LoadingState() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-4">
        {/* Animated Loader */}
        <div className="relative w-16 h-16 mx-auto">
          <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
          <div className="absolute inset-0 border-4 border-transparent border-t-primary rounded-full animate-spin" />
        </div>

        {/* Loading Text */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-foreground">
            Loading Technology Intelligence
          </h3>
          <p className="text-sm text-muted-foreground">
            Gathering insights and evidence...
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mt-8 space-y-2 max-w-xs mx-auto">
          {[
            "Loading technology metadata",
            "Fetching TRL history",
            "Analyzing signals",
            "Building knowledge graph",
          ].map((step, index) => (
            <div
              key={index}
              className="flex items-center gap-3 text-xs text-muted-foreground"
            >
              <div className="w-4 h-4 rounded-full border-2 border-primary flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              </div>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}