import { FloatingManager } from './floating';
import { playCloseAnimation } from './ghost';

/**
 * Un seul registre pour le menu, le sélecteur de thème et le panneau — voir
 * webview/floating.ts pour la raison d'être de cette unification.
 *
 * L'instance vit ici plutôt que dans main.ts pour que chaque zone puisse
 * l'utiliser sans dépendre du point d'entrée. Les `register()`, eux, restent
 * dans main.ts : leurs `onClose` touchent à plusieurs zones à la fois, ce qui
 * en fait du câblage, pas de la mécanique.
 */
export const floating = new FloatingManager();
floating.beforeHide = (element) => playCloseAnimation(element as HTMLElement);

/** Le dernier emplacement connu de chaque ancre : une ancre masquée mesure zéro. */
const lastAnchorBox = new WeakMap<HTMLElement, DOMRect>();

/**
 * Où se trouve l'ancre. Celle d'un panneau ouvert depuis un menu (« Column details… ») est
 * une entrée de ce menu, masqué dès l'ouverture : la mesurer plus tard — en dépliant
 * « More details », par exemple — donnait un rectangle vide, et le panneau filait dans le
 * coin de la fenêtre. On reprend alors le dernier emplacement où elle était visible.
 */
function anchorBox(anchor: HTMLElement): DOMRect {
  const box = anchor.getBoundingClientRect();
  if (box.width > 0 || box.height > 0) {
    lastAnchorBox.set(anchor, box);
    return box;
  }
  return lastAnchorBox.get(anchor) ?? box;
}

/** Positionne un élément flottant sous son ancre, sans déborder de la fenêtre. */
export function positionFloating(panel: HTMLElement, anchor: HTMLElement): void {
  // Mesurer un élément encore « hidden » renvoie une taille nulle, et le
  // panneau se calait hors écran. On le rend donc invisible mais présent, le
  // temps de connaître ses dimensions réelles.
  panel.style.visibility = 'hidden';
  panel.hidden = false;
  panel.style.maxHeight = '';
  const box = anchorBox(anchor);
  const size = panel.getBoundingClientRect();
  panel.style.left = `${Math.max(4, Math.min(box.left, window.innerWidth - size.width - 8))}px`;
  // Jamais par-dessus le bouton qui l'a ouvert : remonté pour tenir à l'écran,
  // le panneau recouvrait ce bouton, et le second clic qui devait le refermer
  // tombait sur le panneau. Dessous s'il y tient, sinon dessus, sinon du côté
  // le plus spacieux, avec une barre de défilement.
  const below = window.innerHeight - box.bottom - 10;
  const above = box.top - 10;
  let top: number;
  if (size.height <= below || below >= above) {
    top = box.bottom + 2;
    if (size.height > below) panel.style.maxHeight = `${Math.max(120, below)}px`;
  } else {
    const height = Math.min(size.height, above);
    if (size.height > above) panel.style.maxHeight = `${above}px`;
    top = box.top - height - 2;
  }
  panel.style.top = `${Math.max(4, top)}px`;
  panel.style.visibility = 'visible';
}
