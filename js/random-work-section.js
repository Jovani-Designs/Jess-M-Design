(function () {
  var COUNT = 3; // how many projects to show on each page load

  // The pool. Add as many projects as you like.
  // title = the two big lines, tags = the two light lines (same pattern as your markup)

  var projects = [
    {
      href: "/mini-game-casestudy.html", img: "/assets/img/banners/square-game.gif", alt: "game",
      title: ["Mini", " Games"], tags: ["Frontend", "Game Development"]
    },
    {
      href: "/doublebass-casestudy.html", img: "/assets/img/banners/square-double-bass.jpg",
      alt: "study abroad music italy double bass Symposium uga",
      title: ["Music", "Symposium"], tags: ["Frontend", "Web Design"]
    },
    {
      href: "/cupids-arrow-logo.html", img: "/assets/img/logos/black_tshirt.jpg", alt: "heart",
      title: ["Cupid's", "Arrow"], tags: ["Logo", "T Shirt Design"]
    },
    {
      href: "/Rhythm-Shine-dance.html", img: "/assets/img/banners/square-ritmo-dance.jpg", alt: "dance",
      title: ["Rhythm &", "Shine"], tags: ["Dance Studio", "Web Dev"]
    },
    {
      href: "/salsa-app.html", img: "/assets/img/salsa_app/salsa-app-square.png", alt: "salsa app",
      title: ["Salsa", "Dance App"], tags: ["UX Design", "UI Design"]
    },
    {
      href: "/Yanis-Marshall.html", img: "/assets/img/banners/square-yanis.jpg", alt: "yanis marshall",
      title: ["Yanis ", " Marshall"], tags: ["Camera", "Video Editing"]
    },
    {
      href: "/advance-auto=headlights.html", img: "/assets/img/advance-auto/headlights_square.png", alt: "headlights",
      title: ["Corporate", "Fortune 500"], tags: ["Web", "Ecommerce"]
    },
    {
      href: "/college-foundation.html", img: "/assets/img/banners/square-college.jpg", alt: "college",
      title: ["College", "Foundation"], tags: ["Web", "UX Design"]
    },
    {
      href: "/advance-auto-mobile-app.html", img: "/assets/img/advance-auto/mobile_app/AAP_UXUI_Design.png",
      alt: "advance-auto-parts",
      title: ["Corporate", "Mobile App"], tags: ["UI Design", "UX Design"]
    },
    {
      href: "/cut-bottles.html", img: "/assets/img/logos/wine_logo3-05 copy.jpg", alt: "cut bottles",
      title: ["Cut", " Bottles"], tags: ["Graphic Design", "Company Branding"]
    },
    {
      href: "/dentist-logo.html", img: "/assets/img/logos/dentist_logo.jpg", alt: "graphic design dentist logo",
      title: ["Dental ", "Logo"], tags: ["Graphic Design", "Branding"]
    },
    {
      href: "/construction-company.html", img: "/assets/img/banners/square-construction.jpg", alt: "construction",
      title: ["Construction", "Company"], tags: ["Freelance", "Web Dev"]
    },
    {
      href: "/Mambo-Dinamico.html", img: "/assets/img/banners/square-mambo-dinamico.jpg", alt: "mambo",
      title: ["Mambo", "Dinamico"], tags: ["Video", "Photo"]
    }
  ];



  // Fisher-Yates shuffle (unbiased, unlike sort(() => Math.random() - .5))
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text; // textContent, so "&" and "'" are safe
    return n;
  }

  function titles(lines, cls, wrapperCls) {
    var box = el("div", wrapperCls);
    lines.forEach(function (line) { box.appendChild(el("h3", "project-title-2 " + cls, line)); });
    return box;
  }

  function build(p) {
    var list = el("div", "w-dyn-list");
    var items = el("div", "w-dyn-items");
    items.setAttribute("role", "list");
    var item = el("div", "collection-item w-dyn-item");
    item.setAttribute("role", "listitem");
    var content = el("div", "project-content");

    var link = el("a", "project-wrapper-link w-inline-block");
    link.href = p.href;
    var img = el("img", "preview-photo-more");
    img.loading = "lazy";
    img.src = p.img;
    img.alt = p.alt || "";
    link.appendChild(img);
    // same as your Rhythm & Shine card: the four border pieces start collapsed
    ["left-part", "right-part", "top-part", "bottom-part"].forEach(function (c) {
      var part = el("div", c);
      if (c === "left-part" || c === "right-part") part.style.width = "0px";
      else part.style.height = "0px";
      link.appendChild(part);
    });

    var meta = el("div", "margin-20px make-0px");
    var flex = el("div", "project-flex");
    flex.appendChild(titles(p.title, "biger", "flex-pixel"));
    flex.appendChild(titles(p.tags, "lighter", "flex-pixel _2"));
    meta.appendChild(flex);

    content.appendChild(link);
    content.appendChild(meta);
    item.appendChild(content);
    items.appendChild(item);
    list.appendChild(items);

    // Bootstrap column wrapper (col-lg-4 = 3 per row; use "col-md-6 mb-4" for 2 per row)
    var col = el("div", "col-lg-4 mb-5");
    col.appendChild(list);
    return col;
  }

  var grid = document.getElementById("random-work");
  shuffle(projects.slice()).slice(0, COUNT).forEach(function (p) {
    grid.appendChild(build(p));
  });
})();