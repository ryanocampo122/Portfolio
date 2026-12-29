// Live demos for the machine learning page.
(function () {
    "use strict";
    var ML = window.ML, DIM = 12;

    // ---------- A small transformer, run in the browser ----------
    function unpack(entry) {
        var bytes = atob(entry[2]), view = new DataView(new ArrayBuffer(bytes.length)), out = new Float32Array(bytes.length / 2), i;
        for (i = 0; i < bytes.length; i += 1) { view.setUint8(i, bytes.charCodeAt(i)); }
        for (i = 0; i < out.length; i += 1) { out[i] = view.getInt16(i * 2, true) * entry[1]; }
        return out;
    }

    function load(source) {
        var w = {}, index = {};
        Object.keys(source.w).forEach(function (name) { w[name] = unpack(source.w[name]); });
        source.vocab.forEach(function (token, i) { index[token] = i; });
        return { w: w, vocab: source.vocab, index: index };
    }

    // y = W x, with W stored row by row
    function times(weights, x, rows) {
        var cols = x.length, y = new Float32Array(rows), r, c, sum;
        for (r = 0; r < rows; r += 1) {
            sum = 0;
            for (c = 0; c < cols; c += 1) { sum += weights[r * cols + c] * x[c]; }
            y[r] = sum;
        }
        return y;
    }

    function norm(x, weight) {
        var mean = 0, y = new Float32Array(DIM), i;
        for (i = 0; i < DIM; i += 1) { mean += x[i] * x[i] / DIM; }
        for (i = 0; i < DIM; i += 1) { y[i] = weight[i] * x[i] / Math.sqrt(mean + 1e-5); }
        return y;
    }

    // Rotate each pair of values by an angle that depends on the position
    function rotate(x, position) {
        var y = new Float32Array(DIM), i, angle, cos, sin;
        for (i = 0; i < DIM; i += 2) {
            angle = position / Math.pow(10000, i / DIM);
            cos = Math.cos(angle);
            sin = Math.sin(angle);
            y[i] = cos * x[i] - sin * x[i + 1];
            y[i + 1] = sin * x[i] + cos * x[i + 1];
        }
        return y;
    }

    // Read one token and return a score for every possible next token
    function step(model, token, position, memory) {
        var w = model.w, x = w["emb.weight"].slice(token * DIM, token * DIM + DIM), layer, p, z, q, i, j, scores, total, best, mixed, hidden, gate, back;
        for (layer = 0; layer < 2; layer += 1) {
            p = "layers." + layer + ".";
            z = norm(x, w[p + "an.weight"]);
            q = rotate(times(w[p + "wq.weight"], z, DIM), position);
            memory[layer].push([rotate(times(w[p + "wk.weight"], z, DIM), position), times(w[p + "wv.weight"], z, DIM)]);
            scores = memory[layer].map(function (pair) {
                var sum = 0;
                for (var d = 0; d < DIM; d += 1) { sum += q[d] * pair[0][d]; }
                return sum / Math.sqrt(DIM);
            });
            best = Math.max.apply(null, scores);
            scores = scores.map(function (s) { return Math.exp(s - best); });
            total = scores.reduce(function (a, b) { return a + b; }, 0);
            mixed = new Float32Array(DIM);
            for (i = 0; i < scores.length; i += 1) {
                for (j = 0; j < DIM; j += 1) { mixed[j] += scores[i] / total * memory[layer][i][1][j]; }
            }
            mixed = times(w[p + "wo.weight"], mixed, DIM);
            for (j = 0; j < DIM; j += 1) { x[j] += mixed[j]; }
            z = norm(x, w[p + "fn.weight"]);
            hidden = times(w[p + "w1.weight"], z, 256);
            gate = times(w[p + "w3.weight"], z, 256);
            for (j = 0; j < 256; j += 1) { hidden[j] = hidden[j] / (1 + Math.exp(-hidden[j])) * gate[j]; }
            back = times(w[p + "w2.weight"], hidden, DIM);
            for (j = 0; j < DIM; j += 1) { x[j] += back[j]; }
        }
        return times(w["out.weight"], norm(x, w["norm.weight"]), model.vocab.length);
    }

    function solve(model, numbers, modulo) {
        var tokens = ["<bos>", "("], memory = [[], []], written = [], scores, i, next;
        numbers.forEach(function (n, k) {
            if (k) { tokens.push("+"); }
            tokens.push(String(n));
        });
        tokens.push(")", "mod", String(modulo), "=");
        tokens.forEach(function (token, position) { scores = step(model, model.index[token], position, memory); });
        for (i = 0; i < 12; i += 1) {
            next = 0;
            for (var k = 1; k < scores.length; k += 1) { if (scores[k] > scores[next]) { next = k; } }
            written.push(model.vocab[next]);
            if (model.vocab[next] === "<eos>") { break; }
            scores = step(model, next, tokens.length + i, memory);
        }
        return written;
    }

    function correct(written, numbers, modulo) {
        var answer = numbers.reduce(function (a, b) { return a + b; }, 0) % modulo, n = written.length;
        return written[n - 1] === "<eos>" && written[n - 2] === String(answer);
    }

    var sums = document.querySelector(".sum-demo");
    if (sums) {
        var direct = load(ML.base), steps = load(ML.cot), seat = 0;
        var problem = sums.querySelector(".problem"), more = sums.querySelector(".more-numbers"), tally = sums.querySelector(".tally");
        var cards = { base: sums.querySelector(".answer.direct"), cot: sums.querySelector(".answer.stepwise") };
        var current = { numbers: [7, 8, 4, 6], modulo: 9 };

        var pickers = function () {
            problem.textContent = "";
            var add = function (value, low, label, change) {
                var select = document.createElement("select"), i, option;
                select.setAttribute("aria-label", label);
                for (i = low; i < 10; i += 1) {
                    option = document.createElement("option");
                    option.textContent = i;
                    option.selected = i === value;
                    select.appendChild(option);
                }
                select.addEventListener("change", function () { change(Number(select.value)); show(); });
                problem.appendChild(select);
            };
            var text = function (t) {
                var span = document.createElement("span");
                span.textContent = t;
                problem.appendChild(span);
            };
            text("(");
            current.numbers.forEach(function (n, k) {
                if (k) { text("+"); }
                add(n, 0, "Number " + (k + 1), function (v) { current.numbers[k] = v; });
            });
            text(") mod");
            add(current.modulo, 2, "Divide by", function (v) { current.modulo = v; });
        };

        var show = function () {
            var answer = current.numbers.reduce(function (a, b) { return a + b; }, 0) % current.modulo;
            [["base", direct], ["cot", steps]].forEach(function (pair) {
                var written = solve(pair[1], current.numbers, current.modulo), right = correct(written, current.numbers, current.modulo), card = cards[pair[0]];
                card.classList.toggle("wrong", !right);
                card.querySelector(".written").textContent = "= " + written.filter(function (t) { return t !== "<eos>"; }).join(" ");
                card.querySelector(".verdict").textContent = right ? "Right" : "Wrong, it’s " + answer;
            });
        };

        var setTally = function (words) { tally.textContent = words; };
        var list = function () { return current.numbers.length === 4 ? ML.tests : current.numbers.length === 5 ? ML.tests5 : ML.tests6; };
        var read = function (code) {
            var digits = code.split("").map(Number);
            return { numbers: digits.slice(0, -1), modulo: digits[digits.length - 1] };
        };

        sums.querySelector(".new-problem").addEventListener("click", function () {
            seat = (seat + 1) % list().length;
            current = read(list()[seat]);
            pickers();
            show();
        });
        more.addEventListener("click", function () {
            if (current.numbers.length < 6) { current.numbers.push(5); } else { current.numbers = current.numbers.slice(0, 4); }
            more.textContent = current.numbers.length < 6 ? "Add a number" : "Back to four";
            setTally("");
            pickers();
            show();
        });
        sums.querySelector(".run-many").addEventListener("click", function () {
            var set = list().slice(0, 100), score = [0, 0], i = 0, size = current.numbers.length;
            var chunk = function () {
                for (var end = Math.min(i + 10, set.length); i < end; i += 1) {
                    var p = read(set[i]);
                    score[0] += correct(solve(direct, p.numbers, p.modulo), p.numbers, p.modulo);
                    score[1] += correct(solve(steps, p.numbers, p.modulo), p.numbers, p.modulo);
                }
                if (i < set.length) { setTimeout(chunk, 0); return; }
                setTally("On 100 new problems with " + ["four", "five", "six"][size - 4] + " numbers: " + score[0] + " right for the direct answer, " + score[1] + " right with steps.");
            };
            setTally("Working…");
            setTimeout(chunk, 0);
        });
        pickers();
        show();
    }

    // ---------- Bike rentals by the hour ----------
    var rentals = document.querySelector(".rental-demo");
    if (rentals) {
        var month = rentals.querySelector("[name=month]"), weather = rentals.querySelector("[name=weather]"), day = rentals.querySelector("[name=day]"), hour = rentals.querySelector("[name=hour]");
        var line = rentals.querySelector(".curve"), area = rentals.querySelector(".under"), dot = rentals.querySelector(".dot"), label = rentals.querySelector(".at"), result = rentals.querySelector(".prediction"), words = rentals.querySelector(".when");
        var X = function (h) { return 60 + h * 40.5; }, Y = function (v) { return 300 - v * 0.42; };
        var clock = function (h) { return h === 0 ? "midnight" : h === 12 ? "noon" : (h % 12) + (h < 12 ? " a.m." : " p.m."); };
        var draw = function () {
            var row = ML.demand[Number(month.value) * 6 + Number(day.value) * 3 + Number(weather.value)], h = Number(hour.value);
            var path = row.map(function (v, i) { return (i ? "L" : "M") + X(i) + " " + Y(v); }).join("");
            line.setAttribute("d", path);
            area.setAttribute("d", path + "L" + X(23) + " 300L" + X(0) + " 300Z");
            dot.setAttribute("cx", X(h));
            dot.setAttribute("cy", Y(row[h]));
            label.setAttribute("x", Math.max(90, Math.min(X(h), 960)));
            label.setAttribute("y", Y(row[h]) - 18);
            label.textContent = row[h];
            result.textContent = row[h];
            words.textContent = "rentals predicted between " + clock(h) + " and " + clock((h + 1) % 24);
            hour.setAttribute("aria-valuetext", clock(h));
        };
        [month, weather, day, hour].forEach(function (input) { input.addEventListener("input", draw); });
        draw();
    }

    // ---------- Handwritten digits ----------
    var digits = document.querySelector(".digit-demo");
    if (digits) {
        var tiles = digits.querySelectorAll(".digit"), choices = digits.querySelectorAll(".net-switch button"), row = 3, page = 0;
        var paint = function () {
            tiles.forEach(function (tile, i) { tile.style.backgroundPosition = ((page * 10 + i) / 59 * 100) + "% " + (row / 4 * 100) + "%"; });
        };
        choices.forEach(function (button) {
            button.addEventListener("click", function () {
                row = Number(button.dataset.row);
                choices.forEach(function (other) { other.setAttribute("aria-pressed", String(other === button)); });
                paint();
            });
        });
        digits.querySelector(".draw-more").addEventListener("click", function () { page = (page + 1) % 6; paint(); });
        paint();
    }
})();
