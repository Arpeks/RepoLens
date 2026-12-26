// DOM injection logic for the DeepWiki / GitDiagram buttons.
// Kept free of WXT/browser globals so it can be tested against real GitHub markup.

export interface RepoButtonSpec {
  testId: string;
  label: string;
  url: string;
  iconSvg: string;
}

// Marks the <li> wrappers we inject, used for duplicate detection and cleanup.
export const OUR_BUTTON_ATTR = 'data-repolens';

// GitHub's current repo header renders its action buttons in
// <ul data-testid="repo-header-actions">; the old design used <ul class="pagehead-actions">.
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

export function isLegacyContainer(container: HTMLElement): boolean {
  return (
    !container.matches('ul[data-testid="repo-header-actions"]') &&
    !container.querySelector('[data-component="Button"]')
  );
}

export function injectButtons(doc: Document, container: HTMLElement, specs: RepoButtonSpec[]): void {
  removeButtons(doc);
  // Prepend in reverse so the first spec ends up leftmost, matching the original layout.
  for (const spec of [...specs].reverse()) {
    const li = doc.createElement('li');
    li.setAttribute(OUR_BUTTON_ATTR, spec.testId);
    li.appendChild(
      isLegacyContainer(container)
        ? createLegacyButton(doc, spec)
        : createModernButton(doc, container, spec)
    );
    container.prepend(li);
  }
}

export function removeButtons(doc: Document): void {
  doc.querySelectorAll(`li[${OUR_BUTTON_ATTR}]`).forEach(el => el.remove());
}

// Clone one of GitHub's own header buttons so the result inherits its exact
// styling without relying on hashed CSS-module class names.
function createModernButton(
  doc: Document,
  container: HTMLElement,
  spec: RepoButtonSpec
): HTMLAnchorElement {
  const template = container.querySelector<HTMLAnchorElement>(
    '[data-testid="star-button"], [data-testid="fork-button"], a[data-component="Button"]'
  );
  const a = template ? template.cloneNode(true) as HTMLAnchorElement : doc.createElement('a');

  if (!template) a.className = 'btn btn-sm';
  a.removeAttribute('id');
  a.removeAttribute('rel');
  a.removeAttribute('aria-describedby');
  a.setAttribute('data-testid', spec.testId);
  a.setAttribute('href', spec.url);
  a.setAttribute('target', '_blank');
  a.setAttribute('title', spec.label);
  a.setAttribute('aria-label', spec.label);

  const label = a.querySelector('[data-component="text"]');
  if (label) {
    label.textContent = spec.label;
  } else {
    a.appendChild(doc.createTextNode(spec.label));
  }

  const visual = a.querySelector('[data-component="leadingVisual"]');
  if (visual) {
    visual.innerHTML = spec.iconSvg;
  } else {
    const icon = doc.createElement('span');
    icon.style.cssText = 'margin-right:8px;display:inline-flex;vertical-align:text-bottom';
    icon.innerHTML = spec.iconSvg;
    a.prepend(icon);
  }

  return a;
}

// Original styling for the pre-redesign pagehead-actions bar.
function createLegacyButton(doc: Document, spec: RepoButtonSpec): HTMLAnchorElement {
  const a = doc.createElement('a');
  a.className = 'btn btn-sm';
  a.setAttribute('data-testid', spec.testId);
  a.href = spec.url;
  a.target = '_blank';
  a.title = spec.label;

  const icon = doc.createElement('span');
  icon.style.cssText = 'margin-right:8px;display:inline-flex;vertical-align:text-bottom';
  icon.innerHTML = spec.iconSvg;
  a.appendChild(icon);
  a.appendChild(doc.createTextNode(spec.label));

  return a;
}