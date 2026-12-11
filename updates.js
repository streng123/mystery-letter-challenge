(() => {
  const day = 24 * 60 * 60 * 1000;
  const workerURL = new URL('./sw.js', location.href);
  const scope = new URL('./', workerURL).href;
  const checkButton = document.getElementById('checkAppUpdate');
  const status = document.getElementById('appUpdateStatus');
  const workers = navigator.serviceWorker;

  if (!workers) {
    checkButton.disabled = true;
    status.textContent = 'Update checks are unavailable here.';
    return;
  }

  let controller = workers.controller;
  let registration;
  let pendingCheck;
  let updateReady = false;
  let draftChanged = false;
  const setup = document.getElementById('setup');
  // Settings and setup share a panel. Mark edits conservatively so a
  // reload never discards a custom word or other selections.
  const markDraft = () => { draftChanged = true; };
  setup.addEventListener('input', markDraft);
  setup.addEventListener('change', markDraft);
  setup.addEventListener('click', event => {
    if (event.target.closest('#difficultyButtons button')) markDraft();
  });
  document.getElementById('categoryCards').addEventListener('click', markDraft);

  const safeToReload = () => !document.hidden && !draftChanged &&
    !document.body.classList.contains('playing');
  const announceReady = () => {
    checkButton.textContent = 'Apply update';
    status.textContent = 'An update is ready.';
  };
  workers.addEventListener('controllerchange', () => {
    const next = workers.controller;
    const replaced = controller && next && controller !== next;
    controller = next;
    if (!replaced) return; // First installation does not require a reload.
    updateReady = true;
    announceReady();
    if (safeToReload() && !document.getElementById('home').hidden) location.reload();
  });

  function check() {
    if (document.hidden || !navigator.onLine) return Promise.resolve('offline');
    if (!pendingCheck) {
      pendingCheck = (async () => {
        registration ||= await workers.getRegistration(workerURL);
        if (registration?.scope !== scope) {
          registration = await workers.register(workerURL, {updateViaCache: 'none'});
        } else {
          await registration.update();
        }
        return registration.installing || registration.waiting ? 'working' : 'checked';
      })().catch(() => 'error').finally(() => { pendingCheck = null; });
    }
    return pendingCheck;
  }

  checkButton.addEventListener('click', async () => {
    if (updateReady) {
      if (safeToReload()) location.reload();
      else status.textContent = 'Update ready. Reopen the app after you finish.';
      return;
    }
    status.textContent = 'Checking for updates…';
    const result = await check();
    if (updateReady) return;
    status.textContent = {
      offline: 'Connect to the internet to check for updates.',
      error: 'Could not check for updates. Try again.',
      working: 'Preparing the update…',
      checked: 'No update found.'
    }[result];
  });

  // The daily check is a fallback, never a throttle on startup or resume.
  check();
  window.addEventListener('pageshow', check);
  window.addEventListener('online', check);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) check();
  });
  setInterval(check, day);
})();
