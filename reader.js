// Paper reader: shows a paper's pages on the site, with zoom and a full screen view.
(function () {
    "use strict";
    var STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 4];

    document.querySelectorAll("dialog.reader").forEach(function (reader) {
        var count = Number(reader.dataset.pages), size = reader.dataset.size.split("x"), zoom = 1;
        var box = reader.querySelector(".reader-pages"), sheet = document.createElement("div");
        var where = reader.querySelector(".reader-where"), out = reader.querySelector("[data-zoom=out]");
        var fit = reader.querySelector("[data-zoom=fit]"), into = reader.querySelector("[data-zoom=in]"), full = reader.querySelector(".reader-full");
        sheet.className = "reader-sheet";
        for (var i = 1; i <= count; i++) {
            var page = new Image(Number(size[0]), Number(size[1]));
            page.loading = "lazy";
            page.alt = "Page " + i + " of " + count;
            page.src = reader.dataset.folder + "/" + i + ".svg";
            sheet.appendChild(page);
        }
        box.appendChild(sheet);

        function showPage() {
            var middle = box.getBoundingClientRect().top + box.clientHeight / 2, now = 1;
            for (var i = 0; i < count; i++) if (sheet.children[i].getBoundingClientRect().top <= middle) now = i + 1;
            var text = "Page " + now + " of " + count;
            if (where.textContent !== text) where.textContent = text;
        }

        // Runs a change, then puts the same spot of the paper back under the same point of the box
        function keepPlace(change, x, y) {
            var a = sheet.getBoundingClientRect(), b = box.getBoundingClientRect();
            var middle = x === undefined;
            var across = ((middle ? b.left + box.clientWidth / 2 : x) - a.left) / a.width, down = ((middle ? b.top + box.clientHeight / 2 : y) - a.top) / a.height;
            var top = middle && box.scrollTop < 4;   // at the start, stay at the start
            if (top) down = (b.top - a.top) / a.height;
            change();
            a = sheet.getBoundingClientRect();
            b = box.getBoundingClientRect();
            box.scrollLeft += a.left + across * a.width - (middle ? b.left + box.clientWidth / 2 : x);
            box.scrollTop += a.top + down * a.height - (top ? b.top : middle ? b.top + box.clientHeight / 2 : y);
            showPage();
        }
        function setZoom(value, x, y) {
            value = Math.min(4, Math.max(0.5, value));
            keepPlace(function () {
                zoom = value;
                sheet.style.setProperty("--zoom", zoom);
            }, x, y);
            fit.textContent = Math.round(zoom * 100) + "%";
            out.disabled = zoom <= 0.5;
            into.disabled = zoom >= 4;
        }
        function step(way) {
            var next = way > 0 ? STEPS.filter(function (s) { return s > zoom + 0.01; })[0] : STEPS.filter(function (s) { return s < zoom - 0.01; }).pop();
            if (next) setZoom(next);
        }
        out.addEventListener("click", function () { step(-1); });
        into.addEventListener("click", function () { step(1); });
        fit.addEventListener("click", function () { setZoom(1); });
        box.addEventListener("scroll", showPage, { passive: true });
        box.addEventListener("keydown", function (event) {
            if (event.ctrlKey || event.metaKey || event.altKey) return;
            if (event.key === "+" || event.key === "=") step(1);
            else if (event.key === "-") step(-1);
            else if (event.key === "0") setZoom(1);
            else return;
            event.preventDefault();
        });

        // Trackpad pinch arrives as a wheel event with ctrl held
        box.addEventListener("wheel", function (event) {
            if (!event.ctrlKey) return;
            event.preventDefault();
            setZoom(zoom * Math.exp(-Math.max(-50, Math.min(50, event.deltaY)) * 0.01), event.clientX, event.clientY);
        }, { passive: false });

        // Two fingers on a touch screen
        var pinch = null;
        function spread(touches) { return Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY); }
        box.addEventListener("touchstart", function (event) {
            pinch = event.touches.length === 2 ? { apart: spread(event.touches), zoom: zoom } : null;
        }, { passive: true });
        box.addEventListener("touchmove", function (event) {
            if (!pinch || event.touches.length !== 2) return;
            event.preventDefault();
            setZoom(pinch.zoom * spread(event.touches) / pinch.apart, (event.touches[0].clientX + event.touches[1].clientX) / 2, (event.touches[0].clientY + event.touches[1].clientY) / 2);
        }, { passive: false });
        box.addEventListener("touchend", function () { pinch = null; });

        // Full screen: the same reader, reopened as a modal. Escape closes it.
        var spot = 0;
        function reopen(open) {
            spot = box.scrollTop / sheet.offsetHeight;
            var side = box.scrollLeft;
            open();
            box.scrollTop = spot * sheet.offsetHeight;
            box.scrollLeft = side;
            showPage();
        }
        function leave() {
            reopen(function () {
                if (reader.open) reader.close();
                reader.setAttribute("open", "");
                reader.setAttribute("role", "region");
            });
            full.textContent = "Full screen";
            full.focus({ preventScroll: true });
        }
        full.addEventListener("click", function () {
            if (reader.matches(":modal")) return leave();
            reopen(function () {
                reader.removeAttribute("open");
                reader.setAttribute("role", "dialog");
                reader.showModal();
            });
            full.textContent = "Close";
            full.focus({ preventScroll: true });
        });
        reader.addEventListener("cancel", function (event) {
            event.preventDefault();
            leave();
        });
        // Some browsers close on a second Escape without asking first
        reader.addEventListener("close", function () {
            if (!reader.open) { reader.setAttribute("open", ""); reader.setAttribute("role", "region"); full.textContent = "Full screen"; }
        });
        showPage();
    });
})();
