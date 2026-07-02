"use client";
import Link from "next/link";
import { FileText, Sparkles, Zap, Shield, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation */}
      <nav className="border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-gray-100">
            <FileText className="h-6 w-6" />
            <span className="text-xl font-light">Notes</span>
          </div>
          <div className="flex gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-gray-300 hover:text-gray-100 transition"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 bg-gray-100 text-gray-900 rounded-md hover:bg-gray-200 transition"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-light text-gray-100 mb-6">
            Write better notes.
            <br />
            <span className="text-gray-400">Think clearer.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            A simple, distraction-free notes app built for speed and simplicity.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-900 rounded-md hover:bg-gray-200 transition text-lg"
          >
            Start writing <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">
          <FeatureCard
            icon={<Sparkles className="h-8 w-8" />}
            title="Lightning fast"
            description="Instant saves and real-time updates. No waiting, just writing."
          />
          <FeatureCard
            icon={<Shield className="h-8 w-8" />}
            title="Secure & private"
            description="Your notes are encrypted and only accessible by you."
          />
          <FeatureCard
            icon={<Zap className="h-8 w-8" />}
            title="Simple & clean"
            description="Minimal design that helps you focus on what matters."
          />
        </div>

        {/* Call to Action */}
        <div className="mt-24 text-center border-t border-gray-800 pt-16">
          <h2 className="text-3xl font-light text-gray-100 mb-4">
            Ready to start?
          </h2>
          <p className="text-gray-400 mb-8">
            Join thousands of users who keep their notes organized.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-900 rounded-md hover:bg-gray-200 transition"
          >
            Create account <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>&copy; 2026 Notes. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}

// Feature Card Component
function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-center hover:border-gray-600 transition">
      <div className="text-gray-300 mb-4 flex justify-center">{icon}</div>
      <h3 className="text-gray-100 font-medium mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  );
}