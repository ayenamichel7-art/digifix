<?php

namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;

class ReviewController extends Controller
{
    /**
     * Display a listing of public reviews.
     */
    public function index()
    {
        return Cache::remember('public_reviews', 3600, function () {
            return Review::where('is_published', true)
                ->with(['user:id,name,avatar_path'])
                ->latest()
                ->take(10)
                ->get()
                ->map(function ($review) {
                    return [
                        'id' => $review->id,
                        'name' => $review->user->name,
                        'avatar' => $review->user->avatar_url,
                        'rating' => $review->rating,
                        'comment' => $review->comment,
                        'date' => $review->created_at->diffForHumans(),
                    ];
                });
        });
    }

    /**
     * Store a newly created review.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'ticket_id' => 'nullable|exists:tickets,id',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'required|string|min:10|max:500',
        ]);

        $review = Review::create([
            'user_id' => Auth::id(),
            'ticket_id' => $validated['ticket_id'],
            'rating' => $validated['rating'],
            'comment' => $validated['comment'],
            'is_published' => true, // Auto-publish for now
        ]);

        Cache::forget('public_reviews');

        return response()->json($review, 201);
    }
}
