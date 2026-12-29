// Animated pictures of the three algorithms, drawn from recorded runs of the project's own models.
// Every picture is a function of time, so it can be paused, replayed or dragged to any moment.
(function () {
    "use strict";
    var DATA = {"ga":{"pops":[[[50,"any",10,2],[100,10,2,4],[50,"any",10,2],[50,"any",2,1],[100,"any",10,1],[200,10,5,4],[150,"any",2,4],[200,20,5,1],[100,20,2,1],[200,"any",5,2]],[[200,10,5,4],[100,10,2,4],[150,"any",10,4],[50,"any",10,4],[50,"any",2,4],[100,10,10,2],[150,"any",5,4],[100,10,2,4],[50,"any",10,2],[100,"any",10,4]],[[100,10,10,2],[200,10,5,4],[50,"any",10,4],[100,10,10,4],[100,10,10,4],[100,10,5,2],[200,10,10,4],[50,"any",10,4],[100,10,10,2],[50,30,10,4]],[[100,10,10,2],[100,10,10,2],[100,10,10,2],[50,10,10,4],[100,10,5,4],[200,10,10,4],[200,10,2,4],[100,10,10,2],[100,10,10,2],[100,10,10,1]],[[50,10,10,4],[100,10,10,2],[100,10,10,2],[100,10,10,2],[100,10,5,2],[100,10,10,2],[100,10,10,2],[100,10,10,2],[100,10,10,2],[50,10,10,4]]],"scores":[[0.96534,0.96788,0.96534,0.96015,0.96414,0.96803,0.96609,0.96239,0.96104,0.9644],[0.96803,0.96788,0.96654,0.96686,0.9663,0.96824,0.96609,0.96788,0.96534,0.96638],[0.96824,0.96803,0.96686,0.96816,0.96816,0.96763,0.96822,0.96686,0.96824,0.96685],[0.96824,0.96824,0.96824,0.9687,0.96788,0.96822,0.96803,0.96824,0.96824,0.96803],[0.9687,0.96824,0.96824,0.96824,0.96763,0.96824,0.96824,0.96824,0.96824,0.9687]],"mut":[[[1,0,0,0],[0,0,0,0],[0,0,0,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,1]],[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,1,0,0]],[[0,0,0,0],[1,0,0,0],[0,0,1,0],[0,0,0,0],[0,0,1,0],[0,0,0,0],[0,0,0,0],[0,0,0,1]],[[0,0,0,0],[0,0,0,0],[0,0,1,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],[[0,1,0,0],[0,0,0,0],[1,0,0,1],[0,0,0,0],[0,1,0,0],[0,0,0,0],[0,0,1,0],[0,0,0,1]]],"best":[50,10,10,4],"order":[[5,1,6,0,2,9,4,7,8,3],[5,0,7,1,3,2,9,4,6,8],[0,8,6,4,3,1,5,2,7,9],[3,0,1,2,7,8,5,9,6,4],[0,9,2,1,5,6,7,3,8,4]]},"rf":{"per":[1418,1311,1199,1253,1345,1271,1286,1327,1348,1256,1297,1363,1309,1211,1262,1291,1238,1390,1338,1309,1289,1283,1151,1351,1344,1355,1267,1323,1281,1265,1269,1343,1328,1142,1358,1279,1370,1339,1337,1304,1301,1264,1400,1343,1314,1364,1367,1327,1344,1270],"paths":[[[0,7.01,0],[0,8.2,1],[0,7.58,0]],[[0,6.86,0],[0,8.2,1],[0,7.54,0]],[[0,6.94,0],[0,8.21,1],[0,7.55,0]]],"pick":[0,2,9],"mean":1306},"xgb":{"w":[1.5,1.7,1.9,2.1,2.3,2.5,2.7,2.9,3.1,3.3,3.5,3.7,3.9,4.1,4.3,4.5,4.7,4.9,5.1,5.3,5.5,5.7,5.9,6.1,6.3,6.5,6.7,6.9,7.1,7.3,7.5,7.7,7.9,8.1,8.3,8.5,8.7,8.9,9.1,9.3,9.5,9.7,9.9,10.1,10.3,10.5],"steps":[[1,419,[570,570,570,570,570,570,570,570,570,570,570,570,570,588,588,588,588,588,588,610,610,610,610,610,637,637,637,637,665,665,665,692,692,692,719,719,719,738,738,738,738,738,738,738,738,738]],[2,378,[515,515,515,515,515,515,515,515,515,515,515,515,515,533,550,550,550,550,550,589,589,589,589,611,638,638,638,663,691,691,715,742,742,742,794,794,814,833,833,833,833,833,833,833,833,833]],[3,342,[465,465,465,465,465,465,465,465,465,465,465,465,478,496,513,513,513,513,529,569,569,569,569,611,638,638,638,684,712,712,757,785,785,808,859,859,899,918,918,918,918,918,918,918,918,918]],[5,305,[405,405,405,405,405,405,405,405,405,405,405,415,429,446,463,463,463,463,494,533,533,533,552,594,621,621,621,687,716,716,778,805,805,848,900,900,957,976,976,976,976,976,976,976,976,976]],[8,270,[345,345,345,345,345,345,345,345,345,345,345,356,369,386,403,417,417,417,448,487,501,501,519,562,605,605,605,681,709,723,785,812,812,875,926,926,1001,1020,1020,1020,1020,1020,1020,1020,1020,1020]],[12,187,[225,225,225,225,225,225,225,225,225,225,240,256,276,294,310,324,340,359,390,429,443,488,506,549,592,605,647,724,752,798,870,898,950,1012,1064,1103,1178,1208,1208,1208,1208,1208,1208,1208,1208,1208]],[20,114,[124,124,124,124,124,124,124,124,124,124,148,164,189,207,229,243,279,304,335,374,409,462,480,532,581,637,694,770,809,860,933,1006,1059,1138,1213,1263,1338,1368,1387,1387,1387,1387,1387,1387,1387,1387]],[30,67,[54,54,54,54,54,54,54,54,54,57,80,96,126,147,177,197,235,260,299,339,387,440,466,522,591,660,717,804,859,924,1001,1101,1153,1246,1320,1398,1490,1520,1543,1543,1543,1543,1543,1543,1543,1543]],[50,52,[19,19,19,19,19,19,19,19,21,34,59,78,108,129,158,179,219,244,284,326,377,430,465,535,604,676,735,822,878,958,1042,1152,1204,1299,1383,1463,1555,1590,1613,1621,1623,1626,1634,1636,1636,1636]]],"pts":[[8.3,1477],[8.6,1653],[5.7,460],[3.0,56],[7.7,1271],[2.0,-6],[6.7,639],[7.9,1270],[4.8,304],[3.2,-7],[1.7,-5],[7.5,974],[3.3,6],[7.8,1158],[3.4,-9],[8.7,1517],[2.6,-8],[5.1,331],[4.2,112],[5.3,515],[5.6,441],[3.8,-7],[4.1,160],[6.2,544],[4.0,135],[8.1,1430],[3.1,45],[4.8,240],[8.3,1596],[7.5,1018],[5.7,465],[4.8,294],[9.2,1707],[7.5,1199],[7.5,1255],[5.7,541],[4.6,245],[10.0,1715],[8.1,1405],[6.7,813],[7.6,1215],[3.4,28],[5.0,320],[8.8,1610],[2.3,-5],[6.0,424],[8.1,1370],[3.2,-6],[5.5,338],[8.5,1312],[2.7,-8],[5.9,464],[5.1,384],[2.8,-6],[4.0,97],[4.2,140],[7.7,1081],[6.7,800],[7.0,745],[5.3,348],[5.1,294],[6.8,779],[3.1,36],[2.9,-5],[6.3,631],[5.3,346],[3.1,31],[7.8,1159],[3.2,81],[4.9,316],[8.4,1385],[2.4,-5],[6.9,968],[5.0,246],[4.4,131],[6.8,792],[6.1,569],[8.2,1563],[2.7,-6],[6.8,823],[4.4,213],[5.7,429],[3.1,18],[7.0,885],[8.5,1653],[8.7,1722],[4.1,3],[6.3,512],[6.3,683],[4.0,172],[7.0,861],[4.2,139],[5.8,475],[5.6,470],[4.7,240],[2.2,-6],[2.8,-6],[7.4,1203],[5.9,421],[4.1,110],[8.8,1716],[5.0,306],[2.6,-5],[4.7,244],[8.3,1607],[8.4,1433],[5.2,298],[8.7,1584],[4.4,153],[3.2,-7],[5.2,312],[4.0,-8],[6.9,852],[5.0,254],[4.5,231],[6.8,751],[4.2,118],[2.9,-6],[4.7,247],[2.9,-6],[7.6,1095],[3.1,-3],[9.1,1693],[3.8,-9],[3.9,87],[5.6,410],[4.4,-6],[6.6,704],[5.7,429],[6.4,736]]}};

    var INK = "#14213d", MUTED = "#4b5875", LINE = "#c9d6ee", BLUE = "#1d4ed8";
    var GREEN = "#008a17", ORANGE = "#f47230";
    var GENES = ["#257de0", "#f47230", "#00b894", "#f2a600"];
    var GENE_NAMES = ["Trees", "Depth", "Split", "Leaf"];
    var GENE_VALUES = [[50, 100, 150, 200], [10, 20, 30, "any"], [2, 5, 10], [1, 2, 4]];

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

    // Random Forest: one reading goes down every tree, and the answers are averaged ----

    function forest(svg) {
        var data = DATA.rf, centres = [105, 300, 495], levels = [98, 142, 186, 230], spread = [44, 22, 11];
        var pills = [["Wind 8 m/s", 130], ["Direction 180°", 300], ["Temp. 28 °C", 470]].map(function (pill) {
            var group = add(svg, "g", {});
            add(group, "rect", { x: pill[1] - 80, y: 14, width: 160, height: 38, rx: 19, fill: "#dbe8fd" });
            add(group, "text", { x: pill[1], y: 40, "text-anchor": "middle", "font-size": 20, "font-weight": 600 }, pill[0]);
            return group;
        });

        var trees = centres.map(function (centre, t) {
            var spots = [];
            function grow(x, level, parent) {
                if (parent) add(svg, "path", { d: "M" + parent + "L" + x + " " + levels[level], stroke: "#a9d6b0", "stroke-width": 3 });
                if (level < 3) {
                    grow(x - spread[level], level + 1, x + " " + levels[level]);
                    grow(x + spread[level], level + 1, x + " " + levels[level]);
                }
                spots.push([x, level]);
            }
            grow(centre, 0, null);
            spots.forEach(function (spot) {
                add(svg, "circle", { cx: spot[0], cy: levels[spot[1]], r: [12, 10, 8, 7][spot[1]], fill: spot[1] === 3 ? "#5fbf6d" : "#cfead3" });
            });

            // The real turns this reading takes: left = yes, right = no
            var route = [[centre, levels[0]]], x = centre;
            data.paths[t].forEach(function (step, level) {
                x += step[2] ? -spread[level] : spread[level];
                route.push([x, levels[level + 1]]);
            });
            return {
                route: route,
                trail: add(svg, "path", { fill: "none", stroke: GREEN, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }),
                ball: add(svg, "circle", { r: 11, fill: BLUE, stroke: "#fff", "stroke-width": 3 }),
                label: add(svg, "text", { x: centre, y: 272, "text-anchor": "middle", "font-size": 21 })
            };
        });

        // One dot for each of the 50 trees, stacked where they agree
        var low = 1120, high = 1440, base = 408;
        function place(power) { return 30 + (power - low) / (high - low) * 540; }
        var piles = {}, dots = data.per.map(function (power) {
            var pile = Math.round(place(power) / 13);
            piles[pile] = (piles[pile] || 0) + 1;
            return { x: pile * 13, y: base - 8 - (piles[pile] - 1) * 13, node: add(svg, "circle", { r: 6, fill: "#5fbf6d", stroke: "#fff", "stroke-width": 1 }) };
        });
        var axis = add(svg, "g", {});
        add(axis, "path", { d: "M30 " + base + "H570", stroke: LINE, "stroke-width": 3 });
        add(axis, "text", { x: 30, y: 434, "font-size": 19, "class": "soft" }, "1,120 kW");
        add(axis, "text", { x: 570, y: 434, "font-size": 19, "text-anchor": "end", "class": "soft" }, "1,440 kW");
        add(axis, "text", { x: 30, y: 314, "font-size": 21, "class": "soft" }, "All 50 trees");
        var average = add(svg, "path", { stroke: BLUE, "stroke-width": 5, "stroke-linecap": "round" });
        var answer = add(svg, "text", { x: 570, y: 314, "text-anchor": "end", "font-size": 28, "font-weight": 700, style: "fill:" + BLUE }, "Average " + thousands(data.mean) + " kW");

        return {
            length: 10,
            draw: function (time) {
                pills.forEach(function (pill, i) { pill.setAttribute("opacity", part(time, i * 0.2, i * 0.2 + 0.5)); });
                trees.forEach(function (tree, t) {
                    var progress = 0, step = 0;
                    for (var i = 0; i < 3; i++) {
                        progress += part(time, 1.9 + i * 1.3, 2.4 + i * 1.3);
                        if (time > 2.4 + i * 1.3) step = i + 1;
                    }
                    var whole = Math.min(2, Math.floor(progress)), share = progress - whole;
                    var from = tree.route[whole], to = tree.route[whole + 1];
                    var x = mix(from[0], to[0], share), y = mix(from[1], to[1], share);
                    var start = part(time, 0.6, 1.1);
                    set(tree.ball, { cx: x, cy: mix(60, y, start), opacity: start });
                    set(tree.trail, { d: "M" + tree.route.slice(0, whole + 1).join("L") + "L" + x + " " + y, opacity: start });
                    if (time < 1.1) say(tree.label, "Tree " + (data.pick[t] + 1));
                    else if (step < 3) {
                        var question = data.paths[t][step];
                        var answered = time > 1.8 + step * 1.3;
                        say(tree.label, "wind ≤ " + question[1].toFixed(1) + "? " + (answered ? (question[2] ? "Yes" : "No") : ""));
                    } else say(tree.label, thousands(data.per[data.pick[t]]) + " kW");
                    tree.label.setAttribute("font-weight", step === 3 ? 700 : 400);
                });
                axis.setAttribute("opacity", part(time, 5.2, 5.7));
                dots.forEach(function (dot, i) {
                    var drop = part(time, 5.5 + i * 0.045, 6.0 + i * 0.045);
                    set(dot.node, { cx: dot.x, cy: mix(290, dot.y, drop), opacity: drop });
                });
                var done = part(time, 8.4, 9.1), x = place(data.mean);
                set(average, { d: "M" + x + " " + base + "V" + mix(base, 326, done), opacity: done ? 1 : 0 });
                answer.setAttribute("opacity", done);
            }
        };
    }

    // Genetic algorithm: score ten sets of settings, keep the best, mix, change a few ----

    function genetic(svg) {
        var data = DATA.ga, round = 4.4, top = 46, gap = 32;
        function score(value) { return 400 + (value - 0.96) / 0.009 * 175; }
        GENE_NAMES.forEach(function (name, i) {
            add(svg, "text", { x: 62 + i * 84, y: 30, "text-anchor": "middle", "font-size": 20, "font-weight": 600 }, name);
        });
        add(svg, "text", { x: 487, y: 30, "text-anchor": "middle", "font-size": 20, "font-weight": 600 }, "R² score");
        add(svg, "path", { d: "M400 44V364M575 44V364", stroke: LINE, "stroke-width": 2 });
        add(svg, "text", { x: 400, y: 386, "text-anchor": "middle", "font-size": 18, "class": "soft" }, "0.960");
        add(svg, "text", { x: 575, y: 386, "text-anchor": "middle", "font-size": 18, "class": "soft" }, "0.969");
        var bars = [add(svg, "rect", {}), add(svg, "rect", {})];
        bars.forEach(function (bar, i) { set(bar, { x: 14, y: top - 3 + i * gap, width: 572, height: 32, rx: 9, fill: "#e6e0fb" }); });

        var rows = [];
        for (var i = 0; i < 10; i++) {
            var group = add(svg, "g", {}), cells = [];
            for (var g = 0; g < 4; g++) {
                cells.push({
                    box: add(group, "rect", { x: 23 + g * 84, y: 0, width: 78, height: 26, rx: 7 }),
                    text: add(group, "text", { x: 62 + g * 84, y: 20, "text-anchor": "middle", "font-size": 19, "font-weight": 600 })
                });
            }
            rows.push({ group: group, cells: cells, dot: add(group, "circle", { cy: 13, r: 8, fill: "#6a4ce2", stroke: "#fff", "stroke-width": 2 }) });
        }
        var message = add(svg, "text", { x: 300, y: 426, "text-anchor": "middle", "font-size": 23, "font-weight": 600 });

        function paint(row, genes, changed, glow) {
            genes.forEach(function (value, g) {
                // Same setting = same colour, bigger value = stronger colour
                var strength = 0.18 + 0.14 * GENE_VALUES[g].indexOf(value);
                set(row.cells[g].box, { fill: pale(GENES[g], strength), stroke: changed && changed[g] ? INK : "none", "stroke-width": 3 * glow });
                say(row.cells[g].text, String(value));
            });
        }

        return {
            length: round * 5 + 1.2,
            draw: function (time) {
                var r = Math.min(4, Math.floor(time / round)), t = time - r * round, last = r === 4;
                var kept = part(t, 1.9, 2.3), renew = last ? 0 : part(t, 2.9, 3.6), order = data.order[r];
                for (var i = 0; i < 10; i++) {
                    var row = rows[i], rank = order.indexOf(i), elite = rank < 2;
                    var fresh = renew > 0.5 && !elite;
                    var slot = mix(i, rank, part(t, 1.0, 1.7));
                    var genes = fresh ? data.pops[r + 1][rank] : data.pops[r][i];
                    // New rows carry the marks of their random changes into the next round
                    paint(row, genes, fresh ? data.mut[r][rank - 2] : null, 1);
                    var fade = elite ? 1 : last ? 1 - 0.65 * kept : fresh ? 2 * renew - 1 : 1 - Math.max(0.65 * kept, Math.min(1, renew * 2));
                    set(row.group, { transform: "translate(" + (fresh ? 14 * (1 - (2 * renew - 1)) : 0) + " " + (top + slot * gap) + ")", opacity: Math.max(0, fade) });
                    var shown = part(t, 0.1 + i * 0.03, 0.6 + i * 0.03);
                    set(row.dot, { cx: mix(400, score(data.scores[r][i]), shown), opacity: fresh ? 0 : Math.min(shown, 1 - renew) });
                }
                bars.forEach(function (bar, i) { bar.setAttribute("opacity", last && i ? 0 : kept); });
                var name = "Round " + (r + 1) + " of 5: ";
                if (last && t > 1.9) say(message, "Winner: 50 trees, depth 10, split 10, leaf 4");
                else if (t < 1.0) say(message, name + "train and score 10 models");
                else if (t < 1.9) say(message, name + "sort by score");
                else if (t < 2.9) say(message, name + "keep the best 2");
                else say(message, "Mix the better half, change a few");
            }
        };
    }

    // XGBoost: every new tree corrects what the trees before it got wrong -------------

    function boosting(svg) {
        var data = DATA.xgb, left = 40, bottom = 366;
        function across(wind) { return left + (wind - 1.5) / 9 * 540; }
        function up(power) { return bottom - Math.max(0, power) / 1750 * 270; }
        var errors = add(svg, "path", { stroke: "#f9b48f", "stroke-width": 2 });
        data.pts.forEach(function (point) {
            add(svg, "circle", { cx: across(point[0]), cy: up(point[1]), r: 4.5, fill: "#5b6b8c", "fill-opacity": 0.6 });
        });
        add(svg, "path", { d: "M" + left + " " + bottom + "H580", stroke: LINE, "stroke-width": 3 });
        [2, 4, 6, 8, 10].forEach(function (wind) {
            add(svg, "text", { x: across(wind), y: 394, "text-anchor": "middle", "font-size": 19, "class": "soft" }, wind + " m/s");
        });
        var curve = add(svg, "path", { fill: "none", stroke: ORANGE, "stroke-width": 7, "stroke-linejoin": "round", "stroke-linecap": "round" });
        var count = add(svg, "text", { x: left, y: 44, "font-size": 30, "font-weight": 700 });
        var amount = add(svg, "text", { x: left, y: 76, "font-size": 21, "class": "soft" });
        add(svg, "rect", { x: left, y: 90, width: 220, height: 12, rx: 6, fill: "#fde4d7" });
        var meter = add(svg, "rect", { x: left, y: 90, width: 0, height: 12, rx: 6, fill: ORANGE });
        add(svg, "circle", { cx: 172, cy: 421, r: 5, fill: "#5b6b8c" });
        add(svg, "text", { x: 184, y: 428, "font-size": 19, "class": "soft" }, "real power");
        add(svg, "path", { d: "M310 421H340", stroke: ORANGE, "stroke-width": 7, "stroke-linecap": "round" });
        add(svg, "text", { x: 352, y: 428, "font-size": 19, "class": "soft" }, "prediction");

        return {
            length: 11,
            draw: function (time) {
                var steps = data.steps, whole = 0, share = 0;
                for (var i = 0; i < steps.length - 1; i++) {
                    var moved = part(time, 1 + i * 1.15, 1.8 + i * 1.15);
                    if (moved > 0) { whole = i; share = moved; }
                }
                var from = steps[whole], to = steps[Math.min(whole + 1, steps.length - 1)];
                var heights = from[2].map(function (value, i) { return mix(value, to[2][i], share); });
                curve.setAttribute("d", "M" + heights.map(function (value, i) { return across(data.w[i]) + " " + up(value); }).join("L"));
                errors.setAttribute("d", data.pts.map(function (point) {
                    var spot = Math.min(data.w.length - 1.001, Math.max(0, (point[0] - 1.5) / 0.2)), i = Math.floor(spot);
                    return "M" + across(point[0]) + " " + up(point[1]) + "V" + up(mix(heights[i], heights[i + 1], spot - i));
                }).join(""));
                var trees = Math.round(mix(from[0], to[0], share)), error = mix(from[1], to[1], share);
                say(count, trees + (trees === 1 ? " tree" : " trees"));
                say(amount, "Average error " + Math.round(error) + " kW");
                meter.setAttribute("width", error / 420 * 220);
            }
        };
    }

    // Player: starts when the picture scrolls into view, then pause, replay or drag -----

    var makers = { forest: forest, genetic: genetic, boosting: boosting };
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
            time = Math.min(picture.length, time + Math.min(0.1, (now - before) / 1000));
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
})();
