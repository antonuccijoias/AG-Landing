import {
  WHATSAPP_PHONE,
  reviews,
  serviceAccents,
  serviceBadges,
  serviceImages,
  serviceOrder,
  translations,
} from "../../script.js";

export {
  WHATSAPP_PHONE,
  reviews,
  serviceAccents,
  serviceBadges,
  serviceImages,
  serviceOrder,
  translations,
};

export const galleryItems = [
  { className: "gallery-item--hero", src: "/assets/images/gallery-community.webp", width: 1182, height: 1400, alt: "Instrutor e alunos entrando no mar na Barra da Tijuca" },
  { className: "gallery-item--adult", src: "/assets/images/gallery-adult-wave.webp", width: 1535, height: 1024, alt: "Aluno adulto surfando uma onda com prancha roxa" },
  { className: "gallery-item--family", src: "/assets/images/gallery-family.webp", width: 1121, height: 1400, alt: "Família sorrindo com o instrutor na praia" },
  { className: "gallery-item--child", src: "/assets/images/gallery-kids-surf.webp", width: 1204, height: 1600, alt: "Criança surfando com segurança durante a aula" },
  { className: "gallery-item--action", src: "/assets/images/surf-20.webp", width: 1200, height: 800, alt: "Aluna surfando uma onda com o instrutor ao fundo" },
  { className: "gallery-item--kid-focus", src: "/assets/images/gallery-child-wave-new.webp", width: 1440, height: 1440, alt: "Criança de camisa amarela surfando uma onda durante a aula" },
  { className: "gallery-item--story", src: "/assets/images/gallery-nina-walk.webp", width: 1800, height: 1200, alt: "Instrutor e aluno caminhando com pranchas pela praia da Barra da Tijuca" },
  { className: "gallery-item--class", src: "/assets/images/gallery-class-aerial.webp", width: 2400, height: 1350, alt: "Vista aérea de alunos e instrutores durante a aula no mar" },
  { className: "gallery-item--scenic", src: "/assets/images/gallery-barra.webp", width: 1182, height: 1400, alt: "Alunos remando com as ilhas da Barra da Tijuca ao fundo" },
];

export const teamMembers = [
  { key: "ariel-gioranelli", name: "Ariel Gioranelli", image: "/assets/images/ariel-gioranelli-mofio.jpg", alt: "Ariel Gioranelli com uma prancha de surf", roleKey: "team.arielRole", featured: true, width: 1080, height: 1080 },
  { key: "diego-antonucci", name: "Diego Antonucci", image: "/assets/images/diego-antonucci-card.webp", alt: "Diego Antonucci, instrutor da escola de surf", roleKey: "team.instructorRole", width: 800, height: 600 },
  { key: "enzo-pires", name: "Enzo Pires", image: "/assets/images/enzo-pires-card.webp", alt: "Enzo Pires com uma prancha de surf na praia", roleKey: "team.instructorRole", width: 900, height: 900 },
  { key: "lucas-felinto", name: "Lucas Felinto", image: "/assets/images/lucas-felinto-card.webp", alt: "Lucas Felinto, instrutor da escola de surf", roleKey: "team.instructorRole", width: 1000, height: 1000 },
  { key: "pedrinho", name: "Pedrinho", image: "/assets/images/pedrinho-card.webp", alt: "Pedrinho, instrutor da escola de surf", roleKey: "team.instructorRole", width: 1000, height: 1000 },
];

export const getByPath = (source, path) =>
  path.split(".").reduce((value, key) => value?.[key], source);

export const buildWhatsAppUrl = (message) =>
  `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
