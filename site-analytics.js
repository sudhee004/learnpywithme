"use strict";

// Only count known lessons, practice questions and sheet topics.
// Keep editor text, search terms and unrecognised fragments out.
(() => {
  if (location.hostname !== "learnpywithme.vercel.app") return;

  function startAnalytics() {
    window.va = window.va || function () {
      (window.vaq = window.vaq || []).push(arguments);
    };
    window.va("beforeSend", event => {
      const url = new URL(event.url);
      return { ...event, url: url.origin + url.pathname };
    });
    const script = document.createElement("script");
    script.src = "/_vercel/insights/script.js";
    script.dataset.disableAutoTrack = "1";
    document.head.appendChild(script);

    let lastPath;
    function trackPage() {
      const [section, second, third] = location.hash.slice(1).split("/");
      let path;
      if (section === "practice") {
        const problem = practiceProblems.find(item => item.id === second);
        path = "practice" + (problem ? "/" + problem.id : "");
      } else if (section === "cheatsheets") {
        const level = Object.hasOwn(sheetLevels, second) ? sheetLevels[second] : sheetLevels.beginner;
        const topicId = level === sheetLevels.beginner ? second : third;
        const topic = level.topics.find(item => item.id === topicId);
        path = level.home.slice(1) + (topic ? "/" + topic.id : "");
      } else {
        const lesson = lessons.find(item => "#" + item.id === location.hash) || lessons[0];
        path = "learn/" + lesson.id;
      }
      if (lastPath === path) return;
      lastPath = path;
      window.va("pageview", { path: "/" + path, route: "/" + path });
    }
    trackPage();
    window.addEventListener("hashchange", trackPage);
  }

  document.addEventListener("DOMContentLoaded", startAnalytics, { once: true });
})();
