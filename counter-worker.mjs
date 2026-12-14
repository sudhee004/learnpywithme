import { loadPyodide } from "./vendor/pyodide/pyodide.mjs";

self.onmessage = async ({data}) => {
  try {
    const {source, replies, inspectQueue, practice} = typeof data === "string" ? {source:data} : data;
    const base = new URL("./vendor/pyodide/", import.meta.url).href;
    const [python, runner] = await Promise.all([
      loadPyodide({indexURL: base}),
      fetch(new URL("./counter-runner.py", import.meta.url), {cache:"no-cache"}).then(response => {
        if (!response.ok) throw new Error("Lesson runner unavailable");
        return response.text();
      })
    ]);
    python.globals.set("learner_source", source);
    python.globals.set("learner_replies_json", JSON.stringify(replies ?? null));
    python.globals.set("inspect_queue", Boolean(inspectQueue));
    python.globals.set("is_practice", Boolean(practice));
    python.runPython(runner);
    self.postMessage({kind:"ready"});
    const result = await python.runPythonAsync("await browser_result()");
    self.postMessage({kind:"result", result:JSON.parse(result)});
  } catch {
    self.postMessage({kind:"unavailable"});
  }
};
