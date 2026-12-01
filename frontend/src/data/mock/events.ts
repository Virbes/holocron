// @ts-nocheck
/**
 * Mock data for events and related functionality
 * This file contains static data that can be used for UI development
 * when backend data is not available or for fallback scenarios.
 */

export interface MockEventData {
  googleMapsUrl: string;
  registrationUrl: string;
  socialMedia: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
  participants: {
    registered: number;
    max: number;
  };
  sponsors: Array<{
    name: string;
    logo: string;
    website?: string;
  }>;
  statistics: {
    totalEvents: number;
    totalParticipants: number;
    totalPrizeMoney: number;
    averageRating: number;
  };
}

export const mockEventData: MockEventData = {
  googleMapsUrl: "https://maps.google.com/?q=",
  registrationUrl: "https://eventbrite.com/",
  socialMedia: {
    facebook: "https://facebook.com/holocron",
    instagram: "https://instagram.com/holocron",
    twitter: "https://twitter.com/holocron",
  },
  participants: {
    registered: 342,
    max: 500,
  },
  sponsors: [
    {
      name: "Nike",
      logo: "/images/sponsors/nike.png",
      website: "https://nike.com",
    },
    {
      name: "Adidas",
      logo: "/images/sponsors/adidas.png",
      website: "https://adidas.com",
    },
    {
      name: "Gatorade",
      logo: "/images/sponsors/gatorade.png",
      website: "https://gatorade.com",
    },
  ],
  statistics: {
    totalEvents: 156,
    totalParticipants: 12450,
    totalPrizeMoney: 2500000,
    averageRating: 4.8,
  },
};

export interface MockRaceStatistics {
  totalRaces: number;
  totalParticipants: number;
  totalPrizeMoney: number;
  averageRating: number;
  categories: Array<{
    name: string;
    count: number;
    participants: number;
  }>;
}

export const mockRaceStatistics: MockRaceStatistics = {
  totalRaces: 156,
  totalParticipants: 12450,
  totalPrizeMoney: 2500000,
  averageRating: 4.8,
  categories: [
    { name: "5K", count: 45, participants: 3200 },
    { name: "10K", count: 38, participants: 2800 },
    { name: "21K", count: 28, participants: 2100 },
    { name: "Maratón", count: 25, participants: 1800 },
    { name: "Ultra Trail", count: 20, participants: 2550 },
  ],
};

export interface MockEventFeatures {
  features: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
}

export const mockEventFeatures: MockEventFeatures = {
  features: [
    {
      icon: "🏆",
      title: "Premios en Efectivo",
      description: "Competencias con premios en efectivo para los primeros lugares",
    },
    {
      icon: "📊",
      title: "Resultados en Tiempo Real",
      description: "Seguimiento en vivo de los tiempos y posiciones",
    },
    {
      icon: "🏅",
      title: "Medallas Exclusivas",
      description: "Medallas únicas diseñadas especialmente para cada evento",
    },
    {
      icon: "📱",
      title: "App Móvil",
      description: "Aplicación móvil para seguimiento y resultados",
    },
    {
      icon: "🎯",
      title: "Chip de Tiempo",
      description: "Sistema de cronometraje profesional con chip",
    },
    {
      icon: "🍽️",
      title: "Alimentación",
      description: "Estaciones de hidratación y alimentación en ruta",
    },
  ],
};

export interface MockEventSchedule {
  schedule: Array<{
    time: string;
    activity: string;
    location: string;
    description?: string;
  }>;
}

export const mockEventSchedule: MockEventSchedule = {
  schedule: [
    {
      time: "05:00",
      activity: "Acreditación y Entrega de Kits",
      location: "Línea de Salida",
      description: "Recibe tu kit de corredor y número",
    },
    {
      time: "06:30",
      activity: "Calentamiento Grupal",
      location: "Zona de Calentamiento",
      description: "Sesión de calentamiento dirigida por profesionales",
    },
    {
      time: "07:00",
      activity: "Salida Maratón",
      location: "Línea de Salida",
      description: "Inicio de la carrera principal",
    },
    {
      time: "07:30",
      activity: "Salida 21K",
      location: "Línea de Salida",
      description: "Inicio de media maratón",
    },
    {
      time: "08:00",
      activity: "Salida 10K",
      location: "Línea de Salida",
      description: "Inicio de carrera 10K",
    },
    {
      time: "08:30",
      activity: "Salida 5K",
      location: "Línea de Salida",
      description: "Inicio de carrera 5K",
    },
    {
      time: "10:00",
      activity: "Ceremonia de Premiación",
      location: "Palco Principal",
      description: "Entrega de premios y reconocimientos",
    },
  ],
};

export interface MockWeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: Array<{
    time: string;
    temperature: number;
    condition: string;
  }>;
}

export const mockWeatherData: MockWeatherData = {
  temperature: 22,
  condition: "Parcialmente Nublado",
  humidity: 65,
  windSpeed: 12,
  forecast: [
    { time: "06:00", temperature: 18, condition: "Despejado" },
    { time: "08:00", temperature: 20, condition: "Parcialmente Nublado" },
    { time: "10:00", temperature: 24, condition: "Soleado" },
    { time: "12:00", temperature: 26, condition: "Soleado" },
  ],
};

// Utility functions for mock data
export const getRandomParticipantCount = (max: number = 500): number => {
  return Math.floor(Math.random() * max) + 50;
};

export const getRandomRating = (): number => {
  return Math.round((Math.random() * 2 + 3) * 10) / 10; // Rating between 3.0 and 5.0
};

export const getRandomPrice = (min: number = 50, max: number = 500): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const generateMockEventId = (name: string): string => {
  const initials = name
    .split(' ')
    .map(word => word.charAt(0))
    .join('')
    .toUpperCase()
    .substring(0, 3);
  
  const date = new Date();
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  
  return `${initials}${day}-${month}-${year}`;
};
