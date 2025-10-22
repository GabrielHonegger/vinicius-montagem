import Link from 'next/link';

import { Meta } from '../layout/Meta';
import { Section } from '../layout/Section';
import { Logo } from '../templates/Logo';
import { AppConfig } from '../utils/AppConfig';
import { CookieConsentUtils } from '../utils/cookieConsent';

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-gray-50">
    <Meta
      title={`Política de Privacidade | ${AppConfig.site_name}`}
      description="Política de Privacidade do site Vinícius Montagem"
    />

    {/* Header */}
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <Section>
        <div className="py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Logo xl />
            <span className="text-xl font-bold text-gray-900">
              Vinícius Montagem
            </span>
          </Link>
          <Link
            href="/"
            className="text-primary-500 hover:text-primary-600 font-semibold"
          >
            ← Voltar ao site
          </Link>
        </div>
      </Section>
    </header>

    {/* Content */}
    <Section>
      <div className="py-12 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Política de Privacidade
        </h1>
        <p className="text-gray-600 mb-8">
          Última atualização: {new Date().toLocaleDateString('pt-BR')}
        </p>

        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              1. Introdução
            </h2>
            <p className="text-gray-700 leading-relaxed">
              A Vinícius Montagem — registrado sob o CNPJ 36.889.740/0001-78, em nome de Marcos Vinicius dos Santos — está comprometida em proteger a privacidade dos visitantes do nosso site. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações pessoais, em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e demais legislações aplicáveis.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              2. Informações que Coletamos
            </h2>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
              2.1 Informações Fornecidas Voluntariamente
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Quando você entra em contato conosco através do WhatsApp ou outros meios de comunicação, podemos coletar:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Nome completo</li>
              <li>Número de telefone</li>
              <li>Endereço (quando necessário para prestação de serviços)</li>
              <li>Informações sobre o serviço solicitado</li>
              <li>Outras informações fornecidas voluntariamente em conversas</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
              2.2 Informações Coletadas Automaticamente
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ao navegar em nosso site, coletamos automaticamente certas informações através de cookies e tecnologias similares:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Endereço IP</li>
              <li>Tipo e versão do navegador</li>
              <li>Sistema operacional</li>
              <li>Páginas visitadas e tempo de permanência</li>
              <li>Origem de tráfego (de onde você veio)</li>
              <li>Interações com elementos do site</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Uso de Cookies e Tecnologias de Rastreamento
            </h2>
            
            <p className="text-gray-700 leading-relaxed mb-4">
              Nosso site utiliza as seguintes ferramentas do Google:
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
              3.1 Google Analytics
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Utilizamos o Google Analytics para analisar o uso do nosso site, entender como os visitantes interagem com nossas páginas e melhorar a experiência do usuário. O Google Analytics coleta informações de forma anônima sobre navegação e comportamento no site.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
              3.2 Google Tag Manager
            </h3>
            <p className="text-gray-700 leading-relaxed">
              O Google Tag Manager é usado para gerenciar tags de rastreamento e scripts do site de forma centralizada, facilitando a implementação de ferramentas de análise e marketing.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
              3.3 Google Ads
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Utilizamos o Google Ads para exibir anúncios relevantes e medir a eficácia de nossas campanhas publicitárias. Isso pode incluir cookies de conversão e remarketing para exibir anúncios personalizados baseados em suas visitas anteriores ao nosso site.
            </p>

            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
              <p className="text-gray-700">
                <strong>Importante:</strong> Você pode gerenciar ou desabilitar cookies através das configurações do seu navegador. No entanto, isso pode afetar a funcionalidade de algumas partes do site.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Como Usamos suas Informações
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Utilizamos as informações coletadas para:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Fornecer orçamentos e informações sobre nossos serviços</li>
              <li>Agendar e executar serviços de montagem e instalação</li>
              <li>Comunicar-nos com você sobre seu pedido ou serviço</li>
              <li>Melhorar nosso site e serviços</li>
              <li>Analisar tendências e padrões de uso do site</li>
              <li>Exibir anúncios relevantes</li>
              <li>Cumprir obrigações legais e regulatórias</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Compartilhamento de Informações
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Não vendemos, alugamos ou comercializamos suas informações pessoais. Podemos compartilhar informações apenas nas seguintes circunstâncias:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li><strong>Prestadores de Serviços:</strong> Google (Analytics, Ads, Tag Manager) e WhatsApp para funcionalidades específicas</li>
              <li><strong>Requisitos Legais:</strong> Quando exigido por lei, ordem judicial ou processo legal</li>
              <li><strong>Proteção de Direitos:</strong> Para proteger nossos direitos, propriedade ou segurança</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Seus Direitos (LGPD)
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              De acordo com a LGPD, você tem os seguintes direitos em relação aos seus dados pessoais:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li><strong>Confirmação e Acesso:</strong> Saber se tratamos seus dados e acessá-los</li>
              <li><strong>Correção:</strong> Solicitar a correção de dados incompletos ou desatualizados</li>
              <li><strong>Anonimização ou Eliminação:</strong> Solicitar a anonimização ou exclusão de dados desnecessários</li>
              <li><strong>Portabilidade:</strong> Solicitar a transferência de dados para outro fornecedor</li>
              <li><strong>Revogação de Consentimento:</strong> Revogar o consentimento a qualquer momento</li>
              <li><strong>Informação sobre Compartilhamento:</strong> Saber com quem compartilhamos seus dados</li>
              <li><strong>Oposição:</strong> Opor-se ao tratamento de dados em certas situações</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              Para exercer qualquer desses direitos, entre em contato através do WhatsApp (79) 9927-0962.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Segurança das Informações
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Implementamos medidas de segurança técnicas e organizacionais apropriadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição. No entanto, nenhuma transmissão pela internet é 100% segura, e não podemos garantir segurança absoluta.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. Retenção de Dados
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Mantemos suas informações pessoais apenas pelo tempo necessário para cumprir as finalidades descritas nesta política, atender requisitos legais ou resolver disputas. Após esse período, os dados serão anonimizados ou excluídos de forma segura.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              9. Links para Sites de Terceiros
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Nosso site pode conter links para sites de terceiros (Instagram, WhatsApp, etc.). Não somos responsáveis pelas práticas de privacidade desses sites. Recomendamos que você leia as políticas de privacidade de cada site que visitar.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              10. Menores de Idade
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Nosso site e serviços não são direcionados a menores de 18 anos. Não coletamos intencionalmente informações de menores. Se tomarmos conhecimento de que coletamos dados de um menor sem consentimento parental, tomaremos medidas para excluir essas informações.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              11. Alterações nesta Política
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Podemos atualizar esta Política de Privacidade periodicamente. A data da última atualização será sempre indicada no topo da página. Recomendamos que você revise esta política regularmente para se manter informado sobre como protegemos suas informações.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              12. Opt-out de Publicidade Personalizada
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Para desativar a publicidade personalizada do Google:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Visite as <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:underline">Configurações de Anúncios do Google</a></li>
              <li>Use extensões de navegador para bloqueio de rastreamento</li>
              <li>Clique no botão abaixo para alterar suas preferências de cookies em nosso site</li>
            </ul>
            
            <div className="mt-6">
              <button
                onClick={() => CookieConsentUtils.revokeConsent()}
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-gray-900 px-6 py-3 rounded-lg font-bold shadow-lg shadow-primary-500/40 hover:shadow-primary-500/60 transition-all duration-300 hover:scale-105"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8 0-1.85.63-3.55 1.69-4.9l5.31 5.31c.39.39 1.02.39 1.41 0l5.31-5.31C18.37 8.45 20 10.15 20 12c0 4.41-3.59 8-8 8z"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <circle cx="15.5" cy="8.5" r="1.5"/>
                  <circle cx="12" cy="12" r="1.5"/>
                  <circle cx="8.5" cy="15.5" r="1.5"/>
                  <circle cx="15.5" cy="15.5" r="1.5"/>
                </svg>
                Gerenciar Preferências de Cookies
              </button>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              13. Contato e Encarregado de Dados
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Para questões sobre privacidade, exercício de direitos ou dúvidas sobre esta política, entre em contato:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg space-y-2">
              <p className="text-gray-900 font-semibold">Vinícius Montagem</p>
              <p className="text-gray-700">Registrado sob o CNPJ 36.889.740/0001-78, em nome de Marcos Vinicius dos Santos</p>
              <p className="text-gray-700">Telefone/WhatsApp: (79) 9927-0962</p>
              <p className="text-gray-700">Aracaju, Sergipe</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              14. Consentimento
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Ao usar nosso site e fornecer suas informações pessoais, você consente com a coleta, uso e compartilhamento de informações conforme descrito nesta Política de Privacidade.
            </p>
          </section>
        </div>
      </div>
    </Section>

    {/* Footer */}
    <footer className="bg-white border-t border-gray-200 mt-12">
      <Section>
        <div className="py-8 text-center">
          <p className="text-gray-600">
            © {new Date().getFullYear()} Vinícius Montagem. Todos os direitos reservados.
          </p>
          <div className="mt-4 flex justify-center gap-6">
            <Link
              href="/termos-de-uso"
              className="text-primary-500 hover:text-primary-600 text-sm"
            >
              Termos de Uso
            </Link>
            <Link
              href="/politica-de-privacidade"
              className="text-primary-500 hover:text-primary-600 text-sm"
            >
              Política de Privacidade
            </Link>
          </div>
        </div>
      </Section>
    </footer>
  </div>
);

export default PrivacyPolicy;

