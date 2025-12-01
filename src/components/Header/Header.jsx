import heroimage from "../../assets/Hero-image.png";
import { Navbar } from "./Navbar/Navbar";
export function Header() {
  return (
    <>
      <Navbar />
      <div className="relative w-full h-[91.6vh] sm:h-[92vh] flex justify-center items-center bg-red-600">
        {/* Imagem escurecida SEM cobrir o vermelho */}
        <img
          src={heroimage}
          className="absolute inset-0 w-full h-full object-cover object-[center_top] brightness-75 "
        />

        {/* Texto */}
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-lobster text-4xl sm:text-5xl font-bold drop-shadow-2xl">
            A evolução administrativa da Coca-Cola
          </h1>
          <p className="text-xl sm:text-2xl mt-4 drop-shadow-2xl">
            Da inovação local à gestão global
          </p>
        </div>
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <button className="text-white text-xl flex items-center gap-2">
          <span className="text-2xl animate-bounce">⌄</span>
        </button>
      </div>
    </>
  );
}
