export function onRouterTransitionStart(url) {
  window.dispatchEvent(new CustomEvent("tellvira:navigation-start", { detail: url }));
}
