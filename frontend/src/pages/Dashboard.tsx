import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    LayoutDashboard, 
    PlusCircle, 
    Clock, 
    CheckCircle2, 
    MessageSquare,
    ExternalLink,
    Search,
    Shield,
    BarChart3
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import axios from '../lib/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';

interface Ticket {
    id: number;
    title: string;
    description: string;
    status: string;
    priority: string;
    created_at: string;
    category?: { id: number; name: string };
}

const statusLabels: Record<string, { label: string; className: string }> = {
    pending: { label: 'En attente', className: 'bg-amber-500/10 text-amber-500 border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]' },
    ongoing: { label: 'En analyse', className: 'bg-blue-500/10 text-blue-500 border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]' },
    proposed: { label: 'Proposition', className: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.1)]' },
    accepted: { label: 'Accepté', className: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]' },
    completed: { label: 'Terminé', className: 'bg-slate-500/10 text-slate-500 border-slate-500/20' },
    rejected: { label: 'Refusé', className: 'bg-rose-500/10 text-rose-500 border-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.1)]' },
};

const priorityLabels: Record<string, { label: string; className: string }> = {
    low: { label: 'Basse', className: 'text-slate-400 border-slate-200' },
    normal: { label: 'Normale', className: 'text-blue-500 border-blue-200' },
    urgent: { label: 'Urgente', className: 'text-rose-500 border-rose-200' },
};

export default function Dashboard() {
    const { user, isLoading: authLoading } = useAuth();
    
    const { data: tickets = [], isLoading: ticketsLoading } = useQuery<Ticket[]>({
        queryKey: ['tickets'],
        queryFn: async () => {
            const res = await axios.get('/api/tickets');
            return Array.isArray(res.data) ? res.data : (res.data.data || []);
        },
        enabled: !!user
    });

    const loading = authLoading || (ticketsLoading && tickets.length === 0);

    if ((user?.is_admin as any) === true || (user?.is_admin as any) === 1 || (user?.is_admin as any) === '1') {
        return <Navigate to="/admin" replace />;
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950">
                <Navbar />
                <div className="max-w-7xl mx-auto px-6 py-12 animate-pulse">
                    <div className="h-16 w-64 bg-base-300 rounded-2xl mb-12"></div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                        {[1, 2, 3, 4].map(n => <div key={n} className="h-40 bg-base-300 rounded-3xl"></div>)}
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        <div className="lg:col-span-2 space-y-6">
                            {[1, 2, 3].map(n => <div key={n} className="h-32 bg-base-300 rounded-3xl"></div>)}
                        </div>
                        <div className="h-80 bg-base-300 rounded-3xl"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="min-h-screen bg-slate-950 selection:bg-primary/20 selection:text-primary text-slate-200">
            <Navbar />

            <motion.main 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="max-w-7xl mx-auto px-6 py-12"
            >
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-base-content mb-2">
                            Bonjour, <span className="text-primary">{user.name?.split(' ')[0] || 'Ami'}</span>
                        </h1>
                        <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] flex items-center gap-2">
                           Client Premium • Espace de Gestion Sécurisé
                        </p>
                    </div>
                    
                    <Link to="/dashboard/tickets/new" className="btn btn-primary btn-lg rounded-full shadow-2xl shadow-primary/20 px-10 group font-bold">
                        <PlusCircle className="w-5 h-5 mr-3 group-hover:rotate-180 transition-transform duration-500" />
                        Nouveau Projet
                    </Link>
                </div>

                {/* KPI Section */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {[
                        { label: 'Projets actifs', value: tickets.filter((t) => !['completed', 'rejected'].includes(t.status)).length, icon: <Clock className="w-6 h-6" />, color: 'blue' },
                        { label: 'En analyse', value: tickets.filter((t) => t.status === 'ongoing').length, icon: <Search className="w-6 h-6" />, color: 'indigo' },
                        { label: 'Solutions livrées', value: tickets.filter((t) => t.status === 'completed').length, icon: <CheckCircle2 className="w-6 h-6" />, color: 'emerald' },
                        { label: 'Score Urgent', value: tickets.filter((t) => t.priority === 'urgent').length, icon: <BarChart3 className="w-6 h-6" />, color: 'rose' },
                    ].map((stat) => (
                        <div key={stat.label} className="bg-slate-900/50 border border-slate-800 p-8 rounded-[2rem] flex flex-col items-center text-center group transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(37,99,235,0.1)]">
                            <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg">
                                {stat.icon}
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1">{stat.label}</p>
                            <p className="text-3xl font-black text-white">{stat.value}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex items-center justify-between px-2">
                            <h2 className="text-2xl font-black tracking-tight text-white flex items-center gap-3">
                                <LayoutDashboard className="w-6 h-6 text-primary" />
                                Suivi des Demandes
                            </h2>
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-900 border border-slate-800 px-4 py-2 rounded-full">{tickets.length} Demandes</span>
                        </div>

                        <div className="space-y-4">
                            {tickets.length === 0 ? (
                                <div className="bg-base-100 border border-base-300 border-dashed rounded-[2.5rem] p-20 text-center">
                                    <div className="w-20 h-20 bg-base-200 rounded-3xl flex items-center justify-center mx-auto mb-8">
                                        <PlusCircle className="w-10 h-10 text-base-300" />
                                    </div>
                                    <h3 className="text-2xl font-black text-slate-300 mb-4 uppercase tracking-tighter">Aucune demande en cours</h3>
                                    <p className="text-slate-400 max-w-xs mx-auto mb-10 text-xs font-bold uppercase tracking-widest leading-loose">Notre équipe est prête à transformer vos idées en réalité digitale.</p>
                                    <Link to="/dashboard/tickets/new" className="btn btn-primary rounded-full px-12 font-bold shadow-xl shadow-primary/20">Lancer un projet</Link>
                                </div>
                            ) : (
                                tickets.map((ticket, idx) => (
                                    <motion.div
                                        key={ticket.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                    >
                                        <Link 
                                            to={`/dashboard/tickets/${ticket.id}`} 
                                            className="bg-slate-900/50 border border-slate-800 rounded-[1.5rem] p-6 flex flex-col md:flex-row items-center gap-6 group hover:border-primary/50 hover:shadow-lg transition-all"
                                        >
                                            <div className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shrink-0 border border-slate-700 shadow-inner">
                                                {ticket.category?.name?.includes('Web') ? '🌐' : '📱'}
                                            </div>
                                            
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-4 mb-1">
                                                    <h3 className="font-black text-lg text-base-content group-hover:text-primary transition-colors truncate">
                                                        {ticket.title}
                                                    </h3>
                                                    <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${statusLabels[ticket.status]?.className}`}>
                                                        {statusLabels[ticket.status]?.label}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-slate-500 font-medium truncate max-w-md">
                                                    {ticket.description}
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-6 shrink-0">
                                                <div className="flex flex-col items-end gap-1">
                                                    <span className={`text-[10px] font-black uppercase tracking-widest border px-3 py-1 rounded-full ${priorityLabels[ticket.priority]?.className}`}>
                                                        {priorityLabels[ticket.priority]?.label}
                                                    </span>
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">
                                                        {new Date(ticket.created_at).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                                                    </span>
                                                </div>
                                                <div className="w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all bg-slate-800 border border-slate-700">
                                                    <ExternalLink className="w-4 h-4" />
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden group">
                           <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[40px] -translate-y-1/2 translate-x-1/2"></div>
                            
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform">
                                    <MessageSquare className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-2xl font-black tracking-tight mb-4 leading-tight">Support Dédié <br />Haute Disponibilité</h3>
                                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-10 leading-loose">
                                    Nos experts sont à votre disposition pour assurer le succès de vos projets.
                                </p>
                                <a 
                                    href="#" 
                                    className="btn btn-primary w-full rounded-2xl h-16 font-bold shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all"
                                >
                                    Contacter un Expert
                                </a>
                            </div>
                        </div>

                        <div className="bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-10">
                            <h4 className="font-black uppercase text-[10px] tracking-[0.3em] text-slate-500 mb-8">Performance Metrics</h4>
                            <div className="space-y-8">
                                {[
                                    { label: 'Disponibilité', value: '100%', icon: <Shield className="w-5 h-5" />, color: 'emerald' },
                                    { label: 'Sécurité', value: 'Activée', icon: <PlusCircle className="w-5 h-5" />, color: 'primary' },
                                    { label: 'Temps Réponse', value: 'Expert', icon: <Search className="w-5 h-5" />, color: 'indigo' },
                                ].map((info) => (
                                    <div key={info.label} className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-400">
                                                {info.icon}
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{info.label}</span>
                                        </div>
                                        <span className="font-black text-[10px] uppercase tracking-widest text-primary">{info.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.main>
        </div>
    );
}
