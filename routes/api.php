<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProposalController;
use App\Http\Controllers\QuoteController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\TicketController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/reviews', [ReviewController::class, 'index']);

Route::middleware(['auth:sanctum'])->group(function () {
    Route::middleware(['admin'])->group(function () {
        Route::get('/admin/stats', [DashboardController::class, 'stats']);
        Route::get('/admin/users', [DashboardController::class, 'users']);
        Route::patch('/admin/users/{user}/toggle', [DashboardController::class, 'toggleUserStatus']);
        Route::get('/admin/quotes', [DashboardController::class, 'quotes']);
    });

    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    Route::post('/reviews', [ReviewController::class, 'store']);

    // Profile
    Route::get('/profile', [ProfileController::class, 'show']);
    Route::put('/profile', [ProfileController::class, 'update']);
    Route::post('/profile/avatar', [ProfileController::class, 'updateAvatar']);
    Route::delete('/profile', [ProfileController::class, 'destroy']);

    // Categories
    Route::get('/categories', [CategoryController::class, 'index']);

    // Tickets
    Route::apiResource('tickets', TicketController::class);
    Route::get('/tickets/{ticket}/messages', [MessageController::class, 'index']);
    Route::post('/tickets/{ticket}/messages', [MessageController::class, 'store']);
    Route::get('/tickets/{ticket}/invoice', [InvoiceController::class, 'generate']);
    Route::get('/tickets/{ticket}/report', [InvoiceController::class, 'generateReport']);

    // Proposals
    Route::post('/tickets/{ticket}/proposals', [ProposalController::class, 'store']);
    Route::patch('/proposals/{proposal}', [ProposalController::class, 'update']);
    Route::post('/proposals/{proposal}/checkout', [PaymentController::class, 'createTransaction']);

    // Quotes
    Route::get('/tickets/{id}/quote', [QuoteController::class, 'download']);
});
