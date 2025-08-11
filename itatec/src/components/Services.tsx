import React from "react";
import {
  FaTools,
  FaBolt,
  FaHammer,
  FaBroom,
  FaWhatsapp,
} from "react-icons/fa";
import { GiLeak, GiVortex, GiWaterTank } from "react-icons/gi";

// Array de serviços atualizado com ícones existentes importados
const services = [
  { title: "Encanador", icon: <FaTools /> }, 
  { title: "Desentupimento", icon: <GiVortex /> },
  { title: "Caça Vazamento", icon: <GiLeak /> },
  { title: "Limpeza de Caixa D'água", icon: <GiWaterTank /> },
  { title: "Limpeza de Calhas", icon: <FaBroom /> }, 
  { title: "Limpeza de Telhado", icon: <FaHammer /> }, // substituído MdOutlineCleaningServices por FaHammer
  { title: "Telhadista", icon: <FaHammer /> }, // sem ícone exato, reaproveitei FaHammer
  { title: "Eletricista Residencial", icon: <FaBolt /> },
];

// Novo componente para cada item de serviço
const ServiceItem = ({ icon, title }: { icon: React.ReactNode; title: string }) => (
  <div className="flex flex-col items-center text-center gap-3">
    <div className="w-28 h-28 bg-blue-100 rounded-xl flex items-center justify-center shadow-md hover:bg-blue-200 hover:shadow-lg transition-all duration-300 cursor-pointer">
      <div className="text-blue-800 text-5xl">{icon}</div>
    </div>
    <p className="font-semibold text-blue-900 text-sm sm:text-base max-w-[120px]">
      {title}
    </p>
  </div>
);

const Services = () => {
  return (
    <div className="flex flex-col items-center px-4 py-16 bg-gray-50">
      <div className="text-center mb-12">
        <h1 className="text-blue-900 text-3xl sm:text-4xl font-bold mb-4">
          NOSSOS <span className="text-yellow-500">SERVIÇOS</span>
        </h1>
        <div className="flex flex-col gap-4 text-gray-700 text-sm sm:text-base max-w-3xl mx-auto">
          <p>
            Oferecemos uma gama completa de soluções para sua casa e empresa.
          </p>
          <p>
            Desde encanamento e desentupimento rápido, caça vazamentos com
            equipamentos modernos, até serviços de eletricista, telhadista e
            limpezas especializadas.
          </p>
          <p className="italic font-bold text-gray-800 mt-2">
            Atendimento qualificado e compromisso com a sua satisfação.
          </p>
        </div>
      </div>

      {/* Grid de Serviços Responsivo */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8 gap-x-4 gap-y-8 w-full max-w-7xl justify-items-center">
        {services.map((service, index) => (
          <ServiceItem key={index} icon={service.icon} title={service.title} />
        ))}
      </div>

      {/* Seção de Call-to-Action (mantida do original) */}
      <div className="w-full max-w-5xl mt-20 pt-10 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-6 items-center text-center md:text-left">
          <div className="md:justify-self-end">
            <p className="text-blue-900 text-xl font-medium">PRECISA DE UM</p>
            <h1 className="text-blue-800 text-4xl font-bold">Novo Projeto?</h1>
          </div>
          <div>
            <p className="text-gray-600">
              Nossos profissionais estão prontos para lhe atender e prestar o
              melhor serviço. Fale conosco agora mesmo.
            </p>
          </div>
          <div>
            <a
              href="https://wa.link/z69h0u"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-900 hover:bg-blue-800 text-yellow-400 flex gap-2 items-center py-3 justify-center rounded-full text-sm px-5 font-semibold transition-transform hover:scale-105 mx-auto md:mx-0 max-w-xs"
            >
              <FaWhatsapp size={20} /> QUERO UM ORÇAMENTO
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;