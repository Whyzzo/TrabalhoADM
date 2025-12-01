import { useState } from "react";
import logo from "../../../assets/coca-cola-logo-svgrepo-com.svg";

export function Navbar() {
  const [aberto, setAberto] = useState(false);

  return (
    <>
      <div className="bg-black">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center ">
          <div className="logo">
            <img src={logo} alt="" className="w-14 h-auto" />
          </div>

          {/* Links desktop */}
          <div className="hidden sm:block meuslinks">
            <ul className="flex gap-2">
              <li className="border-b-4 border-red-600 p-1 text-white">
                <a href="#Sobre"> Sobre</a>
              </li>
              <li className="border-b-4 border-red-600 p-1 text-white">
                <a href="#Produto"> Produtos</a>
              </li>
              <li className="border-b-4 border-red-600 p-1 text-white">
                <a href="#Estrutura"> Estrutura</a>
              </li>
              <li className="border-b-4 border-red-600 p-1 text-white">
                <a href="#Orga"> Organograma</a>
              </li>
              <li className="border-b-4 border-red-600 p-1 text-white">
                <a href="#Apli">Aplicação das teorias </a>
              </li>
            </ul>
          </div>

          {/* Botão Mobile */}
          <button
            className="block sm:hidden text-white text-2xl"
            onClick={() => setAberto(!aberto)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Links Mobile */}
      <ul className={`${aberto ? "block" : "hidden"} sm:hidden gap-2 bg-black`}>
        <li className="border-b-4 border-black text-white">Sobre</li>
        <li className="border-b-4 border-black text-white">Produtos</li>
        <li className="border-b-4 border-black text-white">Estrutura</li>
        <li className="border-b-4 border-black text-white">Organograma</li>
        <li className="border-b-4 border-black text-white">
          Aplicação das Teorias
        </li>
      </ul>
    </>
  );
}
