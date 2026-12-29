// Animated pictures for the street design study, drawn from the project's own data and scores.
(function () {
    "use strict";
    var P = window.Pictures, INK = P.INK, MUTED = P.MUTED, LINE = P.LINE, BLUE = P.BLUE, GREEN = P.GREEN, ORANGE = P.ORANGE;
    var add = P.add, set = P.set, say = P.say, part = P.part, mix = P.mix, pale = P.pale, thousands = P.thousands;
    var DATA = {"points":[[141.6,266.8,"k"],[139.6,273.0,"k"],[0.1,34.0,"k"],[0.4,118.0,"k"],[0.3,106.4,"k"],[0.3,94.8,"k"],[0.2,83.2,"k"],[0.2,71.6,"k"],[0.3,146.5,"k"],[5.9,242.0,"n"],[2.9,230.3,"x"],[57.0,228.5,"k"],[112.5,309.6,"k"],[187.0,245.6,"n"],[206.9,197.4,"n"],[171.7,278.8,"k"],[178.6,270.0,"k"],[317.7,74.5,"k"],[175.7,164.7,"x"],[123.9,248.2,"k"],[138.2,252.4,"k"],[143.7,259.8,"k"],[8.9,65.2,"n"],[1.5,21.0,"k"],[127.1,289.9,"n"],[0.1,57.6,"k"],[0.0,47.5,"k"],[8.5,68.5,"n"],[8.0,17.4,"x"],[20.4,16.9,"n"],[32.6,14.4,"n"],[44.5,10.9,"n"],[116.0,289.8,"n"],[90.5,43.1,"n"],[205.7,76.5,"x"],[220.7,80.9,"x"],[235.4,85.2,"x"],[249.6,89.6,"n"],[258.0,92.1,"k"],[265.1,94.2,"k"],[276.6,97.6,"n"],[288.1,101.0,"x"],[55.9,42.6,"n"],[65.7,42.7,"n"],[25.3,49.8,"n"],[25.4,64.3,"n"],[97.5,315.3,"n"],[86.7,318.7,"n"],[75.5,318.9,"n"],[119.4,309.9,"n"],[104.3,312.0,"k"],[167.7,291.0,"x"],[251.8,141.2,"k"],[261.4,132.4,"k"],[271.1,123.6,"k"],[292.7,103.7,"k"],[215.4,185.1,"k"],[224.3,173.7,"k"],[233.3,162.3,"k"],[242.3,151.1,"k"],[279.8,115.6,"k"],[287.7,108.3,"k"],[188.8,232.1,"n"],[187.1,222.6,"n"],[190.8,213.5,"n"],[199.4,207.8,"n"],[119.3,9.6,"k"],[116.1,20.5,"k"],[112.9,31.3,"k"],[109.8,42.2,"k"],[106.6,53.2,"k"],[103.3,64.5,"k"],[100.0,75.8,"k"],[96.8,87.1,"k"],[82.2,137.8,"k"],[84.3,130.9,"k"],[87.5,120.0,"k"],[90.5,109.1,"k"],[93.6,98.2,"k"],[149.0,159.0,"x"],[163.7,163.5,"x"],[242.2,141.5,"x"],[232.4,134.2,"n"],[220.9,129.7,"x"],[6.2,186.4,"x"],[18.5,186.1,"n"],[23.5,175.5,"n"],[26.7,163.5,"n"],[30.5,151.8,"n"],[34.3,140.0,"n"],[135.2,283.5,"n"],[134.6,291.5,"n"],[156.0,296.4,"k"],[163.3,287.6,"k"],[138.7,161.4,"k"],[135.5,172.5,"k"],[132.3,183.6,"k"],[129.1,194.8,"k"],[125.9,205.8,"k"],[122.8,216.8,"k"],[119.6,227.8,"k"],[116.5,238.8,"k"],[180.5,215.7,"n"],[165.8,211.5,"x"],[151.3,207.2,"x"],[137.0,203.1,"x"],[128.7,200.7,"k"],[180.9,19.8,"k"],[16.5,76.1,"n"],[61.3,298.0,"k"],[50.2,295.5,"k"],[38.8,294.8,"k"],[37.4,287.3,"k"],[62.8,319.0,"k"],[66.0,317.2,"k"],[66.5,313.0,"k"],[63.8,310.5,"x"],[58.1,314.1,"k"],[196.1,171.3,"x"],[184.9,168.3,"n"],[164.5,160.7,"x"],[134.9,152.2,"x"],[120.2,148.0,"x"],[112.0,145.4,"x"],[104.0,143.0,"x"],[89.7,138.8,"x"],[57.0,7.0,"n"],[70.1,3.4,"n"],[102.9,288.8,"x"],[105.4,285.0,"k"],[72.5,282.0,"k"],[75.5,273.5,"k"],[79.7,259.2,"k"],[83.9,245.0,"k"],[86.4,236.7,"k"],[88.3,230.1,"k"],[91.4,219.2,"k"],[94.6,208.3,"k"],[97.8,197.5,"k"],[100.8,186.5,"k"],[104.1,175.6,"k"],[107.3,164.7,"k"],[110.6,153.8,"k"],[127.7,97.5,"k"],[122.7,106.7,"k"],[119.5,117.7,"k"],[116.2,128.7,"k"],[112.9,139.6,"k"],[69.2,291.3,"k"],[65.8,302.9,"k"],[53.8,227.7,"k"],[115.8,245.2,"k"],[59.8,219.3,"k"],[121.4,2.6,"k"],[133.5,103.6,"x"],[148.0,108.0,"x"],[77.1,50.0,"n"],[77.2,64.6,"n"],[74.4,78.8,"n"],[30.4,269.8,"x"],[17.8,268.6,"n"],[79.0,285.4,"x"],[93.8,289.3,"n"],[66.0,278.6,"k"],[54.2,275.4,"k"],[42.5,272.1,"k"],[335.2,73.7,"b"],[344.8,82.1,"b"],[182.5,259.6,"x"],[103.6,300.3,"k"],[117.9,292.3,"n"],[129.0,292.6,"n"],[94.5,286.5,"x"],[80.4,282.6,"x"],[148.5,18.0,"k"],[145.6,29.0,"k"],[142.2,39.9,"k"],[138.6,50.7,"k"],[135.4,61.8,"k"],[132.2,73.0,"k"],[129.1,84.3,"k"],[125.9,95.6,"k"],[46.0,84.7,"n"],[43.2,97.8,"n"],[40.5,110.9,"n"],[37.8,124.0,"n"],[108.4,289.5,"x"],[108.3,275.1,"k"],[111.8,263.6,"k"],[115.2,251.9,"k"],[179.1,26.8,"k"],[176.0,37.9,"k"],[173.0,49.0,"k"],[169.9,60.0,"k"],[166.9,70.9,"k"],[163.8,81.7,"k"],[160.6,92.4,"k"],[203.3,28.2,"k"],[218.5,32.7,"k"],[233.5,37.3,"k"],[248.2,41.7,"k"],[262.8,45.8,"k"],[279.4,50.6,"k"],[293.0,54.5,"k"],[306.6,58.4,"k"],[125.3,101.4,"x"],[117.0,99.1,"x"],[102.5,94.8,"x"],[89.4,91.0,"x"],[77.9,87.5,"n"],[66.3,84.0,"n"],[54.8,80.6,"n"],[43.1,77.2,"n"],[31.3,73.5,"n"],[21.2,70.3,"n"],[47.0,224.9,"k"],[32.5,222.6,"k"],[17.8,222.0,"k"],[153.7,115.7,"k"],[150.2,126.7,"k"],[147.0,137.7,"k"],[143.9,148.7,"k"],[142.0,155.5,"k"],[130.7,87.2,"k"],[134.3,75.1,"k"],[137.8,63.0,"k"],[141.3,51.4,"k"],[151.2,18.6,"k"],[36.3,132.3,"n"],[128.2,6.3,"k"],[142.8,10.3,"k"],[151.4,12.8,"k"],[159.7,15.2,"k"],[173.6,19.3,"k"],[211.4,29.0,"k"],[209.4,36.0,"k"],[206.2,46.9,"k"],[203.0,57.8,"k"],[199.8,68.7,"k"],[196.6,79.8,"k"],[193.3,91.0,"k"],[189.9,102.3,"k"],[186.6,113.5,"k"],[183.4,124.6,"k"],[180.2,135.6,"k"],[176.8,146.6,"k"],[173.5,157.5,"k"],[171.4,164.3,"k"],[241.4,38.0,"k"],[239.4,45.0,"k"],[236.2,55.9,"k"],[233.1,66.7,"k"],[229.9,77.6,"k"],[226.6,88.7,"k"],[223.3,100.0,"k"],[220.0,111.2,"k"],[216.7,122.5,"k"],[169.0,314.0,"b"],[161.1,303.3,"b"],[41.1,275.3,"k"],[53.3,278.5,"k"],[65.5,281.8,"k"],[151.2,256.2,"k"],[162.9,259.7,"k"],[174.7,263.2,"k"],[130.2,309.8,"n"],[141.9,310.0,"n"],[153.6,309.4,"x"],[163.9,303.8,"x"],[10.1,255.6,"b"],[147.5,246.8,"k"],[151.9,231.3,"k"],[25.5,330.0,"b"],[299.8,105.1,"x"],[312.5,104.5,"n"],[323.8,98.6,"n"],[333.4,90.1,"n"],[342.4,80.8,"n"],[261.0,87.0,"k"],[264.3,76.1,"k"],[267.6,65.1,"k"],[271.0,54.2,"k"],[273.0,47.3,"k"],[270.5,46.6,"k"],[41.8,134.0,"n"],[53.4,133.9,"n"],[64.9,135.0,"n"],[76.2,137.7,"x"],[111.2,312.7,"k"],[109.9,308.7,"k"],[106.1,309.8,"k"],[107.1,313.9,"k"],[107.3,304.8,"k"],[109.1,315.7,"k"],[25.2,316.9,"b"],[24.5,303.4,"b"],[22.3,290.0,"b"],[15.1,268.9,"b"],[16.8,271.2,"n"],[28.9,272.8,"n"],[62.8,204.1,"k"],[67.1,190.2,"k"],[70.7,177.7,"k"],[73.9,166.8,"k"],[77.1,155.8,"k"],[80.2,144.8,"k"],[202.6,177.9,"k"],[207.5,187.2,"k"],[54.0,236.9,"k"],[35.8,272.1,"k"],[18.8,278.9,"b"],[56.7,218.4,"k"],[50.5,14.6,"n"],[50.7,25.8,"n"],[51.0,37.0,"n"],[51.2,48.7,"n"],[51.4,61.1,"n"],[51.2,73.4,"n"],[25.2,37.7,"n"],[25.2,28.0,"n"],[81.3,42.7,"n"],[0.1,64.2,"k"],[137.2,291.6,"n"],[144.5,290.5,"x"],[108.2,292.1,"x"],[102.7,291.6,"x"],[105.3,296.3,"k"],[0.9,217.5,"k"],[1.4,223.0,"k"],[5.9,221.7,"k"],[0.4,132.1,"k"],[0.4,137.9,"k"],[4.3,133.9,"x"],[4.0,130.4,"x"],[0.5,127.1,"k"],[111.4,320.1,"x"],[177.5,116.9,"x"],[162.7,112.5,"x"],[157.1,104.0,"k"],[90.7,189.4,"k"],[76.3,185.3,"k"],[120.5,198.3,"k"],[106.4,194.1,"k"],[76.3,134.1,"x"],[30.8,130.6,"n"],[19.3,130.7,"n"],[10.6,130.6,"n"],[15.1,134.0,"n"],[15.8,88.9,"n"],[15.2,100.9,"n"],[14.5,112.8,"n"],[13.9,124.7,"n"],[77.0,38.5,"n"],[73.8,42.6,"n"],[76.8,0.0,"n"],[268.4,53.4,"k"],[265.1,64.4,"k"],[261.7,75.3,"k"],[258.4,86.2,"k"],[297.6,98.8,"k"],[304.5,90.3,"k"],[311.4,81.9,"k"],[188.1,23.6,"k"],[101.8,45.7,"x"],[115.4,49.7,"x"],[129.8,54.0,"x"],[138.3,56.5,"x"],[146.8,59.1,"x"],[161.2,63.3,"x"],[175.8,67.6,"x"],[190.7,72.0,"x"],[145.2,293.2,"x"],[111.9,253.6,"k"],[107.6,267.5,"k"],[103.4,281.4,"k"],[107.9,242.1,"k"],[93.8,237.8,"k"],[78.1,233.1,"k"],[64.3,229.1,"k"],[63.5,231.6,"k"],[51.8,234.3,"k"],[48.4,245.0,"k"],[44.5,255.6,"k"],[39.3,265.6,"k"],[213.3,133.7,"k"],[210.0,144.9,"k"],[206.7,156.1,"k"],[203.3,167.3,"k"],[207.5,125.9,"x"],[192.5,121.4,"x"],[318.0,61.9,"k"],[326.3,66.8,"k"],[84.2,1.0,"n"],[99.0,0.7,"n"],[113.7,2.5,"x"],[76.8,7.3,"n"],[76.9,18.1,"n"],[76.9,29.0,"n"],[6.3,42.5,"x"],[18.9,42.5,"n"],[31.7,42.5,"n"],[44.6,42.5,"n"],[156.3,216.5,"k"],[160.0,203.8,"k"],[163.2,192.9,"k"],[166.3,182.0,"k"],[169.5,171.1,"k"],[8.0,224.0,"k"],[21.1,224.2,"k"],[34.2,225.2,"k"],[153.1,293.7,"k"],[88.9,141.4,"x"],[103.3,145.6,"x"],[111.3,148.0,"x"],[29.0,134.0,"n"],[64.4,131.2,"n"],[53.3,130.4,"n"],[42.1,130.5,"n"],[0.5,206.8,"k"],[0.1,193.3,"k"],[0.0,180.6,"k"],[0.1,168.8,"k"],[0.3,157.0,"k"]]};

    // Street photos: which of the 423 points have a photo that can be used --------------

    function photos(svg) {
        var groups = {
            b: ["11", "bridge or freeway", 2.4], n: ["100", "no recent photo", 3.7], x: ["66", "facing sideways", 5], k: ["246", "points kept", 6.3]
        };
        var dots = DATA.points.map(function (point, i) {
            return { group: point[2], start: 0.2 + i * 0.0035, node: add(svg, "circle", { cx: 18 + point[0], cy: 54 + point[1], r: 5 }) };
        });
        var labels = Object.keys(groups).map(function (name, i) {
            var y = 96 + i * 66, group = add(svg, "g", {});
            add(group, "circle", { cx: 398, cy: y - 9, r: 9, fill: name === "k" ? GREEN : name === "x" ? ORANGE : name === "n" ? "#8a97b3" : INK });
            add(group, "text", { x: 418, y: y, "font-size": 28, "font-weight": 700 }, groups[name][0]);
            add(group, "text", { x: 418, y: y + 25, "font-size": 20, "class": "soft" }, groups[name][1]);
            return { group: group, start: groups[name][2] };
        });
        var title = add(svg, "text", { x: 24, y: 32, "font-size": 23, "font-weight": 700 });
        var views = add(svg, "text", { x: 24, y: 424, "font-size": 23, "font-weight": 700 }, "246 points × both sides = 492 views");
        return {
            length: 9,
            draw: function (time) {
                say(title, time < 2.2 ? "423 points along downtown streets" : time < 6.1 ? "Check the photo at every point" : "Keep the ones that show the buildings");
                dots.forEach(function (dot) {
                    var start = groups[dot.group][2], done = part(time, start, start + 0.7);
                    var fades = dot.group === "k" ? 0 : part(time, start + 0.9, start + 1.6);
                    var colour = done < 0.5 ? "#8fb0ec" : dot.group === "k" ? GREEN : dot.group === "x" ? ORANGE : dot.group === "n" ? "#8a97b3" : INK;
                    set(dot.node, { fill: colour, r: mix(5, 6, done * (1 - fades)) - fades * 2.5, opacity: part(time, dot.start, dot.start + 0.3) * (1 - 0.65 * fades) });
                });
                labels.forEach(function (label) { set(label.group, { opacity: part(time, label.start, label.start + 0.5) }); });
                set(views, { opacity: part(time, 7.5, 8) });
            }
        };
    }

    // Police records: 9,650 down to the 257 that fit the study. One dot = 10 records --------

    function records(svg) {
        var total = add(svg, "text", { x: 24, y: 50, "font-size": 44, "font-weight": 700 });
        var note = add(svg, "text", { x: 24, y: 84, "font-size": 21, "class": "soft" });
        var dots = [], many = 965, chosen = 298, last = 26;
        // Spread the kept dots evenly through the pile, so they look picked out of it
        for (var i = 0; i < many; i++) {
            var rank = Math.floor((i + 1) * chosen / many) > Math.floor(i * chosen / many) ? Math.floor(i * chosen / many) : -1;
            var final = rank < 0 ? -1 : Math.floor((rank + 1) * last / chosen) > Math.floor(rank * last / chosen) ? Math.floor(rank * last / chosen) : -1;
            dots.push({
                node: add(svg, "circle", { r: 4.6 }), rank: rank, final: final, start: 0.2 + i * 0.0022,
                x: 30 + i % 45 * 12.3, y: 112 + Math.floor(i / 45) * 12.3,
                x2: 30 + rank % 32 * 17.4, y2: 118 + Math.floor(rank / 32) * 17.4,
                x3: 48 + final % 13 * 42, y3: 170 + Math.floor(final / 13) * 46
            });
        }
        var types = add(svg, "g", {});
        [["163", "property crime"], ["94", "assaults and robberies"]].forEach(function (row, i) {
            add(types, "text", { x: 24, y: 312 + i * 42, "font-size": 26, "font-weight": 700 }, row[0]);
            add(types, "text", { x: 78, y: 312 + i * 42, "font-size": 21 }, row[1]);
        });
        return {
            length: 9.5,
            draw: function (time) {
                var first = part(time, 3.2, 4.6), second = part(time, 6, 7.4);
                say(total, thousands(9650 * part(time, 0.2, 2.4) - 6668 * first - 2725 * second) + " records");
                say(note, time < 2.9 ? "All reported offences, summer 2026. Each dot is 10." : time < 5.7 ? "Keep the crime types in the study" : time < 7.6 ? "Keep the ones downtown" : "Ready to place on streets");
                dots.forEach(function (dot) {
                    var shown = part(time, dot.start, dot.start + 0.3), x = dot.x, y = dot.y, size = 4.6, visible = shown;
                    if (dot.rank < 0) visible *= 1 - part(time, 3, 3.8);
                    else {
                        x = mix(mix(dot.x, dot.x2, first), dot.final < 0 ? dot.x2 : dot.x3, second);
                        y = mix(mix(dot.y, dot.y2, first), dot.final < 0 ? dot.y2 : dot.y3, second);
                        size = mix(4.6, 6.8, first);
                        if (dot.final < 0) visible *= 1 - part(time, 5.8, 6.6);
                        else size = mix(size, 14, second);
                    }
                    set(dot.node, { cx: x, cy: y, r: size, opacity: visible, fill: dot.rank >= 0 && time > 2.7 && (time < 5.6 || dot.final >= 0) ? "#1f9d3a" : "#a9b6d0" });
                });
                set(types, { opacity: part(time, 7.8, 8.3) });
            }
        };
    }

    // Reddit: scrape a post, add its comments, then tag the place and the street feature -----

    function chips(svg, words) {
        return words.map(function (word) {
            var group = add(svg, "g", {});
            return {
                group: group,
                box: add(group, "rect", { x: word[0], y: word[1], width: word[2], height: 38, rx: 9, fill: "#edf1fa" }),
                words: add(group, "text", { x: word[0] + word[2] / 2, y: word[1] + 26, "text-anchor": "middle", "font-size": 22 }, word[3])
            };
        });
    }
    function comments(svg) {
        // One real thread, reworded. The tags are the ones in the data.
        var step = add(svg, "text", { x: 24, y: 32, "font-size": 24, "font-weight": 700 });
        var post = add(svg, "g", {});
        add(post, "rect", { x: 20, y: 48, width: 560, height: 98, rx: 12, fill: "#e4e0fb" });
        add(post, "text", { x: 38, y: 74, "font-size": 18, "class": "soft" }, "Post in r/saskatoon, August 2026");
        add(post, "text", { x: 38, y: 103, "font-size": 23, "font-weight": 700 }, "How safe is it to walk on campus after dark?");
        add(post, "text", { x: 38, y: 131, "font-size": 18, "class": "soft" }, "Found by searching “safe” and “safety”");
        var thread = add(svg, "path", { fill: "none", stroke: "#b9b1ee", "stroke-width": 4, "stroke-linecap": "round" });
        var cards = [
            [["Campus is probably the safest spot at "], ["night"]], [["No "], ["lights"], [" work on the field house path"]],
            [["Stick to paths that have "], ["streetlights"]], [["Dog spray makes me feel safer "], ["downtown"]]
        ].map(function (pieces, i) {
            var tag = [["Time of day", ORANGE, "#fbd3bd"], ["Lighting", GREEN, "#a5dbad"], ["Lighting", GREEN, "#a5dbad"], ["Downtown", BLUE, "#b9d0fb"]][i];
            var y = 158 + i * 52, group = add(svg, "g", {});
            add(group, "rect", { x: 52, y: y, width: 528, height: 44, rx: 10, fill: "#edf1fa" });
            var line = add(group, "text", { x: 66, y: y + 29, "font-size": 19 });
            var found = pieces.map(function (piece) {
                var span = add(line, "tspan", {}, piece[0]);
                return piece[0].indexOf(" ") < 0 ? span : null;
            }).filter(Boolean)[0];
            var chip = add(group, "g", {});
            add(chip, "rect", { x: 458, y: y + 6, width: 114, height: 32, rx: 8, fill: tag[2] });
            add(chip, "text", { x: 515, y: y + 28, "text-anchor": "middle", "font-size": 18, "font-weight": 600 }, tag[0]);
            return { group: group, chip: chip, found: found, start: 2.6 + i * 0.5, tagged: 6 + i * 0.6 };
        });
        var more = add(svg, "text", { x: 66, y: 386, "font-size": 19, "class": "soft" }, "and 23 more comments under this post");
        var end = add(svg, "text", { x: 24, y: 422, "font-size": 23, "font-weight": 700 }, "In total: 195 posts + 6,403 comments");
        return {
            length: 11,
            draw: function (time) {
                say(step, time < 2.4 ? "1. Scrape the post" : time < 5.8 ? "2. Add its 27 comments" : "3. Tag places and street features");
                set(post, { opacity: part(time, 0.2, 0.7) });
                set(thread, { d: "M36 156V" + (156 + 180 * part(time, 2.5, 4.5)), opacity: part(time, 2.4, 2.6) });
                cards.forEach(function (card) {
                    var shown = part(time, card.start, card.start + 0.5), tagged = part(time, card.tagged, card.tagged + 0.4);
                    set(card.group, { opacity: shown, transform: "translate(0 " + (1 - shown) * -16 + ")" });
                    set(card.chip, { opacity: tagged });
                    set(card.found, { "font-weight": tagged > 0.5 ? 700 : 400 });
                });
                set(more, { opacity: part(time, 4.7, 5.1) });
                set(end, { opacity: part(time, 8.8, 9.3) });
            }
        };
    }

    // VADER with and without the project's changes, on the same sentence -------------------

    function adjusted(svg) {
        var words = chips(svg, [[24, 10, 50, "Big"], [80, 10, 72, "cities"], [158, 10, 54, "feel"], [218, 10, 60, "safe"], [284, 10, 36, "at"], [326, 10, 72, "night."],
            [24, 56, 62, "Ours"], [92, 56, 66, "feels"], [164, 56, 92, "unsafe,"], [262, 56, 58, "with"], [326, 56, 38, "no"], [370, 56, 54, "one"], [430, 56, 122, "downtown."]]);
        var safe = words[3], unsafe = words[8], no = words[10], signal = [safe, unsafe, no];
        function place(score) { return 300 + score * 260; }
        var panels = [
            { y: 128, title: "Standard VADER", values: ["safe +1.9", "unsafe 0", "no −1.2"], score: 0.18, label: "+0.18, positive", start: 1.6 },
            { y: 266, title: "Adjusted for this study", values: ["safe +1.9", "unsafe −1.9", "no −1.2"], score: -0.30, label: "−0.30, negative", start: 5.2 }
        ].map(function (panel) {
            var group = add(svg, "g", {}), y = panel.y;
            add(group, "text", { x: 24, y: y, "font-size": 23, "font-weight": 700 }, panel.title);
            panel.nodes = panel.values.map(function (value, i) {
                return add(group, "text", { x: [24, 192, 356][i], y: y + 31, "font-size": 21, "class": / 0$/.test(value) ? "soft" : "" }, value);
            });
            add(group, "rect", { x: 40, y: y + 76, width: 247, height: 16, rx: 5, fill: "#f9c2a5" });
            add(group, "rect", { x: 287, y: y + 76, width: 26, height: 16, fill: "#d5dbe8" });
            add(group, "rect", { x: 313, y: y + 76, width: 247, height: 16, rx: 5, fill: "#a9d9b0" });
            panel.marker = add(group, "circle", { cy: y + 84, r: 12, fill: INK, stroke: "#fff", "stroke-width": 3 });
            panel.result = add(group, "text", { y: y + 65, "text-anchor": "middle", "font-size": 22, "font-weight": 700 }, panel.label);
            panel.group = group;
            return panel;
        });
        var end = add(svg, "text", { x: 24, y: 420, "font-size": 21, "font-weight": 600 }, "Across the data, 46 of 6,403 comments changed label");
        return {
            length: 11,
            draw: function (time) {
                var second = time > 5.6;
                words.forEach(function (word) { if (signal.indexOf(word) < 0) set(word.group, { opacity: 1 - 0.55 * part(time, 1, 1.4) }); });
                no.box.setAttribute("fill", time > 2.6 ? "#f9b592" : "#edf1fa");
                unsafe.box.setAttribute("fill", second ? "#f9b592" : "#edf1fa");
                safe.box.setAttribute("fill", time > 2.6 ? "#a5dbad" : "#edf1fa");
                panels.forEach(function (panel) {
                    set(panel.group, { opacity: part(time, panel.start, panel.start + 0.4) });
                    panel.nodes.forEach(function (node, i) { set(node, { opacity: part(time, panel.start + 0.4 + i * 0.3, panel.start + 0.7 + i * 0.3) }); });
                    var moved = part(time, panel.start + 1.6, panel.start + 2.5), x = place(panel.score * moved);
                    panel.marker.setAttribute("cx", x);
                    set(panel.result, { x: x, opacity: part(time, panel.start + 2.3, panel.start + 2.6) });
                });
                set(end, { opacity: part(time, 8.8, 9.3) });
            }
        };
    }

    P.start({ photos: photos, records: records, comments: comments, adjusted: adjusted });
})();
