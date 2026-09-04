import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Code, Sparkles, QrCode, Wrench } from 'lucide-react';

interface ProjectsPageProps {
  onContactClick: () => void;
}

export default function ProjectsPage({ onContactClick }: ProjectsPageProps) {
  // Projects List
  const projects = [
    {
      title: "Gramin Seba",
      category: "Local Service Platform",
      description: "A hyper-local digital directory platform connecting skilled tradespeople and local services across districts in West Bengal.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Cloudflare Pages"],
      icon: <Wrench className="text-cyan-400" size={32} />,
      liveUrl: "https://seba.xggole.com",
    },
    {
      title: "Smart QR Code & POS Tool",
      category: "Web Application / Business Tool",
      description: "A modern QR code generator and business management tool designed to streamline payments and contact sharing.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
      icon: <QrCode className="text-cyan-400" size={32} />,
      liveUrl: "https://qr-code-9yb.pages.dev",
    },
    {
      title: "FGGOLE AI Portfolio & Brand Hub",
      category: "AI & Web Development",
      description: "A digital portfolio platform built to showcase AI video assets and full-stack web development projects.",
      tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      icon: <Sparkles className="text-cyan-400" size={32} />,
      liveUrl: "#",
    },
    {
      title: "Hotel Lost & Found System",
      category: "Enterprise Web App",
      description: "A multi-tenant lost and found tracking system and data management app specifically designed for the hotel industry.",
      tech: ["Next.js", "Supabase", "Google Cloud", "TypeScript"],
      icon: <Code className="text-cyan-400" size={32} />,
      liveUrl: "#",
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white px-4 py-24 selection:bg-cyan-500 selection:text-black">
      <div className="max-w-6xl mx-auto">
        
        {/* Back to Home Link */}
        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors mb-8 group">
          <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </Link>

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-white to-blue-400 bg-clip-text text-transparent">
            Explore My Projects
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            Explore a collection of AI-powered web applications, utility tools, and digital solutions crafted by me.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
                    {project.icon}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 bg-white/5 border border-white/10 rounded-full text-cyan-300">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs px-2.5 py-1 bg-zinc-800 text-gray-300 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Conditional Action Button / Coming Soon */}
                {project.liveUrl === "#" ? (
                  <div className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-white/5 border border-white/10 text-gray-500 font-semibold rounded-xl cursor-not-allowed select-none">
                    <span>Coming Soon</span>
                  </div>
                ) : (
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-white/5 border border-white/10 hover:bg-white hover:text-black font-semibold rounded-xl transition-all duration-300"
                  >
                    <span>Live Preview</span>
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="bg-gradient-to-r from-cyan-950/40 via-zinc-900 to-blue-950/40 border border-cyan-500/25 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">Have a custom project in mind?</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8">
            Let's transform your idea into a powerful and modern digital product.
          </p>
          <button 
            onClick={onContactClick}
            className="px-8 py-4 bg-cyan-400 hover:bg-cyan-300 text-black font-bold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:scale-105"
          >
            Let's Talk & Build
          </button>
        </div>

      </div>
    </div>
  );
}