// Le contenu B2B (page Organisations, film, en-tête) et l'email de prise de rendez-vous, construit une seule fois.
import o from '../contenu/organisations.json';
import { site } from './site';

export const organisations = o;

// Un email prérempli : l'organisation sait quoi écrire, Huguette reçoit d'emblée l'essentiel.
const corps = ['Organisation :', 'Votre fonction :', 'Votre enjeu :', 'Nombre de personnes concernées :', ''].join('\n');
export const rendezVousOrganisation = `mailto:${site.email}?subject=${encodeURIComponent(o.contact.objet)}&body=${encodeURIComponent(corps)}`;
