/**
 * Utilitários para gerenciar o consentimento de cookies
 */

export const CookieConsentUtils = {
  /**
   * Verifica se o usuário aceitou os cookies
   */
  hasAccepted: (): boolean => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('cookie-consent') === 'accepted';
  },

  /**
   * Verifica se o usuário recusou os cookies
   */
  hasDeclined: (): boolean => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('cookie-consent') === 'declined';
  },

  /**
   * Verifica se o usuário já fez uma escolha
   */
  hasConsent: (): boolean => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('cookie-consent') !== null;
  },

  /**
   * Remove o consentimento armazenado (útil para reexibir o banner)
   */
  revokeConsent: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('cookie-consent');
    // Recarregar a página para mostrar o banner novamente
    window.location.reload();
  },

  /**
   * Aceita os cookies programaticamente
   */
  acceptCookies: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('cookie-consent', 'accepted');
  },

  /**
   * Recusa os cookies programaticamente
   */
  declineCookies: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('cookie-consent', 'declined');
  },
};

