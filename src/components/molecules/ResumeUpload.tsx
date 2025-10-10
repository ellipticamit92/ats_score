import { useState, useCallback } from "react";
import { Upload, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface ResumeUploadProps {
    onUpload: (text: string) => void;
    isAnalyzing: boolean;
}

export const ResumeUpload = ({ onUpload, isAnalyzing }: ResumeUploadProps) => {
    const [isDragging, setIsDragging] = useState(false);
    const [fileName, setFileName] = useState<string>("");


    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const extractText = async (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = async (e) => {
                const result = e.target?.result;
                if (typeof result === "string") {
                    resolve(result);
                } else {
                    reject(new Error("Failed to read file"));
                }
            };

            reader.onerror = () => reject(new Error("Failed to read file"));
            reader.readAsText(file);
        });
    };

    const processFile = async (file: File) => {
        if (!file.type.includes('text') && !file.name.endsWith('.txt')) {
            toast.error("Unsupported file type", {
                description: "Please upload a .txt file with your resume text",
            });
            return;
        }

        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            toast.error("File too large", {
                description: "Please upload a file smaller than 5MB",
            });
            return;
        }

        try {
            const text = await extractText(file);
            setFileName(file.name);
            onUpload(text);
        } catch (error) {
            toast.error("Error reading file", {
                description: "Failed to extract text from file",
            });
        }
    };

    const handleDrop = useCallback(
        async (e: React.DragEvent) => {
            e.preventDefault();
            setIsDragging(false);

            const files = Array.from(e.dataTransfer.files);
            if (files.length > 0) {
                await processFile(files[0]);
            }
        },
        [onUpload]
    );

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            await processFile(files[0]);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all ${isDragging
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    } ${isAnalyzing ? "opacity-50 pointer-events-none" : ""}`}
            >
                <input
                    type="file"
                    id="resume-upload"
                    className="hidden"
                    accept=".txt,text/plain"
                    onChange={handleFileSelect}
                    disabled={isAnalyzing}
                />

                <div className="flex flex-col items-center gap-4">
                    {fileName ? (
                        <>
                            <FileText className="w-16 h-16 text-primary" />
                            <div>
                                <p className="text-lg font-medium">{fileName}</p>
                                <p className="text-sm text-muted-foreground">
                                    {isAnalyzing ? "Analyzing..." : "Ready to analyze"}
                                </p>
                            </div>
                        </>
                    ) : (
                        <>
                            <Upload className="w-16 h-16 text-muted-foreground" />
                            <div>
                                <p className="text-xl font-semibold mb-2">
                                    Drop your resume here
                                </p>
                                <p className="text-sm text-muted-foreground mb-4">
                                    or click to browse files
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Supported format: TXT (max 5MB)
                                </p>
                            </div>
                        </>
                    )}

                    {!isAnalyzing && (
                        <label htmlFor="resume-upload">
                            <Button variant="default" size="lg" className="cursor-pointer" asChild>
                                <span>{fileName ? "Choose Different File" : "Select File"}</span>
                            </Button>
                        </label>
                    )}
                </div>
            </div>
        </div>
    );
};
