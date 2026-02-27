// worker.js (module)

self.onmessage = (ev) => {
  const { pattern, flags, text, mode } = ev.data;

  const t0 = performance.now();
  try {
    // Build regex
    const re = new RegExp(pattern, flags);

    let matched = false;

    if (mode === "match") {
      matched = re.exec(text) !== null;
    } else {
      // "search" mode
      matched = re.test(text);
    }

    const t1 = performance.now();
    self.postMessage({
      matched,
      elapsedMs: t1 - t0,
      timedOut: false,
      error: ""
    });
  } catch (e) {
    const t1 = performance.now();
    self.postMessage({
      matched: false,
      elapsedMs: t1 - t0,
      timedOut: false,
      error: (e && e.message) ? e.message : String(e)
    });
  }
};