/**
 * Le pendant de l'animation d'ouverture : un panneau qui se déroule à l'ouverture
 * s'enroule à la fermeture, au lieu de disparaître d'un coup.
 *
 * Le vrai élément est masqué aussitôt (toute la logique qui teste `hidden` reste
 * inchangée) ; un double sans interaction joue l'animation d'ouverture à l'envers à
 * sa place, puis disparaît. Il reprend l'animation de l'élément, donc chaque menu se
 * replie du côté d'où il s'est ouvert, et rien ne bouge si l'animation est coupée
 * (mouvement réduit).
 */
export function playCloseAnimation(element: HTMLElement): void {
  if (element.hidden) return;
  const style = getComputedStyle(element);
  const name = style.animationName;
  if (!name || name === 'none') return;
  const ghost = element.cloneNode(true) as HTMLElement;
  // L'identifiant reste : tout le style du panneau y est attaché. Le double suit l'original
  // dans le document, donc les recherches par identifiant trouvent toujours l'original.
  ghost.hidden = false;
  ghost.inert = true;
  ghost.style.pointerEvents = 'none';
  const rect = element.getBoundingClientRect();
  ghost.style.position = 'fixed';
  ghost.style.left = `${rect.left}px`;
  ghost.style.top = `${rect.top}px`;
  ghost.style.width = `${rect.width}px`;
  ghost.style.height = `${rect.height}px`;
  ghost.style.boxSizing = 'border-box';
  ghost.style.animation = `${name} ${style.animationDuration} ease-in reverse forwards`;
  const finish = () => ghost.remove();
  ghost.addEventListener('animationend', finish, { once: true });
  window.setTimeout(finish, 400);
  element.after(ghost);
}
