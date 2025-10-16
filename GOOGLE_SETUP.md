# Configuração do Google Analytics, Ads e Tag Manager

Este guia explica como configurar o Google Analytics, Google Ads e Google Tag Manager no site Vinícius Montagem.

## 📋 Pré-requisitos

- Conta Google
- Acesso ao [Google Analytics](https://analytics.google.com/)
- Acesso ao [Google Ads](https://ads.google.com/)
- Acesso ao [Google Tag Manager](https://tagmanager.google.com/)

---

## 🎯 1. Google Tag Manager (GTM)

O Google Tag Manager deve ser configurado primeiro, pois ele gerenciará todas as outras tags.

### Passos:

1. **Criar uma conta GTM:**
   - Acesse https://tagmanager.google.com/
   - Clique em "Criar conta"
   - Nome da conta: `Vinícius Montagem`
   - País: Brasil
   - Nome do contêiner: `viniciusmontagem.com` (ou seu domínio)
   - Plataforma: **Web**

2. **Instalar o código GTM:**
   
   Após criar o contêiner, você receberá dois códigos. Adicione-os ao arquivo `src/pages/_document.tsx`:

   ```tsx
   import { Html, Head, Main, NextScript } from 'next/document';

   export default function Document() {
     return (
       <Html lang="pt-BR">
         <Head>
           {/* Google Tag Manager */}
           <script
             dangerouslySetInnerHTML={{
               __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
               new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
               j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
               'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
               })(window,document,'script','dataLayer','GTM-XXXXXXX');`,
             }}
           />
           {/* End Google Tag Manager */}
         </Head>
         <body>
           {/* Google Tag Manager (noscript) */}
           <noscript>
             <iframe
               src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXXX"
               height="0"
               width="0"
               style={{ display: 'none', visibility: 'hidden' }}
             ></iframe>
           </noscript>
           {/* End Google Tag Manager (noscript) */}
           <Main />
           <NextScript />
         </body>
       </Html>
     );
   }
   ```

   **⚠️ IMPORTANTE:** Substitua `GTM-XXXXXXX` pelo seu ID real do Google Tag Manager.

---

## 📊 2. Google Analytics 4 (GA4)

### Passos:

1. **Criar propriedade GA4:**
   - Acesse https://analytics.google.com/
   - Clique em "Admin" (engrenagem no canto inferior esquerdo)
   - Em "Propriedade", clique em "Criar propriedade"
   - Nome da propriedade: `Vinícius Montagem`
   - Fuso horário: `(GMT-03:00) Brasília`
   - Moeda: `Real brasileiro (R$)`
   - Configure a stream de dados da Web

2. **Configurar via Google Tag Manager:**
   
   Em vez de adicionar código diretamente, configure através do GTM:

   a. **No Google Tag Manager:**
      - Vá para "Tags" → "Nova"
      - Nome: `GA4 - Configuração`
      - Tipo de tag: `Google Analytics: GA4 Configuration`
      - ID de medição: `G-XXXXXXXXXX` (encontre no GA4 em Admin → Streams de dados)
      - Acionador: `All Pages` (Todas as páginas)
      - Salve e publique

   b. **Tag de eventos personalizados (opcional):**
      - Crie tags adicionais para rastrear cliques no WhatsApp, visualizações de projetos, etc.

---

## 💰 3. Google Ads

### Passos:

1. **Criar conta Google Ads:**
   - Acesse https://ads.google.com/
   - Crie uma conta para `Vinícius Montagem`
   - Configure campanhas conforme necessário

2. **Instalar tag de conversão via GTM:**

   a. **No Google Ads:**
      - Vá para "Ferramentas e configurações" → "Medição" → "Conversões"
      - Clique em "Nova conversão"
      - Selecione "Website"
      - Configure a ação (ex: "Clique no WhatsApp", "Solicitação de orçamento")
      - Copie o ID de conversão e o rótulo

   b. **No Google Tag Manager:**
      - Crie uma nova tag
      - Nome: `Google Ads - Conversão WhatsApp`
      - Tipo: `Google Ads Conversion Tracking`
      - ID de conversão: `AW-XXXXXXXXX`
      - Rótulo de conversão: (o rótulo fornecido)
      - Acionador: Crie um acionador personalizado para cliques no WhatsApp

3. **Tag de Remarketing (opcional):**
   - Tipo: `Google Ads Remarketing`
   - ID de conversão: `AW-XXXXXXXXX`
   - Acionador: `All Pages`

---

## 🎨 4. Eventos Personalizados Recomendados

Configure estes eventos no GTM para melhor rastreamento:

### 4.1 Clique no WhatsApp

**Variável:**
- Tipo: `Click - Element`
- Nome: `Click - WhatsApp Link`

**Acionador:**
- Tipo: `Click - All Elements`
- Condição: `Click URL contains whatsapp.com`

**Tag:**
- Tipo: `GA4 Event`
- Nome do evento: `whatsapp_click`
- Parâmetros:
  - `event_category`: `engagement`
  - `event_label`: `whatsapp_contact`

### 4.2 Visualização de Projeto

**Acionador:**
- Tipo: `Scroll Depth`
- Profundidade: `25%, 50%, 75%, 90%`

**Tag:**
- Tipo: `GA4 Event`
- Nome do evento: `scroll_depth`
- Parâmetro: `percent_scrolled`

### 4.3 Formulário de Orçamento (se implementado)

**Acionador:**
- Tipo: `Form Submission`

**Tag:**
- Tipo: `GA4 Event`
- Nome do evento: `generate_lead`

---

## ✅ 5. Verificação e Testes

### Testar o GTM:

1. No Google Tag Manager, clique em **"Visualizar"**
2. Acesse seu site
3. Verifique se as tags estão sendo disparadas corretamente no painel de debug

### Testar o GA4:

1. No Google Analytics, vá para **Relatórios → Tempo real**
2. Navegue pelo site
3. Verifique se os eventos aparecem em tempo real

### Testar o Google Ads:

1. Use a extensão **Google Tag Assistant** do Chrome
2. Verifique se as tags de conversão estão instaladas corretamente

---

## 📱 6. Configurações Avançadas (Opcional)

### 6.1 Melhorias do GA4:

```javascript
// Adicionar no GTM como Custom HTML Tag
<script>
  // Rastrear cliques externos
  document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.hostname !== window.location.hostname) {
      gtag('event', 'click', {
        'event_category': 'outbound',
        'event_label': e.target.href
      });
    }
  });
</script>
```

### 6.2 Enhanced Conversions (Google Ads):

Para conversões aprimoradas, você pode passar dados do usuário (com consentimento):

```javascript
gtag('config', 'AW-XXXXXXXXX', {
  'email': 'hash_do_email',
  'phone_number': 'hash_do_telefone'
});
```

---

## 🔒 7. Privacidade e Conformidade

### LGPD Compliance:

✅ **Já implementado no site:**
- Cookie consent banner
- Política de Privacidade
- Termos de Uso
- Opção de gerenciar preferências de cookies

### Configurações no GA4:

1. **Anonimizar IPs** (ativado por padrão no GA4)
2. **Desativar coleta de dados para usuários que não consentiram:**

```javascript
// Adicionar no GTM
<script>
  if (localStorage.getItem('cookie-consent') !== 'accepted') {
    window['ga-disable-G-XXXXXXXXXX'] = true;
  }
</script>
```

---

## 📊 8. Métricas Importantes para Acompanhar

### Google Analytics:
- Número de visitantes únicos
- Taxa de rejeição
- Tempo médio no site
- Páginas mais visitadas
- Origem do tráfego (orgânico, direto, referência)
- Conversões (cliques no WhatsApp)

### Google Ads:
- Impressões
- Cliques
- Taxa de cliques (CTR)
- Custo por clique (CPC)
- Conversões
- Custo por conversão
- Retorno sobre investimento em anúncios (ROAS)

---

## 🆘 Suporte

Para dúvidas sobre a implementação técnica:
- Documentação GTM: https://developers.google.com/tag-manager
- Documentação GA4: https://developers.google.com/analytics
- Documentação Google Ads: https://developers.google.com/google-ads

---

## ✨ Checklist Final

Antes de publicar:

- [ ] GTM instalado e funcionando
- [ ] GA4 configurado e recebendo dados
- [ ] Google Ads tags instaladas
- [ ] Eventos personalizados configurados
- [ ] Testes realizados em ambiente de produção
- [ ] Cookie consent funcionando corretamente
- [ ] Políticas de privacidade atualizadas
- [ ] Remarketing configurado (opcional)
- [ ] Conversões sendo rastreadas
- [ ] Relatórios verificados no GA4

---

**Última atualização:** Outubro 2024

