/* E-PORTFOLIO SCRIPT
   1. Pixel art    2. Scroll reveal    3. Menu highlight + progress bar*/
(function () {

  /* 1. PIXEL ART Each picture is a 12 x 12 grid of letters. Each letter is one color. */
  var COLORS = {
    K: "#12332b",  /*outline*/
    D: "#1e8a6a",  /*forest */
    G: "#50c3a1",  /*green*/
    A: "#80e0d0",  /*aqua*/
    Y: "#f9c54e",  /*sun*/
    R: "#f94346",  /*coral*/
    W: "#ffffff"   /*white*/
  };

  var ART = {
    laptop: [
      "............",
      ".KKKKKKKKKK.",
      ".KAAAAAAAAK.",
      ".KAWWWAAAAK.",
      ".KAAAAAAYAK.",
      ".KAAAAAAAAK.",
      ".KKKKKKKKKK.",
      "KDDDDDDDDDDK",
      "KDDDKKKKDDDK",
      "KKKKKKKKKKKK",
      "............",
      "............"
    ],
    wifi: [
      "............",
      "..KKKKKKKK..",
      ".KGGGGGGGGK.",
      "KGGKKKKKKGGK",
      "KGK......KGK",
      "KK..KKKK..KK",
      "...KGGGGK...",
      "...KKKKKK...",
      "....KKKK....",
      "....KRRK....",
      "....KRRK....",
      "....KKKK...."
    ],
    lock: [
      "............",
      "...KKKKKK...",
      "..KWWWWWWK..",
      "..KWKKKKWK..",
      "..KWK..KWK..",
      "..KWK..KWK..",
      ".KKKKKKKKKK.",
      ".KYYYYYYYYK.",
      ".KYYYKKYYYK.",
      ".KYYYKKYYYK.",
      ".KYYYYYYYYK.",
      ".KKKKKKKKKK."
    ],
    cloud: [
      "............",
      "....KKKK....",
      "...KAAAAK...",
      ".KKKAAAAKKK.",
      "KAAAAAAAAAAK",
      "KAAWWAAAAAAK",
      "KAAAAAAAAAAK",
      ".KKKKKKKKKK.",
      "....KGGK....",
      "..KKKGGKKK..",
      "...KGGGGK...",
      "....KKKK...."
    ],
    book: [
      "............",
      ".KKKKKKKKKK.",
      "KWWWWKKWWWWK",
      "KWGGWKKWGGWK",
      "KWWWWKKWWWWK",
      "KWGGWKKWGGWK",
      "KWWWWKKWWWWK",
      "KWGGWKKWGGWK",
      "KDDDDKKDDDDK",
      ".KKKKKKKKKK.",
      "............",
      "............"
    ],
    robot: [
      ".....RR.....",
      ".....KK.....",
      "..KKKKKKKK..",
      "..KAAAAAAK..",
      "..KAKAAKAK..",
      "..KAAAAAAK..",
      "..KAKKKKAK..",
      "..KKKKKKKK..",
      ".KDDDDDDDDK.",
      "KKDDDYYDDDKK",
      ".KDDDDDDDDK.",
      ".KKK....KKK."
    ],
    ball: [
      "............",
      "...KKKKKK...",
      "..KRRKRRRK..",
      ".KRRRKRRRRK.",
      ".KRRRKRRRRK.",
      "KKKKKKKKKKKK",
      ".KRRRKRRRRK.",
      ".KRRRKRRRRK.",
      "..KRRKRRRK..",
      "...KKKKKK...",
      "............",
      "............"
    ],
    star: [
      ".....KK.....",
      ".....KK.....",
      "....KYYK....",
      "KKKKKYYKKKKK",
      ".KYYYYYYYYK.",
      "..KYYYYYYK..",
      "...KYYYYK...",
      "...KYYYYK...",
      "..KYYKKYYK..",
      "..KYK..KYK..",
      "..KK....KK..",
      "............"
    ],
    chip: [
      "..K.K..K.K..",
      ".KKKKKKKKKK.",
      ".KGGGGGGGGK.",
      "KKGDDDDDDGKK",
      ".KGDYYYYDGK.",
      "KKGDYYYYDGKK",
      ".KGDYYYYDGK.",
      "KKGDDDDDDGKK",
      ".KGGGGGGGGK.",
      ".KKKKKKKKKK.",
      "..K.K..K.K..",
      "............"
    ],
    terminal: [
      "............",
      ".KKKKKKKKKK.",
      ".KDDDDDDDDK.",
      ".KDGDDDDDDK.",
      ".KDDGDDDDDK.",
      ".KDGDDYYYDK.",
      ".KDDDDDDDDK.",
      ".KKKKKKKKKK.",
      "....KKKK....",
      "...KKKKKK...",
      "............",
      "............"
    ],
    gear: [
      ".....KK.....",
      "..KK.KK.KK..",
      "..KDKDDKDK..",
      "...KDDDDK...",
      ".KKDDKKDDKK.",
      "KDDDKAAKDDDK",
      "KDDDKAAKDDDK",
      ".KKDDKKDDKK.",
      "...KDDDDK...",
      "..KDKDDKDK..",
      "..KK.KK.KK..",
      ".....KK....."
    ],
    folder: [
      "............",
      ".KKKKK......",
      ".KYYYYKKKKK.",
      ".KYYYYYYYYK.",
      ".KKKKKKKKKK.",
      ".KGGGGGGGGK.",
      ".KGGGGGGGGK.",
      ".KGGGGGGGGK.",
      ".KGGGGGGGGK.",
      ".KKKKKKKKKK.",
      "............",
      "............"
    ],
    bulb: [
      "....KKKK....",
      "..KKYYYYKK..",
      ".KYYWYYYYYK.",
      ".KYWYYYYYYK.",
      ".KYYYYYYYYK.",
      ".KYYYYYYYYK.",
      "..KYYYYYYK..",
      "...KYYYYK...",
      "...KDDDDK...",
      "...KKKKKK...",
      "....KDDK....",
      ".....KK....."
    ],
    phone: [
      "............",
      "..KKKKKKKK..",
      "..KDDDDDDK..",
      "..KAAAAAAK..",
      "..KAWWAAAK..",
      "..KAAAAAAK..",
      "..KAAAYAAK..",
      "..KAAAAAAK..",
      "..KDDDDDDK..",
      "..KDDKKDDK..",
      "..KKKKKKKK..",
      "............"
    ],
    heart: [
      "............",
      "..KKK..KKK..",
      ".KRRRKKRRRK.",
      "KRWRRRRRRRRK",
      "KRRRRRRRRRRK",
      "KRRRRRRRRRRK",
      ".KRRRRRRRRK.",
      "..KRRRRRRK..",
      "...KRRRRK...",
      "....KRRK....",
      ".....KK.....",
      "............"
    ]
  };

  document.querySelectorAll("canvas[data-art]").forEach(function (canvas) {
    var grid = ART[canvas.dataset.art];
    var ctx = canvas.getContext("2d");
    grid.forEach(function (row, y) {
      row.split("").forEach(function (letter, x) {
        if (COLORS[letter]) {
          ctx.fillStyle = COLORS[letter];
          ctx.fillRect(x, y, 1, 1);
        }
      });
    });
  });


  /*2. SCROLL REVEAL Elements with class "reveal" appear when they scroll into view.*/
  var reveals = [].slice.call(document.querySelectorAll(".reveal"));

  /* Stagger siblings so groups (like the tiles) pop in one after another*/
  reveals.forEach(function (el) {
    var index = [].indexOf.call(el.parentNode.children, el);
    el.style.transitionDelay = Math.min(index, 8) * 70 + "ms";
  });

  /*Remove the stagger delay after the reveal so hover effects stay snappy*/
  function clearDelay(el) {
    setTimeout(function () { el.style.transitionDelay = ""; }, 1200);
  }

  if ("IntersectionObserver" in window) {
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          clearDelay(entry.target);
          watcher.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { watcher.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }


  /*3. MENU HIGHLIGHT + PROGRESS BAR */
  var links = [].slice.call(document.querySelectorAll(".menu a"));
  var sections = links.map(function (a) {
    return document.querySelector(a.getAttribute("href"));
  });
  var bar = document.querySelector(".progress");

  function onScroll() {
    var y = window.scrollY + 140;
    var current = 0;
    sections.forEach(function (section, i) {
      if (section.offsetTop <= y) { current = i; }
    });
    links.forEach(function (a, i) { a.classList.toggle("on", i === current); });

    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

})();
