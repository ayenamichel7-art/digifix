<?php

use App\Events\SystemAlert;
use App\Http\Middleware\CheckActiveUser;
use App\Http\Middleware\EnsureEmailIsVerified;
use App\Http\Middleware\IsAdmin;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        channels: __DIR__.'/../routes/channels.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->trustProxies(at: '*');
        $middleware->statefulApi();

        $middleware->api(prepend: [
            EnsureFrontendRequestsAreStateful::class,
            CheckActiveUser::class,
        ]);

        $middleware->alias([
            'verified' => EnsureEmailIsVerified::class,
            'admin' => IsAdmin::class,
        ]);

        // Global API rate limiting
        $middleware->throttleApi('api');
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->reportable(function (Throwable $e) {
            // Only alert Admin if it's a server error (500) and not a client error
            if ($e instanceof HttpExceptionInterface) {
                if ($e->getStatusCode() < 500) {
                    return;
                }
            }

            try {
                event(new SystemAlert(
                    '🚨 Erreur Système Détectée: '.$e->getMessage(),
                    'error',
                    ['file' => $e->getFile(), 'line' => $e->getLine()]
                ));
            } catch (Exception $ex) {
                // Silently fail if broadcasting fails
            }
        });
    })->create();
