"use client";
import { useState } from "react";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { ResumeUpload } from "../molecules/ResumeUpload";
import { ResultsDisplay } from "../molecules/ResultDisplay";

interface AnalysisResult {
    overallScore: number;
    breakdown: {
        keywords: number;
        formatting: number;
        content: number;
        compatibility: number;
    };
    improvements: string[];
    strengths: string[];
}


export const FileUploader = () => {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const handleAnalyze = async (resumeText: string) => {
        setIsAnalyzing(true);
        setResult(null);

        try {
            console.log("DEBUG resume t4ext = ", resumeText);
            toast("Analysis complete!", {
                description: "Your resume has been analyzed successfully.",
            });
        } catch (error: unknown) {
            console.error('Analysis error:', error);
            const errorMessage = error instanceof Error ? error.message : "Failed to analyze resume. Please try again.";
            toast.error("Analysis failed", {
                description: errorMessage,
            });
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <section id="analyzer" className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">
                    {result ? "Analysis Results" : "Analyze Your Resume"}
                </h2>
                <p className="text-xl text-muted-foreground">
                    {result
                        ? "Here's your detailed ATS compatibility report"
                        : "Upload your resume to get started"
                    }
                </p>
            </div>

            {!result ? (
                <ResumeUpload onUpload={handleAnalyze} isAnalyzing={isAnalyzing} />
            ) : (
                <div className="space-y-6">
                    <ResultsDisplay result={result} />
                    <div className="text-center">
                        <Button
                            size="lg"
                            variant="outline"
                            onClick={() => setResult(null)}
                        >
                            Analyze Another Resume
                        </Button>
                    </div>
                </div>
            )}
        </section>
    )
}