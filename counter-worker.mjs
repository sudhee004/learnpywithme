import { loadPyodide } from "./vendor/pyodide/pyodide.mjs";

self.onmessage = async ({data: source}) => {
  try {
    const base = new URL("./vendor/pyodide/", import.meta.url).href;
    const [python, runner] = await Promise.all([
      loadPyodide({indexURL: base}),
      fetch(new URL("./counter-runner.py", import.meta.url), {cache:"no-cache"}).then(response => {
        if (!response.ok) throw new Error("Lesson runner unavailable");
        return response.text();
      })
    ]);
    python.globals.set("learner_source", source);
    self.postMessage({kind:"ready"});
    const result = python.runPython(runner);
    self.postMessage({kind:"result", result:JSON.parse(result)});
  } catch {
    self.postMessage({kind:"unavailable"});
  }
};
