// Le contenu B2B (page Organisations, film, en-tête), sa navigation et l'email de prise de rendez-vous, construit une seule fois.
import o from '../contenu/organisations.json';
import { site } from './site';

export const organisations = o;

// Un email prérempli : l'organisation sait quoi écrire, Huguette reçoit d'emblée l'essentiel.
const corps = ['Organisation :', 'Votre fonction :', 'Votre enjeu :', 'Nombre de personnes concernées :', ''].join('\n');
export const rendezVousOrganisation = `mailto:${site.email}?subject=${encodeURIComponent(o.contact.objet)}&body=${encodeURIComponent(corps)}`;

// Le parcours organisation a sa propre navigation (en-tête, menu, pied de page) : les sections de la page Organisations,
// jamais les pages des particulières, que l'on retrouve seulement par le pied de page (Sady, 29/10/2026).
const sections = [
  { ancre: 'constat', label: 'Le constat' },
  { ancre: 'approche', label: 'L’approche' },
  { ancre: 'dispositif', label: 'Le dispositif' },
  { ancre: 'parcours', label: 'Les ateliers' },
  { ancre: 'leadership-lab', label: 'Leadership Lab' },
  { ancre: 'resultats', label: 'Résultats' },
];
export const accueilOrganisation = '/organisations/';
/** Les liens du parcours organisation : sur place sur l'accueil et la page Organisations (le contenu y est), sinon vers la page. */
export const navOrganisation = (page: string) => {
  const surPlace = page === '/' || page.startsWith('/organisations');
  return sections.map((s) => ({ href: `${surPlace ? '' : accueilOrganisation}#${s.ancre}`, label: s.label }));
};
