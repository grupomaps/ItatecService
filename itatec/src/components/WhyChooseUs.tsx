import { FaCheckCircle, FaWhatsapp } from "react-icons/fa";

const WhyChooseUs = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <div>
        <img src="/porque.png" alt="Por que escolher a Itatec Service" className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-col justify-center items-start text-start p-8 bg-blue-900 px-12 relative">
        <div className="z-20 w-full max-w-lg">
          <div className="mb-12">
            <p className="text-yellow-400 text-xl font-medium uppercase tracking-wide">
              A MELHOR QUALIDADE
            </p>
            <h1 className="text-4xl font-extrabold text-white">
              Por que escolher a Itatec Service
            </h1>
          </div>
          <p className="text-white leading-relaxed">
            Atendemos com excelência residências e pequenos comércios, priorizando sempre a qualidade, segurança e a satisfação do cliente. Nossa equipe é treinada e especializada para entregar soluções rápidas e confiáveis em hidráulica, elétrica e limpezas técnicas.
          </p>
          <div className="flex flex-col gap-6 mt-8">
            <p className="flex items-center gap-3 uppercase text-white font-semibold">
              <FaCheckCircle className="text-yellow-400" />
              Qualidade e segurança em primeiro lugar
            </p>
            <p className="flex items-center gap-3 uppercase text-white font-semibold">
              <FaCheckCircle className="text-yellow-400" />
              Atendimento personalizado e ágil
            </p>
            <p className="flex items-center gap-3 uppercase text-white font-semibold">
              <FaCheckCircle className="text-yellow-400" />
              Profissionais experientes e capacitados
            </p>
          </div>
          <a
            href="https://wa.link/z69h0u"
            className="mt-10 bg-yellow-400 text-blue-900 flex gap-2 items-center py-3 justify-center rounded-3xl text-md font-semibold px-6 w-full max-w-xs hover:bg-yellow-500 transition"
          >
            <FaWhatsapp size={20} /> QUERO UM ORÇAMENTO
          </a>

          <div className="absolute bottom-4 right-4 z-10 opacity-20">
            <img src="/logo-about.jpg" alt="Logo Itatec Service" className="h-36 w-36" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
