# Marcenaria Móvel Maringá - Site Institucional

Site institucional da empresa Marcenaria Móvel Maringá, especializada em manutenção e assistência técnica de móveis planejados em Maringá e região.

## 🚀 Sobre o Projeto

Este é o site oficial da **Marcenaria Móvel Maringá**, uma empresa que oferece serviços de:
- Manutenção de móveis planejados
- Troca de corrediças, dobradiças e pistões a gás
- Instalação de portas de correr e de passagem
- Modernização de móveis
- Atendimento em Maringá e região

## 🛠️ Tecnologias Utilizadas

- **Next.js 14+** - Framework React para desenvolvimento
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Framework CSS utilitário
- **PostCSS** - Processamento de CSS
- **ESLint & Prettier** - Linting e formatação de código

## 🎨 Design

O site utiliza um design moderno com:
- Gradiente laranja personalizado (`linear-gradient(135deg, #F36925 0%, #bf3f03 100%)`)
- Interface responsiva para todos os dispositivos
- Componentes reutilizáveis e modulares
- Animações suaves e interativas

## 📱 Funcionalidades

- **Página inicial** com apresentação dos serviços
- **Seção de projetos** com galeria de trabalhos realizados
- **Seção de serviços** destacando manutenção de móveis
- **Avaliações de clientes** com depoimentos reais
- **Contato direto** via WhatsApp e telefone
- **Design responsivo** para mobile, tablet e desktop

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone [URL_DO_REPOSITORIO]
cd marcenaria-movel-maringa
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
npm run start
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   └── WhatsAppFloat.tsx
├── templates/           # Templates principais
│   ├── Base.tsx         # Layout principal
│   ├── Hero.tsx         # Seção hero
│   ├── VerticalFeatures.tsx # Seção de serviços
│   ├── Projects.tsx     # Galeria de projetos
│   ├── Reviews.tsx      # Avaliações
│   ├── Banner.tsx       # Banner de contato
│   └── Footer.tsx       # Rodapé
├── utils/
│   └── AppConfig.ts     # Configurações da aplicação
└── styles/
    └── global.css       # Estilos globais
```

## 🎯 Personalização

### Cores
As cores principais estão definidas em `tailwind.config.js`:
- Primary: Tons de laranja (#F36925, #BF3F03)
- Gradiente: `linear-gradient(135deg, #F36925 0%, #bf3f03 100%)`

### Conteúdo
- **AppConfig.ts**: Título, descrição e configurações gerais
- **Templates**: Cada seção pode ser editada individualmente
- **Imagens**: Substitua as imagens em `public/` conforme necessário

## 📞 Informações de Contato

- **Empresa**: Marcenaria Móvel Maringá
- **Telefone**: (44) 99999-9999
- **WhatsApp**: [Link direto](https://api.whatsapp.com/send?phone=554488030899)
- **Endereço**: Atendendo toda a região de Maringá - PR
- **Horário**: Aberto 24 horas

## 📄 Licença

Este projeto é privado e pertence à Marcenaria Móvel Maringá.

---

Desenvolvido com ❤️ para a Marcenaria Móvel Maringá
