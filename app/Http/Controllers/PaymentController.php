<?php

namespace App\Http\Controllers;

use App\Models\Proposal;
use Illuminate\Http\Request;
use FedaPay\FedaPay;
use FedaPay\Transaction;

class PaymentController extends Controller
{
    public function __construct()
    {
        FedaPay::setApiKey(config('services.fedapay.secret_key'));
        FedaPay::setEnvironment(config('services.fedapay.environment', 'sandbox'));
    }

    public function createTransaction(Request $request, Proposal $proposal)
    {
        $user = auth()->user();

        try {
            $transaction = Transaction::create([
                "description" => "Paiement pour le projet #" . $proposal->ticket_id,
                "amount" => $proposal->price,
                "currency" => ["iso" => "XOF"],
                "callback_url" => config('app.url') . "/dashboard/payment/callback",
                "customer" => [
                    "firstname" => $user->name,
                    "email" => $user->email,
                ]
            ]);

            $token = $transaction->generateToken();

            return response()->json([
                'url' => $token->url
            ]);
        } catch (\Exception $e) {
            return response()->json(['message' => $e->getMessage()], 500);
        }
    }
}
