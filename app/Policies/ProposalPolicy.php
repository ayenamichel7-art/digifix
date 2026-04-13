<?php

namespace App\Policies;

use App\Models\Proposal;
use App\Models\User;

class ProposalPolicy
{
    /**
     * Determine whether the user can create models.
     * Only admins can create proposals.
     */
    public function create(User $user): bool
    {
        return $user->is_admin;
    }

    /**
     * Determine whether the user can update the model.
     * Only the ticket owner can accept/reject proposals.
     */
    public function update(User $user, Proposal $proposal): bool
    {
        return $proposal->ticket->user_id === $user->id;
    }
}
