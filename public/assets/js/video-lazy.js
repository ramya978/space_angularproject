(function () {
  function init() {
    const videos = document.querySelectorAll(".lazy-video:not([data-observed])");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target: video, isIntersecting }) => {
        if (isIntersecting) {
          // Load only once
          if (!video.dataset.loaded) {
            const source = document.createElement("source");
            source.src = video.dataset.video;
            source.type = "video/mp4";

            video.appendChild(source);
            video.dataset.loaded = "true";
            video.load();
          }

          // Angular adds the `muted` attribute after creating the element, which does not
          // actually mute it, so browsers block autoplay. Set the property before playing.
          video.muted = true;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, {
      rootMargin: "300px 0px",
      threshold: 0.01
    });

    videos.forEach(video => {
      video.dataset.observed = "true";
      observer.observe(video);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
