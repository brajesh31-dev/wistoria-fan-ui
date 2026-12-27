/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#supply": HTMLSelectElement;
  readonly "#count": HTMLInputElement;
  readonly "#set": HTMLButtonElement;
  readonly "#stock": HTMLDivElement;
  readonly "#missing": HTMLParagraphElement;
  readonly "#status": HTMLParagraphElement;
}
