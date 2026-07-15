import clientAncoradouro from "@/assets/ancoradouro.jpg";
import clientSabores from "@/assets/client-sabores.jpeg";
import clientAcai from "@/assets/client-acai.jpeg";
import clientVolts from "@/assets/client-volts.jpg";
import clientSantaPizza from "@/assets/santa-pizza.jpg";
import clientTapiocaria from "@/assets/logotapiocariatambau.jpeg";
import clientFeijoada from "@/assets/logo_feijoadofabio.jpeg";
import clientBemcomer from "@/assets/bemcomerlogo.jpg";
import clientCalzone from "@/assets/calzonelogo.jpg";
import clientValentina from "@/assets/valentinalogo.jpg";
import clientDoceCrianca from "@/assets/docecrianca.jpg";
import clientHashi from "@/assets/hashi.jpg";
import clientLionBurguers from "@/assets/lionburguers.jpg";
import clientPizzaClock from "@/assets/pizzaclock.jpg";
import clientVierbrauer from "@/assets/vierbrauer.jpg";

const clients = [
  { name: "Ancoradouro", logo: clientAncoradouro },
  { name: "Hashi", logo: clientHashi },
  { name: "Vierbrauer", logo: clientVierbrauer },
  { name: "Doce Criança", logo: clientDoceCrianca },
  { name: "Sabores da Carol", logo: clientSabores },
  { name: "Açaí Tropical", logo: clientAcai },
  { name: "Volts Pizza House", logo: clientVolts },
  { name: "Santa Pizza", logo: clientSantaPizza },
  { name: "Tapiocaria Tambaú", logo: clientTapiocaria },
  { name: "Feijoada do Fábio", logo: clientFeijoada },
  { name: "Bem Comer", logo: clientBemcomer },
  { name: "Calzone", logo: clientCalzone },
  { name: "Valentina", logo: clientValentina },
  { name: "Lion Burguers", logo: clientLionBurguers },
  { name: "Pizza Clock", logo: clientPizzaClock },
];

const ClientsSection = () => {
  const scrollToForm = () => {
    document.getElementById("formulario")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-20 md:py-28 bg-secondary overflow-hidden">
      <div className="container text-center mb-10">
        <h2 className="fade-up text-3xl md:text-4xl font-heading font-bold mb-4">
          Alguns clientes que <span className="text-gradient">já escalamos</span>
        </h2>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex w-max animate-marquee will-change-transform">
          {/* Primeira metade */}
          <div className="flex w-max">
            {clients.map((client, i) => (
              <div
                key={`first-${i}`}
                className="flex-shrink-0 glass-card px-6 py-4 mx-4 flex items-center justify-center"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="h-16 md:h-20 w-auto object-contain rounded-lg"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          {/* Segunda metade (duplicata exata para o loop perfeito) */}
          <div className="flex w-max">
            {clients.map((client, i) => (
              <div
                key={`second-${i}`}
                className="flex-shrink-0 glass-card px-6 py-4 mx-4 flex items-center justify-center"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="h-16 md:h-20 w-auto object-contain rounded-lg"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container text-center mt-10">
        <button
          onClick={scrollToForm}
          className="fade-up bg-primary text-primary-foreground font-heading font-semibold px-8 py-4 rounded-xl hover:brightness-110 transition-all duration-300 glow-sm hover:glow"
        >
          FALAR COM UM ESPECIALISTA
        </button>
      </div>
    </section>
  );
};

export default ClientsSection;
