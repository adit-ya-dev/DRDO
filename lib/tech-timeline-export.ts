// Export function to get timeline events by technology ID
export function getMockTimelineEvents(techId: string) {
    // Import timeline events from the separate file
    try {
        const timelineModule = require("@/lib/tech-timeline-events");
        return timelineModule.getMockTimelineEvents(techId);
    } catch (error) {
        // Fallback to UPI events if the module doesn't exist
        const { mockTimelineEvents } = require("@/lib/tech-detail-mock-data");
        return mockTimelineEvents;
    }
}
