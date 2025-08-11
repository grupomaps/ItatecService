import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-yellow-400 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Contato */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contato</h3>
          <p>Itatec Service</p>
          <p>Atendimento em toda a capital de São Paulo</p>
          <p>Tel: (11) 98327-6713</p>
          <p>Email: Itatecservice@gmail.com</p>
        </div>

        {/* Horário */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Horário de Funcionamento
          </h3>
          <p>Segunda a Sexta: 07:30 - 17h</p>
          <p>Sábado: 09h - 17h</p>
          <p>Domingo: 08h - 17h</p>
        </div>

        {/* Redes Sociais */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Redes Sociais</h3>
          <div className="flex space-x-6">
            <a
              href="https://instagram.com/itatecservice"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-yellow-300 transition"
            >
              <FaInstagram size={24} />
            </a>
            <a
              href="https://wa.link/z69h0u"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hover:text-yellow-300 transition"
            >
              <FaWhatsapp size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-yellow-300 mt-8 text-sm">
        © {new Date().getFullYear()} Itatec Service. Todos os direitos
        reservados.
      </div>

      <div className="text-center text-yellow-300 mt-2 text-xs">
        Desenvolvido pelo{" "}
        <a
          href="https://grupomapsempresas.com.br/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-yellow-500"
        >
          Grupo Maps
        </a>
      </div>
    </footer>
  );
};

export default Footer;
