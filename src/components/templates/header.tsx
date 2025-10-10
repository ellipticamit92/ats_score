"use client";
import { FileCheck2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Header = () => {
    const scrollToAnalyzer = () => {
        const analyzerSection = document.getElementById('analyzer');
        if (analyzerSection) {
            analyzerSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary">
                            <FileCheck2 className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            ATS Checker
                        </span>
                    </div>
                    <Button onClick={scrollToAnalyzer} className="font-semibold">
                        Get Started
                    </Button>
                </div>
            </div>
        </header>
    );
};
