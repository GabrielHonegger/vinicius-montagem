/**
 * Integração do Consentimento de Cookies com Google Tag Manager
 * 
 * Este arquivo gerencia o consentimento do usuário para cookies e
 * comunica essas preferências ao Google Tag Manager (GTM).
 */

declare global {
  interface Window {
    dataLayer: any[];
  }
}

/**
 * Inicializa o dataLayer se não existir
 */
const initDataLayer = () => {
  window.dataLayer = window.dataLayer || [];
};

/**
 * Envia evento de consentimento para o GTM
 */
export const updateGTMConsent = (hasConsented: boolean) => {
  if (typeof window === 'undefined') return;
  
  initDataLayer();

  // Google Consent Mode v2
  window.dataLayer.push({
    event: 'consent_update',
    consent: {
      ad_storage: hasConsented ? 'granted' : 'denied',
      analytics_storage: hasConsented ? 'granted' : 'denied',
      ad_user_data: hasConsented ? 'granted' : 'denied',
      ad_personalization: hasConsented ? 'granted' : 'denied',
    },
  });

  // Evento personalizado para rastreamento
  window.dataLayer.push({
    event: 'cookie_consent',
    cookie_consent_status: hasConsented ? 'accepted' : 'declined',
  });
};

/**
 * Define o consentimento padrão (antes do usuário escolher)
 * Deve ser chamado antes do GTM carregar
 */
export const setDefaultConsent = () => {
  if (typeof window === 'undefined') return;
  
  initDataLayer();

  // Define consentimento padrão como negado
  window.dataLayer.push({
    event: 'consent_default',
    consent: {
      ad_storage: 'denied',
      analytics_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      wait_for_update: 500, // milissegundos para esperar pela atualização
    },
  });
};

/**
 * Verifica o consentimento salvo e atualiza o GTM
 */
export const checkSavedConsent = () => {
  if (typeof window === 'undefined') return;
  
  const consent = localStorage.getItem('cookie-consent');
  
  if (consent === 'accepted') {
    updateGTMConsent(true);
  } else if (consent === 'declined') {
    updateGTMConsent(false);
  }
};

/**
 * Desativa completamente o Google Analytics (fallback)
 */
export const disableGoogleAnalytics = (measurementId?: string) => {
  if (typeof window === 'undefined') return;
  
  // Desativa GA4
  if (measurementId) {
    (window as any)[`ga-disable-${measurementId}`] = true;
  }
  
  // Limpa cookies do Google Analytics
  const cookies = document.cookie.split(';');
  cookies.forEach((cookie) => {
    const cookieName = cookie.split('=')[0]?.trim();
    if (cookieName && (cookieName.startsWith('_ga') || cookieName.startsWith('_gid'))) {
      document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    }
  });
};

/**
 * Push de evento personalizado para o dataLayer
 */
export const pushGTMEvent = (eventName: string, eventData?: Record<string, any>) => {
  if (typeof window === 'undefined') return;
  
  initDataLayer();
  
  window.dataLayer.push({
    event: eventName,
    ...(eventData || {}),
  });
};

/**
 * Eventos personalizados úteis para o negócio
 */
export const GTMEvents = {
  /**
   * Rastreia clique no WhatsApp
   */
  trackWhatsAppClick: (location: string) => {
    pushGTMEvent('whatsapp_click', {
      event_category: 'engagement',
      event_label: location,
      value: 1,
    });
  },

  /**
   * Rastreia visualização de projeto
   */
  trackProjectView: (projectName: string) => {
    pushGTMEvent('project_view', {
      event_category: 'content',
      event_label: projectName,
    });
  },

  /**
   * Rastreia scroll depth
   */
  trackScrollDepth: (percentage: number) => {
    pushGTMEvent('scroll_depth', {
      event_category: 'engagement',
      scroll_percentage: percentage,
    });
  },

  /**
   * Rastreia tempo na página
   */
  trackTimeOnPage: (seconds: number) => {
    pushGTMEvent('time_on_page', {
      event_category: 'engagement',
      time_seconds: seconds,
    });
  },
};

