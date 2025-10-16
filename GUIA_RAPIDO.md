# 🚀 Guia Rápido - Vinícius Montagem

Guia simplificado para uso e manutenção do site.

## 📋 O Que Foi Adicionado

### ✅ Páginas Legais (LGPD)

1. **Termos de Uso** - `/termos-de-uso`
   - Regras de uso do site
   - Informações sobre serviços
   - Direitos e responsabilidades

2. **Política de Privacidade** - `/politica-de-privacidade`
   - Como coletamos dados
   - Uso de cookies (Google Analytics, Ads, Tag Manager)
   - Direitos dos usuários (LGPD)
   - Como revogar consentimento

### ✅ Sistema de Cookies

**Banner de Consentimento:**
- Aparece automaticamente na primeira visita
- Usuário pode aceitar ou recusar cookies
- Escolha é salva no navegador
- Totalmente conforme a LGPD

**Localização dos Links:**
- Footer do site (todas as páginas)
- Dentro das próprias páginas legais

## 🎯 Como Usar

### Testar o Site Localmente

```bash
# 1. Abrir o terminal
cd /Users/gabrielhonegger/Desktop/vinicius-montagem

# 2. Iniciar o servidor
npm run dev

# 3. Acessar no navegador
http://localhost:3000
```

### Testar o Banner de Cookies

```bash
# 1. Abrir o console do navegador (F12)
# 2. Colar este comando:
localStorage.removeItem('cookie-consent');
location.reload();

# O banner aparecerá novamente
```

### Ver os Links Legais

As páginas estão acessíveis em:
- http://localhost:3000/termos-de-uso
- http://localhost:3000/politica-de-privacidade

Ou pelos links no **footer** de qualquer página.

## 🔧 Configurações Necessárias

### Para Usar Google Analytics

1. **Criar conta GA4:**
   - Acesse: https://analytics.google.com/
   - Crie uma propriedade para "Vinícius Montagem"
   - Copie o ID (formato: `G-XXXXXXXXXX`)

2. **Configurar no GTM:**
   - Acesse: https://tagmanager.google.com/
   - Login com a conta `GTM-MVXP26JW`
   - Criar nova tag: Google Analytics GA4
   - Adicionar o ID copiado
   - Publicar

**Guia detalhado:** Veja `GOOGLE_SETUP.md`

### Para Usar Google Ads

1. **Criar conta Google Ads:**
   - Acesse: https://ads.google.com/
   - Crie campanhas conforme necessário
   
2. **Configurar conversões:**
   - Veja instruções em `GOOGLE_SETUP.md`

## 📊 Rastreamento Automático

### O que já está sendo rastreado:

✅ **Cliques no WhatsApp:**
- Botão flutuante
- Botões no footer
- Botões na página

Eventos enviados ao Google Tag Manager quando o usuário aceita cookies.

## 🔐 Privacidade

### Sistema LGPD-Compliant

**Como funciona:**

1. Usuário visita o site
2. Banner de cookies aparece
3. Usuário escolhe: Aceitar ✅ ou Recusar ❌

**Se aceitar:**
- Google Analytics ativa
- Google Ads ativa
- Dados coletados normalmente

**Se recusar:**
- Google Analytics bloqueado
- Google Ads bloqueado
- Nenhum dado coletado

**Para alterar depois:**
- Ir em `/politica-de-privacidade`
- Clicar em "Gerenciar Preferências de Cookies"
- Banner aparece novamente

## 📝 Editar Conteúdo

### Alterar Informações de Contato

Arquivo: `src/utils/AppConfig.ts`

```typescript
export const AppConfig = {
  site_name: 'Vinícius Montagem | ...',
  title: 'Vinícius Montagem | ...',
  description: 'Descrição do site...',
  phone: '(79) 9927-0962',
  // ... outras configurações
};
```

### Adicionar/Remover Projetos

Arquivo: `src/templates/Projects.tsx` ou `ProjectsGallery.tsx`

Adicione imagens em `public/` e atualize os arrays de projetos.

## 🚀 Publicar o Site

### Opção 1: Netlify (Recomendado)

O site já está configurado para Netlify.

**Configuração automática:**
- Arquivo: `netlify.toml` ✅ (já existe)
- Build command: `npm run build`
- Publish directory: `out`

**Para publicar:**
1. Acesse https://app.netlify.com/
2. "Add new site" → "Import an existing project"
3. Conecte o repositório
4. Deploy automático!

### Opção 2: Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Opção 3: Servidor Próprio

```bash
# 1. Gerar build estático
npm run build
npm run export

# 2. Copiar pasta 'out' para o servidor
# 3. Configurar servidor web (nginx, apache, etc)
```

## ⚙️ Manutenção

### Atualizar Dependências

```bash
# Verificar atualizações
npm outdated

# Atualizar
npm update
```

### Ver Logs de Erro

```bash
# Durante desenvolvimento
npm run dev

# Os erros aparecerão no terminal
```

## 🆘 Problemas Comuns

### Banner de cookies não aparece

**Solução:**
```javascript
// No console do navegador (F12):
localStorage.removeItem('cookie-consent');
location.reload();
```

### Site não carrega após mudanças

**Solução:**
```bash
# Limpar cache e rebuild
rm -rf .next
npm run dev
```

### Erros de build

**Solução:**
```bash
# Reinstalar dependências
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📞 Suporte

Para dúvidas técnicas:
- WhatsApp: (79) 9927-0962

## ✅ Checklist Final

Antes de publicar:

- [ ] Testar todas as páginas
- [ ] Testar banner de cookies
- [ ] Verificar links no footer
- [ ] Testar formulário de contato (WhatsApp)
- [ ] Conferir informações de contato
- [ ] Verificar ortografia
- [ ] Testar em mobile
- [ ] Testar em desktop
- [ ] Configurar Google Analytics (opcional)
- [ ] Configurar Google Ads (opcional)

## 📚 Documentação Completa

- **`README.md`** - Documentação geral do projeto
- **`GOOGLE_SETUP.md`** - Como configurar Google Analytics, Ads e Tag Manager
- **`COOKIE_CONSENT.md`** - Sistema de cookies detalhado
- **`GUIA_RAPIDO.md`** - Este arquivo

---

**Pronto! O site está 100% funcional e conforme a LGPD! 🎉**

*Última atualização: Outubro 2024*

