import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface HeroProps {
  onContactClick: () => void;
}

const HERO_VIDEO_URL =
  'https://nwgchesmdftibxjwrtty.supabase.co/storage/v1/object/public/videos/xggole.mp4';

export default function Hero({ onContactClick }: HeroProps) {
  const [projectsCount, setProjectsCount] = useState<number>(2);
  const [avgRating, setAvgRating] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.play().catch(() => {});
  }, []);

  useEffect(() => {
    async function fetchStats() {
      try {
        const { count: projCount } = await supabase
          .from('projects')
          .select('*', { count: 'exact', head: true });

        const { data: reviews } = await supabase
          .from('review')
          .select('rating');

        if (projCount) setProjectsCount(projCount);

        if (reviews && reviews.length > 0) {
          const sum = reviews.reduce((acc, curr) => acc + (curr.rating || 0), 0);
          setAvgRating(parseFloat((sum / reviews.length).toFixed(1)));
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  return (
    <section className="relative w-full h-[100dvh] min-h-[560px] overflow-hidden bg-black select-none">
      {/* Background Video: ডেস্কটপে ফুল-ব্লিড, মোবাইলে ব্যালেন্সড ফিট */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-contain sm:object-cover object-center"
      >
        <source src={HERO_VIDEO_URL} type="video/mp4" />
      </video>

      {/* হালকা ডার্ক ওভারলে */}
      <div className="absolute inset-0 bg-black/35 pointer-events-none" />

      {/* Foreground Layout */}
      <div className="absolute inset-0 z-10 h-full w-full flex flex-col justify-between items-center px-4 sm:px-6 pt-20 sm:pt-28 pb-12 sm:pb-16 text-center">
        {/* Top Title */}
        <div className="w-full max-w-3xl mx-auto bg-black/45 backdrop-blur-[2px] px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-2xl">
          <p className="text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.18em] sm:tracking-[0.25em] text-cyan-400 font-semibold mb-1 sm:mb-2">
            AI-Powered Web & Mobile App Development
          </p>
          <h1 className="text-xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-snug">
            Transform Your Vision Into Reality
          </h1>
        </div>

        {/* Bottom Actions & Stats */}
        <div className="flex flex-col items-center gap-3.5 sm:gap-6 w-full max-w-4xl">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center w-full max-w-xs sm:max-w-none">
            <Link
              to="/work"
              className="px-5 py-2.5 sm:px-7 sm:py-3.5 bg-white text-black text-xs sm:text-sm md:text-base font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.35)] active:scale-95"
            >
              My Development Workflow
            </Link>
            <Link
              to="/projects"
              className="px-5 py-2.5 sm:px-7 sm:py-3.5 bg-black/60 backdrop-blur-sm border border-white/30 text-white text-xs sm:text-sm md:text-base font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.35)] active:scale-95"
            >
              Explore Projects
            </Link>
          </div>

          {/* Social Proof Bar - Dynamic */}
          <div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-8 text-gray-200 text-[11px] sm:text-xs md:text-sm bg-black/45 px-4 py-2 rounded-full">
            <span className="flex items-center gap-1.5">
              <span className="text-cyan-400 font-bold">{loading ? '...' : `${projectsCount}+`}</span> Projects Done
            </span>
            <div className="w-[1px] h-3.5 bg-white/20" />
            <span className="flex items-center gap-1.5">
              <span className="text-cyan-400 font-bold">{loading ? '...' : avgRating}</span> Client Rating
            </span>
            <div className="w-[1px] h-3.5 bg-white/20" />
            <span className="flex items-center gap-1.5">Clients</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll to services"
        className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 text-white/60 hover:text-cyan-400 transition-colors animate-bounce z-20"
      >
        <ChevronDown size={24} className="sm:w-7 sm:h-7" />
      </button>
    </section>
  );
}
