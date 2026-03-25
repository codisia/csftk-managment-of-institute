import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Mail, Phone, Facebook, Linkedin } from 'lucide-react';

const Home: React.FC = () => {
  const features = [
    {
      icon: '📋',
      title: 'Gestion PFE',
      description: 'Gestion unifiée nous risque éliminations de virulusseme nonmodeste about.'
    },
    {
      icon: '📦',
      title: 'Espaces Dédiés',
      description: 'Espaces pleinement dédiés pour dédées nes liberté etudiants, administration.'
    },
    {
      icon: '📅',
      title: 'Actualités & Événements',
      description: 'Instituté pour niée dédis, tassides de étudianent.'
    },
    {
      icon: '✉️',
      title: 'Services en Ligne',
      description: 'Espaces niét de découvertes documents, dènélements, da PPOUAES.'
    }
  ];

  const actualites = [
    {
      icon: '🏫',
      title: 'Portes ouvertes de l\'Institut',
      description: 'Journée d\'information.',
      date: 'Mardi de 1po 2024'
    },
    {
      icon: '🖥️',
      title: 'Nouvelle plateforme de gestion mise en ligne',
      description: '',
      date: 'Mardi de 1po 2024'
    }
  ];

  const evenements = [
    {
      icon: '📍',
      title: 'Conférence sur l\'Innovation',
      date: 'PPBL 30.02.034',
      location: 'Amphithéâtre 2'
    },
    {
      icon: '📝',
      title: 'Début des inscriptions pour les projet de fin d\'étios',
      date: 'PPBL 30.02.034',
      location: 'Amphithéâtre 2'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="text-blue-600 text-2xl font-bold">🏢</div>
              <span className="text-xl font-bold text-gray-900">Smart Institute</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">Accueil</Link>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">À propos</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Formations</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Actualités</a>
              <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Contact</a>
            </div>

            <Link
              to="/login"
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition"
            >
              Espace Membre
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 to-blue-800 overflow-hidden min-h-[550px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-5xl font-bold mb-6">Bienvenue à l'Institut</h1>
              <p className="text-xl mb-8 text-blue-100">
                Plateforme intelligente de gestion pour étudiants, enseignants et administration.
              </p>
              <div className="flex space-x-4">
                <Link
                  to="/login"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-bold transition"
                >
                  Espace Membre
                </Link>
                <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 flex items-center space-x-2 transition">
                  <span>En savoir plus</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="hidden md:flex items-center justify-center">
              <div className="bg-white bg-opacity-10 rounded-lg p-8 text-center text-white">
                <div className="text-6xl mb-4">👨‍🎓👩‍🎓👨‍🏫</div>
                <p className="text-lg">Smart Institute Platform</p>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-white" style={{
          clipPath: 'polygon(0 50%, 100% 0, 100% 100%, 0 100%)'
        }}></div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-lg transition">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actualités & Événements Section */}
      <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-blue-600 mb-12">Nos Actualités & Événements</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Actualités */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b-4 border-blue-400">Actualités</h3>
              <div className="space-y-4">
                {actualites.map((item, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg hover:shadow-md transition">
                    <div className="flex items-start space-x-3">
                      <div className="text-3xl mt-1">{item.icon}</div>
                      <div>
                        <h4 className="font-bold text-gray-900">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.description}</p>
                        <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Événements */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b-4 border-blue-400">Prochains Événements</h3>
              <div className="space-y-4">
                {evenements.map((event, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg hover:shadow-md transition">
                    <div className="flex items-start space-x-3">
                      <div className="text-3xl mt-1">{event.icon}</div>
                      <div>
                        <h4 className="font-bold text-gray-900">{event.title}</h4>
                        <div className="flex items-center space-x-2 text-sm text-gray-600 mt-1">
                          <Calendar className="h-4 w-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span>{event.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <button className="text-orange-500 hover:text-orange-600 font-bold flex items-center justify-center space-x-2 mx-auto">
              <span>Voir toutes les actualités</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-8">
            {/* About */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="text-2xl">🏢</div>
                <span className="text-xl font-bold">Smart Institute</span>
              </div>
              <p className="text-gray-400 text-sm">
                Smart Institute ger niée prieisens, de sayce thermona on etunte de gestiós et fermetion et d'atrtragements.
              </p>
            </div>

            {/* Liens utiles */}
            <div>
              <h4 className="text-lg font-bold mb-4">Liens utiles</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white">Accueil</a></li>
                <li><a href="#" className="hover:text-white">Formations</a></li>
                <li><a href="#" className="hover:text-white">Actualités</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>

            {/* Ressources */}
            <div>
              <h4 className="text-lg font-bold mb-4">Ressources</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="/login" className="hover:text-white">Espace Membre</a></li>
                <li><a href="#" className="hover:text-white">Preinscription</a></li>
                <li><a href="#" className="hover:text-white">Vie Étudiante</a></li>
                <li><a href="#" className="hover:text-white">Offres de Stage</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-bold mb-4">Nous contacter</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>+356 xxx xxx xxx</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>contact@smartinstitute.tn</span>
                </li>
                <li className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>123 Rue de l'Institut, Ville, Pays</span>
                </li>
                <li className="flex space-x-4 mt-4">
                  <a href="#" className="hover:text-white"><Facebook className="h-5 w-5" /></a>
                  <a href="#" className="hover:text-white"><Linkedin className="h-5 w-5" /></a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>© 2024 / Smart Institute. Tous Droits réservés</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;