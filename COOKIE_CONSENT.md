# Sistema de Consentimento de Cookies

Este documento explica o sistema de consentimento de cookies implementado no site Vinícius Montagem.

## 📋 Visão Geral

O sistema de consentimento de cookies está totalmente integrado com:
- ✅ LGPD (Lei Geral de Proteção de Dados)
- ✅ Google Consent Mode v2
- ✅ Google Tag Manager
- ✅ Google Analytics 4
- ✅ Google Ads

## 🎨 Componentes

### 1. CookieConsent (`src/components/CookieConsent.tsx`)

Banner de consentimento que aparece para usuários na primeira visita ao site.

**Características:**
- Aparece automaticamente após 1 segundo
- Overlay escuro para destacar o banner
- Animações suaves de entrada
- Dois botões: "Aceitar" e "Recusar"
- Links para Política de Privacidade e Termos de Uso
- Salva a escolha no localStorage

**Como funciona:**
```typescript
// Quando o usuário aceita
localStorage.setItem('cookie-consent', 'accepted');
updateGTMConsent(true); // Ativa cookies do Google

// Quando o usuário recusa
localStorage.setItem('cookie-consent', 'declined');
updateGTMConsent(false); // Mantém cookies bloqueados
```

### 2. Utilitários de Consentimento (`src/utils/cookieConsent.ts`)

Biblioteca de funções para gerenciar o consentimento.

**Funções principais:**

```typescript
// Verificar se o usuário aceitou
CookieConsentUtils.hasAccepted();

// Verificar se o usuário recusou
CookieConsentUtils.hasDeclined();

// Revogar consentimento (reexibe o banner)
CookieConsentUtils.revokeConsent();

// Aceitar/Recusar programaticamente
CookieConsentUtils.acceptCookies();
CookieConsentUtils.declineCookies();
```

### 3. Integração GTM (`src/utils/gtmConsent.ts`)

Integração completa com Google Tag Manager e Consent Mode v2.

**Funcionalidades:**

1. **Consent Mode v2:**
   - `ad_storage`: Armazenamento de dados de anúncios
   - `analytics_storage`: Armazenamento de dados analíticos
   - `ad_user_data`: Dados do usuário para anúncios
   - `ad_personalization`: Personalização de anúncios

2. **Eventos Personalizados:**
   ```typescript
   // Rastrear clique no WhatsApp
   GTMEvents.trackWhatsAppClick('floating_button');
   
   // Rastrear visualização de projeto
   GTMEvents.trackProjectView('Montagem de Cozinha');
   
   // Rastrear scroll depth
   GTMEvents.trackScrollDepth(75);
   
   // Rastrear tempo na página
   GTMEvents.trackTimeOnPage(120);
   ```

## 🔧 Configuração

### Configurar GTM no site

O GTM já está configurado em `src/pages/_document.tsx` com o ID: `GTM-MVXP26JW`

Se você precisar alterar:

1. Abra `src/pages/_document.tsx`
2. Procure por `GTM-MVXP26JW`
3. Substitua pelo seu novo ID
4. Faça isso em 2 lugares (script e noscript)

### Configurar Google Consent Mode no GTM

1. **No Google Tag Manager:**
   - Vá para "Tags" → "Configurações da conta"
   - Ative "Consent Overview"

2. **Criar Tag de Consent Default:**
   - Tipo: Custom HTML
   - Nome: "Consent Default"
   - Código:
     ```html
     <script>
       window.dataLayer = window.dataLayer || [];
       function gtag(){dataLayer.push(arguments);}
       
       gtag('consent', 'default', {
         'ad_storage': 'denied',
         'analytics_storage': 'denied',
         'ad_user_data': 'denied',
         'ad_personalization': 'denied',
         'wait_for_update': 500
       });
     </script>
     ```
   - Acionador: "Consent Initialization - All Pages"
   - Prioridade: 100 (maior que outras tags)

3. **Atualizar Tags do Google Analytics e Ads:**
   - Em cada tag do GA4 e Google Ads
   - Vá para "Configurações avançadas" → "Consent Settings"
   - Marque:
     - ✅ Require additional consent for tag to fire: `analytics_storage` (para GA4)
     - ✅ Require additional consent for tag to fire: `ad_storage` (para Google Ads)

## 🎯 Como Usar

### Exemplo 1: Rastrear Evento Personalizado

```typescript
import { pushGTMEvent } from '../utils/gtmConsent';

// Em qualquer componente
const handleDownloadPDF = () => {
  pushGTMEvent('download_pdf', {
    file_name: 'catalogo-servicos.pdf',
    event_category: 'engagement'
  });
  
  // Resto da lógica...
};
```

### Exemplo 2: Verificar Consentimento

```typescript
import { CookieConsentUtils } from '../utils/cookieConsent';

// Verificar antes de carregar script de terceiros
if (CookieConsentUtils.hasAccepted()) {
  // Carregar script externo
  loadExternalScript();
} else {
  // Mostrar aviso ou versão básica
  showBasicVersion();
}
```

### Exemplo 3: Botão para Gerenciar Cookies

```tsx
import { CookieConsentUtils } from '../utils/cookieConsent';

const CookieSettings = () => {
  return (
    <button onClick={() => CookieConsentUtils.revokeConsent()}>
      Alterar Preferências de Cookies
    </button>
  );
};
```

## 📊 Eventos Disponíveis

### Eventos Automáticos

Quando o banner é exibido/interagido, os seguintes eventos são enviados ao GTM:

1. **consent_default**: Consentimento padrão definido (negado)
2. **consent_update**: Usuário aceitou/recusou cookies
3. **cookie_consent**: Evento personalizado com status

### Eventos Personalizados Implementados

1. **whatsapp_click**: Clique no botão do WhatsApp
   - `event_category`: 'engagement'
   - `event_label`: localização do botão

2. **project_view**: Visualização de projeto
   - `event_category`: 'content'
   - `event_label`: nome do projeto

3. **scroll_depth**: Profundidade do scroll
   - `event_category`: 'engagement'
   - `scroll_percentage`: número

4. **time_on_page**: Tempo na página
   - `event_category`: 'engagement'
   - `time_seconds`: número

## 🔍 Debug e Testes

### Testar no Navegador

1. **Limpar o localStorage:**
   ```javascript
   // No console do navegador
   localStorage.removeItem('cookie-consent');
   location.reload();
   ```

2. **Ver eventos do GTM:**
   - Instale: [Google Tag Assistant](https://chrome.google.com/webstore/detail/tag-assistant-legacy-by-g/kejbdjndbnbjgmefkgdddjlbokphdefk)
   - Ou use o modo Preview no GTM

3. **Verificar dataLayer:**
   ```javascript
   // No console do navegador
   console.log(window.dataLayer);
   ```

### Modo Preview do GTM

1. No Google Tag Manager, clique em "Preview"
2. Digite a URL do seu site
3. Navegue pelo site
4. Veja em tempo real quais tags estão disparando

### Verificar Consent Mode

```javascript
// No console do navegador
dataLayer.forEach(item => {
  if (item.event === 'consent_update') {
    console.log('Consent Status:', item.consent);
  }
});
```

## 🔐 Conformidade com LGPD

### O que está implementado:

✅ **Consentimento Explícito:**
- Banner claro explicando o uso de cookies
- Opção de aceitar ou recusar

✅ **Informação Transparente:**
- Link para Política de Privacidade
- Link para Termos de Uso
- Descrição das tecnologias utilizadas (GA, Ads, GTM)

✅ **Controle do Usuário:**
- Botão para revogar/alterar consentimento
- Preferências salvas no navegador

✅ **Minimização de Dados:**
- Cookies bloqueados por padrão
- Apenas ativados após consentimento

✅ **Direitos dos Titulares:**
- Documentado na Política de Privacidade
- WhatsApp para contato e exercício de direitos

### Como o sistema funciona:

```
1. Usuário visita o site
   ↓
2. Consent Mode define cookies como "denied"
   ↓
3. Banner de consentimento aparece
   ↓
4. Usuário aceita ou recusa
   ↓
5. Se aceitar: Consent Mode atualiza para "granted"
   Se recusar: Mantém "denied"
   ↓
6. GA4 e Google Ads respeitam a escolha
```

## 🎨 Personalização

### Alterar Cores do Banner

Edite `src/components/CookieConsent.tsx`:

```tsx
// Cor primária do botão "Aceitar"
className="bg-primary-500 hover:bg-primary-600"

// Cor do botão "Recusar"
className="bg-gray-200 hover:bg-gray-300"
```

### Alterar Delay de Aparição

```tsx
// Em CookieConsent.tsx
setTimeout(() => setShowBanner(true), 1000); // 1 segundo
```

### Adicionar Novos Eventos

```typescript
// Em src/utils/gtmConsent.ts
export const GTMEvents = {
  // ... eventos existentes ...
  
  trackNewEvent: (data: string) => {
    pushGTMEvent('new_event_name', {
      event_category: 'category',
      custom_data: data,
    });
  },
};
```

## 📝 Checklist de Implementação

- [x] Cookie consent banner implementado
- [x] Integração com GTM Consent Mode v2
- [x] Política de Privacidade criada
- [x] Termos de Uso criados
- [x] Links no footer
- [x] Botão para gerenciar preferências
- [x] Eventos personalizados (WhatsApp)
- [x] Utilitários de consentimento
- [x] Documentação completa

## 🚀 Próximos Passos

1. **Configurar Google Analytics 4** (ver `GOOGLE_SETUP.md`)
2. **Configurar Google Ads** (ver `GOOGLE_SETUP.md`)
3. **Testar em produção**
4. **Monitorar eventos no GA4**
5. **Configurar conversões no Google Ads**

## 📚 Referências

- [Google Consent Mode](https://developers.google.com/tag-platform/security/guides/consent)
- [LGPD](http://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- [Google Tag Manager](https://developers.google.com/tag-manager)
- [Google Analytics 4](https://developers.google.com/analytics/devguides/collection/ga4)

---

**Última atualização:** Outubro 2024

