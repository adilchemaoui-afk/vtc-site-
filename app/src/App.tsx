import { useEffect, useState, useRef } from 'react';
import { 
  Car, 
  UserCheck, 
  Clock, 
  Shield, 
  Phone, 
  MapPin, 
  Calendar,
  Star,
  ChevronRight,
  Menu,
  X,
  CheckCircle,
  Award,
  Headphones,
  Wine
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import './App.css';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());
  const [formData, setFormData] = useState({
    depart: '',
    arrivee: '',
    date: '',
    heure: '',
    nom: '',
    telephone: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    sectionRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const setSectionRef = (id: string) => (el: HTMLElement | null) => {
    if (el) sectionRefs.current.set(id, el);
  };

  const isVisible = (id: string) => visibleSections.has(id);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Votre demande de réservation a été envoyée ! Nous vous contacterons rapidement.');
  };

  const services = [
    {
      icon: <Car className="w-8 h-8" />,
      title: 'Transfert Aéroport',
      description: 'Service de prise en charge et dépose à tous les aéroports. Suivi des vols en temps réel.'
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: 'Chauffeur Privé',
      description: 'Chauffeur dédié à votre disposition pour toute la journée ou la soirée.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Événements',
      description: 'Transport pour mariages, séminaires, soirées d\'entreprise et événements VIP.'
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: 'Longue Distance',
      description: 'Voyages intervilles et trajets longue distance dans le plus grand confort.'
    }
  ];

  const avantages = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Ponctualité Garantie',
      description: 'Nous respectons vos horaires avec une marge de 15 minutes d\'anticipation.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Sécurité Maximale',
      description: 'Chauffeurs professionnels certifiés et véhicules entretenus régulièrement.'
    },
    {
      icon: <Wine className="w-6 h-6" />,
      title: 'Confort Premium',
      description: 'Véhicules haut de gamme avec intérieur cuir, climatisation et boissons.'
    },
    {
      icon: <Headphones className="w-6 h-6" />,
      title: 'Service 24/7',
      description: 'Disponible jour et nuit, 7 jours sur 7 pour tous vos besoins de transport.'
    }
  ];

  const temoignages = [
    {
      nom: 'Marie L.',
      note: 5,
      texte: 'Service impeccable ! Le chauffeur était ponctuel, professionnel et très courtois. Je recommande vivement.',
      type: 'Transfert Aéroport'
    },
    {
      nom: 'Pierre D.',
      note: 5,
      texte: 'Utilisé pour un événement d\'entreprise. Flotte de véhicules impressionnante et service de haute qualité.',
      type: 'Événement Corporate'
    },
    {
      nom: 'Sophie M.',
      note: 5,
      texte: 'Chauffeur privé pour ma journée de shopping. Un vrai luxe ! Le confort était exceptionnel.',
      type: 'Chauffeur Privé'
    }
  ];

  const vehicules = [
    { nom: 'Mercedes Classe E', places: 4, image: '/fleet.jpg' },
    { nom: 'BMW Série 7', places: 4, image: '/interior.jpg' },
    { nom: 'Audi A8', places: 4, image: '/chauffeur.jpg' }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-lg border-b border-amber-500/20' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                <Car className="w-6 h-6 text-black" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">PRESTIGE</span>
                <span className="text-xl font-light text-amber-500 ml-1">VTC</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-amber-400 transition-colors">Services</button>
              <button onClick={() => scrollToSection('flotte')} className="text-gray-300 hover:text-amber-400 transition-colors">Flotte</button>
              <button onClick={() => scrollToSection('avantages')} className="text-gray-300 hover:text-amber-400 transition-colors">Avantages</button>
              <button onClick={() => scrollToSection('reservation')} className="text-gray-300 hover:text-amber-400 transition-colors">Réservation</button>
              <Button 
                onClick={() => scrollToSection('reservation')}
                className="bg-gradient-to-r from-amber-500 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-black font-semibold border-0"
              >
                Réserver
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-lg border-b border-amber-500/20">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('services')} className="block w-full text-left py-2 text-gray-300">Services</button>
              <button onClick={() => scrollToSection('flotte')} className="block w-full text-left py-2 text-gray-300">Flotte</button>
              <button onClick={() => scrollToSection('avantages')} className="block w-full text-left py-2 text-gray-300">Avantages</button>
              <button onClick={() => scrollToSection('reservation')} className="block w-full text-left py-2 text-gray-300">Réservation</button>
              <Button 
                onClick={() => scrollToSection('reservation')}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-700 text-black font-semibold"
              >
                Réserver
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="/hero-vtc.jpg" 
            alt="VTC Service" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/90 via-[#0a0a0a]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/50" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 ${isVisible('hero') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6">
                <Star className="w-4 h-4 text-amber-400" />
                <span className="text-sm text-amber-300">Service Premium 5 étoiles</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="text-white">Votre Chauffeur</span>
                <br />
                <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                  Privé de Luxe
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-300 max-w-xl mb-8 leading-relaxed">
                Transport haut de gamme avec chauffeur professionnel. 
                Ponctualité, discrétion et confort pour tous vos déplacements.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={() => scrollToSection('reservation')}
                  className="bg-gradient-to-r from-amber-500 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-black font-semibold px-8 py-6 text-lg rounded-xl group"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Réserver maintenant
                  <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection('services')}
                  className="border-amber-500/50 text-white hover:bg-amber-500/10 px-8 py-6 text-lg rounded-xl"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  01 23 45 67 89
                </Button>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12">
                <div>
                  <div className="text-3xl font-bold text-amber-400">15K+</div>
                  <div className="text-gray-400 text-sm">Clients satisfaits</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-400">50+</div>
                  <div className="text-gray-400 text-sm">Véhicules premium</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-amber-400">24/7</div>
                  <div className="text-gray-400 text-sm">Disponible</div>
                </div>
              </div>
            </div>

            {/* Quick Booking Card */}
            <div className={`hidden lg:block transition-all duration-1000 delay-300 ${isVisible('hero') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="bg-[#1a1a1a]/90 backdrop-blur-lg rounded-2xl p-8 border border-amber-500/20">
                <h3 className="text-2xl font-bold mb-6 text-white">Réserver un trajet</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">Départ</label>
                      <Input 
                        placeholder="Adresse de départ"
                        className="bg-[#2a2a2a] border-gray-700 text-white placeholder:text-gray-500"
                        value={formData.depart}
                        onChange={(e) => setFormData({...formData, depart: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">Arrivée</label>
                      <Input 
                        placeholder="Adresse d'arrivée"
                        className="bg-[#2a2a2a] border-gray-700 text-white placeholder:text-gray-500"
                        value={formData.arrivee}
                        onChange={(e) => setFormData({...formData, arrivee: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">Date</label>
                      <Input 
                        type="date"
                        className="bg-[#2a2a2a] border-gray-700 text-white"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-400 mb-1 block">Heure</label>
                      <Input 
                        type="time"
                        className="bg-[#2a2a2a] border-gray-700 text-white"
                        value={formData.heure}
                        onChange={(e) => setFormData({...formData, heure: e.target.value})}
                      />
                    </div>
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-500 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-black font-semibold py-6"
                  >
                    Demander un devis
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section 
        id="services" 
        ref={setSectionRef('services')}
        className="py-24 md:py-32 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-700 ${isVisible('services') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Nos Services
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Des solutions de transport sur mesure pour tous vos besoins professionnels et personnels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className={`group p-8 rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-amber-500/10 hover:border-amber-500/40 transition-all duration-500 hover:scale-105 ${
                  isVisible('services') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <div className="text-black">{service.icon}</div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Section */}
      <section 
        id="flotte" 
        ref={setSectionRef('flotte')}
        className="py-24 md:py-32 relative bg-[#0f0f0f]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-700 ${isVisible('flotte') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Notre Flotte
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Une sélection de véhicules haut de gamme pour votre confort et votre sécurité.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {vehicules.map((vehicule, index) => (
              <div
                key={index}
                className={`group relative rounded-2xl overflow-hidden transition-all duration-700 ${
                  isVisible('flotte') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={vehicule.image} 
                    alt={vehicule.nom}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold mb-2 text-white">{vehicule.nom}</h3>
                  <div className="flex items-center gap-2 text-amber-400">
                    <UserCheck className="w-4 h-4" />
                    <span className="text-sm">{vehicule.places} places</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Avantages Section */}
      <section 
        id="avantages" 
        ref={setSectionRef('avantages')}
        className="py-24 md:py-32 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${isVisible('avantages') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-amber-700/20 rounded-3xl blur-3xl" />
              <img 
                src="/interior.jpg" 
                alt="Intérieur luxueux" 
                className="relative rounded-2xl border border-amber-500/20"
              />
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="text-white">Pourquoi choisir</span>
                <br />
                <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                  Prestige VTC ?
                </span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Nous nous engageons à vous offrir le meilleur service de transport avec chauffeur. 
                Votre satisfaction est notre priorité absolue.
              </p>

              <div className="space-y-6">
                {avantages.map((avantage, index) => (
                  <div 
                    key={index} 
                    className="flex gap-4 p-4 rounded-xl bg-[#1a1a1a] border border-amber-500/10 hover:border-amber-500/30 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center flex-shrink-0">
                      <div className="text-black">{avantage.icon}</div>
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">{avantage.title}</h4>
                      <p className="text-gray-400 text-sm">{avantage.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Témoignages Section */}
      <section className="py-24 md:py-32 relative bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-16 transition-all duration-700 ${isVisible('temoignages') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Ils nous font confiance
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {temoignages.map((temoignage, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-amber-500/10 transition-all duration-700 ${
                  isVisible('temoignages') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(temoignage.note)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">"{temoignage.texte}"</p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white">{temoignage.nom}</div>
                    <div className="text-sm text-amber-500">{temoignage.type}</div>
                  </div>
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section 
        id="reservation" 
        ref={setSectionRef('reservation')}
        className="py-24 md:py-32 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-900/5 to-transparent" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className={`text-center mb-12 transition-all duration-700 ${isVisible('reservation') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                Réserver votre trajet
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              Remplissez le formulaire ci-dessous et nous vous contacterons rapidement.
            </p>
          </div>

          <div className={`bg-[#1a1a1a]/90 backdrop-blur-lg rounded-2xl p-8 md:p-12 border border-amber-500/20 transition-all duration-700 ${isVisible('reservation') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Adresse de départ *</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-500" />
                    <Input 
                      placeholder="Ex: Aéroport Charles de Gaulle"
                      className="pl-10 bg-[#2a2a2a] border-gray-700 text-white placeholder:text-gray-500 h-12"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Adresse d'arrivée *</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-500" />
                    <Input 
                      placeholder="Ex: Hôtel Le Bristol Paris"
                      className="pl-10 bg-[#2a2a2a] border-gray-700 text-white placeholder:text-gray-500 h-12"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-500" />
                    <Input 
                      type="date"
                      className="pl-10 bg-[#2a2a2a] border-gray-700 text-white h-12"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Heure *</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-500" />
                    <Input 
                      type="time"
                      className="pl-10 bg-[#2a2a2a] border-gray-700 text-white h-12"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Type de véhicule</label>
                  <select className="w-full h-12 px-4 bg-[#2a2a2a] border border-gray-700 rounded-lg text-white">
                    <option>Mercedes Classe E</option>
                    <option>BMW Série 7</option>
                    <option>Audi A8</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Nom complet *</label>
                  <div className="relative">
                    <UserCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-500" />
                    <Input 
                      placeholder="Jean Dupont"
                      className="pl-10 bg-[#2a2a2a] border-gray-700 text-white placeholder:text-gray-500 h-12"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-400 mb-2 block">Téléphone *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-500" />
                    <Input 
                      type="tel"
                      placeholder="06 12 34 56 78"
                      className="pl-10 bg-[#2a2a2a] border-gray-700 text-white placeholder:text-gray-500 h-12"
                      required
                    />
                  </div>
                </div>
              </div>

              <Button 
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-black font-bold py-6 text-lg rounded-xl"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Confirmer la réservation
              </Button>

              <p className="text-center text-gray-500 text-sm">
                * Champs obligatoires. Un conseiller vous contactera sous 15 minutes.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-amber-500/10 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                  <Car className="w-5 h-5 text-black" />
                </div>
                <div>
                  <span className="font-bold text-white">PRESTIGE</span>
                  <span className="font-light text-amber-500 ml-1">VTC</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm">
                Service de transport premium avec chauffeur privé. Disponible 24h/24, 7j/7.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Services</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><button onClick={() => scrollToSection('services')} className="hover:text-amber-400 transition-colors">Transfert Aéroport</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-amber-400 transition-colors">Chauffeur Privé</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-amber-400 transition-colors">Événements</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-amber-400 transition-colors">Longue Distance</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-500" />
                  01 23 45 67 89
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-500" />
                  Paris, France
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500" />
                  24h/24 - 7j/7
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-white">Légal</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-amber-400 transition-colors">Mentions légales</a></li>
                <li><a href="#" className="hover:text-amber-400 transition-colors">CGV</a></li>
                <li><a href="#" className="hover:text-amber-400 transition-colors">Confidentialité</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-amber-500/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              © 2024 Prestige VTC. Tous droits réservés.
            </p>
            <div className="flex items-center gap-2 text-amber-500">
              <Star className="w-4 h-4 fill-amber-500" />
              <Star className="w-4 h-4 fill-amber-500" />
              <Star className="w-4 h-4 fill-amber-500" />
              <Star className="w-4 h-4 fill-amber-500" />
              <Star className="w-4 h-4 fill-amber-500" />
              <span className="text-sm ml-2">5/5 sur Google</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
