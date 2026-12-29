/* Un résumé du site en texte simple, pour les IA. Il se met à jour tout seul avec les projets. */
import {TOUS,META,SITE,DESC,adr} from '../data/site.js';
export const GET=()=>new Response(`# Maxime Mandin, graphiste en Vendée et à Laval

> ${DESC}

Maxime Mandin est en troisième année de BUT MMI, création numérique, à l'IUT de Laval (Le Mans Université), et en alternance à l'UIMM Mayenne. Il partage son temps entre Laval et le bocage vendéen, du côté de Vendrennes et des Herbiers. Il pratique aussi le tir sportif au pistolet en compétition nationale.

## Projets

${TOUS.map(p=>`- [${p.t}](${SITE+adr(p.k)}): ${META[p.k].d}`).join('\n')}

## En savoir plus

- [À propos](${SITE}/a-propos): parcours, compétences, tir sportif et contact
- [Viser](${SITE}/viser): le webdoc interactif
- Mail : maxime@mandinmaxime.fr
- [Instagram](https://www.instagram.com/mdn.maxime/)
- [LinkedIn](https://www.linkedin.com/in/maxime-mandin)
`,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
