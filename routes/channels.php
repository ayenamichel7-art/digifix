<?php

use App\Models\Ticket;
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});

Broadcast::channel('admin-alerts', function ($user) {
    return $user->is_admin;
});

Broadcast::channel('ticket.{id}', function ($user, $id) {
    $ticket = Ticket::find($id);

    return $user->is_admin || ($ticket && $ticket->user_id === $user->id);
});
