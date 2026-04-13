<?php

namespace App\Http\Controllers;

use App\Events\MessageSent;
use App\Models\Message;
use App\Models\Ticket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;

class MessageController extends Controller
{
    public function index(Ticket $ticket)
    {
        Gate::authorize('view', $ticket);

        return $ticket->messages()
            ->with('user:id,name,avatar_path')
            ->oldest()
            ->get();
    }

    public function store(Request $request, Ticket $ticket)
    {
        Gate::authorize('view', $ticket);

        $validated = $request->validate([
            'message' => 'required|string|max:2000',
        ]);

        $message = $ticket->messages()->create([
            'user_id' => Auth::id(),
            'message' => $validated['message'],
        ]);

        broadcast(new MessageSent($message))->toOthers();

        return $message->load('user:id,name,avatar_path');
    }
}
