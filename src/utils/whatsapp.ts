const phone = '557999270962';

const montadorMoveisMessage =
  'Olá! Gostaria de um orçamento com o montador de móveis Vinícius!';

const youtubeMessage =
  'Olá! Vim pelo YouTube e gostaria de um orçamento com o montador de móveis Vinícius!';

export const getWhatsAppUrl = (defaultMessage = montadorMoveisMessage) => {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const isYoutubeCampaign =
    pathname.replace(/\/$/, '') === '/montador-de-moveis-youtube';
  const message = isYoutubeCampaign ? youtubeMessage : defaultMessage;

  return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
};
