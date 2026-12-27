/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#color": HTMLSelectElement;
  readonly "#mirror": HTMLInputElement;
  readonly "#glass": HTMLDivElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
