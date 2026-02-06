
import React from 'react';
import { 
  BookOpen, 
  Dribbble, 
  FlaskConical, 
  Music, 
  Monitor, 
  Coffee, 
  Home, 
  Stethoscope 
} from 'lucide-react';
import { SchoolArea } from './types';

export const SCHOOL_AREAS: SchoolArea[] = [
  {
    id: 'academic',
    title: 'Pabellón Académico',
    category: 'Academics',
    description: 'Aulas modernas equipadas con tecnología interactiva.',
    longDescription: 'Nuestras aulas están diseñadas para fomentar el aprendizaje colaborativo. Cuentan con pantallas inteligentes, mobiliario ergonómico y sistemas de climatización para un ambiente óptimo de estudio.',
    icon: 'BookOpen',
    imageUrl: 'https://picsum.photos/seed/school-class/800/600'
  },
  {
    id: 'sports',
    title: 'Complejo Deportivo',
    category: 'Sports',
    description: 'Canchas polideportivas, piscina semi-olímpica y gimnasio.',
    longDescription: 'Fomentamos la salud física a través de instalaciones de primer nivel que incluyen canchas de fútbol, básquetbol, voleibol y una piscina temperada supervisada por profesionales.',
    icon: 'Dribbble',
    imageUrl: 'https://picsum.photos/seed/school-sports/800/600'
  },
  {
    id: 'labs',
    title: 'Laboratorios de Ciencias',
    category: 'Tech',
    description: 'Espacios de experimentación para Física, Química y Biología.',
    longDescription: 'Equipados con tecnología de punta y cumpliendo con los más altos estándares de seguridad, nuestros laboratorios permiten a los estudiantes aplicar el método científico en tiempo real.',
    icon: 'FlaskConical',
    imageUrl: 'https://picsum.photos/seed/school-lab/800/600'
  },
  {
    id: 'arts',
    title: 'Centro Cultural y de Artes',
    category: 'Arts',
    description: 'Talleres de pintura, música y teatro.',
    longDescription: 'Un espacio dedicado a la creatividad donde los alumnos pueden explorar su potencial artístico a través de salas de ensayo acústicamente aisladas y estudios de arte luminosos.',
    icon: 'Music',
    imageUrl: 'https://picsum.photos/seed/school-arts/800/600'
  },
  {
    id: 'tech',
    title: 'Hub de Innovación y Robótica',
    category: 'Tech',
    description: 'Laboratorios de computación y desarrollo tecnológico.',
    longDescription: 'Preparamos a nuestros estudiantes para el futuro con herramientas de programación, impresión 3D y kits de robótica avanzada en un entorno de co-working tecnológico.',
    icon: 'Monitor',
    imageUrl: 'https://picsum.photos/seed/school-tech/800/600'
  },
  {
    id: 'library',
    title: 'Biblioteca Central',
    category: 'Academics',
    description: 'Vasto catálogo físico y digital para la investigación.',
    longDescription: 'Más que un almacén de libros, es un centro de recursos para el aprendizaje con zonas de silencio, cubículos de estudio grupal y acceso a bases de datos internacionales.',
    icon: 'BookOpen',
    imageUrl: 'https://picsum.photos/seed/school-library/800/600'
  },
  {
    id: 'dining',
    title: 'Comedor y Cafetería',
    category: 'Common',
    description: 'Alimentación balanceada diseñada por nutricionistas.',
    longDescription: 'Nuestro servicio de alimentación garantiza menús saludables y variados, preparados con los más altos estándares de higiene en un ambiente acogedor para el descanso.',
    icon: 'Coffee',
    imageUrl: 'https://picsum.photos/seed/school-cafe/800/600'
  },
  {
    id: 'medical',
    title: 'Tópico y Bienestar',
    category: 'Common',
    description: 'Atención médica inmediata y apoyo psicológico.',
    longDescription: 'Contamos con personal de salud calificado de guardia permanente para atender cualquier eventualidad y brindar soporte emocional a nuestra comunidad estudiantil.',
    icon: 'Stethoscope',
    imageUrl: 'https://picsum.photos/seed/school-med/800/600'
  }
];

export const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'BookOpen': return <BookOpen className="w-6 h-6" />;
    case 'Dribbble': return <Dribbble className="w-6 h-6" />;
    case 'FlaskConical': return <FlaskConical className="w-6 h-6" />;
    case 'Music': return <Music className="w-6 h-6" />;
    case 'Monitor': return <Monitor className="w-6 h-6" />;
    case 'Coffee': return <Coffee className="w-6 h-6" />;
    case 'Home': return <Home className="w-6 h-6" />;
    case 'Stethoscope': return <Stethoscope className="w-6 h-6" />;
    default: return <Home className="w-6 h-6" />;
  }
};
