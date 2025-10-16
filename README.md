# Vinícius Montagem - Site Institucional

Site institucional da empresa **Vinícius Montagem**, especializada em montagem, instalação, fabricação e marcenaria em Aracaju e região.

## 🚀 Sobre o Projeto

Este é o site oficial da **Vinícius Montagem** (CNPJ: 36.889.740/0001-78), uma empresa com 25 anos de experiência que oferece serviços de:
- Montagem e desmontagem de móveis residenciais e corporativos
- Instalação de TVs, ventiladores, chuveiros e fechaduras elétricas
- Fabricação e instalação de móveis planejados
- Serviços de marcenaria personalizada
- Atendimento em Aracaju e toda a região

## 🛠️ Tecnologias Utilizadas

- **Next.js 14+** - Framework React para desenvolvimento
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **PostCSS** - Processamento de CSS
- **ESLint & Prettier** - Linting e formatação de código
- **Google Tag Manager** - Gerenciamento de tags
- **Google Analytics 4** - Análise de tráfego (configurável)
- **Google Ads** - Publicidade online (configurável)

## 🎨 Design

O site utiliza um design moderno com:
- Gradiente amarelo vibrante personalizado
- Interface responsiva para todos os dispositivos
- Componentes reutilizáveis e modulares
- Animações suaves e interativas
- Padrões geométricos de fundo
- WhatsApp floating button

## 📱 Funcionalidades

### Páginas e Seções
- ✅ **Hero Section** - Apresentação principal com CTA
- ✅ **Serviços** - Grid de serviços oferecidos
- ✅ **Galeria de Projetos** - Showcase dos trabalhos realizados
- ✅ **Sobre Nós** - História e experiência da empresa
- ✅ **Banner de Contato** - CTA para WhatsApp
- ✅ **Footer** - Informações de contato e links úteis
- ✅ **WhatsApp Float Button** - Acesso rápido ao atendimento

### Páginas Legais (LGPD Compliant)
- ✅ **Termos de Uso** (`/termos-de-uso`)
- ✅ **Política de Privacidade** (`/politica-de-privacidade`)
- ✅ **Cookie Consent Banner** - Consentimento LGPD-compliant

### Recursos Avançados
- ✅ **Google Consent Mode v2** - Gerenciamento de consentimento
- ✅ **GTM Integration** - Google Tag Manager configurado
- ✅ **Event Tracking** - Rastreamento de eventos personalizados
- ✅ **Cookie Management** - Sistema completo de gerenciamento de cookies
- ✅ **SEO Otimizado** - Meta tags e estrutura semântica

## 🔐 Privacidade e Conformidade

### LGPD (Lei Geral de Proteção de Dados)

O site está totalmente em conformidade com a LGPD brasileira:

- **Cookie Consent Banner**: Aparece na primeira visita
- **Consentimento Explícito**: Usuário pode aceitar ou recusar
- **Política de Privacidade**: Documentação completa
- **Termos de Uso**: Regras claras de utilização
- **Gerenciamento de Preferências**: Usuário pode alterar escolhas
- **Transparência**: Informação clara sobre coleta de dados

### Google Consent Mode v2

Integração completa com Google Consent Mode:
- `ad_storage`: Bloqueado por padrão
- `analytics_storage`: Bloqueado por padrão
- `ad_user_data`: Bloqueado por padrão
- `ad_personalization`: Bloqueado por padrão

Apenas ativado após consentimento do usuário.

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone [URL_DO_REPOSITORIO]
cd vinicius-montagem
```

2. Instale as dependências:
```bash
npm install
```

3. Execute em modo de desenvolvimento:
```bash
npm run dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador

### Build para Produção

```bash
npm run build
npm run export  # Gera exportação estática
```

## 📁 Estrutura do Projeto

```
src/
├── components/              # Componentes reutilizáveis
│   ├── CookieConsent.tsx   # Banner de consentimento de cookies
│   ├── WhatsAppFloat.tsx   # Botão flutuante do WhatsApp
│   └── VideoWithAudio.tsx  # Player de vídeo
├── templates/              # Templates principais
│   ├── Base.tsx            # Layout principal
│   ├── Hero.tsx            # Seção hero
│   ├── Projects.tsx        # Seção de serviços
│   ├── ProjectsGallery.tsx # Galeria de projetos
│   ├── About.tsx           # Sobre nós
│   ├── Banner.tsx          # Banner de contato
│   └── Footer.tsx          # Rodapé
├── pages/                  # Páginas Next.js
│   ├── index.tsx           # Página principal
│   ├── _app.tsx            # App wrapper
│   ├── _document.tsx       # Document (GTM instalado aqui)
│   ├── termos-de-uso.tsx  # Termos de Uso
│   └── politica-de-privacidade.tsx  # Política de Privacidade
├── utils/                  # Utilitários
│   ├── AppConfig.ts        # Configurações da aplicação
│   ├── cookieConsent.ts    # Utilitários de consentimento
│   └── gtmConsent.ts       # Integração GTM e eventos
└── styles/
    └── global.css          # Estilos globais
```

## 🎯 Configuração do Google

### Google Tag Manager

O GTM já está instalado no site (`GTM-MVXP26JW`). Para configurar:

1. Veja o guia completo em **`GOOGLE_SETUP.md`**
2. Configure Google Analytics 4
3. Configure Google Ads
4. Configure eventos personalizados

### Eventos Personalizados Disponíveis

```typescript
import { GTMEvents } from './utils/gtmConsent';

// Rastrear clique no WhatsApp
GTMEvents.trackWhatsAppClick('floating_button');

// Rastrear visualização de projeto
GTMEvents.trackProjectView('Montagem de Cozinha');

// Rastrear scroll depth
GTMEvents.trackScrollDepth(75);

// Rastrear tempo na página
GTMEvents.trackTimeOnPage(120);
```

## 📚 Documentação Adicional

- **`GOOGLE_SETUP.md`** - Guia completo de configuração do Google Analytics, Ads e Tag Manager
- **`COOKIE_CONSENT.md`** - Documentação detalhada do sistema de consentimento de cookies

## 🎨 Personalização

### Cores
As cores principais estão definidas em `tailwind.config.js`:
- Primary: Tons de amarelo (#FFD60A, #FFC300)
- Fundo: Branco (#FFFFFF)
- Texto: Cinza escuro (#1F2937)

### Conteúdo
- **AppConfig.ts**: Título, descrição e configurações gerais
- **Templates**: Cada seção pode ser editada individualmente
- **Imagens**: Substitua as imagens em `public/` conforme necessário

### Imagens do Projeto
Adicione imagens de projetos em `public/`:
- `project1.jpeg` a `project33.jpeg` - Galeria de projetos
- `servico1.webp` a `servico11.webp` - Imagens de serviços
- `logo.png` - Logo da empresa
- `favicon.png` - Favicon

## 📞 Informações de Contato

- **Empresa**: Vinícius Montagem
- **CNPJ**: 36.889.740/0001-78
- **Telefone/WhatsApp**: (79) 9927-0962
- **Instagram**: [@viniciusmoveis._](https://www.instagram.com/viniciusmoveis._/)
- **Localização**: Aracaju e região - Sergipe
- **Horário**: Aberto 24 horas

## 🔧 Scripts Disponíveis

```bash
npm run dev          # Desenvolvimento
npm run build        # Build de produção
npm run start        # Servidor de produção
npm run export       # Exportar site estático
npm run lint         # Lint do código
npm run lint:fix     # Corrigir problemas de lint
npm run format       # Formatar código com Prettier
```

## 🌐 Deploy

O site pode ser hospedado em:
- **Netlify** (configurado via `netlify.toml`)
- **Vercel** (Next.js native)
- **GitHub Pages** (após export)
- Qualquer servidor estático (após export)

### Deploy no Netlify

1. Conecte o repositório ao Netlify
2. As configurações já estão em `netlify.toml`
3. Build command: `npm run build`
4. Publish directory: `out`

## ✅ Checklist de Produção

Antes de publicar, verifique:

- [ ] Informações de contato atualizadas
- [ ] Todas as imagens otimizadas
- [ ] Google Tag Manager configurado
- [ ] Google Analytics configurado
- [ ] Google Ads configurado (se aplicável)
- [ ] Política de Privacidade revisada
- [ ] Termos de Uso revisados
- [ ] Cookie consent testado
- [ ] Links de redes sociais corretos
- [ ] Meta tags SEO configuradas
- [ ] Favicon configurado
- [ ] Build de produção testado

## 🤝 Suporte

Para questões técnicas ou suporte:
- WhatsApp: (79) 9927-0962
- Email: Através do formulário de contato

## 📄 Licença

Este projeto é privado e pertence à Vinícius Montagem.
CNPJ: 36.889.740/0001-78

---

**Desenvolvido com ❤️ para Vinícius Montagem**

*Última atualização: Outubro 2024*
