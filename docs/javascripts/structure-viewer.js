// POSCAR 파일을 읽어 3D 구조를 그린다. (3Dmol.js 사용)
// 사용법: <div class="structure-viewer" data-poscar="../structures/mgo.vasp" markdown> 대체 그림 </div>
(function () {
  var LIBRARY = "https://cdn.jsdelivr.net/npm/3dmol@2.5.5/build/3Dmol-min.js";

  // 원소별 색과 반지름 (Å). VESTA 그림과 비슷하게 맞춤
  var ELEMENTS = {
    Mg: { color: "#fb7b15", radius: 0.55 },
    O: { color: "#fe0300", radius: 0.32 }
  };
  var BOND_LENGTH = 2.3; // 이 거리(Å)보다 가까운 원자끼리 결합으로 표시
  var EPS = 1e-6;

  function loadLibrary() {
    if (window.$3Dmol) return Promise.resolve();
    if (!loadLibrary.promise) {
      loadLibrary.promise = new Promise(function (resolve, reject) {
        var script = document.createElement("script");
        script.src = LIBRARY;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    return loadLibrary.promise;
  }

  function parsePoscar(text) {
    var lines = text.split(/\r?\n/).map(function (l) { return l.trim(); });
    var scale = parseFloat(lines[1]);
    var lattice = [2, 3, 4].map(function (i) {
      return lines[i].split(/\s+/).map(function (x) { return parseFloat(x) * scale; });
    });
    var names = lines[5].split(/\s+/);
    var counts = lines[6].split(/\s+/).map(Number);
    var direct = /^d/i.test(lines[7]);
    var atoms = [];
    var row = 8;
    names.forEach(function (name, n) {
      for (var k = 0; k < counts[n]; k++, row++) {
        var p = lines[row].split(/\s+/).slice(0, 3).map(parseFloat);
        atoms.push({ element: name, frac: direct ? p : toFrac(p, lattice) });
      }
    });
    return { lattice: lattice, atoms: atoms };
  }

  function toCart(f, lattice) {
    return [0, 1, 2].map(function (j) {
      return f[0] * lattice[0][j] + f[1] * lattice[1][j] + f[2] * lattice[2][j];
    });
  }

  // 직교 격자만 다루므로 Cartesian 좌표는 축 길이로 나누어 비율로 바꾼다.
  function toFrac(p, lattice) {
    return [0, 1, 2].map(function (i) { return p[i] / lattice[i][i]; });
  }

  // 격자 경계(좌표 0)에 있는 원자를 반대쪽 경계(좌표 1)에도 그려 단위격자를 채운다.
  function fillCell(atoms) {
    var out = [];
    atoms.forEach(function (atom) {
      var options = atom.frac.map(function (x) {
        x = ((x % 1) + 1) % 1;
        return Math.abs(x) < EPS ? [0, 1] : [x];
      });
      options[0].forEach(function (a) {
        options[1].forEach(function (b) {
          options[2].forEach(function (c) {
            out.push({ element: atom.element, frac: [a, b, c] });
          });
        });
      });
    });
    return out;
  }

  function vec(p) { return { x: p[0], y: p[1], z: p[2] }; }

  function draw(viewer, structure) {
    var atoms = fillCell(structure.atoms).map(function (atom) {
      return { element: atom.element, pos: toCart(atom.frac, structure.lattice) };
    });

    atoms.forEach(function (atom) {
      var style = ELEMENTS[atom.element] || { color: "#999999", radius: 0.4 };
      viewer.addSphere({ center: vec(atom.pos), radius: style.radius, color: style.color });
    });

    // 결합: 가운데에서 나누어 양쪽 원자의 색으로 칠한다.
    for (var i = 0; i < atoms.length; i++) {
      for (var j = i + 1; j < atoms.length; j++) {
        var a = atoms[i].pos, b = atoms[j].pos;
        var d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
        if (atoms[i].element === atoms[j].element || d > BOND_LENGTH) continue;
        var mid = [0, 1, 2].map(function (k) { return (a[k] + b[k]) / 2; });
        [[a, atoms[i]], [b, atoms[j]]].forEach(function (end) {
          viewer.addCylinder({
            start: vec(end[0]), end: vec(mid), radius: 0.06,
            color: (ELEMENTS[end[1].element] || {}).color || "#999999", fromCap: 1
          });
        });
      }
    }

    // 단위격자의 모서리 12개
    var corners = [];
    [0, 1].forEach(function (a) { [0, 1].forEach(function (b) { [0, 1].forEach(function (c) {
      corners.push([a, b, c]);
    }); }); });
    corners.forEach(function (p, i) {
      corners.forEach(function (q, j) {
        var diff = Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]);
        if (j > i && diff === 1) {
          viewer.addCylinder({
            start: vec(toCart(p, structure.lattice)), end: vec(toCart(q, structure.lattice)),
            radius: 0.02, color: "#8a8f98"
          });
        }
      });
    });
  }

  function button(label, onClick) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.addEventListener("click", onClick);
    return b;
  }

  function setup(container) {
    if (container.dataset.ready) return;
    container.dataset.ready = "1";
    var url = new URL(container.dataset.poscar, document.baseURI);

    Promise.all([loadLibrary(), fetch(url).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    })]).then(function (results) {
      var structure = parsePoscar(results[1]);
      var fallback = container.innerHTML;
      container.innerHTML = "";

      var stage = document.createElement("div");
      stage.className = "structure-viewer__stage";
      container.appendChild(stage);

      // 휠은 페이지 스크롤에 쓰고, Ctrl+휠일 때만 확대/축소
      stage.addEventListener("wheel", function (e) {
        if (!e.ctrlKey) e.stopPropagation();
      }, true);

      var viewer;
      try {
        viewer = $3Dmol.createViewer(stage, { backgroundColor: "white", backgroundAlpha: 0, antialias: true });
      } catch (err) {
        container.innerHTML = fallback; // WebGL을 쓸 수 없으면 원래 그림 표시
        return;
      }
      draw(viewer, structure);
      viewer.zoomTo();
      // VESTA 그림처럼 c축이 위를 향하고, 위와 옆에서 조금 비스듬히 보이도록
      viewer.rotate(-90, "vx");
      viewer.rotate(-25, "vy");
      viewer.rotate(15, "vx");
      viewer.zoom(1.05); // 어느 방향으로 돌려도 잘리지 않는 크기
      viewer.render();
      var home = viewer.getView();

      var spinning = false;
      var controls = document.createElement("div");
      controls.className = "structure-viewer__controls";
      var spin = button("자동 회전", function () {
        spinning = !spinning;
        viewer.spin(spinning ? "y" : false, 0.6);
        spin.setAttribute("aria-pressed", String(spinning));
      });
      spin.setAttribute("aria-pressed", "false");
      controls.appendChild(button("처음 방향", function () {
        viewer.setView(home);
        viewer.render();
      }));
      controls.appendChild(spin);
      container.appendChild(controls);

      var hint = document.createElement("p");
      hint.className = "structure-viewer__hint";
      hint.textContent = "드래그: 회전 · Ctrl + 휠: 확대/축소";
      container.appendChild(hint);
    }).catch(function () {
      // 라이브러리나 파일을 불러오지 못하면 원래 그림을 그대로 둔다.
    });
  }

  function init() {
    document.querySelectorAll(".structure-viewer[data-poscar]").forEach(setup);
  }

  if (window.document$ && window.document$.subscribe) {
    window.document$.subscribe(init);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
