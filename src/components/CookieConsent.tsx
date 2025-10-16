import Link from 'next/link';
import { useEffect, useState } from 'react';

import { checkSavedConsent,setDefaultConsent, updateGTMConsent } from '../utils/gtmConsent';

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Definir consentimento padrão como negado
    setDefaultConsent();
    
    // Verificar se o usuário já aceitou os cookies
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Mostrar o banner após um pequeno delay para melhor UX
      setTimeout(() => setShowBanner(true), 1000);
    } else {
      // Aplicar consentimento salvo ao GTM
      checkSavedConsent();
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    updateGTMConsent(true);
    setShowBanner(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    updateGTMConsent(false);
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[9999] animate-slide-up max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
        <div className="px-4 py-3 sm:px-5 sm:py-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
            
            {/* Conteúdo */}
            <div className="flex-1 text-sm">
              <p className="text-gray-700 leading-relaxed">
                Utilizamos cookies para melhorar sua experiência.{' '}
                <Link 
                  href="/politica-de-privacidade" 
                  className="text-primary-500 hover:text-primary-600 font-semibold underline"
                >
                  Saiba mais
                </Link>
              </p>
            </div>

            {/* Botões */}
            <div className="flex gap-2 w-full sm:w-auto sm:flex-shrink-0">
              <button
                onClick={handleDecline}
                className="flex-1 sm:flex-initial px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded transition-colors duration-200"
              >
                Recusar
              </button>
              <button
                onClick={handleAccept}
                className="flex-1 sm:flex-initial px-4 py-2 bg-primary-500 hover:bg-primary-600 text-gray-900 text-sm font-semibold rounded transition-colors duration-200"
              >
                Aceitar
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export { CookieConsent };

