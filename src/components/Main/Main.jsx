import { Fade } from "react-awesome-reveal";
import frederick from "../../assets/Frederick.jpg";
import Elton from "../../assets/elton.png";
import Fayol from "../../assets/fayol.png";
import greg from "../../assets/mcgreg.jpg";
import { Card } from "./Cards/Card";
import { OrganogramaCocaCola } from "./Organograma/Organograma";
export function Main() {
  return (
    <>
      <div className="bg-black py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <Fade triggerOnce>
            <h1
              className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold"
              id="Intro"
            >
              Introdução
            </h1>
          </Fade>

          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-50 ">
            Este artigo apresenta um panorama da The Coca-Cola Company: sua
            história resumida, portfólio de produtos e serviços, estrutura
            organizacional (incluindo um organograma simplificado) e uma análise
            de como quatro grandes correntes da teoria administrativa —
            Científica, Clássica, Humanista e Comportamental — se relacionam com
            as práticas e a estrutura da empresa. O objetivo é fornecer material
            suficiente para estudo acadêmico e discussão organizacional.
          </p>
        </div>
        <div className="text-white my-5 text-center text-3xl sm:text-6xl font-bold ">
          <h1 className="border-b-4 border-red-600 inline" id="Sobre">
            Sobre a empresa
          </h1>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white py-10">
          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Histórico e evolução
            </h1>
          </Fade>

          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-10 py-10 ">
            A The Coca-Cola Company foi criada em 1886, quando o farmacêutico
            Dr. John Pemberton serviu a primeira Coca-Cola em Atlanta. Ao longo
            do século XX e início do XXI a empresa transformou-se de fabricante
            de uma bebida icônica em uma "total beverage company" — com centenas
            de marcas e presença global em mais de 200 países e territórios.
            Atualmente a companhia declara um portfólio com mais de 200 marcas e
            bilhões de porções consumidas diariamente, tendo uma estrutura
            complexa que inclui unidades funcionais globais e parceiros
            engarrafadores regionais.
          </p>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white py-10">
          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Missão, visão e propósito
            </h1>
          </Fade>

          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-10 py-10 ">
            A empresa resume seu propósito em frases como “refresh the world and
            make a difference” — ou seja, promover experiências de consumo ao
            mesmo tempo em que busca impactos positivos (sustentabilidade,
            comunidades, reciclagem, etc.). Esse propósito tem guiado campanhas
            de marketing, inovações de produto e iniciativas de
            sustentabilidade.
          </p>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white py-10">
          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Dados recentes (resumo executivo)
            </h1>
          </Fade>

          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-10 py-10 ">
            ● CEO / Chairman: James Quincey (CEO desde 2017; presidente do
            conselho desde 2019). <br /> ● Portfólio: mais de 200 marcas e
            milhares de SKUs, cobrindo refrigerantes, águas, cafés, chás, sucos,
            bebidas esportivas, bebidas alcoólicas prontas, entre outros. <br />
            ● Alcance: produtos vendidos em 200+ países e territórios; bilhões
            de porções por dia.
          </p>
        </div>
        <div className="text-center mb-20">
          <h1
            className="border-b-4 border-red-600 inline text-2xl sm:text-7xl font-bold text-center text-white"
            id="Produtos"
          >
            Produtos
          </h1>
        </div>
        <Card />
        <div className="mb-20"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Inovação e evolução do portfólio
            </h1>
          </Fade>

          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-20 ">
            Nos últimos anos a Coca-Cola tem ampliado seu portfólio em direção a
            ofertas de menor teor de açúcar, alternativas funcionais (p.ex.
            probióticos), águas premium e bebidas prontas para consumo, buscando
            atender tendências de saúde e bem-estar. Exemplos recentes
            (lançamentos regionais e edições limitadas) mostram experimentação
            com sabores sazonais e produtos com apelo de saúde/funcionalidade.
          </p>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Modelo de serviços e distribuição
            </h1>
          </Fade>

          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-10 ">
            A empresa opera majoritariamente em modelo de{" "}
            <b> franquia / parceria</b> {""}com engarrafadores (bottling
            partners). A matriz cuida de marcas, marketing global, inovação e
            formulação estratégica; os engarrafadores lidam com produção local,
            logística e distribuição em muitos mercados — um arranjo que permite
            escala global com execução local. Esse modelo híbrido de
            centralização de marca e descentralização operacional é fundamental
            para explicar a estrutura organizacional e os mecanismos de
            coordenação entre funções e regiões.
          </p>
        </div>
        <div className="text-center mb-20">
          <h1
            className="border-b-4 border-red-600 inline text-2xl sm:text-7xl font-bold text-center text-white"
            id="Estrutura"
          >
            Estrutura organizacional
          </h1>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Tipo de estrutura
            </h1>
          </Fade>

          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-10 ">
            A Coca-Cola combina <b>estrutura funcional</b> (marketing, finanças,
            P&D, cadeia de suprimentos) com{" "}
            <b>estrutura geográfica/por regiões</b> (unidades operacionais para
            América do Norte, Europa, EMEA, América Latina, Ásia Pacífico etc.).
            Em muitos pontos também há <b>divisões por categoria de produto</b>
            (sparkling, hydration, coffee & tea, juices), formando uma{" "}
            <b>matriz híbrida: </b>funções centrais coordenam políticas e
            marcas, enquanto unidades regionais adaptam execução e distribuição.
            Essa combinação permite foco global na marca e flexibilidade local.
          </p>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Nível executivo e principais cargos
            </h1>
          </Fade>

          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-10 ">
            No topo está o CEO/Chairman (James Quincey), apoiado por um
            executivo sênior team (C-level) que cobre finanças (CFO), operações,
            marketing global, supply chain, assuntos jurídicos e
            sustentabilidade. Além do corporate center existe o conjunto de
            presidentes regionais e CEOs das unidades de negócio Presidente
            Norte Americano; Presidente Sul Americano; líderes de categorias
            como Sparkling Flavors.
          </p>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Coordenação e governança
            </h1>
          </Fade>

          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-70 ">
            A governança se dá por meio de processos formais: planejamento
            estratégico, orçamento anual, comitês de risco e sustentabilidade, e
            acordos contratuais com engarrafadores. A corporação publica
            relatórios de governança e resultados trimestrais/anuais para
            investidores; a transparência e controles financeiros ajudam a
            sincronizar a estratégia global com a execução local.
          </p>
        </div>
        <div className="text-center mb-20">
          <h1
            className="border-b-4 border-red-600 inline text-2xl sm:text-7xl font-bold text-center text-white"
            id="Orga"
          >
            Organograma (simplificado)
          </h1>
        </div>
        <OrganogramaCocaCola />
        <div className="mb-5"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Observações sobre o organograma
            </h1>
          </Fade>

          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-40 ">
            ● O modelo real tem mais níveis (VPs, diretores regionais, Heads de
            categoria) e comissões transversais (TI, RH, M&A, Legal). <br />● A
            relação com os engarrafadores é de parceria comercial e operacional
            — não são todos empregados diretos da matriz; isso influencia a
            governança operacional descentralizada.
          </p>
        </div>
        <div className="text-center mb-20">
          <h1
            className="border-b-4 border-red-600 inline text-2xl sm:text-7xl font-bold text-center text-white"
            id="Apli"
          >
            Aplicação das teorias gerais
          </h1>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-white mb-50">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            {/* TEXTO */}
            <div className="flex-1">
              <Fade triggerOnce>
                <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
                  Teoria Científica (Frederick W. Taylor)
                </h1>
              </Fade>

              <p className="mt-4 text-base sm:text-lg leading-relaxed mb-10">
                A <b>Teoria Científica </b> aparece com nitidez nas operações
                industriais e logísticas. Nas linhas de envase, nos
                procedimentos de limpeza e sanitização, nos tempos e movimentos
                da produção, e nos sistemas de medição de desempenho (OEE,
                rendimento de linha, índices de refugo), a Coca-Cola aplica
                padronização, cronogramas e treinamento técnico padronizado para
                garantir consistência do produto e eficiência de custos. Em
                fábricas e centros de distribuição, a combinação de automação,
                análise de dados de produção e gestão por indicadores é uma
                manifestação moderna do legado tayloriano: não no sentido de
                submeter o trabalho humano, mas de otimizar processos
                repetitivos por meio de engenharia e controles.
              </p>

              <p className="text-base sm:text-lg leading-relaxed mb-4">
                Aplicação na Coca-Cola:
              </p>

              <ul className="list-disc list-inside text-base sm:text-lg leading-relaxed mb-10 space-y-3">
                <li>
                  Em operações e manufatura (linhas de engarrafamento, controle
                  de qualidade, layout de fábricas), o Taylorismo é evidente em:
                  procedimentos padronizados, tempos e movimentos otimizados e
                  indicadores de eficiência de produção.
                </li>
                <li>
                  Empresas de bens de consumo em grande escala costumam aplicar
                  engenharia industrial e métodos de produção enxuta que derivam
                  da ênfase de Taylor em padronização e produtividade — tanto na
                  matriz quanto nas instalações dos engarrafadores parceiros.
                </li>
              </ul>

              <p className="mt-4 text-base sm:text-lg leading-relaxed mb-10">
                <b>Crítica/contexto moderno: </b> a ênfase exclusiva em
                eficiência pode negligenciar fatores humanos; por isso, práticas
                do Taylorismo são hoje combinadas com políticas de segurança,
                qualidade de vida e programas de desenvolvimento.
              </p>
            </div>

            {/* IMAGEM + LEGENDA */}
            <div className="w-full lg:w-1/3 flex flex-col items-center">
              <img
                src={frederick}
                alt="Frederick"
                className="rounded-2xl shadow-lg max-w-xs lg:max-w-sm"
              />
              <p className="mt-2 text-sm sm:text-base text-gray-300 bg-red-600 p-2 rounded-2xl">
                Frederick W. Taylor
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-white mb-50">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            {/* TEXTO */}
            <div className="flex-1">
              <Fade triggerOnce>
                <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
                  Abordagem Humanista (Elton Mayo)
                </h1>
              </Fade>

              <p className="mt-4 text-base sm:text-lg leading-relaxed mb-10">
                As contribuições da <b>abordagem Humanista </b> aparecem na
                ênfase que a companhia dá a programas de cultura, diversidade,
                saúde ocupacional, formação e engajamento. Investimentos em
                programas de desenvolvimento de líderes, pesquisas de clima
                organizacional e iniciativas de responsabilidade social
                (projetos de água, reciclagem, inclusão) não são apenas
                “marketing corporativo”: visam reduzir rotatividade, aumentar o
                comprometimento e manter a capacidade de inovar. Os estudos
                clássicos de Hawthorne mostraram que atenção, reconhecimento e
                contexto social atuam sobre a produtividade — lições que se
                traduzem hoje em práticas de people analytics, reconhecimento e
                design de experiências de trabalho.
              </p>

              <p className="text-base sm:text-lg leading-relaxed mb-4">
                Aplicação na Coca-Cola:
              </p>

              <ul className="list-disc list-inside text-base sm:text-lg leading-relaxed mb-10 space-y-3">
                <li>
                  Programas de cultura organizacional, iniciativas de
                  engajamento de empregados, treinamentos, e políticas de
                  diversidade e inclusão mostram influência do enfoque
                  humanista.
                </li>
                <li>
                  A empresa investe em Employer branding (marca empregadora),
                  bem-estar, desenvolvimento de carreiras e iniciativas
                  comunitárias — elementos que buscam atender necessidades
                  sociais e psicológicas dos empregados, alinhando produtividade
                  e satisfação.
                </li>
              </ul>
            </div>

            {/* IMAGEM + LEGENDA */}
            <div className="w-full lg:w-1/3 flex flex-col items-center">
              <img
                src={Elton}
                alt="Frederick"
                className="rounded-2xl shadow-lg max-w-xs lg:max-w-sm"
              />
              <p className="mt-2 text-sm sm:text-base text-gray-300 bg-red-600 p-2 rounded-2xl">
                Elton Mayo
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-white mb-50">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            {/* TEXTO */}
            <div className="flex-1">
              <Fade triggerOnce>
                <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
                  Teoria Clássica (Henri Fayol)
                </h1>
              </Fade>

              <p className="mt-4 text-base sm:text-lg leading-relaxed mb-10">
                A <b>Teoria Clássica</b> está presente na arquitetura
                administrativa: planejamento estratégico definido pela matriz,
                divisão de funções (finanças, marketing, supply chain),
                hierarquia e procedimentos formais de controle e reporte
                (auditoria interna, relatórios trimestrais, comitês executivos).
                A governança corporativa, tão necessária para uma empresa
                listada e presente em centenas de jurisdições, requer estruturas
                formais, responsabilidades claras e mecanismos de coordenação —
                exatamente o tipo de solução defendida por Fayol. A clareza de
                papéis (quem responde pelo quê) permite à Coca-Cola manter
                coerência de marca global, mesmo com diferenças regionais na
                execução.
              </p>

              <p className="text-base sm:text-lg leading-relaxed mb-4">
                Aplicação na Coca-Cola:
              </p>

              <ul className="list-disc list-inside text-base sm:text-lg leading-relaxed mb-10 space-y-3">
                <li>
                  A estrutura matricial/funcional + regional da Coca-Cola
                  evidencia princípios de Fayolismo: funções gerenciais bem
                  definidas (planejamento estratégico pela matriz; execução
                  pelas unidades regionais), hierarquia clara em muitos níveis e
                  regras formais de autoridade e responsabilidade
                </li>
                <li>
                  Processos de governança corporativa, relatórios financeiros e
                  procedimentos de compliance refletem a preocupação clássica
                  com controle e coordenação.
                </li>
              </ul>
            </div>

            {/* IMAGEM + LEGENDA */}
            <div className="w-full lg:w-1/3 flex flex-col items-center">
              <img
                src={Fayol}
                alt="Frederick"
                className="rounded-2xl shadow-lg max-w-xs lg:max-w-sm"
              />
              <p className="mt-2 text-sm sm:text-base text-gray-300 bg-red-600 p-2 rounded-2xl">
                Henri Fayol
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-white mb-50">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            {/* TEXTO */}
            <div className="flex-1">
              <Fade triggerOnce>
                <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
                  Abordagem Comportamental (Mcgregor)
                </h1>
              </Fade>

              <p className="mt-4 text-base sm:text-lg leading-relaxed mb-10">
                Já a <b> abordagem Comportamental </b> se vê nas práticas de
                gestão de pessoas: avaliações de desempenho mais qualitativas,
                programas de carreira e promoção interna, incentivos não só
                financeiros (reconhecimento, mobilidade internacional, projetos
                de impacto) e modelos de liderança que procuram assumir
                princípios da Teoria Y — a crença de que trabalhadores podem ser
                motivados por significado, autonomia e oportunidades de
                desenvolvimento. Ainda que em linhas de produção de rotina
                existam controles rígidos (traços da Teoria X), a estratégia
                global de talentos da Coca-Cola tende a valorizar a liderança
                que inspira e desenvolve — porque, por trás de cada campanha
                global e inovação de produto, existe trabalho criativo e
                capacidade de coordenação humana.
              </p>

              <p className="text-base sm:text-lg leading-relaxed mb-4">
                Aplicação na Coca-Cola:
              </p>

              <ul className="list-disc list-inside text-base sm:text-lg leading-relaxed mb-10 space-y-3 mt-5  marker:text-red-600 text-white">
                <li>
                  Políticas modernas de gestão de pessoas na Coca-Cola
                  incorporam elementos da Teoria Y (assumir que empregados são
                  capazes e motivados quando encontram significado, autonomia e
                  desenvolvimento).
                </li>
                <li>
                  Práticas de avaliação de desempenho, liderança baseada em
                  competência e programas de incentivo não monetário
                  (reconhecimento, mobilidade interna, formação) demonstram
                  aplicação prática das ideias comportamentais
                </li>
                <li>
                  Em contextos de rotina operacional (linhas de produção com
                  forte supervisão), traços de Teoria X podem aparecer
                  pragmaticamente, mas a tendência global da corporação é para
                  um modelo que valoriza engajamento e empowerment (autonomia,
                  desenvolvimento e tomada de decisão por parte do funcionário).
                </li>
              </ul>
            </div>

            {/* IMAGEM + LEGENDA */}
            <div className="w-full lg:w-1/3 flex flex-col items-center">
              <img
                src={greg}
                alt="Frederick"
                className="rounded-2xl shadow-lg max-w-xs lg:max-w-sm"
              />
              <p className="mt-2 text-sm sm:text-base text-gray-300 bg-red-600 p-2 rounded-2xl">
                Douglas Mcgregor
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mb-20">
          <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-7xl font-bold text-center text-white">
            Integração
          </h1>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Um resumo integrado:
            </h1>
          </Fade>

          <ul className="list-disc list-inside text-base sm:text-lg leading-relaxed mb-10 space-y-3 mt-5  marker:text-red-600 text-white">
            <li>
              <b>Operações e manufatura: </b> Operações e manufatura: forte
              presença de métodos científicos/Taylorismo e princípios clássicos
              (padronização, controle).
            </li>
            <li>
              <b>Gestão corporativa e estratégia: </b> Gestão corporativa e
              estratégia: princípios clássicos de planejamento e coordenação,
              governança e centralização estratégica da marca.
            </li>
            <li>
              <b>Recursos humanos e liderança:</b> influência humanista e
              comportamental — foco em engajamento, cultura, desenvolvimento e
              motivação.
            </li>
            <li>
              <b>Desafio prático:</b> conciliar eficiência de produção (custos,
              qualidade) com motivação do trabalhador e inovação de marketing —
              o que leva à adoção de um management mix (ferramentas
              quantitativas + práticas de gestão de pessoas).
            </li>
          </ul>
          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-70 ">
            - Importante ressaltar que essas teorias não operam isoladamente na
            Coca-Cola; ao contrário, a empresa vive a tensão produtiva entre
            eficiência (produção, custos, controle) e flexibilidade humana
            (cultura, criação, adaptação local). Exemplos práticos: ao lançar
            uma nova fórmula ou embalagem, o ciclo envolve P&D centralizado
            (controle técnico), testes regionais (adaptação), campanhas de
            marketing coordenadas (planejamento) e treinamento das equipes
            locais (desenvolvimento humano). Para cada etapa, ferramentas e
            princípios oriundos de diferentes tradições administrativas são
            acionados de forma complementar.
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="text-center mb-20">
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-7xl font-bold text-center text-white">
              Conclusão
            </h1>
          </div>

          <p className="mt-4 text-base sm:text-lg leading-relaxed max-w-3xl mb-50 ">
            A The Coca-Cola Company é um exemplo claro de organização global que
            combina modelos administrativos clássicos e modernos. Sua vasta gama
            de produtos e o modelo de engarrafamento parceiro exigem coordenação
            sofisticada entre estratégia centralizada e execução
            descentralizada. As teorias da administração — Científica, Clássica,
            Humanista e Comportamental — ainda explicam grande parte das
            escolhas de estrutura, processos e políticas da empresa; contudo, na
            prática elas são mescladas para responder simultaneamente a demandas
            de eficiência, marca, inovação e capital humano.
          </p>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="text-center mb-20">
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-7xl font-bold text-center text-white">
              Referências
            </h1>
          </div>

          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Sobre a Coca-Cola (fontes corporativas e financeiras):
            </h1>
          </Fade>

          <ul className="list-disc list-inside text-base sm:text-lg leading-relaxed mb-10 space-y-3 mt-5 marker:text-red-600 text-white">
            <li>The Coca-Cola Company — About Us / Our Company.</li>
            <li>The Coca-Cola Company — Brands.</li>
            <li>Leadership — James Quincey.</li>
            <li>
              Investor Relations / Financial Information (relatórios e
              releases).
            </li>
            <li>AnnualReports.com — Coca-Cola 2024 Annual Report (index).</li>
          </ul>

          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Notícias recentes e inovações de produto:
            </h1>
          </Fade>

          <ul className="list-disc list-inside text-base sm:text-lg leading-relaxed mb-10 space-y-3 mt-5 marker:text-red-600 text-white">
            <li>
              Lançamentos e novidades regionais (ex.: bebidas sazonais e novas
              linhas funcionais).
            </li>
            <li>
              Exemplos de fontes de notícia sobre lançamentos: Food & Wine, New
              York Post (ex.: edições limitadas/novos produtos).
            </li>
          </ul>

          <Fade triggerOnce>
            <h1 className="border-b-4 border-red-600 inline text-2xl sm:text-3xl font-bold">
              Teorias da administração (fontes de apoio):
            </h1>
          </Fade>

          <ul className="list-disc list-inside text-base sm:text-lg leading-relaxed mb-10 space-y-3 mt-5 marker:text-red-600 text-white">
            <li>
              Scientific Management — Wikipedia / MindTools (Frederick Taylor).
            </li>
            <li>
              Henri Fayol — princípios da administração (resumos educacionais).
            </li>
            <li>
              Hawthorne Studies / Human Relations — Lumen Learning /
              SimplyPsychology (Elton Mayo / Hawthorne effect).
            </li>
            <li>
              Theory X and Theory Y — Douglas McGregor (resumo e contexto).
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
