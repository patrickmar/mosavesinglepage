import { ArrowRight } from 'lucide-react';
// import { ImageWithFallback } from '@/src/components/figma/ImageWithFallback';
import Image from "next/image";
import agentPhoto from "@/public/agent-registration.jpg";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Premium gradient background */}
      <div
        className="absolute inset-0 z-0"
        style={{ background: '#230871' }}
      />

      {/* Subtle pattern overlay */}
      {/* <div 
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      /> */}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
        </div>

        <div className="text-center max-w-4xl mx-auto">
          {/* Premium Headline with brand accent */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full border border-white/30 mb-6">
              <span className="text-white text-sm">Powered by MoLoyal</span>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--mosave-cyan)' }}></span>
            </div>
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight text-white"
          >
            Save Smarter.{' '}
            <span
              className="inline-block bg-linear-to-r from-red-400 via-cyan-300 to-cyan-400 bg-clip-text text-transparent"
            >
              Grow Together.
            </span>
          </h1>

          {/* Enhanced Subheadline */}
          <p
            className="text-lg sm:text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90 leading-relaxed"
          >
            Empowering individuals, cooperatives, and savings groups across Africa with secure digital savings and transparent cooperative management.
          </p>

          {/* Premium CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="/waitlist"
              className="group w-full sm:w-auto px-10 py-5 rounded-xl text-lg transition-all hover:scale-105 flex items-center justify-center gap-3 shadow-2xl relative overflow-hidden"
              style={{
                backgroundColor: 'white',
                color: 'var(--mosave-purple)'
              }}
            >
              <span className="relative z-10 font-semibold">Join the App Waitlist</span>
              <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Registration with an agent */}
        <div className="mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden bg-white shadow-2xl">
          <div className="relative aspect-square md:aspect-auto md:min-h-[480px]">
            <Image
              src={agentPhoto}
              alt="A MoLoyal agent registering a customer in person"
              fill
              sizes="(min-width: 768px) 512px, 100vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="p-8 sm:p-10">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8" style={{ color: '#230871' }}>
              Start saving in three steps
            </h2>
            <ol className="space-y-6 mb-8">
              {[
                ['Meet an agent', 'A MoSave agent near you'],
                ['Get registered', 'In person, by your agent'],
                ['Start saving', 'Alone or with your group'],
              ].map(([title, text], index) => (
                <li key={title} className="flex gap-4">
                  <span className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold" style={{ backgroundColor: '#F5C518', color: '#230871' }}>
                    {index + 1}
                  </span>
                  <div>
                    <div className="font-semibold text-lg" style={{ color: '#230871' }}>{title}</div>
                    <div className="text-gray-600">{text}</div>
                  </div>
                </li>
              ))}
            </ol>
            <a
              href="tel:+2348188775534"
              className="block text-center rounded-full px-6 py-4 font-semibold text-white"
              style={{ backgroundColor: '#230871' }}
            >
              Contact a MoSave agent to register
            </a>
          </div>
        </div>
      </div>

      {/* Bottom wave transition */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="var(--mosave-neutral-50)" />
        </svg>
      </div>
    </section>
  );
}