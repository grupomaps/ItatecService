import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel";

const testimonials = [
  {
    id: 1,
    name: "Maria Silva",
    text: "A Itatec Service resolveu meu problema de vazamento rapidamente e com muita profissionalidade. Recomendo!",
    location: "São Paulo - SP",
  },
  {
    id: 2,
    name: "Carlos Oliveira",
    text: "Excelente atendimento e equipe muito eficiente. Contratei para serviços elétricos residenciais e fiquei muito satisfeito.",
    location: "São Paulo - SP",
  },
  {
    id: 3,
    name: "Fernanda Souza",
    text: "Profissionais pontuais, preço justo e serviço de qualidade. Limparam minha caixa d’água e fizeram manutenção no telhado. Muito obrigado!",
    location: "São Paulo - SP",
  },
];

const TestimonialCard = ({
  name,
  text,
  location,
}: {
  name: string;
  text: string;
  location: string;
}) => (
  <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md border border-gray-200">
    <p className="text-gray-800 italic mb-4">"{text}"</p>
    <p className="font-bold text-blue-900">{name}</p>
    <p className="text-sm text-gray-500">{location}</p>
  </div>
);

const Testimonials = () => {
  return (
    <section>
      <h2 className="text-center text-3xl font-bold text-blue-900 mb-8">
        Depoimentos de Clientes
      </h2>

      {/* Desktop grid */}
      <div className="hidden sm:grid grid-cols-3 gap-6 max-w-7xl mx-auto px-4">
        {testimonials.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            name={testimonial.name}
            text={testimonial.text}
            location={testimonial.location}
          />
        ))}
      </div>

      {/* Mobile carousel */}
      <div className="sm:hidden max-w-sm mx-auto px-4">
        <Carousel opts={{ align: "center" }}>
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id}>
                <TestimonialCard
                  name={testimonial.name}
                  text={testimonial.text}
                  location={testimonial.location}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;
