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
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.muted = true;
      videoEl.load();
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay policy or buffering fallback
        });
      }
    }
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
    <section className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-zinc-950 via-slate-900 to-cyan-950/30">
      {/* --- Background Video & Overlay --- */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover opacity-90"
        >
          <source src={HERO_VIDEO_URL} type="video/mp4" />
        </video>

        {/* ভিডিও স্পষ্ট রাখার জন্য হালকা ওভারলে */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* --- Clean Foreground Layout --- */}
      <div className="relative z-20 h-full flex flex-col justify-between items-center px-6 pt-28 pb-16 text-center">
        {/* Top Minimal Title */}
        <div className="max-w-3xl mx-auto bg-black/40 backdrop-blur-[2px] px-5 py-3 rounded-2xl">
          <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-cyan-400 font-semibold mb-2">
            AI-Powered Web & Mobile App Development
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-white tracking-tight">
            Transform Your Vision Into Reality
          </h1>
        </div>

        <div className="flex-1" />

        {/* Bottom Actions & Stats */}
        <div className="flex flex-col items-center gap-6 w-full max-w-4xl">
          <div className="flex flex-wrap gap-4 md:gap-6 justify-center">
            <Link
              to="/work"
              className="px-7 py-3.5 bg-white text-black text-sm md:text-base font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.35)] active:scale-95"
            >
              My Development Workflow
            </Link>
            <Link
              to="/projects"
              className="px-7 py-3.5 bg-black/60 backdrop-blur-sm border border-white/30 text-white text-sm md:text-base font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.35)] active:scale-95"
            >
              Explore Projects
            </Link>
          </div>

          {/* Social Proof Bar - Dynamic */}
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 text-gray-200 text-xs md:text-sm bg-black/40 px-5 py-2 rounded-full">
            <span className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold">{loading ? '...' : `${projectsCount}+`}</span> Projects Done
            </span>
            <div className="w-[1px] h-4 bg-white/20" />
            <span className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold">{loading ? '...' : avgRating}</span> Client Rating
            </span>
            <div className="w-[1px] h-4 bg-white/20" />
            <span className="flex items-center gap-2">Clients</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Scroll to services"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 hover:text-cyan-400 transition-colors animate-bounce z-30"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
