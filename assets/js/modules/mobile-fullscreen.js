/* ==========================================================================
   MOBILE LANDSCAPE FULLSCREEN MODULE (Campus Life Reels)
   ========================================================================== */
(function () {
  const stage = document.getElementById("clStage");
  const stageVideo = document.getElementById("clStageVideo");
  const mobileFsBtn = document.getElementById("clMobileFullscreenBtn");
  const exitFsBtn = document.getElementById("clExitFullscreenBtn");

  if (!stage && !stageVideo) return;

  function enterLandscapeFullscreen() {
    const target = stage || stageVideo;
    if (!target) return;
    let locked = false;
    try {
      if (screen.orientation && typeof screen.orientation.lock === "function") {
        const p = screen.orientation.lock("landscape");
        if (p && typeof p.catch === "function") p.catch(() => {});
        locked = true;
      }
    } catch (_) {}

    if (target.requestFullscreen) {
      target.requestFullscreen().catch(() => {
        target.classList.add("is-landscape-fs");
        document.body.style.overflow = "hidden";
      });
      if (!locked) {
        target.classList.add("is-landscape-fs");
        document.body.style.overflow = "hidden";
      }
    } else if (target.webkitRequestFullscreen) {
      target.webkitRequestFullscreen();
    } else if (stageVideo && stageVideo.webkitEnterFullscreen) {
      stageVideo.webkitEnterFullscreen();
    } else {
      target.classList.add("is-landscape-fs");
      document.body.style.overflow = "hidden";
    }
  }

  function exitLandscapeFullscreen() {
    if (stage) stage.classList.remove("is-landscape-fs");
    document.body.style.overflow = "";
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    try {
      if (screen.orientation && typeof screen.orientation.unlock === "function") {
        screen.orientation.unlock();
      }
    } catch (_) {}
  }

  if (mobileFsBtn) {
    mobileFsBtn.addEventListener("click", enterLandscapeFullscreen);
  }
  if (exitFsBtn) {
    exitFsBtn.addEventListener("click", exitLandscapeFullscreen);
  }

  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) {
      if (stage) stage.classList.remove("is-landscape-fs");
      document.body.style.overflow = "";
      try {
        if (screen.orientation && typeof screen.orientation.unlock === "function") {
          screen.orientation.unlock();
        }
      } catch (_) {}
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && stage && stage.classList.contains("is-landscape-fs")) {
      exitLandscapeFullscreen();
    }
  });
})();
