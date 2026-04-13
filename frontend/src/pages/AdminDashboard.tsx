import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Ticket as TicketIcon,
    Clock,
    CheckCircle2,
    TrendingUp,
    DollarSign,
    Filter,
    ChevronRight,
    Search as SearchIcon,
    AlertCircle,
    Activity,
    Users,
    CheckCircle,
    PlayCircle,
    XCircle,
    Zap,
    History,
    Briefcase,
    Layers,
    ShieldCheck,
    FileDown,
    FileText,
    Archive as ArchiveIcon
} from 'lucide-react';
import { 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../lib/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import echo from '../lib/echo';
import toast, { Toaster } from 'react-hot-toast';
import NProgress from 'nprogress';

interface Ticket {
    id: number;
    title: string;
    status: string;
    priority: string;
    created_at: string;
    estimated_price?: number;
    solution_details?: string;
    user: { id: number; name: string; email: string, avatar_url: string | null };
    category?: { name: string };
}

interface Stats {
    total_tickets: number;
    pending_tickets: number;
    completed_tickets: number;
    total_revenue: number;
    charts: {
        tickets: { date: string, count: number }[];
        revenue: { date: string, total: number }[];
    };
}

const statusConfig: Record<string, { label: string; icon: any; color: string; bg: string; border: string }> = {
    pending: { label: 'Réception', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
    ongoing: { label: 'Analyse', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    proposed: { label: 'Proposition', icon: Layers, color: 'text-indigo-500', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' },
    accepted: { label: 'Mission Active', icon: PlayCircle, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    completed: { label: 'Archivé', icon: CheckCircle2, color: 'text-slate-500', bg: 'bg-slate-500/10', border: 'border-slate-500/20' },
    rejected: { label: 'Refusé', icon: XCircle, color: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
};

const priorityConfig: Record<string, { label: string; color: string }> = {
    low: { label: 'Standard', color: 'text-slate-500 bg-slate-500/10' },
    normal: { label: 'Prioritaire', color: 'text-blue-500 bg-blue-500/10' },
    urgent: { label: 'Urgent', color: 'text-rose-500 bg-rose-500/10 shadow-[0_0_10px_rgba(244,63,94,0.3)] animate-pulse' },
};

export default function AdminDashboard() {
    const { user, isLoading: authLoading } = useAuth();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [activeTab, setActiveTab] = useState<'tickets' | 'users' | 'quotes'>('tickets');
    const [filter, setFilter] = useState('all');
    const [quoteFilter, setQuoteFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const { data: tickets = [], isLoading: ticketsLoading } = useQuery<Ticket[]>({
        queryKey: ['tickets'],
        queryFn: async () => {
            const res = await axios.get('/api/tickets');
            return Array.isArray(res.data) ? res.data : (res.data.data || []);
        },
        enabled: !!user?.is_admin
    });

    const { data: stats = null, isLoading: statsLoading } = useQuery<Stats>({
        queryKey: ['admin_stats'],
        queryFn: async () => {
            const res = await axios.get('/api/admin/stats');
            return res.data;
        },
        enabled: !!user?.is_admin
    });

    const { data: usersList = [] } = useQuery<any[]>({
        queryKey: ['admin_users'],
        queryFn: async () => {
            const res = await axios.get('/api/admin/users');
            return res.data;
        },
        enabled: !!user?.is_admin && activeTab === 'users'
    });

    const { data: quotesList = [] } = useQuery<any[]>({
        queryKey: ['admin_quotes'],
        queryFn: async () => {
            const res = await axios.get('/api/admin/quotes');
            return res.data;
        },
        enabled: !!user?.is_admin && activeTab === 'quotes'
    });

    const updateStatusMutation = useMutation({
        mutationFn: async ({ id, status }: { id: number; status: string }) => {
            NProgress.start();
            await axios.put(`/api/tickets/${id}`, { status });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
            queryClient.invalidateQueries({ queryKey: ['admin_stats'] });
            toast.success('Statut mis à jour avec succès');
            NProgress.done();
        },
        onError: () => {
            toast.error('Erreur lors de la mise à jour');
            NProgress.done();
        }
    });

    const toggleUserMutation = useMutation({
        mutationFn: async (id: number) => {
            NProgress.start();
            await axios.patch(`/api/admin/users/${id}/toggle`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin_users'] });
            toast.success('Statut du compte mis à jour');
            NProgress.done();
        },
        onError: (err: any) => {
            const message = err.response?.data?.message || 'Erreur lors de la mise à jour';
            toast.error(message);
            NProgress.done();
        }
    });

    useEffect(() => {
        if (user?.is_admin) {
            const channel = echo.channel('admin-alerts')
                .listen('SystemAlert', (e: any) => {
                    toast.error(e.message, {
                        duration: 8000,
                        position: 'top-right',
                        icon: <AlertCircle className="w-5 h-5 text-rose-500" />,
                        style: {
                            background: '#0f172a',
                            color: '#fff',
                            border: '1px solid #1e293b',
                            borderRadius: '16px',
                            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                            fontSize: '12px',
                            fontWeight: 700,
                        }
                    });
                });

            return () => {
                channel.stopListening('SystemAlert');
            };
        }
    }, [user]);

    const updateQuoteMutation = useMutation({
        mutationFn: async ({ id, price, details }: { id: number; price: number; details: string }) => {
            await axios.put(`/api/tickets/${id}`, { 
                estimated_price: price,
                solution_details: details
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tickets'] });
            toast.success('Données du devis mises à jour');
        }
    });

    const handleDownloadQuote = async (ticket: Ticket) => {
        if (!ticket.estimated_price) {
            const price = window.prompt("Entrez le montant HT du devis (FCFA):", "50000");
            if (!price) return;
            
            const details = window.prompt("Détails de la solution (optionnel):", "Restauration système et optimisation...");
            
            await updateQuoteMutation.mutateAsync({ 
                id: ticket.id, 
                price: parseFloat(price), 
                details: details || "" 
            });
        }
        
        // Trigger download
        window.open(`${axios.defaults.baseURL}/api/tickets/${ticket.id}/quote`, '_blank');
    };

    const handleQuickStatus = (id: number, status: string) => {
        updateStatusMutation.mutate({ id, status });
    };

    const loading = authLoading || (user?.is_admin && (ticketsLoading || statsLoading));

    useEffect(() => {
        if (!authLoading && (!user || !user.is_admin)) {
            navigate('/dashboard');
            toast.error("Accès non autorisé au Centre de Gouvernance.");
        }
    }, [user, authLoading, navigate]);

    if (authLoading) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col items-center justify-center gap-8">
                     <div className="relative">
                        <div className="w-24 h-24 rounded-full border-b-2 border-primary animate-spin"></div>
                        <ShieldCheck className="absolute inset-0 m-auto w-10 h-10 text-primary animate-pulse" />
                     </div>
                     <div className="text-center">
                        <p className="text-white font-black uppercase tracking-[0.4em] text-xs mb-2">Authentification</p>
                        <p className="text-slate-600 font-bold uppercase tracking-widest text-[9px]">Vérification des accès stratégiques...</p>
                     </div>
                </div>
            </div>
        );
    }

    if (!user || !user.is_admin) {
        return null;
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col items-center justify-center gap-8">
                     <div className="relative">
                        <div className="w-24 h-24 rounded-full border-b-2 border-primary animate-spin"></div>
                        <ShieldCheck className="absolute inset-0 m-auto w-10 h-10 text-primary animate-pulse" />
                     </div>
                     <div className="text-center">
                        <p className="text-white font-black uppercase tracking-[0.4em] text-xs mb-2">Initialisation Systémique</p>
                        <p className="text-slate-600 font-bold uppercase tracking-widest text-[9px]">Chargement des flux de données...</p>
                     </div>
                </div>
            </div>
        );
    }

    const filteredTickets = tickets.filter(t => {
        const matchesFilter = filter === 'all' || t.status === filter;
        const matchesSearch = (t.title?.toLowerCase().includes(searchQuery.toLowerCase()) || false) || 
                             (t.user?.name?.toLowerCase().includes(searchQuery.toLowerCase()) || false);
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-primary/20 selection:text-primary">
            <Toaster />
            <Navbar />

            <main className="max-w-[1700px] mx-auto px-6 py-12">
                
                {/* 01. Strategic Header */}
                <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-16 mb-20 px-4">
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary border border-primary/20 shadow-[0_0_20px_rgba(37,99,235,0.2)]">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <span className="text-slate-500 font-black uppercase text-[10px] tracking-[0.3em]">Haut Commandement DigiFix</span>
                                </div>
                                <h1 className="text-6xl font-black text-white tracking-tighter leading-none">
                                    Centre de <span className="text-gradient">Gouvernance</span>
                                </h1>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                        <div className="flex flex-col items-end">
                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-600 mb-2">Statut Opérationnel</span>
                            <div className="bg-emerald-500/10 border border-emerald-500/20 px-6 py-3 rounded-2xl flex items-center gap-3">
                                <Activity className="w-4 h-4 text-emerald-500" />
                                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Temps Réel OK</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 02. Advanced Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {[
                        { 
                            label: 'Flux de Demandes', 
                            value: stats?.total_tickets || 0, 
                            icon: <TicketIcon />, 
                            color: 'blue', 
                            trend: '+14% mensuel', 
                            sub: 'Analyse en cours' 
                        },
                        { 
                            label: 'Files d\'Attente', 
                            value: stats?.pending_tickets || 0, 
                            icon: <History />, 
                            color: 'amber', 
                            trend: '78min de délais moyen', 
                            sub: 'Priorités High Urgent' 
                        },
                        { 
                            label: 'Projets Déployés', 
                            value: stats?.completed_tickets || 0, 
                            icon: <CheckCircle />, 
                            color: 'emerald', 
                            trend: '99.2% Livraison OK', 
                            sub: 'Satisfaction Clientèle' 
                        },
                        { 
                            label: 'Revenue Cumulé', 
                            value: `${(stats?.total_revenue || 0).toLocaleString()} FCFA`, 
                            icon: <DollarSign />, 
                            color: 'indigo', 
                            trend: '+22% vs mois dernier', 
                            sub: 'Croissance Organique' 
                        },
                    ].map((stat, i) => (
                        <motion.div 
                            key={i} 
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative bg-slate-900 border border-slate-800 p-10 rounded-[3rem] hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 blur-[60px] group-hover:bg-primary/10 transition-all"></div>
                            
                            <div className="flex justify-between items-start mb-10 relative z-10">
                                <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-all duration-500 shadow-inner border border-slate-700">
                                    {stat.icon}
                                </div>
                                <TrendingUp className="w-4 h-4 text-slate-700 group-hover:text-primary transition-all" />
                            </div>

                            <div className="relative z-10">
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-2">{stat.label}</p>
                                <div className="flex items-baseline gap-4">
                                    <h4 className="text-4xl font-black text-white tracking-tight">{stat.value}</h4>
                                    <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">{stat.trend}</span>
                                </div>
                                <p className="mt-6 text-[9px] font-bold text-slate-600 uppercase tracking-widest flex items-center gap-2">
                                    <Zap className="w-3 h-3" /> {stat.sub}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* 03. Tactical View - Analysis & Table */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
                    
                    {/* Activity Analytics */}
                    <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-[3.5rem] p-12 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
                        
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16 relative z-10">
                            <div>
                                <h3 className="text-2xl font-black text-white tracking-tight mb-2">Analyse Thermique des Flux</h3>
                                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-primary animate-ping"></div>
                                    Monitorisation de l'activité sur 30 cycles
                                </div>
                            </div>
                            <div className="flex gap-4 p-2 bg-slate-950/50 rounded-2xl border border-slate-800">
                                <button className="px-6 py-3 rounded-xl bg-primary text-white text-[9px] font-black uppercase tracking-widest shadow-xl">Tickets</button>
                                <button className="px-6 py-3 rounded-xl text-slate-500 text-[9px] font-black uppercase tracking-widest hover:text-white transition-all">Revenue</button>
                            </div>
                        </div>

                        <div className="h-[400px] w-full relative z-10">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={Array.isArray(stats?.charts?.tickets) ? stats.charts.tickets : []}>
                                    <defs>
                                        <linearGradient id="primaryGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="10 10" vertical={false} stroke="#1e293b" strokeOpacity={0.5} />
                                    <XAxis 
                                        dataKey="date" 
                                        axisLine={false} 
                                        tickLine={false} 
                                        tick={{ fontSize: 9, fontWeight: 900, fill: '#64748b', letterSpacing: 1 }}
                                        tickFormatter={(str) => (str && typeof str === 'string' && str.includes('-')) ? str.split('-')[2] : ''}
                                    />
                                    <YAxis hide domain={['auto', 'auto']} />
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '20px', padding: '20px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}
                                        itemStyle={{ fontSize: '10px', fontWeight: 900, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '2px' }}
                                        labelStyle={{ display: 'none' }}
                                    />
                                    <Area 
                                        type="natural" 
                                        dataKey="count" 
                                        stroke="#2563eb" 
                                        strokeWidth={4}
                                        fillOpacity={1} 
                                        fill="url(#primaryGrad)" 
                                        animationDuration={2000}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Quick Filters Panel */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="bg-slate-900 border border-slate-800 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden group">
                           <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] -z-10 animate-pulse"></div>
                           <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] mb-10 flex items-center gap-3">
                                <Filter className="w-4 h-4 text-primary" />
                                Filtrage Tactique
                            </h3>
                           
                           <div className="grid grid-cols-1 gap-4">
                                {[
                                    { key: 'all', label: 'Flux Global', icon: <Briefcase />, count: tickets.length, color: 'text-slate-400' },
                                    { key: 'pending', label: 'Réception / Attente', icon: <Clock />, count: tickets.filter(t => t.status === 'pending').length, color: 'text-amber-500' },
                                    { key: 'accepted', label: 'Missions Actives', icon: <PlayCircle />, count: tickets.filter(t => t.status === 'accepted').length, color: 'text-emerald-500' },
                                    { key: 'completed', label: 'Projets Archivés', icon: <CheckCircle2 />, count: tickets.filter(t => t.status === 'completed').length, color: 'text-indigo-500' },
                                ].map((f) => (
                                    <button 
                                        key={f.key}
                                        onClick={() => setFilter(f.key)}
                                        className={`flex items-center justify-between p-6 rounded-[1.5rem] border transition-all duration-500 group relative ${
                                            filter === f.key 
                                                ? 'bg-primary border-primary text-white shadow-2xl shadow-primary/30 scale-[1.02]' 
                                                : 'bg-slate-950/40 border-slate-800 text-slate-500 hover:border-primary/30'
                                        }`}
                                    >
                                        <div className="flex items-center gap-5">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${filter === f.key ? 'bg-white/20' : 'bg-slate-900 shadow-inner border border-slate-800'}`}>
                                                {f.icon}
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-widest">{f.label}</span>
                                        </div>
                                        <div className={`px-4 py-1 rounded-lg text-[10px] font-black ${filter === f.key ? 'bg-white/20' : 'bg-slate-900 border border-slate-800'}`}>
                                            {f.count}
                                        </div>
                                    </button>
                                ))}
                           </div>
                        </div>

                        <div className="bg-gradient-to-br from-indigo-600/10 to-primary/10 border border-indigo-500/20 rounded-[2.5rem] p-10 flex flex-col items-center text-center">
                            <Zap className="w-10 h-10 text-indigo-500 mb-6 animate-pulse" />
                            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-500 mb-2">Focus Performance</p>
                            <p className="text-slate-400 text-[10px] font-bold leading-relaxed max-w-[200px] uppercase tracking-widest">Le taux d'acceptation est en hausse de 4.2% sur les dernières 48h.</p>
                        </div>
                    </div>
                </div>

                {/* 04. Journal des Opérations (Table) */}
                <section className="bg-slate-900 border border-slate-800 rounded-[4rem] shadow-2xl overflow-hidden mb-24">
                     <div className="px-12 py-12 border-b border-slate-800 bg-slate-900/50 flex flex-col xl:flex-row xl:items-center justify-between gap-12">
                        <div className="flex flex-col gap-8">
                           <div className="flex items-center gap-4">
                                <button 
                                    onClick={() => setActiveTab('tickets')}
                                    className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all border ${activeTab === 'tickets' ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-white'}`}
                                >
                                    Flux de Tickets
                                </button>
                                <button 
                                    onClick={() => setActiveTab('users')}
                                    className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all border ${activeTab === 'users' ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-white'}`}
                                >
                                    Flux Humains
                                </button>
                                <button 
                                    onClick={() => setActiveTab('quotes')}
                                    className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all border ${activeTab === 'quotes' ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-white'}`}
                                >
                                    Devis & Proforma
                                </button>
                           </div>
                           <div>
                               <div className="flex items-center gap-4 mb-3">
                                    {activeTab === 'tickets' ? <History className="w-5 h-5 text-primary" /> : activeTab === 'users' ? <Users className="w-5 h-5 text-primary" /> : <FileText className="w-5 h-5 text-primary" />}
                                    <h2 className="text-3xl font-black tracking-tighter text-white">
                                        {activeTab === 'tickets' ? 'Registre Opérationnel' : activeTab === 'users' ? 'Commandement Clientèle' : 'Centre des Devis'}
                                    </h2>
                               </div>
                               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.4em] mb-1">
                                   {activeTab === 'tickets' ? 'Journalisation intelligente des flux clients' : activeTab === 'users' ? 'Gestion stratégique des partenaires et clients actifs' : 'Suivi et validation des devis proforma générés'}
                               </p>
                           </div>
                        </div>
                        
                        <div className="flex flex-col md:flex-row items-center gap-6">
                            <div className="relative group w-full md:w-[450px]">
                                <SearchIcon className="absolute left-8 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-700 group-focus-within:text-primary transition-colors" />
                                <input 
                                    type="text" 
                                    placeholder="FILTRER PAR NOM, OBJET OU IDENTIFIANT..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-6 pl-16 pr-8 text-[10px] font-black uppercase tracking-widest text-slate-400 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all placeholder:text-slate-900"
                                />
                            </div>
                        </div>
                    </div>


                    <div className="selection:bg-primary/40">
                        {activeTab === 'tickets' && (
                            <div className="overflow-x-auto">
                                <table className="table table-lg w-full border-separate border-spacing-y-2 px-8">
                                    <thead>
                                        <tr className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700 border-none">
                                            <th className="pl-10">Protagoniste Client</th>
                                            <th>Cible & Incident</th>
                                            <th className="text-center">Priorité</th>
                                            <th className="text-center">Validation État</th>
                                            <th className="text-right pr-12">Commandes</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <AnimatePresence mode="popLayout">
                                                {filteredTickets.map((ticket, i) => {
                                                    const StatusIcon = statusConfig[ticket.status]?.icon;
                                                    return (
                                                        <motion.tr 
                                                            key={ticket.id}
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: i * 0.05 }}
                                                            className="group bg-slate-950/20 hover:bg-slate-800/40 transition-all cursor-default border-none"
                                                        >
                                                            <td className="pl-10 py-8 rounded-l-[1.5rem]">
                                                                <div className="flex items-center gap-6">
                                                                    <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center font-black text-xl text-primary shadow-inner relative overflow-hidden group-hover:border-primary/40">
                                                                        {ticket.user?.avatar_url ? (
                                                                            <img src={ticket.user.avatar_url} className="w-full h-full object-cover" />
                                                                        ) : (
                                                                            <span>{ticket.user?.name?.charAt(0) || '?'}</span>
                                                                        )}
                                                                        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                                                    </div>
                                                                    <div>
                                                                        <div className="font-black text-white text-sm tracking-tight mb-1 group-hover:text-primary transition-colors">{ticket.user?.name || 'Inconnu'}</div>
                                                                        <div className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-700">{ticket.user?.email || 'N/A'}</div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="space-y-2">
                                                                    <div className="flex items-center gap-3">
                                                                        <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1 bg-slate-900 text-slate-500 rounded-lg border border-slate-800">
                                                                            {ticket.category?.name || 'LOGISTIQUE'}
                                                                        </span>
                                                                        <span className="text-[9px] font-black text-slate-800">#{ticket.id}</span>
                                                                    </div>
                                                                    <div className="font-black text-white text-sm tracking-tight max-w-[400px] truncate">{ticket.title}</div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest inline-block ${priorityConfig[ticket.priority]?.color}`}>
                                                                    {priorityConfig[ticket.priority]?.label}
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="flex flex-col items-center gap-3">
                                                                    <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl border flex items-center gap-3 ${statusConfig[ticket.status]?.bg || 'bg-slate-900'} ${statusConfig[ticket.status]?.color || 'text-slate-500'} ${statusConfig[ticket.status]?.border || 'border-slate-800'}`}>
                                                                        {StatusIcon && <StatusIcon className="w-3 h-3" />}
                                                                        {statusConfig[ticket.status]?.label || ticket.status}
                                                                    </span>
                                                                </div>
                                                            </td>
                                                    <td className="text-right pr-12 rounded-r-[1.5rem]">
                                                        <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                                            
                                                            {ticket.status === 'pending' && (
                                                                <button 
                                                                    onClick={() => handleQuickStatus(ticket.id, 'ongoing')}
                                                                    className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 border border-blue-500/20 hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center p-0"
                                                                    title="Lancer l'Analyse"
                                                                >
                                                                    <Activity className="w-4 h-4" />
                                                                </button>
                                                            )}
        
                                                            {['ongoing', 'proposed'].includes(ticket.status) && (
                                                                <button 
                                                                    onClick={() => handleQuickStatus(ticket.id, 'accepted')}
                                                                    className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 hover:bg-emerald-500 hover:text-white transition-all flex items-center justify-center p-0"
                                                                    title="Activer la Mission"
                                                                >
                                                                    <PlayCircle className="w-4 h-4" />
                                                                </button>
                                                            )}
        
                                                            <button 
                                                                onClick={() => handleDownloadQuote(ticket)}
                                                                className={`w-10 h-10 rounded-xl border transition-all flex items-center justify-center p-0 ${ticket.estimated_price ? 'bg-primary/20 text-primary border-primary/40 hover:bg-primary hover:text-white' : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-primary hover:border-primary/40'}`}
                                                                title={ticket.estimated_price ? "Télécharger le Devis" : "Générer un Devis"}
                                                            >
                                                                {ticket.estimated_price ? <FileDown className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                                                            </button>

                                                            {ticket.status === 'accepted' && (
                                                                <button 
                                                                    onClick={() => handleQuickStatus(ticket.id, 'completed')}
                                                                    className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 hover:bg-indigo-500 hover:text-white transition-all flex items-center justify-center p-0"
                                                                    title="Clôturer le Projet"
                                                                >
                                                                    <CheckCircle2 className="w-4 h-4" />
                                                                </button>
                                                            )}
        
                                                            <Link 
                                                                to={`/dashboard/tickets/${ticket.id}`}
                                                                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
                                                            >
                                                                <ChevronRight className="w-5 h-5" />
                                                            </Link>
                                                        </div>
                                                    </td>
                                                        </motion.tr>
                                                    );
                                                })}
        
                                                {filteredTickets.length === 0 && (
                                                    <tr>
                                                        <td colSpan={5} className="py-32 text-center">
                                                            <div className="flex flex-col items-center opacity-20">
                                                                <ArchiveIcon className="w-16 h-16 mb-6" />
                                                                <p className="text-[11px] font-black uppercase tracking-[0.4em]">Aucun flux détecté en base</p>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )}
                                        </AnimatePresence>
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === 'users' && (
                            <div className="overflow-x-auto">
                                <table className="table table-lg w-full border-separate border-spacing-y-2 px-8">
                                    <thead>
                                        <tr className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700 border-none">
                                            <th className="pl-10">Partenaire Client</th>
                                            <th>Email / Contact</th>
                                            <th className="text-center">Tickets</th>
                                            <th className="text-center">Date d'Arrivée</th>
                                            <th className="text-center">État / Action</th>
                                            <th className="text-right pr-12">Rôle</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <AnimatePresence mode="popLayout">
                                            {usersList.map((client, i) => (
                                                <motion.tr 
                                                    key={client.id}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: i * 0.05 }}
                                                    className="group bg-slate-950/20 hover:bg-slate-800/40 transition-all cursor-default border-none"
                                                >
                                                    <td className="pl-10 py-8 rounded-l-[1.5rem]">
                                                        <div className="flex items-center gap-6">
                                                            <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center font-black text-xl text-primary shadow-inner relative overflow-hidden group-hover:border-primary/40">
                                                                {client.avatar_url ? (
                                                                    <img src={client.avatar_url} className="w-full h-full object-cover" />
                                                                ) : (
                                                                    <span>{client.name?.charAt(0) || '?'}</span>
                                                                )}
                                                            </div>
                                                            <div>
                                                                <div className="font-black text-white text-sm tracking-tight mb-1 group-hover:text-primary transition-colors">{client.name}</div>
                                                                <div className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-700">#{client.id}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <div className="text-[11px] font-black text-slate-300 tracking-wider">
                                                            {client.email}
                                                        </div>
                                                    </td>
                                                    <td className="text-center">
                                                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-xl border border-slate-800">
                                                            <span className="text-[11px] font-black text-white">{client.tickets_count}</span>
                                                            <span className="text-[9px] font-black text-slate-700 uppercase tracking-widest">flux</span>
                                                        </div>
                                                    </td>
                                                    <td className="text-center">
                                                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                                            {client.created_at}
                                                        </div>
                                                    </td>
                                                    <td className="text-center">
                                                        <button 
                                                            onClick={() => toggleUserMutation.mutate(client.id)}
                                                            disabled={toggleUserMutation.isPending || client.id === user?.id}
                                                            className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border flex items-center gap-2 mx-auto ${client.is_active ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-rose-500/10 hover:text-rose-500 hover:border-rose-500/20' : 'bg-rose-500 text-white border-rose-500 shadow-lg shadow-rose-500/20 hover:bg-emerald-600 hover:border-emerald-600'}`}
                                                            title={client.id === user?.id ? "Vous ne pouvez pas vous désactiver" : ""}
                                                        >
                                                            <div className={`w-2 h-2 rounded-full ${client.is_active ? 'bg-emerald-500 animate-pulse' : 'bg-white'}`}></div>
                                                            {client.is_active ? 'Actif' : 'Suspendu'}
                                                        </button>
                                                    </td>
                                                    <td className="text-right pr-12 rounded-r-[1.5rem]">
                                                        <span className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest inline-block ${client.is_admin ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-slate-900 text-slate-600 border border-slate-800'}`}>
                                                            {client.is_admin ? 'Gouvernance' : 'Partenaire Client'}
                                                        </span>
                                                    </td>
                                                </motion.tr>
                                            ))}
                                        </AnimatePresence>
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === 'quotes' && (
                            <div>
                                {/* Quote Status Filters */}
                                <div className="px-12 py-6 border-b border-slate-800 flex items-center gap-4">
                                    {[
                                        { key: 'all', label: 'Tous les Devis', count: quotesList.length },
                                        { key: 'pending', label: 'En Attente', count: quotesList.filter(q => q.quote_status === 'pending').length },
                                        { key: 'accepted', label: 'Acceptés', count: quotesList.filter(q => q.quote_status === 'accepted').length },
                                        { key: 'rejected', label: 'Refusés', count: quotesList.filter(q => q.quote_status === 'rejected').length },
                                    ].map(f => (
                                        <button
                                            key={f.key}
                                            onClick={() => setQuoteFilter(f.key)}
                                            className={`px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border flex items-center gap-3 ${
                                                quoteFilter === f.key 
                                                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
                                                    : 'bg-slate-950 border-slate-800 text-slate-600 hover:text-white'
                                            }`}
                                        >
                                            {f.label}
                                            <span className={`px-2 py-0.5 rounded-lg text-[8px] ${quoteFilter === f.key ? 'bg-white/20' : 'bg-slate-900'}`}>
                                                {f.count}
                                            </span>
                                        </button>
                                    ))}
                                </div>

                                {/* Quotes Summary Stats */}
                                <div className="px-12 py-8 border-b border-slate-800/50 grid grid-cols-3 gap-8">
                                    <div className="text-center">
                                        <div className="text-3xl font-black text-white tracking-tight tabular-nums">
                                            {quotesList.reduce((sum, q) => sum + q.estimated_price, 0).toLocaleString('fr-FR')} FCFA
                                        </div>
                                        <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-1">Volume Total Émis</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-black text-emerald-500 tracking-tight tabular-nums">
                                            {quotesList.filter(q => q.quote_status === 'accepted').reduce((sum: number, q: any) => sum + q.estimated_price, 0).toLocaleString('fr-FR')} FCFA
                                        </div>
                                        <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-1">Revenue Validé</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-3xl font-black text-amber-500 tracking-tight tabular-nums">
                                            {quotesList.filter(q => q.quote_status === 'pending').reduce((sum: number, q: any) => sum + q.estimated_price, 0).toLocaleString('fr-FR')} FCFA
                                        </div>
                                        <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest mt-1">En Cours de Validation</div>
                                    </div>
                                </div>

                                {/* Quotes Table */}
                                <div className="overflow-x-auto">
                                    <table className="table table-lg w-full border-separate border-spacing-y-2 px-8">
                                        <thead>
                                            <tr className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700 border-none">
                                                <th className="pl-10">Client</th>
                                                <th>Projet & Réf.</th>
                                                <th className="text-center">Montant</th>
                                                <th className="text-center">Statut Devis</th>
                                                <th className="text-center">Date</th>
                                                <th className="text-right pr-12">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <AnimatePresence mode="popLayout">
                                                {quotesList
                                                    .filter(q => quoteFilter === 'all' || q.quote_status === quoteFilter)
                                                    .map((quote, i) => (
                                                    <motion.tr 
                                                        key={quote.id}
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: i * 0.05 }}
                                                        className="group bg-slate-950/20 hover:bg-slate-800/40 transition-all cursor-default border-none"
                                                    >
                                                        <td className="pl-10 py-8 rounded-l-[1.5rem]">
                                                            <div className="flex items-center gap-6">
                                                                <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center font-black text-xl text-primary shadow-inner relative overflow-hidden group-hover:border-primary/40">
                                                                    {quote.user?.avatar_url ? (
                                                                        <img src={quote.user.avatar_url} className="w-full h-full object-cover" />
                                                                    ) : (
                                                                        <span>{quote.user?.name?.charAt(0) || '?'}</span>
                                                                    )}
                                                                </div>
                                                                <div>
                                                                    <div className="font-black text-white text-sm tracking-tight mb-1 group-hover:text-primary transition-colors">{quote.user?.name || 'Inconnu'}</div>
                                                                    <div className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-700">{quote.user?.email}</div>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div className="space-y-2">
                                                                <div className="flex items-center gap-3">
                                                                    <span className="text-[9px] font-black text-slate-800">DEV-{String(quote.id).padStart(4, '0')}</span>
                                                                </div>
                                                                <div className="font-black text-white text-sm tracking-tight max-w-[300px] truncate">{quote.title}</div>
                                                                {quote.solution_details && (
                                                                    <div className="text-[9px] font-bold text-slate-600 max-w-[300px] truncate">{quote.solution_details}</div>
                                                                )}
                                                            </div>
                                                        </td>
                                                        <td className="text-center">
                                                            <div className="text-xl font-black text-white tracking-tight tabular-nums">
                                                                {quote.estimated_price?.toLocaleString('fr-FR')} FCFA
                                                            </div>
                                                        </td>
                                                        <td className="text-center">
                                                            <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-5 py-2.5 rounded-xl border inline-flex items-center gap-2 ${
                                                                quote.quote_status === 'accepted' 
                                                                    ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                                                                    : quote.quote_status === 'rejected' 
                                                                        ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' 
                                                                        : 'bg-amber-500/10 text-amber-500 border-amber-500/20'
                                                            }`}>
                                                                {quote.quote_status === 'accepted' && <CheckCircle2 className="w-3 h-3" />}
                                                                {quote.quote_status === 'rejected' && <XCircle className="w-3 h-3" />}
                                                                {quote.quote_status === 'pending' && <Clock className="w-3 h-3" />}
                                                                {quote.quote_status === 'accepted' ? 'Validé' : quote.quote_status === 'rejected' ? 'Refusé' : 'En Attente'}
                                                            </span>
                                                        </td>
                                                        <td className="text-center">
                                                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                                                {quote.updated_at}
                                                            </div>
                                                        </td>
                                                        <td className="text-right pr-12 rounded-r-[1.5rem]">
                                                            <div className="flex items-center justify-end gap-3">
                                                                <button 
                                                                    onClick={() => window.open(`${axios.defaults.baseURL}/api/tickets/${quote.id}/quote`, '_blank')}
                                                                    className="w-10 h-10 rounded-xl bg-primary/10 text-primary border border-primary/30 hover:bg-primary hover:text-white transition-all flex items-center justify-center p-0"
                                                                    title="Télécharger le PDF"
                                                                >
                                                                    <FileDown className="w-4 h-4" />
                                                                </button>
                                                                <Link 
                                                                    to={`/dashboard/tickets/${quote.id}`}
                                                                    className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
                                                                >
                                                                    <ChevronRight className="w-5 h-5" />
                                                                </Link>
                                                            </div>
                                                        </td>
                                                    </motion.tr>
                                                ))}

                                                {quotesList.filter(q => quoteFilter === 'all' || q.quote_status === quoteFilter).length === 0 && (
                                                    <tr>
                                                        <td colSpan={6} className="py-32 text-center">
                                                            <div className="flex flex-col items-center opacity-20">
                                                                <FileText className="w-16 h-16 mb-6" />
                                                                <p className="text-[11px] font-black uppercase tracking-[0.4em]">Aucun devis généré pour l'instant</p>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )}
                                            </AnimatePresence>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </div>
    );
}
