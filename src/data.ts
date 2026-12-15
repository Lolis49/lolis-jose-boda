import { publicAsset } from "./helpers/publicAsset";

export type Guest = {
  name: string;
  adults: number;
  children: number;
};

export const wedding = {
  bride: "Lolis",
  groom: "Jose",
  dateLabel: "09 · OCTUBRE · 2027",
  dateISO: "2027-10-09T17:00:00-06:00",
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
  liverpoolGiftUrl: "https://mesaderegalos.liverpool.com.mx/",
  amazonGiftUrl: "https://www.amazon.com.mx/wedding/registry",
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

export const guests: Record<string, Guest> = {
EEGA7775: { name: "Fam Espinosa Valdez", adults: 2, children: 0 },
KXBY7817: { name: "Fam Espinosa Ramirez" , adults: 3, children: 1 },
PPXP3762: { name: "Fam Espinosa Loredo", adults: 2, children: 1 },
NYLH5874: { name: "Teresa Espinoa", adults: 2, children: 2 },
MRZY1467: { name: "Fam Espinosa (apellido de Alondra)", adults: 2, children: 1 },
NQRC7837: { name: "Francisco Espinosa", adults: 2, children: 0 },
DKWY3295: { name: "Reyna Espinosa", adults: 2, children: 0 },
YXYY8739: { name: "Carolina Valdez", adults: 4, children: 0 },
JXNF4624: { name: "Natividad Valdez", adults: 3, children: 0 },
XHMJ3987: { name: "Angeles Valdez", adults: 2, children: 0 },
JYZA7315: { name: "Valeria Sanchez", adults: 2, children: 0 },
URVS1231: { name: "Oscar Ramirez", adults: 1, children: 0 },
KYXY1482: { name: "Ernesto Zapien", adults: 1, children: 0 },
HCAL2896: { name: "Diana Collazo", adults: 2, children: 0 },
JGNW9528: { name: "Emmanuel Gonzalez", adults: 1, children: 0 },
XCVY8955: { name: "Viri Origel", adults: 2, children: 0 },
ZARW7835: { name: "Felipe Lozano", adults: 2, children: 1 },
XBUL2335: { name: "Gerson Jacinto ", adults: 2, children: 0 },
BLXB3551: { name: "Aaron Franco", adults: 1, children: 0 },
KTYC7462: { name: "Marco Torres", adults: 2, children: 0 },
GYDR1319: { name: "Omar Lozano", adults: 2, children: 0 },
SJUP5228: { name: "Alan Duarte", adults: 1, children: 0 },
YLCW7697: { name: "Brenda Padilla", adults: 1, children: 0 },
LWDF4868: { name: "Fam Diaz Negrete", adults: 2, children: 0 },
HYEC9775: { name: "Fam Diaz Pedroza", adults: 2, children: 1 },
MWZX8335: { name: "Miguel Diaz", adults: 2, children: 0 },
HZBV3877: { name: "Gabriel Diaz", adults: 2, children: 0 },
DLEC1548: { name: "Nena Negrete", adults: 2, children: 0 },
KJMT2683: { name: "Chino Negrete", adults: 1, children: 0 },
EHFB9194: { name: "Kari Negrete", adults: 1, children: 0 },
NXYQ7769: { name: "Vanesa Negrete", adults: 1, children: 0 },
TNNV5146: { name: "Moni Negrete", adults: 2, children: 0 },
JUEE5832: { name: "Vero Negrete", adults: 2, children: 0 },
NXZS5888: { name: "Silverio Negrete", adults: 1, children: 0 },
SVVB6625: { name: "Cuca Diaz", adults: 1, children: 0 },
PYFQ8496: { name: "Chuy Diaz", adults: 3, children: 0 },
YCQE2848: { name: "Meli Diaz", adults: 1, children: 0 },
ZUTK6828: { name: "Lucy Diaz y Fam", adults: 2, children: 2 },
ZEHC7855: { name: "Lupe Diaz", adults: 3, children: 1 },
GAYD9412: { name: "Chayo Diaz y Fam", adults: 3, children: 1 },
MKFR6128: { name: "Marian y Fam", adults: 2, children: 0 },
GHXQ3789: { name: "Yessica ", adults: 1, children: 0 },
TTVM7437: { name: "Beto Diaz y Fam", adults: 3, children: 0 },
GEHG8915: { name: "Lupita Diaz y Fam", adults: 2, children: 1 },
NPLP1221: { name: "Gloria Diaz y Fam", adults: 4, children: 1 },
XYBE3398: { name: "Victor Gallegos y Fam", adults: 4, children: 0 },
PXJC3648: { name: "Abraham Aldana ", adults: 2, children: 0 },
NAND1479: { name: "Nacho", adults: 2, children: 0 },
TDJA8715: { name: "Claudia", adults: 1, children: 1 },
YXEZ9186: { name: "Sandra Vazquez", adults: 2, children: 0 },
RKSU6685: { name: "Angie amiga de Lupe", adults: 0, children: 0 },
LMNP9832: { name: "Fam Garcia Lopez", adults: 2, children: 2 },
};
export const galleryPhotos = [
  { src: publicAsset("/img/novios9.jpg"), alt: "Los novios con pastel" },
  { src: publicAsset("/img/novios8.jpg"), alt: "Primera cita" },
  { src: publicAsset("/img/novios3.jpg"), alt: "Viaje juntos" },
  { src: publicAsset("/img/novios4.jpg"), alt: "Pedida de mano" },
  { src: publicAsset("/img/novios5.jpg"), alt: "Con la familia" },
  { src: publicAsset("/img/novios6.jpg"), alt: "Celebrando juntos" },
];