import { Footer } from "@/components/templates/footer";
import { Header } from "@/components/templates/header";
import { ChevronLeft, FileCheck2, Shield, Sparkles, Zap } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-b from-background to-muted/20">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent" />
          <div className="container mx-auto px-4 py-20 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-sm font-medium text-primary">
                  <Sparkles className="w-4 h-4" />
                  AI-Powered Analysis
                </div>

                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  Get Your Resume
                  <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    ATS Score
                  </span>
                </h1>

                <p className="text-xl text-muted-foreground max-w-lg">
                  Optimize your resume for Applicant Tracking Systems with our AI-powered analyzer.
                  Get instant feedback and improve your chances of landing interviews.
                </p>

                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">95%</div>
                    <div className="text-sm text-muted-foreground">Accuracy</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">     <ChevronLeft /> 30s</div>
                    <div className="text-sm text-muted-foreground">Analysis Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">Free</div>
                    <div className="text-sm text-muted-foreground">Always</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
                <div className="border-2 h-72">
                  <Image src="/download.jpeg" alt="" fill />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center space-y-4 p-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10">
                <FileCheck2 className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Instant Analysis</h3>
              <p className="text-muted-foreground">
                Get detailed ATS compatibility scores in seconds with AI-powered analysis
              </p>
            </div>

            <div className="text-center space-y-4 p-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10">
                <Shield className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">100% Private</h3>
              <p className="text-muted-foreground">
                Your resume data is never stored. Complete privacy and security guaranteed
              </p>
            </div>

            <div className="text-center space-y-4 p-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10">
                <Zap className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Actionable Tips</h3>
              <p className="text-muted-foreground">
                Receive specific recommendations to improve your resume&pos;s ATS score
              </p>
            </div>
          </div>
        </section>

        {/* Upload Section */}


      </main>

      <Footer />

    </div>
  );
}
