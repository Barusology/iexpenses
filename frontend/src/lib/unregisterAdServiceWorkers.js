// Remove workers left behind by the ad scripts that previously ran on this site.
// Keep this cleanup for several weeks so returning visitors lose stale registrations.
const MY_OWN_SERVICE_WORKERS = [];

if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((registration) => {
      const worker = registration.active || registration.waiting || registration.installing;
      const pathname = worker ? new URL(worker.scriptURL).pathname : "";
      if (!MY_OWN_SERVICE_WORKERS.includes(pathname)) {
        registration.unregister();
        console.info("Removed unknown service worker:", pathname);
      }
    });
  }).catch(() => {});
}
