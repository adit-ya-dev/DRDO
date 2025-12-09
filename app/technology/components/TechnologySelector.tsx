"use client";

import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const TECHNOLOGIES = [
    { id: "upi", name: "UPI - Unified Payments Interface", domain: "FinTech", icon: "💳" },
    { id: "tejas", name: "Tejas Mk2 Fighter Aircraft", domain: "Defense", icon: "✈️" },
    { id: "gaganyaan", name: "ISRO Gaganyaan Mission", domain: "Space", icon: "🚀" },
    { id: "ola-battery", name: "Ola Electric Battery Tech", domain: "Clean Energy", icon: "🔋" },
];

interface TechnologySelectorProps {
    currentTechId?: string;
}

export default function TechnologySelector({ currentTechId = "upi" }: TechnologySelectorProps) {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    const currentTech = TECHNOLOGIES.find(t => t.id === currentTechId) || TECHNOLOGIES[0];

    const handleSelect = (techId: string) => {
        router.push(`/technology/${techId}`);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-3 px-4 py-2 rounded-lg border border-border bg-card hover:bg-muted transition-colors"
            >
                <span className="text-2xl">{currentTech.icon}</span>
                <div className="text-left">
                    <div className="font-semibold text-sm">{currentTech.name}</div>
                    <div className="text-xs text-muted-foreground">{currentTech.domain}</div>
                </div>
                <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute top-full left-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-lg z-20 overflow-hidden">
                        <div className="p-2 border-b border-border">
                            <div className="text-xs font-semibold text-muted-foreground px-2 py-1">
                                SELECT TECHNOLOGY TO TRACK
                            </div>
                        </div>
                        <div className="max-h-96 overflow-y-auto">
                            {TECHNOLOGIES.map((tech) => (
                                <button
                                    key={tech.id}
                                    onClick={() => handleSelect(tech.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors ${tech.id === currentTechId ? 'bg-primary/10' : ''
                                        }`}
                                >
                                    <span className="text-2xl">{tech.icon}</span>
                                    <div className="flex-1 text-left">
                                        <div className="font-semibold text-sm">{tech.name}</div>
                                        <div className="text-xs text-muted-foreground">{tech.domain}</div>
                                    </div>
                                    {tech.id === currentTechId && (
                                        <div className="w-2 h-2 rounded-full bg-primary" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
