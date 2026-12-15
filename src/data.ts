import { publicAsset } from "./helpers/publicAsset";

export type Guest = {
  name: string;
  adults: number;
  children: number;
  table: string;
};

export const wedding = {
  bride: "Lolis",
  groom: "Jose",
  dateLabel: "09 · OCTUBRE · 2027",
  dateISO: "2027-10-09T17:00:00-06:00",
  rsvpDeadline: "9 de septiembre de 2027", // Ejemplo: "9 de septiembre de 2027"
  eventEndISO: "2027-10-09T23:59:00",
  templo: "Parroquia del Señor de la Piedad",
  ciudadTemplo: "C. Juan Pablo Segundo 124A, Guanajuatito, 36416 Purísima del Rincón, Gto.",
  venue: "Palapa Bosques",
  city: "Carretera Purísima Doblado Km 8, 36424 Palenque,Purisima del Rincón, Gto.",
  ceremonyTime: "4:00 PM",
  receptionTime: "6:00 PM",
  brideParents: ["Silviano Espinosa Balleza", "Prudenciana Valdez Collazo"],
  groomParents: ["J. Reyes Diaz Vazquez", "Nora Angelica Negrete Lopez"],
  musicTitle: "Nuestra canción",
  musicUrl: publicAsset("/music/cancion-novios.mp3"),
  address: "Dirección pendiente",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.6697244019183!2d-101.87903992656557!3d21.045897187193326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842be81abe2a78dd%3A0x337829bc803b9a51!2sParroquia%20Del%20Se%C3%B1or%20De%20La%20Piedad!5e0!3m2!1ses-419!2smx!4v1789946201148!5m2!1ses-419!2smx",
  ceremonyMapUrl: "https://maps.app.goo.gl/fzNLACg1qKdeb5kt8",       // el link normal (para "Ver ubicación")
  ceremonyMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.6697244019183!2d-101.87903992656557!3d21.045897187193326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842be81abe2a78dd%3A0x337829bc803b9a51!2sParroquia%20Del%20Se%C3%B1or%20De%20La%20Piedad!5e0!3m2!1ses-419!2smx!4v1789946201148!5m2!1ses-419!2smx", // el iframe de la ceremonia

  receptionMapUrl: "https://maps.app.goo.gl/Twyf7qspPVEyw8116",
  receptionMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.3001254167875!2d-101.8976559265679!3d20.980603189434373!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842be7f79e7fa68b%3A0xbcea562dc1dc409!2sPALAPA%20BOSQUES!5e0!3m2!1ses-419!2smx!4v1792968309462!5m2!1ses-419!2smx", 
  // Sustituye estas direcciones por los enlaces personales de sus mesas de regalo.
  liverpoolGiftUrl: "https://mesaderegalos.liverpool.com.mx/milistaderegalos/60095817",
  amazonGiftUrl: "https://www.amazon.com.mx/wedding/share/boda_LyJ",
  dressCode: "Casual elegante",
  colors: {
    lavender: "#C7B4E1",
    dustyBlue: "#B7C7E0",
    mauve: "#DCC6E7",
    dustyRose: "#E7C6D1",
    warmIvory: "#F7F4F7",
    olive: "#A9B7A2",
  },
  padrinos: [
    { role: "Padrinos de Velación", names: ["Nombre Completo Padrino", "Nombre Completo Madrina"] },
    // agrega más roles si tienen distintos padrinos (anillos, arras, lazo, etc.)
    // { role: "Padrinos de Anillos", names: ["Nombre", "Nombre"] },
    // { role: "Padrinos de Arras", names: ["Nombre", "Nombre"] },
  ],
};

export const galleryPhotos = [
  { src: publicAsset("/img/novios9.jpg"), alt: "Los novios con pastel" },
  { src: publicAsset("/img/novios8.jpg"), alt: "Primera cita" },
  { src: publicAsset("/img/novios3.jpg"), alt: "Viaje juntos" },
  { src: publicAsset("/img/novios4.jpg"), alt: "Pedida de mano" },
  { src: publicAsset("/img/novios5.jpg"), alt: "Con la familia" },
  { src: publicAsset("/img/novios6.jpg"), alt: "Celebrando juntos" },
];