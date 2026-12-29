// Animated pictures for Urban Informatics, drawn from the project's own data and scores.
(function () {
    "use strict";
    var P = window.Pictures, INK = P.INK, MUTED = P.MUTED, LINE = P.LINE, BLUE = P.BLUE, GREEN = P.GREEN, ORANGE = P.ORANGE;
    var add = P.add, set = P.set, say = P.say, part = P.part, mix = P.mix, pale = P.pale, thousands = P.thousands;
    var DATA = {"hum":[[null,null,null,null,null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null,null,null,null,74.8],[76.7,75.2,75.3,70.4,63.7,69.1,70.1,74.9,74.7,71.2,75.6,86.0],[78.3,73.3,73.8,56.1,61.6,67.5,76.2,73.1,69.6,76.3,88.6,88.3],[84.1,82.9,78.7,66.9,57.2,71.0,75.9,72.5,73.1,82.0,84.4,83.5],[84.3,81.1,76.4,66.2,56.2,67.3,72.5,66.3,69.1,67.9,82.0,80.3],[77.7,73.8,76.9,56.9,52.2,63.8,66.6,63.1,73.7,78.0,82.7,84.3],[78.0,77.6,76.9,66.9,54.1,54.0,63.3,62.6,76.9,81.7,81.8,81.7],[82.2,77.6,76.2,65.8,56.5,62.0,68.3,65.7,64.5,69.1,77.8,83.3],[83.8,73.6,66.0,59.6,52.2,53.7,56.1,67.6,64.2,74.5,78.5,78.4],[76.5,74.9,77.3,77.7,70.0,62.5,72.1,73.7,69.1,72.8,80.1,82.2],[84.4,75.8,73.9,71.9,52.5,64.0,67.8,72.0,68.5,80.9,79.5,86.5],[84.2,81.3,73.1,62.8,67.1,66.5,73.0,70.4,67.1,63.1,86.5,86.8],[77.5,73.5,71.2,65.8,44.6,60.2,64.1,72.4,74.4,73.5,null,null]],"mean":[80.6,76.7,74.6,65.6,57.3,63.5,68.8,69.5,70.4,74.3,81.6,83.2]};

    // Reddit posts: found, cleaned, analysed. One dot = 25 posts -------------------------

    function posts(svg) {
        var eras = [["2009–13", 1705, 244, 244], ["2014–19", 1222, 1222, 1222], ["2020–21", 2453, 2453, 1047], ["2022–23", 3032, 3032, 3032], ["2024–25", 1976, 1976, 1976]];
        var base = 384, dots = [];
        var total = add(svg, "text", { x: 24, y: 50, "font-size": 44, "font-weight": 700 });
        var note = add(svg, "text", { x: 24, y: 84, "font-size": 21, "class": "soft" });
        add(svg, "path", { d: "M20 " + base + "H580", stroke: LINE, "stroke-width": 3 });
        eras.forEach(function (era, column) {
            var left = 22 + column * 114, many = Math.round(era[1] / 25);
            for (var i = 0; i < many; i++) {
                dots.push({
                    node: add(svg, "circle", { r: 5 }), column: column,
                    x: left + 6 + i % 8 * 12.4, y: base - 10 - Math.floor(i / 8) * 12.4,
                    start: 0.2 + column * 0.25 + i * 0.011,
                    // Dots above the kept share leave at step 1 (off-topic) or step 2 (COVID only)
                    leaves: i >= Math.round(era[2] / 25) ? 3.4 : i >= Math.round(era[3] / 25) ? 6.2 : 0,
                    late: (i % 13) * 0.05
                });
            }
            add(svg, "text", { x: left + 49, y: 418, "text-anchor": "middle", "font-size": 20 }, era[0]);
        });
        return {
            length: 9.5,
            draw: function (time) {
                var first = part(time, 3.4, 4.8), second = part(time, 6.2, 7.6);
                say(total, thousands(10388 * part(time, 0.2, 2.6) - 1461 * first - 1406 * second) + " posts");
                say(note, time < 3.2 ? "Collected from Reddit. Each dot is 25 posts." : time < 6 ? "Remove posts that are off topic" : time < 8 ? "Remove posts only about COVID-19" : "Ready to analyse");
                dots.forEach(function (dot) {
                    var shown = part(time, dot.start, dot.start + 0.4);
                    var marked = dot.leaves ? part(time, dot.leaves - 0.7, dot.leaves - 0.2) : 0;
                    var gone = dot.leaves ? part(time, dot.leaves + dot.late, dot.leaves + dot.late + 0.8) : 0;
                    set(dot.node, {
                        cx: dot.x, cy: dot.y - (1 - shown) * 60 - gone * 30, opacity: shown * (1 - gone),
                        fill: marked > 0.5 ? ORANGE : "#6b4fe0"
                    });
                });
            }
        };
    }

    // Missing weather readings: each gap gets that month's average from the other years ----

    function gaps(svg) {
        var rows = DATA.hum, left = 74, top = 82, wide = 42, tall = 17;
        function shade(value) { return pale(BLUE, 0.08 + (value - 45) / 45 * 0.82); }
        var title = add(svg, "text", { x: 24, y: 30, "font-size": 23, "font-weight": 700 });
        "JFMAMJJASOND".split("").forEach(function (letter, m) {
            add(svg, "text", { x: left + m * wide + wide / 2, y: 70, "text-anchor": "middle", "font-size": 19, "class": "soft" }, letter);
        });
        var cells = [];
        rows.forEach(function (row, r) {
            if (r % 5 === 0) add(svg, "text", { x: 64, y: top + r * tall + 15, "text-anchor": "end", "font-size": 19, "class": "soft" }, String(2010 + r));
            row.forEach(function (value, m) {
                var x = left + m * wide, y = top + r * tall;
                var cell = { r: r, m: m, value: value, x: x, y: y, node: add(svg, "rect", { x: x + 1, y: y + 1, width: wide - 2, height: tall - 2, rx: 2 }) };
                if (value === null) set(cell.node, { stroke: "#b7c2d9", "stroke-dasharray": "3 3", fill: "#fff" });
                cells.push(cell);
            });
        });
        // The averages, drawn last so they pass over the grid
        var line = add(svg, "text", { x: 64, y: 388, "text-anchor": "end", "font-size": 19 }, "Mean");
        var means = DATA.mean.map(function (value, m) {
            return add(svg, "rect", { x: left + m * wide + 1, y: 373, width: wide - 2, height: tall + 3, rx: 2, fill: shade(value), stroke: ORANGE, "stroke-width": 2.5 });
        });
        var copies = cells.filter(function (cell) { return cell.value === null; }).map(function (cell) {
            return { cell: cell, node: add(svg, "rect", { x: cell.x + 2, width: wide - 4, height: tall - 4, rx: 2, fill: shade(DATA.mean[cell.m]), stroke: ORANGE, "stroke-width": 2 }) };
        });
        [["Drier", 74, 45], ["", 0, 52], ["", 0, 59], ["", 0, 66], ["", 0, 73], ["", 0, 80], ["", 0, 87]].forEach(function (step, i) {
            add(svg, "rect", { x: 130 + i * 24, y: 411, width: 24, height: 18, fill: shade(step[2]) });
        });
        add(svg, "text", { x: 74, y: 427, "font-size": 19, "class": "soft" }, "Drier");
        add(svg, "text", { x: 310, y: 427, "font-size": 19, "class": "soft" }, "More humid");
        add(svg, "rect", { x: 454, y: 412, width: 24, height: 16, rx: 2, fill: "#fff", stroke: ORANGE, "stroke-width": 2.5 });
        add(svg, "text", { x: 486, y: 427, "font-size": 19, "class": "soft" }, "Filled in");
        return {
            length: 9.5,
            draw: function (time) {
                say(title, time < 2.6 ? "Humidity in Winnipeg, month by month" : time < 5.4 ? "Average each month over the years on record" : "Fill each gap with that month’s average");
                cells.forEach(function (cell) {
                    var shown = part(time, 0.1 + cell.r * 0.09, 0.5 + cell.r * 0.09);
                    var read = cell.value !== null && time > 2.8 + cell.m * 0.17 && time < 3.2 + cell.m * 0.17;
                    set(cell.node, { opacity: shown });
                    if (cell.value !== null) set(cell.node, { fill: read ? "#fbc3a4" : shade(cell.value) });
                });
                set(line, { opacity: part(time, 2.6, 2.9) });
                means.forEach(function (node, m) { set(node, { opacity: part(time, 3.1 + m * 0.17, 3.4 + m * 0.17) }); });
                copies.forEach(function (copy) {
                    var start = 5.6 + copy.cell.m * 0.16 + copy.cell.r % 4 * 0.12, moved = part(time, start, start + 0.9);
                    set(copy.node, { y: mix(375, copy.cell.y + 2, moved), opacity: moved > 0 ? 1 : 0 });
                });
            }
        };
    }

    // VADER: clean the post, score the words, add them up, turn the sum into a label --------

    function vader(svg) {
        function chip(x, y, width, text) {
            var group = add(svg, "g", {});
            var box = add(group, "rect", { x: x, y: y, width: width, height: 36, rx: 9 });
            var words = add(group, "text", { x: x + width / 2, y: y + 25, "text-anchor": "middle", "font-size": 22 }, text);
            return { group: group, box: box, words: words };
        }
        var plain = "#edf1fa";
        var others = [[24, 14, 48, "My", "my"], [78, 14, 58, "bike"], [142, 14, 54, "was"], [278, 14, 118, "downtown"], [24, 58, 80, "Police", "police"], [110, 58, 62, "were"]].map(function (word) {
            var made = chip(word[0], word[1], word[2], word[3]);
            made.box.setAttribute("fill", plain);
            made.raw = word[3];
            made.clean = word[4] || word[3];
            return made;
        });
        var stolen = chip(202, 14, 70, "stolen"), bang = chip(402, 14, 36, "!!"), very = chip(178, 58, 56, "very"), helpful = chip(240, 58, 84, "helpful");
        var link = chip(330, 58, 246, "https://example.com");
        link.box.setAttribute("fill", "#fbd3bd");

        // Bars for the words that count, left = negative, right = positive
        var middle = 340, unit = 82;
        var rows = [["stolen", 128, 0, -2.2, "−2.2", 2.6], ["very helpful", 164, 0, 2.093, "+2.1", 3.9], ["!!", 200, 0, -0.584, "−0.6", 5.2]].map(function (row) {
            var group = add(svg, "g", {});
            return {
                group: group, row: row, name: add(group, "text", { x: 24, y: row[1] + 20, "font-size": 21 }, row[0]),
                bar: add(group, "rect", { y: row[1], height: 27, rx: 4, fill: row[3] < 0 ? ORANGE : GREEN }),
                value: add(group, "text", { y: row[1] + 20, "font-size": 21, "font-weight": 600, "text-anchor": row[3] < 0 ? "end" : "start" })
            };
        });
        var axis = add(svg, "path", { d: "M" + middle + " 120V234", stroke: "#8a97b3", "stroke-width": 2 });

        // The scale from -1 to +1, with VADER's cut-offs at -0.05 and +0.05
        var scale = add(svg, "g", {});
        function place(score) { return 300 + score * 260; }
        add(scale, "rect", { x: 40, y: 280, width: 247, height: 16, rx: 5, fill: "#f9c2a5" });
        add(scale, "rect", { x: 287, y: 280, width: 26, height: 16, fill: "#d5dbe8" });
        add(scale, "rect", { x: 313, y: 280, width: 247, height: 16, rx: 5, fill: "#a9d9b0" });
        add(scale, "text", { x: 40, y: 320, "font-size": 19, "class": "soft" }, "−1 negative");
        add(scale, "text", { x: 560, y: 320, "font-size": 19, "text-anchor": "end", "class": "soft" }, "positive +1");
        var marker = add(scale, "circle", { cy: 288, r: 12, fill: INK, stroke: "#fff", "stroke-width": 3 });
        var result = add(scale, "text", { y: 264, "text-anchor": "middle", "font-size": 23, "font-weight": 700 });

        // All 7,521 posts: share of each label
        var shares = [["Crime posts", 344, 0.570, 0.081], ["Weather posts", 382, 0.263, 0.223]].map(function (row) {
            var group = add(svg, "g", {});
            add(group, "text", { x: 24, y: row[1] + 21, "font-size": 20 }, row[0]);
            return { row: row, group: group, parts: [ORANGE, "#c3cbdc", "#5fbf6d"].map(function (colour) {
                return add(group, "rect", { y: row[1], height: 30, fill: colour });
            }), text: add(group, "text", { x: 178, y: row[1] + 22, "font-size": 20, "font-weight": 600 }, Math.round(row[2] * 100) + "% negative") };
        });

        return {
            length: 13,
            draw: function (time) {
                var cleaned = time > 1.4, scoring = part(time, 2.2, 2.6);
                others.forEach(function (word) {
                    say(word.words, cleaned ? word.clean : word.raw);
                    set(word.group, { opacity: 1 - 0.55 * scoring });
                });
                set(link.group, { opacity: 1 - part(time, 1, 1.7), transform: "translate(0 " + -20 * part(time, 1, 1.7) + ")" });
                set(stolen.box, { fill: time > 2.6 ? "#f9b592" : plain });
                set(helpful.box, { fill: time > 3.9 ? "#a5dbad" : plain });
                set(very.box, { fill: time > 4.5 ? "#a5dbad" : plain });
                set(bang.box, { fill: time > 5.2 ? "#f9b592" : plain });
                set(axis, { opacity: scoring });
                rows.forEach(function (item, i) {
                    var row = item.row, grown = part(time, row[5], row[5] + 0.5), value = row[3] * grown;
                    // "helpful" is +1.8 until "very" boosts it to +2.1
                    if (i === 1) value = 1.8 * grown + 0.293 * part(time, 4.5, 4.9);
                    var width = Math.abs(value) * unit;
                    set(item.group, { opacity: grown > 0 ? 1 : 0 });
                    set(item.bar, { x: value < 0 ? middle - width : middle, width: width });
                    set(item.value, { x: middle + (value < 0 ? -width - 8 : width + 8) });
                    say(item.name, i === 1 && time < 4.5 ? "helpful" : row[0]);
                    say(item.value, i === 1 && time < 4.7 ? "+1.8" : row[4]);
                });
                set(scale, { opacity: part(time, 6.2, 6.7) });
                var moved = part(time, 6.9, 7.9), score = -0.18 * moved;
                marker.setAttribute("cx", place(score));
                result.setAttribute("x", place(score));
                say(result, moved < 1 ? "Total −0.7, scaled" : "−0.18, negative");
                shares.forEach(function (item, i) {
                    var grown = part(time, 9 + i * 0.4, 10 + i * 0.4), full = 400 * grown, a = item.row[2] * full, b = item.row[3] * full;
                    set(item.group, { opacity: part(time, 8.8, 9.1) });
                    set(item.parts[0], { x: 170, width: a });
                    set(item.parts[1], { x: 170 + a, width: b });
                    set(item.parts[2], { x: 170 + a + b, width: full - a - b });
                    set(item.text, { opacity: part(time, 9.8 + i * 0.4, 10.2 + i * 0.4) });
                });
            }
        };
    }

    P.start({ posts: posts, gaps: gaps, vader: vader });
})();
