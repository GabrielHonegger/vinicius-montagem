import Link from 'next/link';

import { Meta } from '../layout/Meta';
import { Section } from '../layout/Section';
import { Logo } from '../templates/Logo';
import { AppConfig } from '../utils/AppConfig';

const TermsOfUse = () => (
  <div className="min-h-screen bg-gray-50">
    <Meta
      title={`Termos de Uso | ${AppConfig.site_name}`}
      description="Termos de Uso do site Vinícius Montagem"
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
          Termos de Uso
        </h1>
        <p className="text-gray-600 mb-8">
          Última atualização: {new Date().toLocaleDateString('pt-BR')}
        </p>

        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              1. Aceitação dos Termos
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Ao acessar e usar o site da Vinícius Montagem — registrado sob o CNPJ 36.889.740/0001-78, em nome de Marcos Vinicius dos Santos — você concorda em cumprir e estar vinculado aos seguintes termos e condições de uso. Se você não concordar com qualquer parte destes termos, por favor, não utilize nosso site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              2. Serviços Oferecidos
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A Vinícius Montagem oferece serviços de:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Montagem e desmontagem de móveis residenciais e corporativos</li>
              <li>Instalação de equipamentos (TVs, ventiladores, chuveiros, etc.)</li>
              <li>Serviços de marcenaria</li>
              <li>Fabricação e instalação de móveis planejados</li>
              <li>Outros serviços relacionados conforme descritos no site</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Uso do Site
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Você concorda em usar este site apenas para fins legais e de maneira que não infrinja os direitos de terceiros ou restrinja ou iniba o uso e aproveitamento do site por qualquer terceiro. Comportamentos proibidos incluem:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
              <li>Uso de conteúdo do site sem autorização prévia</li>
              <li>Tentativas de acesso não autorizado ao site ou sistemas relacionados</li>
              <li>Disseminação de vírus ou qualquer código malicioso</li>
              <li>Uso do site para fins fraudulentos ou ilegais</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Orçamentos e Contratação
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Os orçamentos fornecidos através do site ou WhatsApp são estimativas baseadas nas informações fornecidas pelo cliente. O valor final pode variar após avaliação presencial do serviço. A contratação dos serviços será formalizada mediante acordo entre as partes, respeitando o Código de Defesa do Consumidor brasileiro.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Propriedade Intelectual
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Todo o conteúdo presente neste site, incluindo mas não se limitando a textos, imagens, fotografias, logotipos e vídeos, é propriedade da Vinícius Montagem ou de seus fornecedores de conteúdo e está protegido pelas leis brasileiras de direitos autorais e propriedade intelectual.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Galeria de Projetos
            </h2>
            <p className="text-gray-700 leading-relaxed">
              As imagens de projetos exibidas no site são meramente ilustrativas dos serviços prestados. Os resultados podem variar de acordo com as especificações de cada projeto. As imagens são protegidas por direitos autorais e não podem ser reproduzidas sem autorização.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Links para Sites de Terceiros
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Este site pode conter links para sites de terceiros (como Instagram, WhatsApp, etc.). Não temos controle sobre o conteúdo desses sites e não nos responsabilizamos por eles. O acesso a sites de terceiros é por sua conta e risco.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. Limitação de Responsabilidade
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Embora nos esforcemos para manter as informações do site precisas e atualizadas, não garantimos a precisão, integridade ou atualidade das informações. O uso das informações do site é por sua conta e risco. Não nos responsabilizamos por quaisquer danos diretos, indiretos, incidentais ou consequenciais resultantes do uso ou impossibilidade de uso do site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              9. Modificações dos Termos
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Reservamo-nos o direito de modificar estes termos a qualquer momento. As modificações entrarão em vigor imediatamente após sua publicação no site. O uso continuado do site após alterações constitui aceitação dos novos termos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              10. Lei Aplicável e Jurisdição
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Estes termos são regidos pelas leis da República Federativa do Brasil. Qualquer disputa relacionada a estes termos será submetida à jurisdição exclusiva dos tribunais da Comarca de Aracaju, Sergipe.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              11. Contato
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Para questões sobre estes Termos de Uso, entre em contato:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg space-y-2">
              <p className="text-gray-900 font-semibold">Vinícius Montagem</p>
              <p className="text-gray-700">Registrado sob o CNPJ 36.889.740/0001-78, em nome de Marcos Vinicius dos Santos</p>
              <p className="text-gray-700">Telefone/WhatsApp: (79) 9927-0962</p>
              <p className="text-gray-700">Aracaju, Sergipe</p>
            </div>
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

export default TermsOfUse;

