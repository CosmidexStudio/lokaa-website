/** The message a customer sends to order, e.g. for "Wrap Blouse" in "Mustard". */
export function orderMessage(name: string, colour: string) {
  return `Hi LOKAA, I'd like the ${name} in ${colour}. Could you share the price and sizes?`;
}

/**
 * Copy text during a click, before the browser leaves for Instagram.
 *
 * The older synchronous method is tried first on purpose: the modern
 * clipboard API is asynchronous and fails if the new tab takes focus before
 * it finishes, and some in-app browsers (including Instagram's) block it.
 */
export async function copyText(text: string): Promise<boolean> {
  const previous = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.setAttribute("aria-hidden", "true");
  field.style.cssText = "position:fixed;top:0;left:0;opacity:0;font-size:16px";
  document.body.appendChild(field);
  field.select();
  field.setSelectionRange(0, text.length);
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  field.remove();
  previous?.focus({ preventScroll: true });
  if (copied) return true;

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
