/** Source-only native selector map; no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#task": HTMLInputElement;
  readonly "#day": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#process": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#queue": HTMLDivElement;
  readonly "#last": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
