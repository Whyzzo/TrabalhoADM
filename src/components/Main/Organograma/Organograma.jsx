import { Tree, TreeNode } from "react-organizational-chart";

// 1. Componente do "Card" Responsivo
const CocaColaNode = ({ cargo, nome }) => {
  return (
    <div
      className="
      /* Layout e Cores */
      inline-flex flex-col items-center justify-center
      bg-[#F40009] text-white shadow-md border-2 border-white/20
      transition-transform hover:scale-105 cursor-pointer

      /* Responsividade (Mobile vs Desktop) */
      p-2 md:p-3                /* Menos padding no celular */
      min-w-[100px] md:min-w-[140px] /* Card mais estreito no celular */
      max-w-[120px] md:max-w-[180px] /* Limite de largura */
      rounded-md md:rounded-lg
    "
    >
      {/* Texto do Cargo: Menor no mobile (text-[10px] ou text-xs) */}
      <div className="font-bold text-[10px] md:text-sm leading-tight break-words w-full">
        {cargo}
      </div>

      {/* Nome: Só aparece linha divisória se houver nome */}
      {nome && (
        <div
          className="
          text-[9px] md:text-xs font-medium
          text-red-100
          border-t border-red-400/50
          w-full pt-1 mt-1
        "
        >
          {nome}
        </div>
      )}
    </div>
  );
};

export function OrganogramaCocaCola() {
  return (
    <div className="w-full min-h-screen bg-black overflow-hidden flex flex-col">
      {/* Título (Opcional) para contextualizar */}
      {/* <h1 className="text-white text-center py-6 text-xl md:text-2xl font-bold">
        Estrutura Organizacional
      </h1> */}

      {/* Container com Scroll Horizontal */}
      {/* 'cursor-grab' indica para o usuário que ele pode arrastar */}
      <div className="flex-1 overflow-x-auto pb-20 cursor-grab px-4">
        {/* Wrapper para centralizar se for menor que a tela, ou expandir se for maior */}
        <div className="min-w-max mx-auto flex justify-center">
          <Tree
            lineWidth={"2px"}
            lineColor={"#F40009"}
            lineBorderRadius={"10px"}
            label={<CocaColaNode cargo="Conselho de Administração" />}
          >
            {/* Nível 1: CEO */}
            <TreeNode label={<CocaColaNode cargo="CEO" nome="James Quincey" />}>
              {/* --- RAMO ESQUERDO: FINANÇAS --- */}
              <TreeNode label={<CocaColaNode cargo="CFO / Finanças" />}>
                <TreeNode
                  label={<CocaColaNode cargo="Contabilidade & Auditoria" />}
                />
              </TreeNode>

              {/* --- RAMO CENTRAL: OPERAÇÕES --- */}
              <TreeNode label={<CocaColaNode cargo="COO / Operações" />}>
                <TreeNode label={<CocaColaNode cargo="Supply Chain" />} />
                <TreeNode
                  label={<CocaColaNode cargo="Manufatura" nome="(Parceiros)" />}
                />
                <TreeNode label={<CocaColaNode cargo="Qualidade" />} />

                {/* Categorias - Simplifiquei o texto para mobile */}
                <TreeNode
                  label={
                    <CocaColaNode
                      cargo="Categorias"
                      nome="(Sparkling, Coffee...)"
                    />
                  }
                />

                <TreeNode
                  label={<CocaColaNode cargo="Pres. Regions" nome="(Global)" />}
                >
                  <TreeNode label={<CocaColaNode cargo="Vendas" />} />
                  <TreeNode label={<CocaColaNode cargo="Operações" />} />
                  <TreeNode label={<CocaColaNode cargo="Parceiros" />} />
                </TreeNode>
              </TreeNode>

              {/* --- RAMO DIREITO: MARKETING --- */}
              <TreeNode label={<CocaColaNode cargo="CMO / Marketing" />}>
                <TreeNode label={<CocaColaNode cargo="Marcas Globais" />}>
                  <TreeNode label={<CocaColaNode cargo="Campanhas" />}>
                    <TreeNode label={<CocaColaNode cargo="Insights" />} />
                  </TreeNode>
                </TreeNode>
              </TreeNode>
            </TreeNode>
          </Tree>
        </div>
      </div>

      {/* Dica visual para mobile */}
      <div className="md:hidden fixed bottom-4 left-0 right-0 text-center text-gray-500 text-xs pointer-events-none">
        {/* ← Deslize para ver mais → */}
      </div>
    </div>
  );
}
