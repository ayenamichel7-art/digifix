import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck,
  Globe,
  Zap,
  BarChart3,
  Search,
  Rocket,
  Star,
  MessageSquare,
  Plus,
  Minus,
  User as UserIcon,
  Shield as AdminIcon,
  Cpu,
  Workflow
} from 'lucide-react';
import Navbar from '../components/Navbar';

export default function Home() {
    const { user } = useAuth();
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [activeTab, setActiveTab] = useState<'client' | 'admin'>('client');
    const [isMutatingState, setIsMutatingState] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsMutatingState(prev => !prev);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const services = [
        { icon: <Globe className="w-8 h-8" />, title: "Ingénierie Web & Mobile", desc: "Conception d'écosystèmes digitaux performants bâtis avec les technologies de pointe (React, Next.js, Flutter).", color: "from-blue-500 to-blue-600" },
        { icon: <Zap className="w-8 h-8" />, title: "Mutation SaaS", desc: "Transformation de vos processus métiers en solutions logicielles scalables et monétisables.", color: "from-indigo-500 to-indigo-600" },
        { icon: <Search className="w-8 h-8" />, title: "Growth & SEO", desc: "Optimisation technique et stratégie de contenu pour dominer votre marché et capter l'audience.", color: "from-emerald-500 to-emerald-600" },
        { icon: <ShieldCheck className="w-8 h-8" />, title: "Audit & Sécurité", desc: "Analyse critique de votre stack technique et sécurisation de vos actifs numériques stratégiques.", color: "from-rose-500 to-rose-600" },
        { icon: <Rocket className="w-8 h-8" />, title: "Cloud Architecture", desc: "Design d'infrastructures résilientes et haute disponibilité sur AWS, Google Cloud ou Azure.", color: "from-amber-500 to-amber-600" },
        { icon: <BarChart3 className="w-8 h-8" />, title: "Business Consulting", desc: "Conseil stratégique pour aligner vos objectifs d'affaires avec les opportunités du digital.", color: "from-violet-500 to-violet-600" },
    ];

    const [reviews, setReviews] = useState<any[]>([]);

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_BASE_URL || ''}/api/reviews`)
            .then(res => res.json())
            .then(data => setReviews(data))
            .catch(err => console.error("Erreur chargement avis:", err));
    }, []);

    const testimonials = reviews.length > 0 ? reviews : [
        { name: "Marc Aubert", role: "CEO TechStream", comment: "DigiFix a multiplié notre vitesse de mise sur le marché par trois. Une expertise rare.", avatar: "https://i.pravatar.cc/150?u=marc", rating: 5 },
        { name: "Elena Rossi", role: "CTO GlobalStore", comment: "L'audit technique a révélé des failles critiques. Leurs solutions sont robustes et évolutives.", avatar: "https://i.pravatar.cc/150?u=elena", rating: 5 },
        { name: "Jean-Pascal", role: "Dir. Digital LogiX", comment: "La transformation de notre stack legacy vers Next.js a été un succès total. Équipe incroyable.", avatar: "https://i.pravatar.cc/150?u=jp", rating: 5 },
        { name: "Sophie Martin", role: "Founder ScaleUp", comment: "Un accompagnement humain et technique hors pair. Notre CA a doublé en 6 mois.", avatar: "https://i.pravatar.cc/150?u=sophie", rating: 5 },
    ];

    const faqs = [
        { 
          q: "Comment se déroule la première phase d'audit ?", 
          a: "Nous analysons votre stack actuelle, vos processus métiers et vos objectifs de croissance sur une période de 48h à 72h pour identifier les leviers de mutation prioritaires." 
        },
        { 
          q: "Quelles technologies privilégiez-vous ?", 
          a: "Nous sommes agnostiques mais privilégions les technologies scalables : React/Next.js, Node.js, Python pour l'IA, et les infrastructures Cloud (AWS/GCP)." 
        },
        { 
          q: "Proposez-vous un accompagnement sur le long terme ?", 
          a: "Absolument. La mutation digitale n'est pas un événement ponctuel mais un processus continu. Nous proposons des contrats de maintenance évolutive et de conseil stratégique trimestriel." 
        },
        { 
          q: "Travaillez-vous avec des startups early-stage ?", 
          a: "Oui, nous aidons les startups à construire des fondations techniques solides capables de supporter une croissance fulgurante (hyper-scale)." 
        },
    ];

    const methods = [
        { icon: <UserIcon className="w-6 h-6" />, title: "Accès Privilégié", text: "Connectez-vous à votre espace sécurisé pour centraliser vos échanges et projets." },
        { icon: <Workflow className="w-6 h-6" />, title: "Expression du Besoin", text: "Soumettez vos défis techniques ou problématiques via notre formulaire intelligent." },
        { icon: <Search className="w-6 h-6" />, title: "Audit & Stratégie", text: "Analyse chirurgicale par l'expert et proposition d'une solution technique sur-mesure." },
        { icon: <Rocket className="w-6 h-6" />, title: "Validation & Mutation", text: "Réception du devis, validation du contrat et amorçage de votre transformation digitale." },
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-primary/20 selection:text-white font-sans">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-40 lg:pt-48 lg:pb-60 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent_70%)]"></div>
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:60px_60px]"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="lg:grid lg:grid-cols-2 lg:items-center gap-24">
                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-center lg:text-left"
                        >
                            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-blue-500 font-extrabold uppercase tracking-[0.3em] text-xs mb-8">
                                <span className="relative flex h-2 w-2">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                Excellence Digitale Certifiée
                            </div>
                            
                            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] mb-8 text-white uppercase">
                                Accélérez votre <br />
                                <span className="text-primary underline decoration-primary/20 decoration-8 underline-offset-8">Mutation</span>
                            </h1>
                            
                            <p className="text-xl md:text-2xl text-slate-400 mb-12 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed uppercase tracking-wider">
                                L'expertise senior pour transformer vos défis technologiques en leviers de croissance fulgurante.
                            </p>

                            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
                                <Link to={user ? "/dashboard" : "/register"} className="btn btn-primary btn-lg rounded-full px-12 h-16 shadow-2xl shadow-primary/40 group font-black uppercase tracking-widest">
                                    Démarrer l'audit
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <div className="flex -space-x-3 items-center">
                                    {[11, 23, 45, 67].map(i => (
                                        <img key={i} src={`https://i.pravatar.cc/100?img=${i}`} className="w-10 h-10 rounded-full border-2 border-slate-950" alt="user" />
                                    ))}
                                    <span className="ml-6 text-xs font-bold text-slate-500 uppercase tracking-widest">+100 clients satisfaits</span>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
                            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className="relative mt-24 lg:mt-0 perspective-1000"
                        >
                            <div className="relative z-10 rounded-[3rem] overflow-hidden border border-slate-800 shadow-[0_0_100px_rgba(59,130,246,0.15)] bg-slate-900/50 backdrop-blur-sm p-3">
                                <div className="rounded-[2.2rem] overflow-hidden bg-slate-950 aspect-video relative group">
                                  <img 
                                      src="/mutation_bg.png" 
                                      alt="" 
                                      className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                                  
                                  <div className="absolute inset-0 flex items-center justify-center">
                                      <motion.div 
                                          className="w-48 h-48 border-2 rounded-[2.5rem] flex items-center justify-center shadow-[0_0_50px_rgba(37,99,235,0.3)] relative overflow-hidden bg-slate-900/80 backdrop-blur-md"
                                          animate={{ 
                                              backgroundColor: isMutatingState ? 'rgba(37, 99, 235, 0.2)' : 'rgba(30, 41, 59, 0.6)',
                                              borderColor: isMutatingState ? 'rgba(37, 99, 235, 0.6)' : 'rgba(255, 255, 255, 0.2)',
                                              scale: [1, 1.02, 1]
                                          }}
                                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                      >
                                          <AnimatePresence mode="wait">
                                              <motion.div 
                                                  key={isMutatingState ? 'new' : 'old'}
                                                  initial={{ opacity: 0, scale: 0.5, filter: 'blur(10px)' }}
                                                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                                                  exit={{ opacity: 0, scale: 1.5, filter: 'blur(10px)' }}
                                                  transition={{ duration: 0.8 }}
                                                  className="relative z-10"
                                              >
                                                  {!isMutatingState ? (
                                                      <Cpu className="w-20 h-20 text-slate-500" />
                                                  ) : (
                                                      <Zap className="w-20 h-20 text-primary drop-shadow-[0_0_20px_rgba(37,99,235,0.8)]" />
                                                  )}
                                              </motion.div>
                                          </AnimatePresence>
                                          
                                          {/* Intense Scanning Glow */}
                                          <motion.div 
                                              className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/40 to-transparent h-full w-full z-0"
                                              animate={{ top: ['-100%', '100%'] }}
                                              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                                          />
                                      </motion.div>
                                  </div>
                                </div>
                            </div>
                            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 blur-[100px] rounded-full"></div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Strategy / Method Section */}
            <section className="py-40 bg-slate-900/10 border-y border-slate-900 relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="max-w-2xl mx-auto text-center mb-32">
                        <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-6 block">Notre Méthode</span>
                        <h2 className="text-5xl font-black text-white uppercase tracking-tighter leading-none mb-8">Un Accompagnement <br />en 4 Phases.</h2>
                        <p className="text-slate-500 font-medium">Le parcours client optimisé pour votre transformation digitale.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {methods.map((m, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-10 rounded-[2.5rem] bg-slate-900/40 border border-slate-800 hover:border-primary/40 transition-all duration-500 group"
                            >
                                <div className="text-primary mb-8 group-hover:scale-110 transition-transform">
                                    {m.icon}
                                </div>
                                <h4 className="text-lg font-black text-white uppercase tracking-tight mb-4">{m.title}</h4>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed uppercase tracking-wider">
                                    {m.text}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Platform Showcase Section */}
            <section className="py-40 bg-slate-950 border-t border-slate-900 relative">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-24">
                        <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-6 block">L'Écosystème DigiFix</span>
                        <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-10">Une Plateforme, deux univers.</h2>
                        
                        <div className="inline-flex p-2 bg-slate-900 border border-slate-800 rounded-3xl gap-2">
                            <button 
                                onClick={() => setActiveTab('client')}
                                className={`px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-3 ${activeTab === 'client' ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-slate-500 hover:text-white'}`}
                            >
                                <UserIcon className="w-4 h-4" />
                                Espace Client
                            </button>
                            <button 
                                onClick={() => setActiveTab('admin')}
                                className={`px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center gap-3 ${activeTab === 'admin' ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-slate-500 hover:text-white'}`}
                            >
                                <AdminIcon className="w-4 h-4" />
                                Espace Admin
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -40 }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                className="relative z-10"
                            >
                                <div className="lg:grid lg:grid-cols-12 gap-16 items-center">
                                    <div className="lg:col-span-4 mb-12 lg:mb-0 text-center lg:text-left">
                                        <h3 className="text-3xl font-black text-white uppercase mb-6 tracking-tighter">
                                            {activeTab === 'client' ? "Prenez le contrôle de votre transformation." : "Gérez chaque mission avec une précision chirurgicale."}
                                        </h3>
                                        <p className="text-slate-400 text-lg font-medium leading-relaxed mb-10">
                                            {activeTab === 'client' 
                                                ? "Soumettez vos défis, suivez la progression en temps réel et échangez directement avec votre consultant dédié." 
                                                : "Visualisez l'ensemble de votre pipeline, gérez les priorités et analysez l'impact de vos interventions en un coup d'œil."}
                                        </p>
                                        <ul className="space-y-4 inline-block lg:block">
                                            {(activeTab === 'client' 
                                                ? ["Messagerie direct consultant", "Suivi de mission kanban", "Archive des solutions livrées", "Facturation automatisée"]
                                                : ["Dashboard analytics global", "Gestion centralisée des tickets", "Profils clients détaillés", "Outils d'audit automatisés"]
                                            ).map((item, i) => (
                                                <li key={i} className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-slate-300">
                                                    <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                                                        <CheckCircle2 className="w-3 h-3" />
                                                    </div>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="lg:col-span-8">
                                        <div className="relative p-2 rounded-[3.5rem] bg-slate-900 border border-slate-800 shadow-[0_0_80px_rgba(37,99,235,0.1)]">
                                            <img 
                                                src={activeTab === 'client' ? "/premium_client_dashboard_dark.png" : "/premium_admin_dashboard_dark.png"} 
                                                alt="Platform Preview" 
                                                className="w-full h-auto rounded-[3rem] shadow-2xl transition-all duration-500 hover:scale-[1.02]"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section id="services" className="py-40 bg-slate-950 relative border-t border-slate-900">
              <div className="max-w-7xl mx-auto px-6">
                <div className="max-w-3xl mb-32">
                  <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-6 block">Notre Arsenal</span>
                  <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">Des solutions taillées pour <br />gagner.</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {services.map((s, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="group p-12 rounded-[3rem] bg-slate-900/30 border border-slate-900 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_50px_rgba(59,130,246,0.05)]"
                    >
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-10 group-hover:rotate-12 transition-transform duration-500`}>
                        {s.icon}
                      </div>
                      <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tighter">{s.title}</h3>
                      <p className="text-slate-500 font-medium leading-relaxed text-sm mb-10">
                        {s.desc}
                      </p>
                      <div className="flex items-center gap-3 text-primary text-[10px] font-black uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity">
                         Explorer l'expertise <ArrowRight className="w-4 h-4" />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Avis Client */}
            <section className="py-40 bg-slate-900/30 border-y border-slate-900 overflow-hidden">
              <div className="max-w-7xl mx-auto px-6 mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12 text-center md:text-left">
                <div className="max-w-2xl">
                  <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-6 block">Impact Réel</span>
                  <h2 className="text-5xl md:text-7xl font-black text-white uppercase leading-none tracking-tighter">Ils dominent leur marché.</h2>
                </div>
                <div className="bg-slate-950/50 border border-slate-800 p-8 rounded-[2.5rem] text-center md:text-left">
                    <p className="text-4xl font-black text-white mb-2 tracking-tight">4.9/5</p>
                    <div className="flex gap-1 mb-2 justify-center md:justify-start">
                        {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-primary text-primary" />)}
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Basé sur 500+ missions</p>
                </div>
              </div>

              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {testimonials.map((t, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="p-12 rounded-[3.5rem] bg-slate-950 border border-slate-900 group relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <MessageSquare className="w-24 h-24 text-primary" />
                      </div>
                      <div className="flex items-center gap-6 mb-10">
                        <div className="relative group/avatar">
                           <img src={t.avatar || `https://ui-avatars.com/api/?name=${t.name}&background=random`} className="w-16 h-16 rounded-3xl object-cover border-2 border-primary/20 shadow-xl group-hover/avatar:scale-110 transition-transform" alt={t.name} />
                           <div className="absolute -bottom-2 -right-2 bg-slate-950 p-1 rounded-lg border border-slate-800">
                                <div className="flex gap-0.5">
                                    {[...Array(t.rating || 5)].map((_, i) => <Star key={i} className="w-2 h-2 fill-emerald-500 text-emerald-500" />)}
                                </div>
                           </div>
                        </div>
                        <div>
                            <h4 className="text-xl font-black text-white uppercase tracking-tight">{t.name}</h4>
                            <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{t.role || 'Partenaire Certifié'}</p>
                        </div>
                      </div>
                      <p className="text-xl font-medium text-slate-400 leading-relaxed pr-12 italic">
                        "{t.comment || t.quote}"
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* FAQ Section */}
            <section className="py-40 bg-slate-950">
              <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-24">
                  <span className="text-primary font-black uppercase tracking-[0.4em] text-xs mb-6 block">Questions Fréquentes</span>
                  <h2 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">Réponses d'Expertise</h2>
                </div>

                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <motion.div 
                      key={index}
                      initial={false}
                      className={`rounded-[2rem] border transition-all duration-500 overflow-hidden ${openFaq === index ? 'bg-slate-900 border-primary/30 shadow-2xl shadow-primary/5' : 'bg-slate-900/30 border-slate-900 hover:border-slate-800'}`}
                    >
                      <button 
                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                        className="w-full p-8 md:p-10 flex items-center justify-between text-left"
                      >
                        <span className={`text-lg md:text-xl font-black uppercase tracking-tight transition-colors duration-300 ${openFaq === index ? 'text-white' : 'text-slate-400'}`}>
                          {faq.q}
                        </span>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${openFaq === index ? 'bg-primary text-white rotate-0' : 'bg-slate-800 text-slate-500 rotate-90'}`}>
                          {openFaq === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                        </div>
                      </button>
                      
                      <AnimatePresence>
                        {openFaq === index && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                          >
                            <div className="px-8 md:px-10 pb-8 md:pb-10 border-t border-white/5 pt-8">
                              <p className="text-slate-400 text-lg leading-relaxed font-medium">
                                {faq.a}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Final Call */}
            <section className="py-40 bg-slate-950">
              <div className="max-w-7xl mx-auto px-6">
                <div className="relative p-16 md:p-32 rounded-[4rem] bg-gradient-to-br from-blue-600 to-indigo-700 overflow-hidden text-center shadow-[0_0_100px_rgba(59,130,246,0.2)]">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                  <div className="relative z-10">
                    <h2 className="text-5xl md:text-8xl font-black text-white mb-10 leading-none uppercase tracking-tighter">
                      Prêt pour le <br />prochain niveau ?
                    </h2>
                    <p className="text-blue-100 text-xl font-medium tracking-wide mb-16 max-w-2xl mx-auto leading-relaxed">
                      Rejoignez l'élite des entreprises mutées digitalement par DigiFix. Votre transformation commence par un clic.
                    </p>
                    <Link to="/register" className="btn btn-white btn-xl rounded-full px-20 h-24 shadow-2xl bg-white text-blue-600 border-none font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all text-lg">
                        Lancer la Mutation
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="py-32 border-t border-slate-900 bg-slate-950">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-16">
                  <Link to="/" className="group flex items-center gap-2 hover:opacity-90 transition-all">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 transition-transform">
                      <span className="text-white font-black text-xl leading-none">D</span>
                    </div>
                    <span className="text-2xl font-black tracking-tight uppercase">
                      <span className="text-primary">Digi</span>
                      <span className="text-white">Fix</span>
                    </span>
                  </Link>
                  <div className="flex flex-wrap justify-center gap-12 font-black uppercase tracking-[0.2em] text-[10px] text-slate-600">
                    <a href="#" className="hover:text-primary transition-colors">Notre Vision</a>
                    <a href="#" className="hover:text-primary transition-colors">Process</a>
                    <a href="#" className="hover:text-primary transition-colors">Clientèle</a>
                    <a href="#" className="hover:text-primary transition-colors">Contact</a>
                  </div>
                </div>
                <div className="mt-24 pt-12 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-8">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700">
                    © 2026 DigiFix Corporation — Haute Couture Technologique.
                  </p>
                  <div className="flex gap-10 text-slate-800">
                      <span className="text-[9px] font-black uppercase tracking-widest hover:text-slate-600 cursor-pointer">Légal</span>
                      <span className="text-[9px] font-black uppercase tracking-widest hover:text-slate-600 cursor-pointer">Cookies</span>
                  </div>
                </div>
              </div>
            </footer>
        </div>
    );
}
