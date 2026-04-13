import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    ChevronLeft, 
    Shield, 
    Clock, 
    CheckCircle2, 
    FileText,
    Calendar,
    Smartphone,
    Download,
    Send,
    Activity,
    Layers,
    PlayCircle,
    XCircle,
    Building,
    Paperclip,
    ArrowRight,
    Zap,
    History,
    ShieldCheck,
    Settings,
    DollarSign,
    Star,
    MessageSquare
} from 'lucide-react';
import axios from '../lib/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import TicketChat from '../components/TicketChat';
import NProgress from 'nprogress';
import toast, { Toaster } from 'react-hot-toast';

interface Proposal {
    id: number;
    content: string;
    price: number;
    estimated_time: string;
    status: 'pending' | 'accepted' | 'rejected';
}

interface Attachment {
    id: number;
    filename: string;
    file_path: string;
    file_url?: string;
    mime_type: string;
}

interface Ticket {
    id: number;
    title: string;
    description: string;
    status: string;
    priority: string;
    client_phone: string;
    contact_method: string;
    company_name?: string;
    created_at: string;
    estimated_price?: number;
    solution_details?: string;
    category: { id: number; name: string };
    proposals: Proposal[];
    attachments: Attachment[];
    user: { id: number; name: string; email: string; avatar_url: string | null };
}

const statusConfig: Record<string, { label: string; icon: React.ElementType; color: string; bg: string; border: string }> = {
    pending: { label: 'Réception / Analyse', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
    ongoing: { label: 'Audit Expert', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    proposed: { label: 'Proposition Émise', icon: Layers, color: 'text-indigo-500', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' },
    accepted: { label: 'Mission Active', icon: PlayCircle, color: 'text-emerald-500', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    completed: { label: 'Clôturé / Succès', icon: CheckCircle2, color: 'text-slate-500', bg: 'bg-slate-500/10', border: 'border-slate-500/20' },
    rejected: { label: 'Refusé / Annulé', icon: XCircle, color: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
};

const priorityLabels: Record<string, { label: string; className: string }> = {
    low: { label: 'Standard', className: 'text-slate-500 border-slate-800 bg-slate-900' },
    normal: { label: 'Prioritaire', className: 'text-blue-500 border-blue-500/20 bg-blue-500/10' },
    urgent: { label: 'Urgent / Critique', className: 'text-rose-500 border-rose-500/20 bg-rose-500/10 animate-pulse' },
};

export default function TicketDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [ticket, setTicket] = useState<Ticket | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    
    // Proposal form state (Admin only)
    const [proposalContent, setProposalContent] = useState('');
    const [proposalPrice, setProposalPrice] = useState('');
    const [proposalTime, setProposalTime] = useState('');

    // Review state
    const [rating, setRating] = useState(5);
    const [reviewComment, setReviewComment] = useState('');
    const [reviewSubmitted, setReviewSubmitted] = useState(false);

    const handleReviewSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await axios.post('/api/reviews', {
                ticket_id: id,
                rating,
                comment: reviewComment
            });
            setReviewSubmitted(true);
            toast.success('Merci pour votre avis !');
        } catch (_) {
            toast.error("Échec de l'envoi de l'avis");
        } finally {
            setSubmitting(false);
        }
    };

    const handlePayment = async (proposalId: number) => {
        setSubmitting(true);
        try {
            const res = await axios.post(`/api/proposals/${proposalId}/checkout`);
            if (res.data.url) {
                window.location.href = res.data.url;
            }
        } catch (_) {
            toast.error("Échec de l'initialisation du paiement");
        } finally {
            setSubmitting(false);
        }
    };

    const fetchTicket = () => {
        axios.get(`/api/tickets/${id}`)
            .then(res => {
                setTicket(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
                toast.error('Erreur lors du chargement du ticket');
            });
    };

    useEffect(() => {
        fetchTicket();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const handleUpdateStatus = async (status: string) => {
        try {
            NProgress.start();
            await axios.put(`/api/tickets/${id}`, { status });
            fetchTicket();
            toast.success(`Statut mis à jour : ${statusConfig[status].label}`);
        } catch (_) {
            toast.error('Erreur de mise à jour');
        } finally {
            NProgress.done();
        }
    };

    const handleCreateProposal = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            NProgress.start();
            await axios.post(`/api/tickets/${id}/proposals`, {
                content: proposalContent,
                price: parseFloat(proposalPrice),
                estimated_time: proposalTime
            });
            await handleUpdateStatus('proposed');
            fetchTicket();
            toast.success('Proposition transmise au client');
            setProposalContent('');
            setProposalPrice('');
            setProposalTime('');
        } catch (_) {
            toast.error('Erreur lors de la création de la proposition');
        } finally {
            setSubmitting(false);
            NProgress.done();
        }
    };

    const handleActionProposal = async (proposalId: number, status: 'accepted' | 'rejected') => {
        try {
            NProgress.start();
            await axios.patch(`/api/proposals/${proposalId}`, { status });
            fetchTicket();
            toast.success(status === 'accepted' ? 'Mission acceptée !' : 'Offre déclinée');
        } catch (_) {
            toast.error('Erreur lors de l\'action');
        } finally {
            NProgress.done();
        }
    };

    const handleDownloadInvoice = async () => {
        try {
            NProgress.start();
            const response = await axios.get(`/api/tickets/${id}/invoice`, {
                responseType: 'blob'
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `facture-digifix-${id}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (_) {
            toast.error('Échec du téléchargement de la facture');
        } finally {
            NProgress.done();
        }
    };

    const handleDownloadQuote = async () => {
        window.open(`${axios.defaults.baseURL}/api/tickets/${id}/quote`, '_blank');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-6">
                <div className="w-16 h-16 border-b-2 border-primary rounded-full animate-spin"></div>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-600">Scan des flux de données...</p>
            </div>
        );
    }

    if (!ticket) return null;

    const activeProposal = ticket.proposals?.find(p => p.status !== 'rejected');
    const isAdmin = user?.is_admin;
    const currentStatus = statusConfig[ticket.status] || statusConfig.pending;
    const StatusIcon = currentStatus.icon;
    const currentPriority = priorityLabels[ticket.priority] || priorityLabels.normal;

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-primary/20 pb-24">
            <Toaster />
            <Navbar />

            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="max-w-7xl mx-auto px-6 py-16"
            >
                {/* 01. Strategic Header */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20 px-4">
                    <div className="flex items-center gap-8">
                        <button 
                            onClick={() => navigate(isAdmin ? '/admin' : '/dashboard')}
                            className="group w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-primary transition-all duration-300 shadow-xl"
                        >
                            <ChevronLeft className="w-6 h-6 text-slate-500 group-hover:text-primary transition-colors" />
                        </button>
                        <div>
                            <div className="flex items-center gap-4 mb-3">
                                <h1 className="text-4xl font-black text-white tracking-tighter uppercase leading-none">Projet #{ticket.id}</h1>
                                <div className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border flex items-center gap-3 ${currentStatus.bg} ${currentStatus.color} ${currentStatus.border}`}>
                                    <StatusIcon className="w-4 h-4" />
                                    {currentStatus.label}
                                </div>
                            </div>
                            <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">
                                <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Initié le {new Date(ticket.created_at).toLocaleDateString()}</span>
                                <span className="h-4 w-px bg-slate-800"></span>
                                <span className={(currentPriority.className || '') + " px-3 py-1 rounded-lg border"}>
                                    {currentPriority.label}
                                </span>
                            </div>
                        </div>
                    </div>

                    {isAdmin && (
                        <div className="flex items-center gap-4">
                             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2 flex gap-1">
                                {['pending', 'ongoing', 'accepted', 'completed'].map(s => (
                                    <button 
                                        key={s}
                                        onClick={() => handleUpdateStatus(s)}
                                        className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${ticket.status === s ? 'bg-primary text-white shadow-lg' : 'text-slate-600 hover:text-slate-300'}`}
                                    >
                                        {(statusConfig[s]?.label || s).split('/')[0]}
                                    </button>
                                ))}
                             </div>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Side: Mission Specs */}
                    <div className="lg:col-span-8 space-y-12">
                        
                        {/* 02. Mission Specs Card */}
                        <div className="bg-slate-900 border border-slate-800 rounded-[3.5rem] p-12 shadow-2xl relative overflow-hidden group">
                             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] group-hover:bg-primary/10 transition-all"></div>
                             
                             <div className="flex items-center justify-between mb-12 relative z-10">
                                <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 flex items-center gap-4">
                                    <Shield className="w-5 h-5 text-primary" />
                                    Spécifications de la Mission
                                </h2>
                                <div className="text-[10px] font-black px-4 py-2 bg-slate-950 rounded-xl border border-slate-800 text-slate-500 group-hover:text-primary transition-colors">
                                    CAT_{ticket.category?.name?.toUpperCase() || 'GENERAL'}
                                </div>
                             </div>

                             <h3 className="text-3xl font-black text-white tracking-tight mb-8 leading-tight group-hover:translate-x-2 transition-transform duration-500">
                                {ticket.title}
                             </h3>

                             <div className="prose prose-invert max-w-none mb-12">
                                 <p className="text-slate-400 font-medium text-lg leading-relaxed whitespace-pre-wrap opacity-80 group-hover:opacity-100 transition-opacity">
                                    {ticket.description}
                                 </p>
                             </div>

                             {ticket.attachments?.length > 0 && (
                                <div className="pt-10 border-t border-slate-800 space-y-6">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-600 flex items-center gap-3">
                                        <Paperclip className="w-4 h-4" /> Pièces Jointes Techniques
                                    </h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {ticket.attachments.map(att => (
                                            <a 
                                                 key={att.id}
                                                 href={att.file_url || `/storage/${att.file_path}`} 
                                                 target="_blank" 
                                                 rel="noreferrer"
                                                 className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-2xl hover:border-primary/50 group/item transition-all"
                                            >
                                                <div className="flex items-center gap-4 truncate">
                                                    <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-slate-700 group-hover/item:text-primary transition-colors">
                                                        <FileText className="w-5 h-5" />
                                                    </div>
                                                    <span className="text-[10px] font-black uppercase tracking-widest truncate">{att.filename}</span>
                                                </div>
                                                <Download className="w-4 h-4 text-slate-800 group-hover/item:text-white" />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                             )}
                        </div>

                        {/* 03. Interaction Hub */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 flex flex-col">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500">
                                        <Smartphone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Protocole de Contact</h4>
                                        <p className="text-sm font-black text-white">{ticket.client_phone || 'Non renseigné'}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 mb-10">
                                    <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500">
                                        <Building className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Organisation / Corporate</h4>
                                        <p className="text-sm font-black text-white">{ticket.company_name || 'Projet Particulier'}</p>
                                    </div>
                                </div>
                                <div className="mt-auto pt-8 border-t border-slate-800 flex items-center justify-between">
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-600">Canal Préféré: {(ticket.contact_method || 'email').toUpperCase()}</span>
                                    <a 
                                        href={`https://wa.me/${(ticket.client_phone || '').replace(/\D/g, '')}?text=Bonjour, je vous contacte à propos du projet #${ticket.id}`} 
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-primary rounded-full px-8 h-12 text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20"
                                    >
                                        Lancer Chat Expert
                                    </a>
                                </div>
                            </div>

                            <div className="bg-slate-900 border border-slate-800 rounded-[2.5rem] p-10 relative overflow-hidden group">
                                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-primary/5 blur-[40px]"></div>
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-8 flex items-center gap-3">
                                    <UserIcon className="w-4 h-4 text-primary" /> Détails Demandeur
                                </h4>
                                <div className="flex items-center gap-6 mb-8">
                                    <div className="w-16 h-16 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-primary font-black text-2xl shadow-inner relative overflow-hidden">
                                        {ticket.user?.avatar_url ? (
                                            <img src={ticket.user.avatar_url} className="w-full h-full object-cover" alt="Avatar" />
                                        ) : (
                                            <span>{ticket.user?.name?.charAt(0) || '?'}</span>
                                        )}
                                        <div className="absolute inset-0 bg-primary/5"></div>
                                    </div>
                                    <div>
                                        <p className="text-lg font-black text-white leading-tight mb-1">{ticket.user?.name || 'Inconnu'}</p>
                                        <p className="text-[9px] font-black uppercase tracking-widest text-slate-600 mb-3">{ticket.user?.email || 'N/A'}</p>
                                        <div className="inline-flex px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg text-[8px] font-black uppercase tracking-widest text-slate-500">Client Certifié</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* 3.2 Internal Chat System */}
                        <div className="mb-20">
                            <div className="flex items-center gap-6 mb-10 pl-4">
                                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                    <MessageSquare className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-white uppercase tracking-tighter">Centre de Dialogue</h3>
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Échangez en temps réel avec votre expert technique</p>
                                </div>
                            </div>
                            <TicketChat ticketId={id!} isAdmin={isAdmin} />
                        </div>

                        {/* 3.5 Client Feedback System (Only if completed) */}
                        {ticket.status === 'completed' && !isAdmin && !reviewSubmitted && (
                            <motion.section 
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-gradient-to-br from-primary/10 to-indigo-500/10 border-2 border-primary/20 rounded-[3rem] p-12 shadow-2xl"
                            >
                                <div className="flex items-center gap-6 mb-10">
                                    <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                                        <Star className="w-8 h-8 fill-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-white uppercase tracking-tighter">Votre Avis Expertise</h3>
                                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Partagez votre expérience sur la résolution de ce flux</p>
                                    </div>
                                </div>

                                <form onSubmit={handleReviewSubmit} className="space-y-8">
                                    <div className="flex items-center gap-4">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRating(star)}
                                                className="transition-all hover:scale-125"
                                            >
                                                <Star 
                                                    className={`w-10 h-10 ${star <= rating ? 'fill-amber-500 text-amber-500' : 'text-slate-800'}`} 
                                                />
                                            </button>
                                        ))}
                                    </div>

                                    <textarea
                                        value={reviewComment}
                                        onChange={(e) => setReviewComment(e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-800 p-6 rounded-2xl min-h-[120px] text-slate-300 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-slate-800"
                                        placeholder="Comment s'est passée votre expérience avec DigiFix ?"
                                        required
                                    />

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="btn btn-primary btn-lg rounded-full px-12 font-black uppercase tracking-widest"
                                    >
                                        Émettre mon Avis
                                    </button>
                                </form>
                            </motion.section>
                        )}

                        {reviewSubmitted && (
                             <div className="bg-emerald-500/10 border-2 border-emerald-500/20 rounded-[3rem] p-12 text-center">
                                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-6" />
                                <h3 className="text-xl font-black text-white uppercase tracking-tighter">Merci pour votre confiance !</h3>
                                <p className="text-slate-400 font-bold text-sm tracking-tight mt-2">Votre avis a été enregistré et aidera d'autres partenaires.</p>
                             </div>
                        )}

                        {/* 04. Admin Workspace: Proposal Creation */}
                        {isAdmin && ticket.status !== 'completed' && !activeProposal && (
                            <section className="bg-slate-900 border-2 border-primary/20 rounded-[3.5rem] p-12 shadow-2xl relative overflow-hidden">
                                 <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px]"></div>
                                 <div className="flex items-center justify-between mb-12 relative z-10">
                                    <h3 className="text-xl font-black text-white tracking-tighter uppercase flex items-center gap-4">
                                        <Settings className="w-6 h-6 text-primary" />
                                        Espace de Proposition Expertise
                                    </h3>
                                    <div className="text-[9px] font-black px-4 py-2 bg-primary/10 rounded-xl border border-primary/20 text-primary uppercase tracking-[0.3em]">Module Administrateur</div>
                                 </div>

                                 <form onSubmit={handleCreateProposal} className="space-y-10 relative z-10">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 pl-2">Analyse & Solution Technique</label>
                                        <textarea 
                                            value={proposalContent}
                                            onChange={(e) => setProposalContent(e.target.value)}
                                            className="w-full bg-slate-950 border border-slate-800 p-8 rounded-[2rem] min-h-[250px] text-slate-300 font-medium text-lg focus:outline-none focus:border-primary transition-all placeholder:text-slate-800"
                                            placeholder="Décrivez ici la solution proposée, les étapes techniques et l'engagement de DigiFix..."
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 pl-2">Honoraires (FCFA)</label>
                                            <div className="relative flex items-center">
                                                <DollarSign className="absolute left-6 w-5 h-5 text-slate-700" />
                                                <input 
                                                    type="number"
                                                    value={proposalPrice}
                                                    onChange={(e) => setProposalPrice(e.target.value)}
                                                    className="w-full bg-slate-950 border border-slate-800 pl-16 pr-8 py-5 rounded-2xl text-lg font-black text-white focus:outline-none focus:border-primary transition-all"
                                                    placeholder="0.00"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500 pl-2">Délai de Livraison Estimé</label>
                                            <div className="relative flex items-center">
                                                <Clock className="absolute left-6 w-5 h-5 text-slate-700" />
                                                <input 
                                                    type="text"
                                                    value={proposalTime}
                                                    onChange={(e) => setProposalTime(e.target.value)}
                                                    className="w-full bg-slate-950 border border-slate-800 pl-16 pr-8 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] text-white focus:outline-none focus:border-primary transition-all"
                                                    placeholder="EX: 48 HEURES / 5 JOURS"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end pt-8">
                                        <button 
                                            type="submit" 
                                            disabled={submitting}
                                            className="btn btn-primary btn-lg rounded-full px-12 h-20 font-black uppercase tracking-[0.3em] shadow-2xl shadow-primary/40 group relative overflow-hidden"
                                        >
                                            <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 skew-x-12"></div>
                                            {submitting ? <span className="loading loading-spinner"></span> : (
                                                <span className="flex items-center gap-4">Émettre la Proposition <Send className="w-5 h-5 group-hover:translate-x-2 transition-transform" /></span>
                                            )}
                                        </button>
                                    </div>
                                 </form>
                            </section>
                        )}
                    </div>

                    {/* Right Side: Timeline & Active Offer */}
                    <div className="lg:col-span-4 space-y-12">
                        
                        {/* 05. The Active Proposal (Visible to both but different controls) */}
                        <AnimatePresence mode="wait">
                            {activeProposal ? (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className={`relative rounded-[3rem] overflow-hidden shadow-2xl ${
                                        activeProposal.status === 'accepted' 
                                            ? 'bg-emerald-600 text-white' 
                                            : 'bg-indigo-600 text-white'
                                    }`}
                                >
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px]"></div>
                                    
                                    <div className="px-10 py-8 bg-black/10 flex items-center justify-between relative z-10 border-b border-white/10">
                                        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-3">
                                            <Zap className="w-5 h-5" /> Proposition Expert
                                        </h3>
                                        <div className="badge badge-outline text-[8px] font-black border-white/30 text-white uppercase px-3 py-3">
                                            {activeProposal.status === 'accepted' ? 'Validé' : 'En attente'}
                                        </div>
                                    </div>

                                    <div className="p-10 space-y-10 relative z-10">
                                        <div className="space-y-4">
                                            <p className="text-[9px] font-black uppercase tracking-widest opacity-60">Solution Technique</p>
                                            <p className="font-bold leading-relaxed text-sm">{activeProposal.content}</p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-8 pt-10 border-t border-white/10">
                                            <div>
                                                <p className="text-[8px] font-black uppercase tracking-widest opacity-60 mb-2">Investissement</p>
                                                <div className="text-4xl font-black tracking-tighter tabular-nums">{activeProposal.price} FCFA</div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[8px] font-black uppercase tracking-widest opacity-60 mb-2">Target Time</p>
                                                <div className="text-xl font-black italic uppercase tracking-tighter">{activeProposal.estimated_time}</div>
                                            </div>
                                        </div>

                                        {/* Proforma Quote (Visible before acceptance or after) */}
                                        {ticket.estimated_price && (
                                            <div className="flex gap-4">
                                                <button 
                                                    onClick={() => window.open(`${import.meta.env.VITE_API_BASE_URL || ''}/api/tickets/${id}/invoice`, '_blank')}
                                                    className="flex-1 btn btn-outline border-slate-700 text-white rounded-2xl h-14 font-black uppercase tracking-widest text-[10px] hover:bg-slate-800"
                                                >
                                                    Facture PDF
                                                </button>
                                                {activeProposal && activeProposal.status === 'accepted' && (
                                                    <button 
                                                        onClick={() => handlePayment(activeProposal.id)}
                                                        disabled={submitting}
                                                        className="flex-1 btn bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl h-14 font-black uppercase tracking-widest text-[10px] shadow-lg shadow-emerald-500/20"
                                                    >
                                                        Payer avec FedaPay
                                                    </button>
                                                )}
                                            </div>
                                        )}

                                        {/* Action Buttons for Client */}
                                        {!isAdmin && activeProposal.status === 'pending' && (
                                            <div className="flex flex-col gap-4">
                                                <button 
                                                    onClick={() => handleActionProposal(activeProposal.id, 'accepted')}
                                                    className="w-full h-16 bg-white text-indigo-600 rounded-2xl font-black uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all text-[11px] group"
                                                >
                                                    Accepter & Lancer <ArrowRight className="inline w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                                </button>
                                                <button 
                                                     onClick={() => handleActionProposal(activeProposal.id, 'rejected')}
                                                     className="text-[10px] font-black uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity"
                                                >
                                                    Refuser l'offre
                                                </button>
                                            </div>
                                        )}
                                        
                                        {/* Invoicing for accepted offers */}
                                        {activeProposal.status === 'accepted' && (
                                            <div className="space-y-4 pt-4">
                                                <div className="bg-white/20 p-6 rounded-2xl flex items-center justify-center gap-4 border border-white/20">
                                                    <ShieldCheck className="w-6 h-6" />
                                                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Paiement Sécurisé Activé</span>
                                                </div>
                                                <button 
                                                    onClick={handleDownloadInvoice}
                                                    className="w-full h-14 border-2 border-white/30 hover:bg-white hover:text-emerald-600 rounded-2xl font-black uppercase tracking-widest transition-all text-[10px] flex items-center justify-center gap-4"
                                                >
                                                    <Download className="w-5 h-5" /> Facture PDF Expertise
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="bg-slate-900 border-2 border-slate-800 border-dashed rounded-[3rem] p-12 text-center flex flex-col items-center">
                                    <div className="w-16 h-16 bg-slate-950 rounded-3xl flex items-center justify-center text-slate-800 mb-8 border border-slate-900">
                                        <History className="w-8 h-8 opacity-20" />
                                    </div>
                                    <h4 className="text-xl font-black text-slate-200 tracking-tighter uppercase mb-4">Analyse en cours</h4>
                                    <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest leading-loose max-w-[200px]">
                                        {isAdmin 
                                            ? "Utilisez l'espace de travail ci-dessous pour émettre une proposition technique au client." 
                                            : "Un expert DigiFix analyse actuellement vos flux techniques pour émettre une proposition sur-mesure."}
                                    </p>
                                </div>
                            )}
                        </AnimatePresence>

                        {/* 06. Strategic Journey (Timeline) */}
                        <div className="bg-slate-900 border border-slate-800 rounded-[3rem] p-10 shadow-xl space-y-10 relative overflow-hidden">
                             <div className="absolute top-0 left-0 w-1 h-full bg-primary/20"></div>
                             <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 pl-4 flex items-center gap-3">
                                <Activity className="w-4 h-4 text-primary" />
                                Journal de Bord
                             </h3>

                             <div className="space-y-10 pl-6">
                                {[
                                    { step: '01', title: 'Soumission Client', sub: `Projet #${ticket.id} ouvert`, date: new Date(ticket.created_at || Date.now()).toLocaleDateString(), status: 'done' },
                                    { step: '02', title: 'Audit Sûreté', sub: 'Analyse automatisée', date: 'Vérifié', status: 'done' },
                                    { step: '03', title: 'Proposition Expert', sub: activeProposal ? 'Émise' : 'En calcul', date: activeProposal ? 'OK' : '...', status: activeProposal ? 'done' : 'doing' },
                                    { step: '04', title: 'Déploiement / Résolution', sub: ticket.status === 'completed' ? 'Opération Terminé' : 'En attente validation', date: ticket.status === 'completed' ? 'OK' : '...', status: ticket.status === 'completed' ? 'done' : 'doing' },
                                ].map((item, idx) => (
                                    <div key={idx} className="relative group">
                                        <div className={`absolute -left-10 w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-black z-10 transition-all ${
                                            item.status === 'done' ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-110' : 'bg-slate-950 text-slate-700 border border-slate-800'
                                        }`}>
                                            {item.step}
                                        </div>
                                        <div>
                                            <p className={`text-xs font-black uppercase tracking-widest leading-none mb-1 transition-colors ${item.status === 'done' ? 'text-white' : 'text-slate-700'}`}>{item.title}</p>
                                            <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest flex items-center justify-between">
                                                {item.sub} 
                                                <span className="opacity-30 italic">{item.date}</span>
                                            </p>
                                        </div>
                                    </div>
                                ))}
                             </div>
                        </div>

                        {/* Sidebar Tips */}
                        <div className="bg-slate-900/50 border border-slate-800/50 rounded-3xl p-8">
                             <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest leading-loose text-center italic">
                                DigiFix garantit une confidentialité absolue via le protocole AES-256 lors de tous les échanges techniques.
                             </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

function UserIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
        </svg>
    );
}
