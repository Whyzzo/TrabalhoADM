import { useState } from "react";
import { Modal } from "react-responsive-modal";
import "react-responsive-modal/styles.css";

// importando imagens
import agua from "../../../assets/aguacoca.webp";
import aguas from "../../../assets/aguas.png";
import cafe from "../../../assets/cafe.webp";
import cha from "../../../assets/cha.webp";
import coca from "../../../assets/coca.webp";
import jack from "../../../assets/jack.webp";
import power from "../../../assets/power.jpg";
import powers from "../../../assets/powers.webp";
import refricoca from "../../../assets/refrigerantecoca.jpg";
import suco from "../../../assets/suco.webp";
import sucos from "../../../assets/sucos.webp";
export function Card() {
  const [openModalIndex, setOpenModalIndex] = useState(null);

  const cards = [
    {
      title: "Bebidas gaseificadas",
      frontText: "Coca-Cola, Fanta, Sprite...",
      modalContent:
        "Coca-Cola Original, Coca-Cola Zero Açúcar, Coca-Cola Diet, Fanta Laranja, Fanta Uva, Fanta Limão, Fanta Guaraná, Sprite, Sprite Zero, Kuat Guaraná, Coca-Cola Cherry, Coca-Cola Vanilla, Fanta Morango, Fanta Abacaxi/Tropical",
      color: "red",
      coverImage: coca,
      modalImage: refricoca,
    },
    {
      title: "Águas e hidratação",
      frontText: "Bonafont, Bonafont Sense...",
      modalContent: "Bonafont, Bonafont Sense, Crystal, Dasani, Schweppes",
      color: "red",
      coverImage: agua,
      modalImage: aguas,
    },
    {
      title: "Cafés e chás",
      frontText: "Costa Coffee, Georgia Coffee...",
      modalContent:
        "Costa Coffee, Georgia Coffee, Ayataka, Fuze Tea, Honest Tea, Gold Peak, Simply Tea",
      color: "red",
      coverImage: cha,
      modalImage: cafe,
    },
    {
      title: "Sucos, bebidas lácteas e plant-based",
      frontText: "Minute Maid, Del Valle...",
      modalContent:
        "Minute Maid, Del Valle, Odwalla, Innocent, Simply, AdeS, Fairlife, Simply Plant",
      color: "red",
      coverImage: suco,
      modalImage: sucos,
    },
    {
      title: "Bebidas funcionais e esportivas",
      frontText: "Powerade, Aquarius...",
      modalContent:
        "Powerade, Aquarius, Monster Energy, Burn, Relentless, Vitaminwater, BodyArmor, Full Throttle",
      color: "red",
      coverImage: power,
      modalImage: powers,
    },
    {
      title: "RTD alcoólicas e hard seltzers",
      frontText: "Topo Chico Hard Seltzer, Jack Daniel’s...",
      modalContent:
        "Topo Chico Hard Seltzer, Jack Daniel’s & Cola RTD, Lemon-Dou RTD, Hard Fizz, Angry Orchard Hard Seltzer, Simply Spiked, Smirnoff Ice",
      color: "red",
      coverImage: jack,
      modalImage: jack,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-md p-5 flex flex-col h-[28rem]" // card mais alto
        >
          <img
            className="w-full h-64 object-cover rounded-xl" // imagem maior
            src={card.coverImage}
            alt={card.title}
          />

          <h2 className="text-xl font-bold mt-4">{card.title}</h2>
          <p className="text-gray-600 mt-2 flex-1">{card.frontText}</p>

          <button
            onClick={() => setOpenModalIndex(index)}
            className={`mt-4 w-full bg-${card.color}-600 text-white py-2 rounded-xl hover:bg-${card.color}-700`}
          >
            Ver mais
          </button>

          <Modal
            open={openModalIndex === index}
            onClose={() => setOpenModalIndex(null)}
            center
            classNames={{
              modal:
                "rounded-2xl p-6 shadow-lg max-w-lg w-full max-h-[90vh] overflow-auto",
            }}
          >
            <img
              className="w-full h-72 object-cover rounded-xl mb-4"
              src={card.modalImage}
              alt={card.title}
            />
            <h2 className="text-2xl font-bold mb-4">{card.title}</h2>
            <p className="text-gray-700">{card.modalContent}</p>
          </Modal>
        </div>
      ))}
    </div>
  );
}
