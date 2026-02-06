
import React, { useState } from 'react';
import { SCHOOL_AREAS, getIcon } from './constants';
import { SchoolArea } from './types';
import SchoolAreaCard from './components/SchoolAreaCard';
import ChatBot from './components/ChatBot';
import { X, MapPin, Phone, Mail, GraduationCap, Users, Trophy, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [selectedArea, setSelectedArea] = useState<SchoolArea | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <GraduationCap className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                San Francisco de Asís
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600">Inicio</a>
              <a href="#areas" className="text-sm font-medium text-slate-600 hover:text-blue-600">Áreas</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600">Admisión</a>
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600">Contacto</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative py-20 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://picsum.photos/seed/school-campus/1920/1080" 
            alt="Campus Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Explora Nuestra <span className="text-blue-400">Infraestructura</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Diseñamos espacios que inspiran curiosidad, fomentan la excelencia académica y promueven el bienestar integral de nuestros estudiantes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="#areas" 
              className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
            >
              Ver Instalaciones
            </a>
            <button className="px-8 py-3 bg-white/10 text-white backdrop-blur-md rounded-full font-semibold hover:bg-white/20 transition-colors border border-white/20">
              Tour Virtual
            </button>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-2"><Users className="text-blue-600 w-8 h-8" /></div>
              <div className="text-3xl font-bold text-slate-800">1,200+</div>
              <div className="text-slate-500 text-sm">Estudiantes</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2"><Globe className="text-blue-600 w-8 h-8" /></div>
              <div className="text-3xl font-bold text-slate-800">15+</div>
              <div className="text-slate-500 text-sm">Idiomas & Convenios</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2"><Trophy className="text-blue-600 w-8 h-8" /></div>
              <div className="text-3xl font-bold text-slate-800">45</div>
              <div className="text-slate-500 text-sm">Premios a la Excelencia</div>
            </div>
            <div className="text-center">
              <div className="flex justify-center mb-2"><GraduationCap className="text-blue-600 w-8 h-8" /></div>
              <div className="text-3xl font-bold text-slate-800">100%</div>
              <div className="text-slate-500 text-sm">Ingreso Universitario</div>
            </div>
          </div>
        </div>
      </section>

      {/* Areas Section */}
      <main id="areas" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex-1">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Nuestras Áreas y Facultades</h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Cada rincón de nuestro colegio ha sido pensado para brindar una experiencia educativa única, combinando confort y tecnología.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {SCHOOL_AREAS.map(area => (
            <SchoolAreaCard 
              key={area.id} 
              area={area} 
              onClick={setSelectedArea} 
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 text-white mb-6">
                <GraduationCap className="w-8 h-8" />
                <span className="text-xl font-bold">San Francisco de Asís</span>
              </div>
              <p className="text-sm leading-relaxed">
                Comprometidos con la formación de líderes con valores sólidos, pensamiento crítico y una visión global del futuro.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Enlaces Rápidos</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Admisiones 2024</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Calendario Académico</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Plataforma SieWeb</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Trabaja con Nosotros</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Contacto</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-500 shrink-0" />
                  <span>Av. Principal 123, Ciudad de la Innovación</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-500 shrink-0" />
                  <span>(01) 456-7890</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-500 shrink-0" />
                  <span>informes@sanfrancisco.edu</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-xs">
            © 2024 Colegio San Francisco de Asís. Todos los derechos reservados.
          </div>
        </div>
      </footer>

      {/* Area Modal */}
      {selectedArea && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="md:w-1/2 h-64 md:h-auto relative">
              <img 
                src={selectedArea.imageUrl} 
                alt={selectedArea.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-white p-3 rounded-2xl shadow-xl text-blue-600">
                {getIcon(selectedArea.icon)}
              </div>
            </div>
            <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto relative">
              <button 
                onClick={() => setSelectedArea(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 text-slate-400 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <span className="text-xs font-bold uppercase text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4 inline-block">
                {selectedArea.category}
              </span>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                {selectedArea.title}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                {selectedArea.longDescription}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-1">Capacidad</h4>
                  <p className="font-semibold text-slate-800 text-sm">30 Alumnos</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-1">Tecnología</h4>
                  <p className="font-semibold text-slate-800 text-sm">Pantallas 4K</p>
                </div>
              </div>

              <button 
                onClick={() => setSelectedArea(null)}
                className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-colors"
              >
                Cerrar Detalles
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chatbot Assistant */}
      <ChatBot />
    </div>
  );
};

export default App;
