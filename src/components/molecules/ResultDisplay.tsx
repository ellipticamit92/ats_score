import { CheckCircle2, AlertCircle, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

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

interface ResultsDisplayProps {
    result: AnalysisResult;
}

export const ResultsDisplay = ({ result }: ResultsDisplayProps) => {
    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-green-600";
        if (score >= 60) return "text-yellow-600";
        return "text-red-600";
    };

    const getScoreLabel = (score: number) => {
        if (score >= 80) return "Excellent";
        if (score >= 60) return "Good";
        if (score >= 40) return "Fair";
        return "Needs Improvement";
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Overall Score */}
            <Card className="shadow-lg">
                <CardHeader className="text-center pb-4">
                    <CardTitle className="text-3xl">ATS Compatibility Score</CardTitle>
                    <CardDescription>How well your resume matches ATS requirements</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center gap-4">
                    <div className={`text-7xl font-bold ${getScoreColor(result.overallScore)}`}>
                        {result.overallScore}
                    </div>
                    <div className="text-xl text-muted-foreground">
                        {getScoreLabel(result.overallScore)}
                    </div>
                    <Progress value={result.overallScore} className="w-full h-3" />
                </CardContent>
            </Card>

            {/* Breakdown Scores */}
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5" />
                        Detailed Breakdown
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Keywords & Skills</span>
                            <span className="font-semibold">{result.breakdown.keywords}%</span>
                        </div>
                        <Progress value={result.breakdown.keywords} className="h-2" />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Formatting & Structure</span>
                            <span className="font-semibold">{result.breakdown.formatting}%</span>
                        </div>
                        <Progress value={result.breakdown.formatting} className="h-2" />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Content Quality</span>
                            <span className="font-semibold">{result.breakdown.content}%</span>
                        </div>
                        <Progress value={result.breakdown.content} className="h-2" />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>ATS Compatibility</span>
                            <span className="font-semibold">{result.breakdown.compatibility}%</span>
                        </div>
                        <Progress value={result.breakdown.compatibility} className="h-2" />
                    </div>
                </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Strengths */}
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-green-600">
                            <CheckCircle2 className="w-5 h-5" />
                            Strengths
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {result.strengths.map((strength, index) => (
                                <li key={index} className="flex gap-2 text-sm">
                                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                                    <span>{strength}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                {/* Improvements */}
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-yellow-600">
                            <AlertCircle className="w-5 h-5" />
                            Areas for Improvement
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {result.improvements.map((improvement, index) => (
                                <li key={index} className="flex gap-2 text-sm">
                                    <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                                    <span>{improvement}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
