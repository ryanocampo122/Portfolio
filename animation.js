// Shared parts of every animated picture on this site: drawing helpers and the play/pause/replay bar.
// Every picture is a function of time, so it can be paused, replayed or dragged to any moment.
(function () {
    "use strict";

    var INK = "#14213d", MUTED = "#4b5875", LINE = "#c9d6ee", BLUE = "#1d4ed8";
    var GREEN = "#008a17", ORANGE = "#f47230";

    // Small helpers ---------------------------------------------------------------

    function add(parent, tag, attributes, text) {
        var node = document.createElementNS("http://www.w3.org/2000/svg", tag);
        for (var name in attributes) node.setAttribute(name, attributes[name]);
        if (text !== undefined) node.textContent = text;
        parent.appendChild(node);
        return node;
    }
    function set(node, attributes) {
        for (var name in attributes) node.setAttribute(name, attributes[name]);
    }
    function say(node, text) {
        if (node.textContent !== text) node.textContent = text;
    }
    // 0 before start, 1 after end, smooth in between
    function part(time, start, end) {
        var x = Math.min(1, Math.max(0, (time - start) / (end - start)));
        return x * x * (3 - 2 * x);
    }
    function mix(a, b, share) {
        return a + (b - a) * share;
    }
    // The colour mixed with white: share 1 = full colour
    function pale(colour, share) {
        return "rgb(" + [1, 3, 5].map(function (i) {
            return Math.round(mix(255, parseInt(colour.substr(i, 2), 16), share));
        }).join(",") + ")";
    }
    function thousands(number) {
        return String(Math.round(number)).replace(/\B(?=(\d{3})+$)/g, ",");
    }

    // Player: starts when the picture scrolls into view, then pause, replay or drag -----

    // Below 1 is slower: every picture plays at this share of its written pace
    var SPEED = 0.6;

    function start(makers) {
        var still = matchMedia("(prefers-reduced-motion: reduce)").matches;

        document.querySelectorAll("[data-viz]").forEach(function (holder) {
            var svg = add(holder, "svg", { viewBox: "0 0 600 440", role: "img", "aria-label": holder.getAttribute("data-label") });
            var picture = makers[holder.getAttribute("data-viz")](svg);
            var controls = document.createElement("div");
            controls.className = "viz-controls";
            var button = document.createElement("button");
            button.type = "button";
            var slider = document.createElement("input");
            slider.type = "range";
            slider.min = 0;
            slider.max = 1000;
            slider.setAttribute("aria-label", "Move through the animation");
            controls.appendChild(button);
            controls.appendChild(slider);
            holder.appendChild(controls);

            var time = still ? picture.length : 0, playing = false, before = 0;
            function show() {
                picture.draw(time);
                slider.value = time / picture.length * 1000;
                button.textContent = playing ? "Pause" : time >= picture.length ? "Replay" : "Play";
            }
            function tick(now) {
                if (!playing) return;
                // A hidden tab stops the clock, so never jump more than a tenth of a second
                time = Math.min(picture.length, time + SPEED * Math.min(0.1, (now - before) / 1000));
                before = now;
                if (time >= picture.length) playing = false;
                show();
                requestAnimationFrame(tick);
            }
            function play() {
                if (time >= picture.length) time = 0;
                playing = true;
                before = performance.now();
                requestAnimationFrame(tick);
            }
            button.addEventListener("click", function () {
                if (playing) { playing = false; show(); } else play();
            });
            slider.addEventListener("input", function () {
                playing = false;
                time = slider.value / 1000 * picture.length;
                show();
            });
            show();

            if (!still && "IntersectionObserver" in window) {
                var watcher = new IntersectionObserver(function (entries) {
                    if (entries[0].isIntersecting) {
                        watcher.disconnect();
                        if (time === 0) play();
                    }
                }, { threshold: 0.6 });
                watcher.observe(svg);
            }
        });
    }

    window.Pictures = {
        INK: INK, MUTED: MUTED, LINE: LINE, BLUE: BLUE, GREEN: GREEN, ORANGE: ORANGE,
        add: add, set: set, say: say, part: part, mix: mix, pale: pale, thousands: thousands, start: start
    };
})();
