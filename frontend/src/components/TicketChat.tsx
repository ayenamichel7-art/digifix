import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Shield, Clock } from 'lucide-react';
import axios from '../lib/axios';
import echo from '../lib/echo';

interface Message {
    id: number;
    message: string;
    is_own: boolean;
    created_at: string;
    user: {
        id: number;
        name: string;
        avatar_url: string | null;
        is_admin?: boolean;
    };
}

export default function TicketChat({ ticketId }: { ticketId: string; isAdmin: boolean }) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        fetchMessages();

        echo.private(`ticket.${ticketId}`)
            .listen('.message.sent', (data: { message: Message }) => {
                setMessages(prev => [...prev, { ...data.message, is_own: false }]);
            });

        return () => {
            echo.leave(`ticket.${ticketId}`);
        };
    }, [ticketId]);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const fetchMessages = async () => {
        try {
            const res = await axios.get(`/api/tickets/${ticketId}/messages`);
            setMessages(res.data);
        } catch (err) {
            console.error("Erreur chat:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const content = newMessage;
        setNewMessage('');

        try {
            const res = await axios.post(`/api/tickets/${ticketId}/messages`, {
                message: content
            });
            setMessages(prev => [...prev, { ...res.data, is_own: true }]);
        } catch (err) {
            console.error("Erreur envoi message:", err);
        }
    };

    return (
        <div className="flex flex-col h-[600px] bg-slate-900/50 border border-slate-800 rounded-[2.5rem] overflow-hidden backdrop-blur-md">
            {/* Chat Header */}
            <div className="px-8 py-6 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                        <Shield className="w-5 h-5" />
                    </div>
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Canal de Communication</h4>
                        <p className="text-xs font-black text-white uppercase tracking-widest">Expert DigiFix x Partenaire</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500">Live</span>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
                {loading ? (
                    <div className="flex items-center justify-center h-full">
                        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center opacity-30">
                        <Clock className="w-12 h-12 mb-4" />
                        <p className="text-[10px] font-black uppercase tracking-widest">Aucun message pour le moment</p>
                        <p className="text-[9px] font-bold mt-2">Initialisez la conversation stratégique...</p>
                    </div>
                ) : (
                    messages.map((m) => (
                        <motion.div
                            key={m.id}
                            initial={{ opacity: 0, x: m.is_own ? 20 : -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`flex ${m.is_own ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[80%] ${m.is_own ? 'items-end' : 'items-start'} flex flex-col gap-2`}>
                                <div className={`flex items-center gap-3 ${m.is_own ? 'flex-row-reverse' : ''}`}>
                                    <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 overflow-hidden flex items-center justify-center">
                                        {m.user.avatar_url ? (
                                            <img src={m.user.avatar_url} className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-[10px] font-black text-primary">{m.user.name.charAt(0)}</span>
                                        )}
                                    </div>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">
                                        {m.user.name} • {new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                                <div className={`px-5 py-3 rounded-2xl text-xs font-medium leading-relaxed ${
                                    m.is_own 
                                    ? 'bg-primary text-white rounded-tr-none shadow-lg shadow-primary/20' 
                                    : 'bg-slate-800 text-slate-300 rounded-tl-none border border-slate-700'
                                }`}>
                                    {m.message}
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
                <div ref={scrollRef} />
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSend} className="p-6 bg-slate-900/80 border-t border-slate-800">
                <div className="relative">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Tapez votre message stratégique..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-6 pr-16 py-4 text-xs font-medium text-white placeholder:text-slate-700 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                    />
                    <button
                        type="submit"
                        disabled={!newMessage.trim()}
                        className="absolute right-2 top-2 bottom-2 px-4 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50 disabled:scale-90"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </form>
        </div>
    );
}
