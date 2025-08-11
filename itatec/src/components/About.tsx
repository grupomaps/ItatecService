const About = () => {
  return (
    <div className="grid lg:grid-cols-[2fr_2fr_1fr] grid-cols-1 h-auto bg-[#FAF5F2] gap-8 p-6 md:p-0 lg:gap-20 lg:h-[60vh]">
      {/* Imagem da esquerda */}
      <div className="w-full h-64 lg:h-full hidden md:block">
        <img src="/hero-2.jpg" alt="" className="w-full h-full brightness-75" />
      </div>

      {/* Texto central */}
      <div className="flex flex-col justify-center gap-6 text-[#777777]">
        <h1 className="text-[#FECC42] text-3xl lg:text-4xl font-bold">
          Quem somos
        </h1>
        <div className="flex flex-col gap-4 text-sm lg:text-base">
          <p>
            A Itatec Service é uma empresa 100% brasileira, especializada em
            serviços residenciais de hidráulica, elétrica e limpeza técnica.
            Contamos com uma equipe experiente e capacitada, que utiliza
            tecnologia e conhecimento atualizado para atender nossos clientes
            com excelência.
          </p>
          <p>
            Nosso objetivo é oferecer atendimento ágil, com qualidade e preços
            justos. Investimos constantemente em inovação, treinamentos e
            melhorias operacionais para entregar as melhores soluções para cada
            necessidade dos nossos clientes.
          </p>
          <p>
            Atuamos em diversas áreas, incluindo encanamento, desentupimento,
            caça vazamento, limpeza de caixas d’água, calhas, telhados,
            telhadista e eletricista residencial, atendendo residências e
            pequenos comércios com profissionalismo e responsabilidade.
          </p>
          <p>
            Priorizamos a satisfação do cliente por meio de processos
            padronizados e equipe treinada, garantindo serviços confiáveis e
            duradouros, com a confiança conquistada em nossa atuação no mercado
            local.
          </p>
        </div>
      </div>

      {/* Logo à direita */}
      <div className="md:flex justify-center items-center h-32 lg:h-auto hidden">
        <img
          src="/logo-about.jpg"
          alt=""
          className="h-full w-auto max-h-48 lg:max-h-[60%] object-contain"
        />
      </div>
    </div>
  );
};

export default About;
