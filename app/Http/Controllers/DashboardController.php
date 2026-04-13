<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use App\Models\Proposal;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function stats()
    {
        return Cache::remember('admin.dashboard.stats', 600, function () {
            $totalTickets = Ticket::count();
            $pendingTickets = Ticket::where('status', 'pending')->count();
            $completedTickets = Ticket::where('status', 'completed')->count();

            $totalRevenue = (float) Proposal::where('status', 'accepted')
                ->sum('price');

            // Stats over time (last 30 days) - PostgreSQL syntax
            $dailyTickets = Ticket::select(DB::raw("TO_CHAR(created_at, 'YYYY-MM-DD') as date"), DB::raw('count(*) as count'))
                ->where('created_at', '>=', now()->subDays(30))
                ->groupBy('date')
                ->orderBy('date')
                ->get();

            $dailyRevenue = Proposal::select(DB::raw("TO_CHAR(updated_at, 'YYYY-MM-DD') as date"), DB::raw('sum(price) as total'))
                ->where('status', 'accepted')
                ->where('updated_at', '>=', now()->subDays(30))
                ->groupBy('date')
                ->orderBy('date')
                ->get();

            return [
                'total_tickets' => $totalTickets,
                'pending_tickets' => $pendingTickets,
                'completed_tickets' => $completedTickets,
                'total_revenue' => $totalRevenue,
                'charts' => [
                    'tickets' => $dailyTickets,
                    'revenue' => $dailyRevenue,
                ],
            ];
        });
    }

    public function quotes()
    {
        return Ticket::whereNotNull('estimated_price')
            ->with(['user', 'proposals'])
            ->orderBy('updated_at', 'desc')
            ->get()
            ->map(function ($ticket) {
                $acceptedProposal = $ticket->proposals->firstWhere('status', 'accepted');
                $rejectedProposal = $ticket->proposals->firstWhere('status', 'rejected');
                
                $quoteStatus = 'pending';
                if ($acceptedProposal) {
                    $quoteStatus = 'accepted';
                } elseif ($rejectedProposal) {
                    $quoteStatus = 'rejected';
                }

                return [
                    'id' => $ticket->id,
                    'title' => $ticket->title,
                    'estimated_price' => (float) $ticket->estimated_price,
                    'solution_details' => $ticket->solution_details,
                    'quote_status' => $quoteStatus,
                    'status' => $ticket->status,
                    'created_at' => $ticket->created_at->format('d/m/Y'),
                    'updated_at' => $ticket->updated_at->format('d/m/Y'),
                    'user' => [
                        'id' => $ticket->user->id,
                        'name' => $ticket->user->name,
                        'email' => $ticket->user->email,
                        'avatar_url' => $ticket->user->avatar_url ?? null,
                    ],
                ];
            });
    }

    public function toggleUserStatus(\App\Models\User $user)
    {
        if ($user->id === auth()->id()) {
            return response()->json(['message' => 'Impossible de désactiver votre propre compte.'], 422);
        }

        $user->update(['is_active' => !$user->is_active]);

        return response()->json([
            'message' => $user->is_active ? 'Compte activé avec succès.' : 'Compte suspendu avec succès.',
            'is_active' => $user->is_active
        ]);
    }

    public function users()
    {
        return \App\Models\User::withCount('tickets')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($user) {
                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'is_admin' => (bool)$user->is_admin,
                    'is_active' => (bool)$user->is_active,
                    'tickets_count' => $user->tickets_count,
                    'created_at' => $user->created_at->format('d/m/Y'),
                    'avatar_url' => $user->avatar_url,
                ];
            });
    }
}
