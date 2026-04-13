<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bienvenue chez DigiFix</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f7f9; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); overflow: hidden; }
        .header { background: linear-gradient(135deg, #4f46e5, #818cf8); padding: 50px 40px; text-align: center; color: white; }
        .header h1 { margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.025em; text-transform: uppercase; }
        .header p { opacity: 0.9; margin-top: 10px; font-weight: 500; }
        .content { padding: 40px; color: #334155; line-height: 1.6; }
        .welcome-text { font-size: 20px; font-weight: 700; color: #0f172a; margin-bottom: 20px; }
        .feature-card { background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; margin-bottom: 30px; }
        .cta-button { display: inline-block; background-color: #4f46e5; color: white !important; padding: 16px 36px; border-radius: 12px; text-decoration: none; font-weight: 700; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; box-shadow: 0 4px 14px 0 rgba(79, 70, 229, 0.39); margin-top: 20px; }
        .footer { padding: 30px 40px; background-color: #f8fafc; text-align: center; font-size: 12px; color: #64748b; }
        .logo-circle { width: 60px; height: 60px; background: white; border-radius: 15px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 20px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
        .logo-text { color: #4f46e5; font-weight: 900; font-size: 24px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo-circle"><span class="logo-text">D</span></div>
            <h1>Bienvenue, {{ $user->name }} !</h1>
            <p>Le futur de la maintenance technique commence ici.</p>
        </div>
        <div class="content">
            <p class="welcome-text">Nous sommes ravis de vous compter parmi nous.</p>
            <p>DigiFix est votre plateforme stratégique pour la gestion de tous vos incidents et demandes techniques. Que ce soit pour un audit expert, une proposition de proforma ou un flux de tickets complexe, nos équipes sont prêtes.</p>
            
            <div class="feature-card">
                <p style="margin: 0; font-weight: 700; color: #4f46e5; text-transform: uppercase; font-size: 12px; letter-spacing: 1px;">Prochaines Étapes</p>
                <ul style="margin-top: 15px; padding-left: 20px;">
                    <li>Soumettez votre premier ticket d'incident</li>
                    <li>Complétez votre profil technique</li>
                    <li>Consultez nos experts via le chat dédié</li>
                </ul>
            </div>

            <div style="text-align: center;">
                <a href="{{ config('app.url') }}/dashboard" class="cta-button">Accéder à mon tableau de bord</a>
            </div>
        </div>
        <div class="footer">
            <p>&copy; {{ date('Y') }} DigiFix SaaS. Tous droits réservés.</p>
            <p>Protocoles de sécurité AES-256 activés sur tous les échanges.</p>
        </div>
    </div>
</body>
</html>
