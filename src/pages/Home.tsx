import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Home = () => {
  const [currentQuote, setCurrentQuote] = useState("");

  const quotes = [
    "Tu n'es pas en retard… tu charges la motivation. ⚡",
    "Le télétravail, c'est comme un pyjama : confortable, mais il faut savoir quand le quitter. 👕",
    "Productivité = Café² × Musique ÷ Notifications 📱",
    "Travailler de chez soi, c'est avoir le plus court trajet domicile-travail du monde. 🏠",
    "La pause n'est pas une perte de temps, c'est un investissement en énergie. ☕"
  ];

  useEffect(() => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrentQuote(randomQuote);
  }, []);

  const features = [
    {
      emoji: "🧘",
      title: "Pause Timer",
      description: "Des pauses programmées pour rester zen et productif"
    },
    {
      emoji: "🎧", 
      title: "Playlists focus",
      description: "Ambiances sonores pour booster ta concentration"
    },
    {
      emoji: "💡",
      title: "Astuces productivité", 
      description: "Tips et techniques pour optimiser ton télétravail"
    },
    {
      emoji: "🛋️",
      title: "Ambiance coworking",
      description: "Recrée l'esprit bureau depuis ton canapé"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-soft py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-zen bg-clip-text text-transparent">
              Travaille de n'importe où,<br />
              mais reste zen 😌
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Un petit espace fun et zen pour t'aider à mieux travailler à distance
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/outils">
                <Button size="lg" className="rounded-full px-8 text-lg hover:scale-105 transition-transform">
                  Découvrir les outils 🧰
                </Button>
              </Link>
              <Link to="/communaute">
                <Button variant="outline" size="lg" className="rounded-full px-8 text-lg hover:scale-105 transition-transform">
                  Rejoindre la communauté 👥
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 bg-zen-neutral">
        <div className="container mx-auto px-4 text-center">
          <Card className="max-w-2xl mx-auto border-0 shadow-lg animate-scale-in">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold mb-4 text-zen-primary">💬 Citation du jour</h2>
              <p className="text-lg italic text-muted-foreground">{currentQuote}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Pourquoi Remote Zen ?</h2>
          <p className="text-xl text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
            Parce que travailler à distance, c'est génial... mais parfois on a besoin d'un petit coup de pouce !
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-0 bg-gradient-to-br from-card to-zen-neutral"
              >
                <CardContent className="p-8 text-center">
                  <div className="text-6xl mb-4 group-hover:animate-zen-pulse">
                    {feature.emoji}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-zen-primary to-zen-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-zen-neutral mb-6">
            Prêt à transformer ton télétravail ? ✨
          </h2>
          <p className="text-lg text-zen-neutral/90 mb-8 max-w-xl mx-auto">
            Commence dès maintenant avec nos outils gratuits et rejoins une communauté de télétravailleurs zen !
          </p>
          <Link to="/outils">
            <Button variant="secondary" size="lg" className="rounded-full px-8 text-lg hover:scale-105 transition-transform">
              C'est parti ! 🚀
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
