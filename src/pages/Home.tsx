import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ModelCard } from "@/components/ModelCard";
import { supabase } from "@/integrations/supabase/client";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Brain, Sparkles, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export default function Home() {
  const [featuredModels, setFeaturedModels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedModels();
  }, []);

  const fetchFeaturedModels = async () => {
    const { data, error } = await supabase
      .from("models")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(6);

    if (!error && data) {
      setFeaturedModels(data);
    }
    setLoading(false);
  };

  const slides = [
    {
      title: "Discover AI Models",
      description: "Explore cutting-edge AI models from the community",
      icon: Brain,
    },
    {
      title: "Share Your Work",
      description: "Contribute your AI models and help others learn",
      icon: Sparkles,
    },
    {
      title: "Accelerate Innovation",
      description: "Build on top of existing models and push boundaries",
      icon: Zap,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <section
        className="relative bg-cover bg-center py-32"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Carousel
            opts={{ align: "start", loop: true }}
            className="max-w-4xl mx-auto"
          >
            <CarouselContent>
              {slides.map((slide, index) => (
                <CarouselItem key={index}>
                  <div className="text-center text-white py-12">
                    <slide.icon className="w-16 h-16 mx-auto mb-6" />
                    <h1 className="text-5xl font-bold mb-4">{slide.title}</h1>
                    <p className="text-xl mb-8 opacity-90">{slide.description}</p>
                    <div className="flex gap-4 justify-center">
                      <Link to="/models">
                        <Button size="lg" variant="secondary">
                          Browse Models
                        </Button>
                      </Link>
                      <Link to="/my-purchases">
                        <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20">
                          My Purchases
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Featured AI Models */}
        <section className="py-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Featured AI Models</h2>
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredModels.map((model) => (
                <ModelCard
                  key={model.id}
                  id={model.id}
                  name={model.name}
                  framework={model.framework}
                  useCase={model.use_case}
                  image={model.image}
                  purchased={model.purchased}
                />
              ))}
            </div>
          )}
        </section>

        {/* About AI Models */}
        <section className="py-16 bg-card rounded-lg p-8 mb-16">
          <h2 className="text-3xl font-bold mb-6 text-center">About AI Models</h2>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-muted-foreground mb-4">
              AI models are sophisticated algorithms that learn patterns from data to make predictions or decisions.
              From neural networks powering image recognition to transformers revolutionizing natural language
              processing, these models are the backbone of modern artificial intelligence.
            </p>
            <p className="text-lg text-muted-foreground">
              Whether you're building chatbots, analyzing images, or processing text, our inventory connects you with
              the right models for your use case. Explore frameworks like TensorFlow, PyTorch, and more.
            </p>
          </div>
        </section>

        {/* Get Started */}
        <section className="py-16 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join our community of AI practitioners. Register now to start managing and sharing AI models.
            </p>
            <Link to="/auth">
              <Button size="lg" className="shadow-glow">
                Register Now
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
