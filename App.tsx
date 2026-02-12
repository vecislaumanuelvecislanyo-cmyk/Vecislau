
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ResultTicker from './components/ResultTicker';
import AdPlaceholder from './components/AdPlaceholder';
import InternationalStats from './components/InternationalStats';
import { MOCK_NEWS } from './constants';
import { generateSportsAnalysis } from './services/geminiService';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [analysis, setAnalysis] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportedItems, setReportedItems] = useState<Set<string>>(new Set());

  const handleGenerateAnalysis = async () => {
    setIsGenerating(true);
    const result = await generateSportsAnalysis("Perspetivas do futebol angolano face às grandes ligas europeias e competições da CAF");
    setAnalysis(result);
    setIsGenerating(false);
  };

  const handleReport = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setReportedItems(prev => new Set(prev).add(id));
    // In a real app, this would call an API
    setTimeout(() => {
      // Small visual cleanup if needed, but keeping it simple for now
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-20">
      <Navbar onMenuToggle={() => setIsSidebarOpen(true)} />
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-4 pb-20">
        <ResultTicker />

        <div className="mt-6 mb-10">
          <AdPlaceholder type="banner" />
        </div>

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-8 relative group overflow-hidden rounded-[2.5rem] cursor-pointer shadow-[0_35px_60px_-15px_rgba(0,0,0,0.6)]">
            <img 
              src={MOCK_NEWS[0].imageUrl} 
              alt="Destaque" 
              className="w-full h-[600px] object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col justify-end p-8 lg:p-16">
              <div className="flex gap-3 mb-6">
                <span className="px-4 py-1 bg-[#00d2ff] text-black text-[10px] font-black uppercase tracking-widest rounded-full">
                  EXCLUSIVO
                </span>
                <span className="px-4 py-1 bg-white/10 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest rounded-full border border-white/20">
                  {MOCK_NEWS[0].category}
                </span>
              </div>
              <h2 className="text-4xl lg:text-6xl font-black mb-6 leading-[1.1] tracking-tighter group-hover:text-[#00d2ff] transition-colors duration-500">
                {MOCK_NEWS[0].title}
              </h2>
              <div className="flex justify-between items-start">
                <p className="text-slate-300 text-xl max-w-2xl line-clamp-2 mb-8 leading-relaxed font-light">
                  {MOCK_NEWS[0].summary}
                </p>
                <button 
                  onClick={(e) => handleReport(e, MOCK_NEWS[0].id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl backdrop-blur-md border transition-all text-[9px] font-black uppercase tracking-widest ${
                    reportedItems.has(MOCK_NEWS[0].id) 
                    ? 'bg-green-500/20 border-green-500/40 text-green-400' 
                    : 'bg-white/5 border-white/10 text-slate-400 hover:bg-red-500/20 hover:border-red-500/40 hover:text-red-400'
                  }`}
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {reportedItems.has(MOCK_NEWS[0].id) ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    )}
                  </svg>
                  {reportedItems.has(MOCK_NEWS[0].id) ? 'Reportado' : 'Denunciar'}
                </button>
              </div>
              <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                <span className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
                  {MOCK_NEWS[0].time}
                </span>
                <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                <span>Análise por VECISLAU Premium</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="glass p-8 rounded-[2.5rem] neon-border flex flex-col h-full shadow-xl">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500">
                  AI INSIGHTS
                </h3>
                <div className="flex gap-1">
                  <div className="w-1 h-1 bg-[#00d2ff] rounded-full animate-pulse"></div>
                  <div className="w-1 h-1 bg-[#00d2ff] rounded-full animate-pulse delay-75"></div>
                  <div className="w-1 h-1 bg-[#00d2ff] rounded-full animate-pulse delay-150"></div>
                </div>
              </div>
              
              {analysis ? (
                <div className="flex-1 animate-fadeIn overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
                  <p className="text-slate-200 leading-relaxed text-sm mb-8 font-medium">"{analysis}"</p>
                  <button 
                    onClick={() => setAnalysis('')}
                    className="group flex items-center gap-2 text-[10px] font-black text-[#00d2ff] uppercase tracking-widest hover:text-white transition-colors"
                  >
                    <span>REFRESCAR ANÁLISE</span>
                    <svg className="w-3 h-3 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                  </button>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center px-4">
                  <div className="w-20 h-20 bg-blue-500/5 border border-white/5 rounded-full flex items-center justify-center mb-8">
                    <svg className="w-10 h-10 text-[#00d2ff]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.989-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-black mb-4 tracking-tight">Executive Summary</h4>
                  <p className="text-slate-500 text-xs mb-10 leading-relaxed font-medium">Gere uma análise tática e mercadológica instantânea focada na intersecção do desporto Angolano com as tendências globais.</p>
                  <button 
                    onClick={handleGenerateAnalysis}
                    disabled={isGenerating}
                    className="w-full py-5 bg-white text-black font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-[#00d2ff] transition-all transform active:scale-95 disabled:opacity-50 shadow-lg"
                  >
                    {isGenerating ? 'PROCESSANDO DADOS...' : 'GERAR RELATÓRIO PREMIUM'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Dynamic News Grid & Standings */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Feed */}
          <div className="lg:col-span-8 space-y-16">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 border-b border-white/10 pb-6">
              <div>
                <h2 className="text-xs font-black uppercase tracking-[0.4em] text-slate-500 mb-2">Desporto Global</h2>
                <h3 className="text-3xl font-black tracking-tight italic">HEADLINES</h3>
              </div>
              <div className="flex gap-6 text-[10px] font-black text-slate-500">
                <button className="text-[#00d2ff] border-b-2 border-[#00d2ff] pb-1">HIGHLIGHTS</button>
                <button className="hover:text-white transition-colors pb-1">EUROPEU</button>
                <button className="hover:text-white transition-colors pb-1">ANGOLANO</button>
                <button className="hover:text-white transition-colors pb-1">TRANSFERÊNCIAS</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {MOCK_NEWS.slice(1).map((item) => (
                <article key={item.id} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-[2rem] aspect-[16/10] mb-6 shadow-xl">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-5 left-5 px-3 py-1.5 bg-black/80 backdrop-blur-md rounded-full text-[9px] font-black uppercase tracking-widest border border-white/10">
                      {item.category}
                    </div>
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-black leading-tight group-hover:text-[#00d2ff] transition-colors duration-300 pr-4">{item.title}</h3>
                    <button 
                      onClick={(e) => handleReport(e, item.id)}
                      title="Denunciar conteúdo"
                      className={`flex-shrink-0 p-2 rounded-lg transition-all ${
                        reportedItems.has(item.id) 
                        ? 'text-green-500 bg-green-500/10' 
                        : 'text-slate-600 hover:text-red-500 hover:bg-red-500/10'
                      }`}
                    >
                      {reportedItems.has(item.id) ? (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      )}
                    </button>
                  </div>
                  <p className="text-slate-400 text-sm line-clamp-2 mb-6 font-medium leading-relaxed">{item.summary}</p>
                  <div className="flex items-center gap-4 text-[9px] font-black text-slate-600 uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      {item.time}
                    </span>
                    <span className="w-1 h-1 bg-slate-800 rounded-full"></span>
                    <span className="flex items-center gap-1.5">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>
                      18 Comentários
                    </span>
                    {reportedItems.has(item.id) && (
                      <span className="ml-auto text-green-500 flex items-center gap-1">
                        Sinalizado
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <AdPlaceholder type="banner" />
          </div>

          {/* Sidebar Analytics */}
          <aside className="lg:col-span-4 space-y-16">
            <InternationalStats />
            
            <div className="glass p-10 rounded-[2.5rem] shadow-xl">
              <div className="flex justify-between items-center mb-10">
                <h3 className="font-black uppercase tracking-[0.3em] text-xs text-slate-500">
                  VECISLAU TV
                </h3>
                <span className="w-2 h-2 bg-red-600 rounded-full animate-ping"></span>
              </div>
              <div className="space-y-8">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex gap-6 group cursor-pointer items-center">
                    <div className="w-28 h-20 rounded-2xl overflow-hidden flex-shrink-0 relative shadow-lg">
                      <img src={`https://picsum.photos/seed/vid${i}/300/200`} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-[#00d2ff]/20 transition-all">
                        <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform">
                          <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.333-5.89a1.5 1.5 0 000-2.538L6.3 2.841z" /></svg>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <h4 className="text-sm font-black line-clamp-2 group-hover:text-[#00d2ff] transition-colors leading-tight mb-2 uppercase">Análise pós-jogo: A supremacia tática do Petro</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] text-[#00d2ff] font-black uppercase tracking-widest">HD 4K</span>
                        <span className="text-[9px] text-slate-600 font-black uppercase tracking-widest">3:12</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-10 py-4 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors">
                Ir para o Canal
              </button>
            </div>

            <AdPlaceholder type="sidebar" />
          </aside>
        </div>
      </main>

      {/* Modern Footer */}
      <footer className="bg-black/80 backdrop-blur-3xl border-t border-white/5 py-24 px-4">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-5">
            <h2 className="text-4xl font-black tracking-tighter mb-8 italic">VECIS<span className="neon-blue">LAU</span></h2>
            <p className="text-slate-400 max-w-md mb-10 leading-relaxed font-medium">
              O destino final para entusiastas do desporto premium. Unimos a realidade angolana à sofisticação do desporto internacional através de dados puros, análises de IA e conteúdo exclusivo.
            </p>
            <div className="flex gap-4">
               {['instagram', 'twitter', 'tiktok', 'youtube'].map(s => (
                 <div key={s} className="w-12 h-12 rounded-2xl glass flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-all group shadow-lg">
                   <span className="text-[10px] font-black uppercase tracking-tighter group-hover:scale-110 transition-transform">{s.slice(0,2)}</span>
                 </div>
               ))}
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] mb-8 text-white">Ligas de Elite</h4>
            <ul className="space-y-5 text-[11px] font-black uppercase tracking-widest text-slate-500">
              <li><a href="#" className="hover:text-[#00d2ff] transition-colors">Girabola ZAP</a></li>
              <li><a href="#" className="hover:text-[#00d2ff] transition-colors">UEFA Champions</a></li>
              <li><a href="#" className="hover:text-[#00d2ff] transition-colors">NBA Global</a></li>
              <li><a href="#" className="hover:text-[#00d2ff] transition-colors">Premier League</a></li>
              <li><a href="#" className="hover:text-[#00d2ff] transition-colors">LaLiga EA Sports</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] mb-8 text-white">A Rede</h4>
            <ul className="space-y-5 text-[11px] font-black uppercase tracking-widest text-slate-500">
              <li><a href="#" className="hover:text-[#00d2ff] transition-colors">Newsletter</a></li>
              <li><a href="#" className="hover:text-[#00d2ff] transition-colors">Vecislau TV</a></li>
              <li><a href="#" className="hover:text-[#00d2ff] transition-colors">Podcasts</a></li>
              <li><a href="#" className="hover:text-[#00d2ff] transition-colors">Eventos Live</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] mb-8 text-white">Join the Hub</h4>
            <p className="text-slate-500 text-[11px] font-bold mb-6 uppercase tracking-wider leading-relaxed">
              Subscreve para receberes análises premium e alertas de transferências em primeira mão.
            </p>
            <div className="flex gap-2">
              <input type="email" placeholder="EMAIL" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[10px] font-black uppercase tracking-widest w-full focus:outline-none focus:border-[#00d2ff] transition-colors" />
              <button className="bg-[#00d2ff] text-black px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white transition-colors">OK</button>
            </div>
          </div>
        </div>
        <div className="max-w-[1440px] mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[9px] font-black text-slate-600 uppercase tracking-[0.4em]">
            &copy; {new Date().getFullYear()} VECISLAU MEDIA GROUP • EST 2024
          </div>
          <div className="flex gap-8 text-[9px] font-black text-slate-600 uppercase tracking-[0.4em]">
            <a href="#" className="hover:text-white">Privacidade</a>
            <a href="#" className="hover:text-white">Termos</a>
            <a href="#" className="hover:text-white">Anunciar</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
