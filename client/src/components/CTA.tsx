import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Briefcase } from 'lucide-react';
import Button from './ui/Button';

export const CTA: React.FC = () => {
  return (
    <section className="py-20 md:py-24 relative overflow-hidden bg-[#E9EDF6]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="rounded-3xl bg-[#17213D] text-white p-8 sm:p-14 text-center border border-[#29385C] shadow-2xl relative overflow-hidden">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-1/4 w-72 h-72 bg-[#657BFA]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#FF986B]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF986B]/20 border border-[#FF986B]/30 text-[#FF986B] text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready to Begin?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight max-w-2xl mx-auto leading-tight mb-4">
            Your Skills.{' '}
            <span className="bg-gradient-to-r from-[#657BFA] via-[#A18AF5] to-[#FF986B] bg-clip-text text-transparent">
              A Bigger Tomorrow.
            </span>
          </h2>

          <p className="text-[#D6DEEF] text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-8">
            Build real skills, discover verified opportunities, connect with peers and shape your future — all in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link to="/dashboard" className="w-full sm:w-auto">
              <Button
                variant="coral"
                size="lg"
                className="w-full sm:w-auto font-bold px-8 py-3.5 text-sm"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Start Your Journey
              </Button>
            </Link>

            <Link to="/opportunities" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold border-[#394B73] bg-[#243356] text-white hover:bg-[#2C3E68]"
                icon={<Briefcase className="w-4 h-4 text-[#657BFA]" />}
              >
                Explore Opportunities
              </Button>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTA;
