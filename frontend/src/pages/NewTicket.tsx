import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
    LayoutDashboard,
    ChevronLeft, 
    Shield, 
    Smartphone, 
    Building, 
    CheckCircle2,
    Zap,
    Info,
    ArrowRight,
    Paperclip,
    X,
    PlusCircle,
    Globe,
    Palette,
    Terminal,
    Clock,
    Flame,
    ZapIcon,
    Gem,
    Megaphone,
    Cpu
} from 'lucide-react';
import axios from '../lib/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

interface Category {
    id: number;
    name: string;
    description?: string;
}

interface TicketForm {
    title: string;
    description: string;
    category_id: number | null;
    priority: string;
    client_phone: string;
    contact_method: string;
    company_name: string;
}

const categoryIcons: Record<string, any> = {
    'Sites Web': Globe,
    'E-commerce': Building,
    'Applications': Smartphone,
    'Design': Palette,
    'SEO / Marketing': Megaphone,
    'Automatisation': Cpu,
    'Besoin Spécifique': Gem,
};

const priorityConfig: Record<string, { label: string; icon: any; color: string; desc: string }> = {
    low: { label: 'Standard', icon: Clock, color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20', desc: 'Réponse sous 5 jours' },
    normal: { label: 'Prioritaire', icon: ZapIcon, color: 'text-blue-500 bg-blue-500/10 border-blue-500/20', desc: 'Analyse sous 48h' },
    urgent: { label: 'Haute Urgence', icon: Flame, color: 'text-rose-500 bg-rose-500/10 border-rose-500/20', desc: 'Contact immédiat' },
};

export default function NewTicket() {
    const { user, isLoading: authLoading } = useAuth();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [attachments, setAttachments] = useState<File[]>([]);
    const [submitted, setSubmitted] = useState(false);

    const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<TicketForm>({
        defaultValues: {
            title: '',
            description: '',
            category_id: null,
            priority: 'normal',
            client_phone: '',
            contact_method: 'whatsapp',
            company_name: '',
        }
    });

    const categoryId = watch('category_id');
    const priority = watch('priority');
    const contactMethod = watch('contact_method');

    const { data: categories = [] } = useQuery<Category[]>({
        queryKey: ['categories'],
        queryFn: async () => {
            const res = await axios.get('/api/categories');
            return res.data;
        }
    });

    const mutation = useMutation({
        mutationFn: async (formData: FormData) => {
            NProgress.start();
            await axios.post('/api/tickets', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
            setSubmitted(true);
            NProgress.done();
        },
        onError: () => {
            NProgress.done();
        }
    });

    if (authLoading) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (!user) {
        navigate('/login');
        return null;
    }

    const onSubmit = (data: TicketForm) => {
        const formData = new FormData();
        Object.entries(data).forEach(([key, value]) => {
            if (value !== null) formData.append(key, String(value));
        });
        
        attachments.forEach((file, index) => {
            formData.append(`files[${index}]`, file);
        });

        mutation.mutate(formData);
    };

    const resetForm = () => {
        setSubmitted(false);
        reset();
        setAttachments([]);
    };

    if (submitted) {
        return (
            <div className="min-h-screen bg-slate-950 text-slate-200">
                <Navbar />
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-xl mx-auto px-6 py-24 text-center"
                >
                    <div className="bg-slate-900 border border-slate-800 p-16 rounded-[3rem] relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                        
                        <div className="w-24 h-24 bg-emerald-500/10 rounded-3xl flex items-center justify-center mx-auto mb-10 border border-emerald-500/20 shadow-inner">
                            <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                        </div>
                        
                        <h2 className="text-4xl font-black text-white tracking-tight mb-4">Requête Transmise</h2>
                        <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-12 leading-relaxed max-w-xs mx-auto">
                            Nos experts analysent vos données. Une réponse vous sera adressée par <span className="text-emerald-500">{contactMethod}</span> dans les meilleurs délais.
                        </p>
                        
                        <div className="flex flex-col gap-4">
                            <Link to="/dashboard" className="btn btn-primary btn-lg rounded-full px-12 font-black uppercase tracking-widest shadow-xl shadow-primary/20">
                                <LayoutDashboard className="w-5 h-5 mr-3" />
                                Dashboard
                            </Link>
                            <button 
                                onClick={resetForm}
                                className="btn btn-ghost rounded-full font-bold uppercase tracking-widest text-[10px] opacity-50 hover:opacity-100 transition-all"
                            >
                                <PlusCircle className="w-4 h-4 mr-2" />
                                Nouvelle Requête
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-primary/20 selection:text-primary pb-24">
            <Navbar />

            <motion.main 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-6xl mx-auto px-6 py-16"
            >
                {/* Navigation Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 px-4">
                    <div className="flex items-center gap-8">
                        <Link to="/dashboard" className="group w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-primary transition-all duration-300 shadow-xl">
                            <ChevronLeft className="w-6 h-6 text-slate-500 group-hover:text-primary transition-colors" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
                                <span className="text-primary font-black uppercase text-[10px] tracking-[0.3em]">Protocole d'Expertise</span>
                            </div>
                            <h1 className="text-5xl font-black text-white tracking-tight leading-none">
                                Décrivez-nous <br />
                                <span className="text-gradient">Votre Situation</span>
                            </h1>
                        </div>
                    </div>
                    
                    <div className="hidden md:flex items-center gap-6">
                        <div className="flex flex-col items-end">
                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-600">Statut Canal</span>
                            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                                <Shield className="w-3 h-3" /> Chiffré AES-256
                            </span>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Main Content Area */}
                    <div className="lg:col-span-8 space-y-12">
                        
                        {/* Section 01: Categories Grid */}
                        <section className="bg-slate-900 border border-slate-800 p-10 rounded-[2.5rem] shadow-xl relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[40px] -z-10"></div>
                            
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                                <label className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-black">01</div>
                                    Spécialité Technique
                                </label>

                                <div className="bg-slate-800/50 px-4 py-2 rounded-full flex items-center gap-3 border border-slate-700/50">
                                    <Info className="w-3 h-3 text-primary" />
                                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-none">Cible de votre intervention</p>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-10">
                                {categories.map((cat) => {
                                    const Icon = categoryIcons[cat.name] || Terminal;
                                    const isSpecial = cat.name === 'Besoin Spécifique';
                                    return (
                                        <button
                                            key={cat.id}
                                            type="button"
                                            onClick={() => setValue('category_id', cat.id)}
                                            className={`relative h-32 rounded-3xl flex flex-col items-center justify-center gap-4 transition-all duration-500 border group ${
                                                categoryId === cat.id
                                                    ? 'bg-primary border-primary text-white shadow-2xl shadow-primary/30 scale-[1.02]'
                                                    : isSpecial 
                                                        ? 'bg-slate-800/40 border-slate-700 border-dashed text-slate-400 hover:border-primary/50' 
                                                        : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-primary/50'
                                            }`}
                                        >
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                                                categoryId === cat.id ? 'bg-white/20' : isSpecial ? 'bg-primary/10 text-primary' : 'bg-slate-800 text-slate-500'
                                            }`}>
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-wider text-center px-2 leading-tight">{cat.name}</span>
                                            {categoryId === cat.id && (
                                                <motion.div layoutId="cat-glow" className="absolute inset-0 rounded-3xl bg-primary/20 blur-[20px] -z-10" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Section "Pas trouvé mon problème" */}
                            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex items-center gap-6 group hover:border-primary/30 transition-all cursor-default">
                                <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-primary shrink-0 border border-slate-800">
                                    <Gem className="w-5 h-5 animate-pulse" />
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-1">Votre expertise ne figure pas ici ?</h4>
                                    <p className="text-[9px] font-medium text-slate-500 leading-relaxed uppercase tracking-widest opacity-60">
                                        Sélectionnez <span className="text-primary font-black">"Besoin Spécifique"</span>. Nos ingénieurs traiteront votre demande comme un cas unique sur-mesure.
                                    </p>
                                </div>
                            </div>

                            {errors.category_id && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 text-rose-500 text-[9px] font-black uppercase tracking-widest pl-2">Certification de domaine requise</motion.p>}
                        </section>

                        {/* Section 02: Details */}
                        <section className="space-y-8 px-4">
                            <label className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-black">02</div>
                                Spécifications de Transmission
                            </label>
                            
                            <div className="space-y-2">
                                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-700 pl-1 mb-2 block">Désignation de la mission</span>
                                <input
                                    type="text"
                                    {...register('title', { required: true })}
                                    className="w-full bg-transparent border-b-2 border-slate-900 py-8 text-3xl font-black text-white placeholder:text-slate-900 focus:outline-none focus:border-primary focus:placeholder:opacity-0 transition-all"
                                    placeholder="OBJET DE L'INTERVENTION"
                                />
                                {errors.title && <span className="text-[9px] font-black uppercase text-rose-500 tracking-widest">Objet manquant</span>}
                            </div>

                            <div className="relative group">
                                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-slate-700 pl-1 mb-4 block">Rapport détaillé du problème</span>
                                <div className="absolute inset-0 bg-primary/5 blur-2xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
                                <textarea
                                    {...register('description', { required: true })}
                                    className="relative w-full bg-slate-900/50 border border-slate-800 p-10 min-h-[350px] text-slate-300 text-lg font-medium rounded-[2.5rem] focus:outline-none focus:border-primary/50 focus:shadow-2xl transition-all placeholder:text-slate-800"
                                    placeholder="Décrivez précisément les symptômes, les erreurs affichées et le contexte de l'incident. Plus votre rapport est précis, plus notre intervention sera rapide..."
                                />
                                {errors.description && <span className="text-[9px] font-black uppercase text-rose-500 tracking-widest pl-2">Rapport de bug obligatoire</span>}
                            </div>
                        </section>

                        {/* Section 03 & 04 Combined */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
                             {/* Section 03: Contact */}
                            <div className="space-y-6">
                                <label className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-black">03</div>
                                    Protocoles de Contact
                                </label>
                                <div className="space-y-4">
                                    <div className="bg-slate-900 border border-slate-800 px-8 py-5 rounded-[1.5rem] flex items-center gap-5 focus-within:border-primary/50 transition-all">
                                        <Building className="w-5 h-5 text-slate-600" />
                                        <input
                                            type="text"
                                            {...register('company_name')}
                                            className="bg-transparent w-full text-xs font-black uppercase text-white tracking-widest focus:outline-none"
                                            placeholder="Entreprise"
                                        />
                                    </div>
                                    <div className="bg-slate-900 border border-slate-800 px-8 py-5 rounded-[1.5rem] flex items-center gap-5 focus-within:border-primary/50 transition-all">
                                        <Smartphone className="w-5 h-5 text-emerald-500" />
                                        <input
                                            type="tel"
                                            {...register('client_phone', { required: true })}
                                            className="bg-transparent w-full text-xs font-black text-white tracking-[0.2em] focus:outline-none"
                                            placeholder="+33 6 ..."
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Section 04: Attachments */}
                            <div className="space-y-6">
                                <label className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-black">04</div>
                                    Pièces Jointes
                                </label>
                                <div 
                                    className="h-[124px] bg-slate-900/30 border-2 border-dashed border-slate-800 rounded-[1.5rem] flex flex-col items-center justify-center gap-2 hover:border-primary/40 hover:bg-slate-900/50 transition-all cursor-pointer group"
                                    onClick={() => document.getElementById('file-upload')?.click()}
                                >
                                    <Paperclip className="w-5 h-5 text-slate-500 group-hover:text-primary transition-colors" />
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-600">Joindre des preuves</span>
                                    <input 
                                        type="file" 
                                        id="file-upload" 
                                        multiple 
                                        className="hidden" 
                                        onChange={(e) => e.target.files && setAttachments([...attachments, ...Array.from(e.target.files)])} 
                                    />
                                </div>
                            </div>
                        </div>

                         {/* Action Footer (MOVE BUTTON HERE) */}
                         <div className="pt-12 mt-12 border-t border-slate-900 px-4">
                            <button
                                type="submit"
                                disabled={mutation.isPending}
                                className="w-full btn btn-primary btn-lg h-24 rounded-[2rem] shadow-2xl shadow-primary/40 font-black uppercase tracking-[0.3em] group relative overflow-hidden text-lg"
                            >
                                <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 skew-x-12"></div>
                                {mutation.isPending ? <span className="loading loading-spinner loading-lg"></span> : (
                                    <span className="flex items-center justify-center gap-6">
                                        Soumettre votre demande <ArrowRight className="w-7 h-7 group-hover:translate-x-3 transition-transform" />
                                    </span>
                                )}
                            </button>
                            <div className="flex items-center justify-center gap-12 mt-10">
                                <div className="flex items-center gap-3 opacity-30">
                                    <Shield className="w-4 h-4" />
                                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">Transmission 100% Sécurisée</span>
                                </div>
                                <div className="flex items-center gap-3 opacity-30">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">Engagement Qualité DigiFix</span>
                                </div>
                            </div>
                         </div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="lg:col-span-4 space-y-8 sticky top-32">
                        {/* Priority Panel */}
                        <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 shadow-2xl">
                             <h4 className="font-black uppercase text-[10px] tracking-[0.3em] text-slate-500 mb-10 flex items-center gap-3">
                                <Zap className="w-4 h-4 text-primary" />
                                Degré d'Urgence
                             </h4>
                             <div className="space-y-4">
                                {Object.entries(priorityConfig).map(([key, config]) => {
                                    const Icon = config.icon;
                                    const isActive = priority === key;
                                    return (
                                        <button
                                            key={key}
                                            type="button"
                                            onClick={() => setValue('priority', key)}
                                            className={`relative w-full p-6 p-y-8 rounded-[1.5rem] border  transition-all duration-500 text-left overflow-hidden group ${
                                                isActive 
                                                    ? `${config.color} shadow-lg scale-[1.03]` 
                                                    : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:border-primary/30'
                                            }`}
                                        >
                                            <div className="flex justify-between items-center mb-6">
                                                <div className={`p-4 rounded-xl shadow-inner ${isActive ? 'bg-white/10' : 'bg-slate-800'}`}>
                                                    <Icon className="w-6 h-6" />
                                                </div>
                                            </div>
                                            <div className="font-black uppercase tracking-widest text-sm mb-2 text-white">{config.label}</div>
                                            <div className="text-[9px] font-bold uppercase tracking-widest opacity-60 leading-tight">
                                                {config.desc}
                                            </div>
                                        </button>
                                    );
                                })}
                             </div>

                             <div className="mt-12 pt-10 border-t border-slate-800">
                                <Link to="/dashboard" className="btn btn-block btn-ghost rounded-2xl font-black uppercase tracking-widest text-[9px] opacity-30 hover:opacity-100 hover:text-rose-500 hover:bg-rose-500/5 transition-all">
                                    <X className="w-4 h-4 mr-2" /> Annuler la Transmission
                                </Link>
                             </div>
                        </div>

                        {/* Mini Guide */}
                        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8">
                             <h5 className="text-[10px] font-black uppercase tracking-widest text-primary mb-4 flex items-center gap-2">
                                <Info className="w-4 h-4" /> Tips Experts
                             </h5>
                             <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-loose">
                                Précisez vos versions logicielles et types de serveurs pour une résolution 40% plus rapide.
                             </p>
                        </div>
                    </div>
                </form>
            </motion.main>
        </div>
    );
}
