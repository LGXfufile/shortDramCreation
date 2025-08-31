import Link from 'next/link'
import { Button } from '@short-drama/ui'
import { ArrowRight, Sparkles, Globe, Zap, TrendingUp } from 'lucide-react'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-luck-50">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-8 animate-fade-in">
              <Sparkles className="h-4 w-4" />
              Built for Southeast Asian Creators
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-slide-up">
              Transform Your 
              <span className="block text-transparent bg-clip-text sea-gradient">
                Chinese Scripts
              </span>
              Into Viral AI Videos
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed animate-slide-up">
              AI-powered prompt optimization platform that converts your Chinese short drama scripts 
              into perfectly optimized English prompts for Sora, Runway, and KeLing.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in">
              <Button size="xl" asChild className="touch-target-lg">
                <Link href="/studio" className="inline-flex items-center gap-2">
                  Start Creating Free
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              
              <Button variant="outline" size="xl" asChild className="touch-target-lg">
                <Link href="/examples">
                  View Examples
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto animate-scale-in">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900">300%</div>
                <div className="text-gray-600">Performance Boost</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900">10s</div>
                <div className="text-gray-600">Optimization Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900">5+</div>
                <div className="text-gray-600">AI Models Supported</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built specifically for Southeast Asian creators who want to leverage AI video generation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl border border-gray-200 bg-gradient-to-br from-primary-50 to-white hover:shadow-medium transition-all duration-300">
              <div className="h-12 w-12 rounded-xl bg-primary-500 flex items-center justify-center mb-6">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Multi-Platform Optimization
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Automatically adapt your prompts for TikTok, Instagram, YouTube, and Facebook with platform-specific optimizations.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-2xl border border-gray-200 bg-gradient-to-br from-wealth-50 to-white hover:shadow-medium transition-all duration-300">
              <div className="h-12 w-12 rounded-xl bg-wealth-500 flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                AI Model Integration
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Support for Sora, Runway, KeLing, and Stable Video with model-specific prompt optimization strategies.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-2xl border border-gray-200 bg-gradient-to-br from-luck-50 to-white hover:shadow-medium transition-all duration-300">
              <div className="h-12 w-12 rounded-xl bg-luck-500 flex items-center justify-center mb-6">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Performance Analytics
              </h3>
              <p className="text-gray-600 leading-relaxed">
                A/B test your prompts and track performance with detailed analytics to maximize engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary-500 via-primary-600 to-luck-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Create Viral Content?
          </h2>
          <p className="text-xl text-primary-100 mb-12 leading-relaxed">
            Join thousands of Southeast Asian creators who are already using our platform to optimize their AI video prompts.
          </p>
          
          <Button 
            size="xl" 
            variant="secondary" 
            asChild
            className="touch-target-lg bg-white text-primary-600 hover:bg-primary-50"
          >
            <Link href="/studio" className="inline-flex items-center gap-2">
              Get Started Now
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2024 Short Drama Creation Platform. Built for Southeast Asian creators.
          </p>
        </div>
      </footer>
    </main>
  )
}