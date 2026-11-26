import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
// আপনার supabase client ফাইলটি এখানে ইমপোর্ট করুন
import { supabase } from '../lib/supabase';

interface HeroProps {
  onContactClick: () => void;
}

const HERO_VIDEO_URL = 'https://nwgcbesmdftibxjwntty.supabase.co/storage/v1/object/public/videos/xggole.mp4';

export default function Hero({ onContactClick }: HeroProps) {
  const [projectsCount, setProjectsCount] = useState<number>(2);
  const [avgRating, setAvgRating] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        // ১. প্রজেক্টের সংখ্যা বের করা
        const { count: projCount } = await supabase
          .from('projects') // এখানে আপনার টেবিলের নাম দিন
          .select('*', { count: 'exact', head: true });

        // ২. ক্লায়েন্ট রেটিং বা রিভিউয়ের গড় বের করা
        const { data: reviews } = await supabase
          .from('review') // এখানে আপনার রিভিউ টেবিলের নাম দিন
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
    <section className="relative h-screen w-full overflow-hidden bg-zinc-950">
      {/* CSS Animations */}
      <style>
        {`
          @keyframes typing {
            from { width: 0 }
            to { width: 100% }
          }
          .typing-text {
            display: inline-block;
            overflow: hidden;
            white-space: nowrap;
            animation: typing 3.5s steps(40, end) forwards;
          }
        `}
      </style>

      {/* --- Background Video & Overlay --- */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        >
          <source src={HERO_VIDEO_URL} type="video/mp4" />
        </video>

        {/* টেক্সট ও বাটন স্পষ্ট রাখার জন্য হালকা ডার্ক ওভারলে */}
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* --- Main Content --- */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-4xl">
          <h1 className="text-4xl md:text-7xl font-bold text-white mb-8">
            <span className="inline-block px-6 py-2 border-2 border-slate-300 rounded-full bg-gradient-to-r from-slate-100 to-slate-400 text-black mb-4 shadow-[0_0_15px_rgba(255,255,255,0.2)]">
              Transform
            </span>
            <br />
            <span className="typing-text bg-gradient-to-r from-cyan-400 via-white to-blue-400 bg-clip-text text-transparent">
              Your Vision Into Reality
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold text-cyan-400 mb-4 mt-6 tracking-wide">
            AI-Powered Web & Mobile App Development
          </h2>

          <p className="text-gray-300 text-base md:text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            Empower your business with intelligent digital solutions. At XGGOLE, we combine advanced AI technology with premium Web/App development and complete Corporate Identity Suites to build the future of your brand.
          </p>

          <div className="flex gap-6 justify-center">
            <Link
              to="/work"
              className="px-8 py-4 bg-white text-black font-semibold rounded-full transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] hover:scale-110 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] active:scale-95"
            >
              My Development Workflow
            </Link>
            <Link
              to="/projects"
              className="px-8 py-4 border-2 border-white/25 text-white font-semibold rounded-full transition-all duration-500 ease-[cubic-bezier(0.175,0.885,0.32,1.275)] hover:scale-110 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] active:scale-95 text-center inline-block"
            >
              Explore Projects
            </Link>
          </div>
        </div>

        {/* Social Proof Bar - Dynamic */}
        <div className="absolute bottom-12 w-full flex justify-center items-center gap-6 md:gap-12 text-gray-300 text-sm md:text-base opacity-80">
          <span className="flex items-center gap-2">
            <span className="text-cyan-400 font-bold">{loading ? '...' : `${projectsCount}+`}</span> Projects Done
          </span>
          <div className="w-[1px] h-4 bg-gray-600"></div>
          <span className="flex items-center gap-2">
            <span className="text-cyan-400 font-bold">{loading ? '...' : avgRating}</span> Client Rating
          </span>
          <div className="w-[1px] h-4 bg-gray-600"></div>
          <span className="flex items-center gap-2">Clients</span>
        </div>
      </div>

      <button
        onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 hover:text-cyan-400 transition-colors animate-bounce z-30"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
