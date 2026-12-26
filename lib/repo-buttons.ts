// DOM injection logic for the DeepWiki / GitDiagram buttons.
// Kept free of WXT/browser globals so it can be tested against real GitHub markup.

export interface RepoButtonSpec {
  testId: string;
  label: string;
  url: string;
  iconSvg: string;
}

// Marks injected anchors; used for duplicate detection and cleanup.
export const REPOLENS_ATTR = 'data-repolens';

// GitHub's current repo header renders its action buttons in
// <ul data-testid="repo-header-actions">; the old design used <ul class="pagehead-actions">.
// Empty repositories render no actions bar at all — there is nothing to anchor to there.
export function findActionsContainer(doc: Document): HTMLElement | null {
  const modern = doc.querySelector<HTMLElement>('ul[data-testid="repo-header-actions"]');
  if (modern) return modern;

  const actionButton = doc.querySelector<HTMLElement>(
    '[data-testid="star-button"], [data-testid="fork-button"]'
  );
  const derivedUl = actionButton?.closest('ul');
  if (derivedUl) return derivedUl;

  return doc.querySelector<HTMLElement>('ul.pagehead-actions');
}

export function injectButtons(doc: Document, container: HTMLElement, specs: RepoButtonSpec[]): void {
  removeButtons(doc);
  const asListItem = container.tagName === 'UL';
  // Prepend in reverse so specs render left-to-right in the given order.
  for (const spec of [...specs].reverse()) {
    const anchor = createButton(doc, container, spec);
    if (asListItem) {
      const li = doc.createElement('li');
      li.appendChild(anchor);
      container.prepend(li);
    } else {
      container.prepend(anchor);
    }
  }
}

export function removeButtons(doc: Document): void {
  doc.querySelectorAll(`[${REPOLENS_ATTR}]`).forEach(el => el.remove());
}

function createButton(doc: Document, container: HTMLElement, spec: RepoButtonSpec): HTMLAnchorElement {
  const a = buildShell(doc, container);
  fillContent(doc, a, spec);

  a.setAttribute(REPOLENS_ATTR, spec.testId);
  a.setAttribute('data-testid', spec.testId);
  a.href = spec.url;
  a.target = '_blank';
  a.title = spec.label;
  a.setAttribute('aria-label', spec.label);
  return a;
}

// Native buttons carry the current styling; clone one whenever the header has any.
function buildShell(doc: Document, container: HTMLElement): HTMLAnchorElement {
  const template = container.querySelector<HTMLElement>(
    '[data-testid="star-button"], [data-testid="fork-button"], a[data-component="Button"], button[data-component="Button"]'
  );

  if (template && template.tagName === 'BUTTON') {
    // Menu triggers are <button>s; convert to a navigable anchor, keeping the styling.
    const a = doc.createElement('a');
    a.className = template.className;
    for (const attr of Array.from(template.attributes)) {
      if (attr.name.startsWith('data-')) a.setAttribute(attr.name, attr.value);
    }
    a.innerHTML = template.innerHTML;
    return stripState(a);
  }

  if (template) {
    return stripState(template.cloneNode(true) as HTMLAnchorElement);
  }

  // No native button in this header (own repositories, unusual layouts):
  // build a plain button, styled like GitHub's when the legacy CSS is present.
  const a = doc.createElement('a');
  if (container.matches('ul.pagehead-actions')) {
    a.className = 'btn btn-sm';
  } else {
    a.style.cssText =
      'display:inline-flex;align-items:center;padding:4px 10px;font-size:12px;' +
      'font-weight:500;line-height:1.4;border:1px solid rgba(128,128,128,0.4);' +
      'border-radius:6px;color:inherit;text-decoration:none;background:transparent';
  }
  return a;
}

// Drop disabled/menu/loading state that a cloned template might carry.
function stripState(a: HTMLAnchorElement): HTMLAnchorElement {
  for (const name of [
    'id',
    'rel',
    'type',
    'disabled',
    'aria-disabled',
    'aria-haspopup',
    'aria-expanded',
    'aria-describedby',
    'data-loading',
  ]) {
    a.removeAttribute(name);
  }
  return a;
}

function fillContent(doc: Document, a: HTMLAnchorElement, spec: RepoButtonSpec): void {
  const label = a.querySelector('[data-component="text"]');
  const visual = a.querySelector('[data-component="leadingVisual"]');
  if (label) {
    label.textContent = spec.label;
  } else {
    a.appendChild(doc.createTextNode(spec.label));
  }
  if (visual) {
    visual.innerHTML = spec.iconSvg;
  } else {
    const icon = doc.createElement('span');
    icon.style.cssText = 'margin-right:6px;display:inline-flex;vertical-align:text-bottom';
    icon.innerHTML = spec.iconSvg;
    a.insertBefore(icon, a.firstChild);
  }
}