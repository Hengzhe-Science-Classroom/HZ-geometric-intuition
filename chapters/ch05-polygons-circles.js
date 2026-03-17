window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch05',
    number: 5,
    title: 'Polygons & Circles',
    subtitle: 'From pentagons to pi, explore shapes with any number of sides and the most perfect curve!',
    sections: [
        // ============================================================
        // SECTION 1: Regular Polygons
        // ============================================================
        {
            id: 'ch05-sec01',
            title: 'Regular Polygons',
            content: `
                <h2>Regular Polygons</h2>

                <div class="env-block intuition">
                    <div class="env-title">Beyond Four Sides</div>
                    <div class="env-body">
                        <p>Triangles have 3 sides, quadrilaterals have 4. But shapes can have 5, 6, 7, or even 100 sides! A polygon with all sides equal and all angles equal is called a <strong>regular polygon</strong>. Let's explore them!</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Regular Polygon</div>
                    <div class="env-body">
                        <p>A polygon where <strong>every side has the same length</strong> and <strong>every interior angle has the same measure</strong>. Think of it as the "most symmetric" polygon with a given number of sides.</p>
                    </div>
                </div>

                <p>Here are the names of the most common regular polygons:</p>
                <ul>
                    <li><strong>Pentagon</strong> (5 sides), <strong>Hexagon</strong> (6 sides), <strong>Heptagon</strong> (7 sides)</li>
                    <li><strong>Octagon</strong> (8 sides), <strong>Nonagon</strong> (9 sides), <strong>Decagon</strong> (10 sides)</li>
                    <li><strong>Dodecagon</strong> (12 sides)</li>
                </ul>

                <div class="viz-placeholder" data-viz="viz-reg-poly"></div>

                <h3>Interior Angle Formula</h3>
                <p>For a regular polygon with \\(n\\) sides, each interior angle is:</p>
                \\[ \\text{Interior angle} = \\frac{(n - 2) \\times 180^\\circ}{n} \\]

                <div class="env-block example">
                    <div class="env-title">Try It</div>
                    <div class="env-body">
                        <p>For a regular hexagon (\\(n = 6\\)): each angle = \\(\\frac{(6-2) \\times 180}{6} = \\frac{720}{6} = 120^\\circ\\).</p>
                        <p>Use the slider above and check: as you add more sides, the interior angle gets closer and closer to \\(180^\\circ\\). The shape starts to look like a circle!</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'viz-reg-poly',
                    title: 'Regular Polygon Explorer',
                    description: 'Use the slider to change the number of sides. Watch the interior angle change!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 40, originX: 280, originY: 210 });
                        var n = 5;

                        var names = { 3:'Triangle', 4:'Square', 5:'Pentagon', 6:'Hexagon', 7:'Heptagon',
                            8:'Octagon', 9:'Nonagon', 10:'Decagon', 11:'Hendecagon', 12:'Dodecagon' };

                        VizEngine.createSlider(controls, 'Sides', 3, 12, 5, 1, function(val) { n = Math.round(val); });

                        function draw() {
                            viz.clear();
                            var r = 3;
                            var pts = [];
                            for (var i = 0; i < n; i++) {
                                var angle = -Math.PI / 2 + (2 * Math.PI * i) / n;
                                pts.push([r * Math.cos(angle), r * Math.sin(angle)]);
                            }

                            // Fill and stroke
                            viz.drawPolygon(pts, viz.colors.blue + '22', viz.colors.blue, 2.5);

                            // Center point
                            viz.drawPoint(0, 0, viz.colors.teal, '', 3);

                            // Draw one radius line to show regularity
                            viz.drawSegment(0, 0, pts[0][0], pts[0][1], viz.colors.teal + '66', 1, true);

                            // Interior angle arc at vertex 0
                            var ctx = viz.ctx;
                            var v0 = pts[n - 1], v1 = pts[0], v2 = pts[1];
                            var a1 = Math.atan2(v0[1] - v1[1], v0[0] - v1[0]);
                            var a2 = Math.atan2(v2[1] - v1[1], v2[0] - v1[0]);
                            var sp = viz.toScreen(v1[0], v1[1]);
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            // Draw arc (screen y is flipped, so negate angles)
                            ctx.arc(sp[0], sp[1], 20, -a1, -a2, true);
                            ctx.stroke();

                            // Angle value
                            var intAngle = ((n - 2) * 180) / n;
                            var angleSum = (n - 2) * 180;
                            var midA = (a1 + a2) / 2;
                            viz.drawText(intAngle.toFixed(1) + '\u00b0', v1[0] + Math.cos(midA) * 1.2, v1[1] + Math.sin(midA) * 1.2, viz.colors.orange, 12);

                            // Vertex dots
                            for (var i = 0; i < n; i++) {
                                viz.drawPoint(pts[i][0], pts[i][1], viz.colors.white, '', 4);
                            }

                            // Labels
                            var name = names[n] || (n + '-gon');
                            viz.screenText(name + '  (' + n + ' sides)', viz.width / 2, 22, viz.colors.blue, 16);
                            viz.screenText('Each angle = ' + intAngle.toFixed(1) + '\u00b0    |    Angle sum = ' + angleSum + '\u00b0', viz.width / 2, viz.height - 16, viz.colors.teal, 12);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'What is each interior angle of a regular octagon (8 sides)?',
                    hint: 'Use the formula: \\(\\frac{(n-2) \\times 180}{n}\\) with \\(n = 8\\).',
                    solution: '\\(\\frac{(8-2) \\times 180}{8} = \\frac{6 \\times 180}{8} = \\frac{1080}{8} = 135^\\circ\\).'
                },
                {
                    question: 'If each interior angle of a regular polygon is \\(150^\\circ\\), how many sides does it have?',
                    hint: 'Set \\(\\frac{(n-2) \\times 180}{n} = 150\\) and solve for \\(n\\).',
                    solution: '\\((n-2) \\times 180 = 150n\\), so \\(180n - 360 = 150n\\), giving \\(30n = 360\\), hence \\(n = 12\\). It is a regular dodecagon.'
                },
                {
                    question: 'As the number of sides gets very large, what shape does a regular polygon approach?',
                    hint: 'Try the slider with 12 sides. What does it look like?',
                    solution: 'A <strong>circle</strong>! As \\(n \\to \\infty\\), the interior angle approaches \\(180^\\circ\\), and the polygon becomes smoother and rounder, approaching a perfect circle.'
                }
            ]
        },
        // ============================================================
        // SECTION 2: Irregular Polygons
        // ============================================================
        {
            id: 'ch05-sec02',
            title: 'Irregular Polygons',
            content: `
                <h2>Irregular Polygons</h2>

                <p>Not every polygon is regular. In fact, most polygons in the real world are <em>irregular</em>, with sides and angles of different sizes. But they still follow important rules!</p>

                <div class="env-block definition">
                    <div class="env-title">Convex vs. Concave</div>
                    <div class="env-body">
                        <p>A polygon is <strong>convex</strong> if all interior angles are less than \\(180^\\circ\\) (no "dents"). A polygon is <strong>concave</strong> if at least one interior angle is greater than \\(180^\\circ\\) (it has a "cave" or dent).</p>
                    </div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Polygon Angle Sum Theorem</div>
                    <div class="env-body">
                        <p>The sum of interior angles of any polygon with \\(n\\) sides (regular or not) is:</p>
                        \\[ \\text{Angle sum} = (n - 2) \\times 180^\\circ \\]
                        <p>This works because you can split any \\(n\\)-sided polygon into \\(n - 2\\) triangles.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="viz-irreg-drag"></div>

                <div class="env-block intuition">
                    <div class="env-title">Why Does This Work?</div>
                    <div class="env-body">
                        <p>Pick any vertex and draw diagonals to all non-adjacent vertices. You split the polygon into triangles. Each triangle has \\(180^\\circ\\), and you get \\(n - 2\\) triangles. Add them up: \\((n-2) \\times 180^\\circ\\)!</p>
                    </div>
                </div>

                <h3>Quick Reference</h3>
                <ul>
                    <li>Triangle (3 sides): \\(180^\\circ\\)</li>
                    <li>Quadrilateral (4 sides): \\(360^\\circ\\)</li>
                    <li>Pentagon (5 sides): \\(540^\\circ\\)</li>
                    <li>Hexagon (6 sides): \\(720^\\circ\\)</li>
                </ul>
            `,
            visualizations: [
                {
                    id: 'viz-irreg-drag',
                    title: 'Drag Vertices to Make Irregular Polygons',
                    description: 'Drag the corners to reshape the polygon. The angle sum stays the same no matter what!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 40, originX: 280, originY: 210 });
                        var numSides = 5;

                        function makeRegular(n) {
                            var pts = [];
                            for (var i = 0; i < n; i++) {
                                var a = -Math.PI / 2 + (2 * Math.PI * i) / n;
                                pts.push([2.5 * Math.cos(a), 2.5 * Math.sin(a)]);
                            }
                            return pts;
                        }

                        var verts = makeRegular(numSides);
                        var drags = [];

                        function rebuildDrags() {
                            viz.draggables = [];
                            drags = [];
                            for (var i = 0; i < verts.length; i++) {
                                (function(idx) {
                                    var d = viz.addDraggable('v' + idx, verts[idx][0], verts[idx][1], viz.colors.orange, 8, function(x, y) {
                                        verts[idx][0] = Math.max(-6, Math.min(6, x));
                                        verts[idx][1] = Math.max(-4, Math.min(4, y));
                                        d.x = verts[idx][0]; d.y = verts[idx][1];
                                    });
                                    drags.push(d);
                                })(i);
                            }
                        }

                        rebuildDrags();

                        VizEngine.createButton(controls, '5 sides', function() { numSides = 5; verts = makeRegular(5); rebuildDrags(); });
                        VizEngine.createButton(controls, '6 sides', function() { numSides = 6; verts = makeRegular(6); rebuildDrags(); });
                        VizEngine.createButton(controls, '7 sides', function() { numSides = 7; verts = makeRegular(7); rebuildDrags(); });
                        VizEngine.createButton(controls, '8 sides', function() { numSides = 8; verts = makeRegular(8); rebuildDrags(); });

                        function draw() {
                            viz.clear();
                            var n = verts.length;

                            // Sync drag positions
                            for (var i = 0; i < drags.length; i++) {
                                verts[i][0] = drags[i].x;
                                verts[i][1] = drags[i].y;
                            }

                            viz.drawPolygon(verts, viz.colors.purple + '18', viz.colors.purple, 2);

                            // Triangulation from vertex 0
                            for (var i = 2; i < n; i++) {
                                viz.drawSegment(verts[0][0], verts[0][1], verts[i][0], verts[i][1], viz.colors.teal + '33', 1, true);
                            }

                            // Compute and display angles
                            var angles = [];
                            for (var i = 0; i < n; i++) {
                                var prev = verts[(i + n - 1) % n];
                                var cur = verts[i];
                                var next = verts[(i + 1) % n];
                                var a1 = Math.atan2(prev[1] - cur[1], prev[0] - cur[0]);
                                var a2 = Math.atan2(next[1] - cur[1], next[0] - cur[0]);
                                var ang = (a1 - a2) * 180 / Math.PI;
                                while (ang < 0) ang += 360;
                                if (ang > 350) ang = 360 - ang;
                                angles.push(ang);

                                // Small angle label
                                var mid = (a1 + a2) / 2;
                                viz.drawText(Math.round(ang) + '\u00b0', cur[0] + Math.cos(mid) * 0.7, cur[1] + Math.sin(mid) * 0.7, viz.colors.orange, 10);
                            }

                            var sum = angles.reduce(function(s, v) { return s + v; }, 0);
                            var expected = (n - 2) * 180;

                            viz.screenText(n + '-sided polygon', viz.width / 2, 20, viz.colors.purple, 15);
                            viz.screenText('Angle sum: ' + Math.round(sum) + '\u00b0  (expected: ' + expected + '\u00b0)', viz.width / 2, viz.height - 16, viz.colors.teal, 12);
                            viz.screenText(n - 2 + ' triangles inside', viz.width / 2, viz.height - 36, viz.colors.text, 11);

                            viz.drawDraggables();
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'What is the sum of interior angles of a heptagon (7 sides)?',
                    hint: 'Use \\((n-2) \\times 180^\\circ\\).',
                    solution: '\\((7-2) \\times 180 = 5 \\times 180 = 900^\\circ\\).'
                },
                {
                    question: 'A polygon has an interior angle sum of \\(1440^\\circ\\). How many sides does it have?',
                    hint: 'Set \\((n-2) \\times 180 = 1440\\) and solve for \\(n\\).',
                    solution: '\\(n - 2 = \\frac{1440}{180} = 8\\), so \\(n = 10\\). It is a decagon.'
                },
                {
                    question: 'Can a convex polygon have an interior angle of \\(200^\\circ\\)? Why or why not?',
                    hint: 'Review the definition of convex: all interior angles must be less than \\(180^\\circ\\).',
                    solution: '<strong>No.</strong> A convex polygon requires every interior angle to be less than \\(180^\\circ\\). An angle of \\(200^\\circ\\) would make the polygon concave (it would have a "dent").'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Circles
        // ============================================================
        {
            id: 'ch05-sec03',
            title: 'Circles',
            content: `
                <h2>Circles</h2>

                <div class="env-block definition">
                    <div class="env-title">Circle</div>
                    <div class="env-body">
                        <p>A circle is the set of all points that are the same distance from a fixed point called the <strong>center</strong>. That distance is called the <strong>radius</strong> (\\(r\\)).</p>
                    </div>
                </div>

                <p>Key vocabulary:</p>
                <ul>
                    <li><strong>Radius (\\(r\\))</strong>: Distance from center to any point on the circle.</li>
                    <li><strong>Diameter (\\(d\\))</strong>: Distance across the circle through the center. \\(d = 2r\\).</li>
                    <li><strong>Circumference (\\(C\\))</strong>: The distance around the circle. \\(C = \\pi \\times d = 2\\pi r\\).</li>
                </ul>

                <h3>What is \\(\\pi\\)?</h3>
                <p>The number \\(\\pi\\) (pi) is the ratio of a circle's circumference to its diameter. For EVERY circle, big or small:</p>
                \\[ \\pi = \\frac{C}{d} \\approx 3.14159\\ldots \\]
                <p>It never ends and never repeats. But \\(3.14\\) is close enough for most work!</p>

                <div class="viz-placeholder" data-viz="viz-circle-roll"></div>

                <div class="env-block intuition">
                    <div class="env-title">Pi in Action</div>
                    <div class="env-body">
                        <p>Imagine cutting a piece of string as long as the diameter. You would need a little more than <strong>3 of those strings</strong> to wrap all the way around the circle. That "little more than 3" is exactly \\(\\pi\\)!</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'viz-circle-roll',
                    title: 'Roll the Circle to Discover Pi',
                    description: 'Click Play to roll the circle. Its circumference unrolls into a straight line equal to pi times the diameter!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 340, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;
                        var radius = 40;
                        var cx0 = 80, cy = 180;
                        var circumference = 2 * Math.PI * radius;
                        var progress = 0;
                        var playing = false;
                        var startTime = 0;

                        VizEngine.createButton(controls, 'Play', function() {
                            if (!playing) { playing = true; progress = 0; }
                        });
                        VizEngine.createButton(controls, 'Reset', function() { playing = false; progress = 0; });

                        function draw(t) {
                            viz.clear();
                            if (playing) {
                                progress = Math.min(1, progress + 0.005);
                                if (progress >= 1) playing = false;
                            }

                            var rollDist = progress * circumference;
                            var cx = cx0 + rollDist;
                            var rollAngle = rollDist / radius;

                            // Ground line
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(cx0, cy + radius + 2);
                            ctx.lineTo(cx0 + circumference + 40, cy + radius + 2);
                            ctx.stroke();

                            // Circumference line (unrolled portion)
                            if (progress > 0) {
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 4;
                                ctx.beginPath();
                                ctx.moveTo(cx0, cy + radius + 2);
                                ctx.lineTo(cx0 + rollDist, cy + radius + 2);
                                ctx.stroke();
                            }

                            // Diameter markers
                            var diam = 2 * radius;
                            ctx.strokeStyle = viz.colors.blue + '55';
                            ctx.lineWidth = 1;
                            for (var i = 0; i <= 3; i++) {
                                var xm = cx0 + i * diam;
                                if (xm <= cx0 + circumference + 5) {
                                    ctx.beginPath();
                                    ctx.moveTo(xm, cy + radius + 2);
                                    ctx.lineTo(xm, cy + radius + 18);
                                    ctx.stroke();
                                    if (i > 0) {
                                        ctx.fillStyle = viz.colors.blue;
                                        ctx.font = '11px -apple-system,sans-serif';
                                        ctx.textAlign = 'center';
                                        ctx.fillText(i + 'd', xm - diam / 2, cy + radius + 30);
                                    }
                                }
                            }

                            // pi*d marker
                            var piX = cx0 + circumference;
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(piX, cy + radius - 5);
                            ctx.lineTo(piX, cy + radius + 22);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.green;
                            ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u03c0d \u2248 ' + circumference.toFixed(1) + ' px', piX, cy + radius + 36);

                            // Circle
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
                            ctx.stroke();

                            // Mark on circle showing rotation
                            ctx.fillStyle = viz.colors.orange;
                            ctx.beginPath();
                            var markAngle = -Math.PI / 2 - rollAngle;
                            ctx.arc(cx + radius * Math.cos(markAngle), cy + radius * Math.sin(markAngle), 5, 0, Math.PI * 2);
                            ctx.fill();

                            // Diameter line inside circle
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(cx - radius, cy);
                            ctx.lineTo(cx + radius, cy);
                            ctx.stroke();

                            // Center dot
                            ctx.fillStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.arc(cx, cy, 3, 0, Math.PI * 2);
                            ctx.fill();

                            // Labels
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('d = ' + (2 * radius), cx, cy - radius - 12);
                            ctx.fillText('r = ' + radius, cx + radius / 2, cy - 8);

                            // Title
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Circumference = \u03c0 \u00d7 diameter', W / 2, 24);

                            if (progress >= 1) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('C = \u03c0d \u2248 3.14 \u00d7 ' + (2 * radius) + ' = ' + circumference.toFixed(1), W / 2, H - 16);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A circle has a radius of 7 cm. What is its diameter and circumference?',
                    hint: '\\(d = 2r\\) and \\(C = \\pi d\\).',
                    solution: 'Diameter: \\(d = 2 \\times 7 = 14\\) cm. Circumference: \\(C = \\pi \\times 14 = 14\\pi \\approx 43.98\\) cm.'
                },
                {
                    question: 'A wheel has a circumference of 100 cm. What is its radius?',
                    hint: '\\(C = 2\\pi r\\), so \\(r = \\frac{C}{2\\pi}\\).',
                    solution: '\\(r = \\frac{100}{2\\pi} = \\frac{50}{\\pi} \\approx 15.92\\) cm.'
                },
                {
                    question: 'If you triple the radius of a circle, what happens to the circumference?',
                    hint: '\\(C = 2\\pi r\\). If \\(r\\) becomes \\(3r\\), what is the new \\(C\\)?',
                    solution: 'The new circumference is \\(2\\pi(3r) = 3 \\times 2\\pi r = 3C\\). The circumference also triples!'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Arcs & Sectors
        // ============================================================
        {
            id: 'ch05-sec04',
            title: 'Arcs & Sectors',
            content: `
                <h2>Arcs & Sectors</h2>

                <p>What if we only take a <em>piece</em> of a circle? That gives us arcs and sectors.</p>

                <div class="env-block definition">
                    <div class="env-title">Arc</div>
                    <div class="env-body">
                        <p>An <strong>arc</strong> is a portion of a circle's circumference. The <strong>central angle</strong> (\\(\\theta\\)) is the angle at the center that "opens up" to the arc.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Sector</div>
                    <div class="env-body">
                        <p>A <strong>sector</strong> is the "pie slice" region bounded by two radii and an arc. Think of a slice of pizza!</p>
                    </div>
                </div>

                <p>The arc length and sector area depend on what fraction of the full circle you take:</p>
                \\[ \\text{Arc length} = \\frac{\\theta}{360^\\circ} \\times 2\\pi r \\]
                \\[ \\text{Sector area} = \\frac{\\theta}{360^\\circ} \\times \\pi r^2 \\]

                <div class="viz-placeholder" data-viz="viz-pie-chart"></div>

                <div class="env-block example">
                    <div class="env-title">Pizza Math</div>
                    <div class="env-body">
                        <p>If a pizza has radius 15 cm and you cut it into 8 equal slices, each slice has a central angle of \\(\\frac{360}{8} = 45^\\circ\\). The crust (arc length) of each slice is \\(\\frac{45}{360} \\times 2\\pi(15) = \\frac{1}{8} \\times 30\\pi \\approx 11.8\\) cm.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'viz-pie-chart',
                    title: 'Pie Chart Maker',
                    description: 'Adjust the number of slices and the highlighted slice angle to see arc length and sector area.',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 40, originX: 280, originY: 210 });
                        var numSlices = 6;
                        var highlightIdx = 0;
                        var radius = 3;

                        VizEngine.createSlider(controls, 'Slices', 2, 12, 6, 1, function(val) { numSlices = Math.round(val); });

                        var sliceColors = ['#58a6ff', '#3fb9a0', '#f0883e', '#3fb950', '#bc8cff', '#f85149', '#d29922', '#f778ba', '#58a6ff88', '#3fb9a088', '#f0883e88', '#3fb95088'];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var sc = viz.toScreen(0, 0);
                            var rPx = radius * viz.scale;
                            var sliceAngle = (2 * Math.PI) / numSlices;

                            for (var i = 0; i < numSlices; i++) {
                                var startA = -Math.PI / 2 + i * sliceAngle;
                                var endA = startA + sliceAngle;
                                var isHi = (i === highlightIdx % numSlices);

                                // Sector fill
                                ctx.fillStyle = sliceColors[i % sliceColors.length] + (isHi ? '55' : '22');
                                ctx.beginPath();
                                ctx.moveTo(sc[0], sc[1]);
                                ctx.arc(sc[0], sc[1], rPx, startA, endA);
                                ctx.closePath();
                                ctx.fill();

                                // Sector outline
                                ctx.strokeStyle = sliceColors[i % sliceColors.length];
                                ctx.lineWidth = isHi ? 3 : 1;
                                ctx.beginPath();
                                ctx.moveTo(sc[0], sc[1]);
                                ctx.arc(sc[0], sc[1], rPx, startA, endA);
                                ctx.closePath();
                                ctx.stroke();

                                // Slice label
                                var mid = (startA + endA) / 2;
                                var lx = sc[0] + (rPx * 0.6) * Math.cos(mid);
                                var ly = sc[1] + (rPx * 0.6) * Math.sin(mid);
                                ctx.fillStyle = sliceColors[i % sliceColors.length];
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText((i + 1), lx, ly);
                            }

                            // Highlighted sector info
                            var angleDeg = 360 / numSlices;
                            var arcLen = (angleDeg / 360) * 2 * Math.PI * radius;
                            var sectorArea = (angleDeg / 360) * Math.PI * radius * radius;

                            // Central angle arc
                            var hiStart = -Math.PI / 2 + (highlightIdx % numSlices) * sliceAngle;
                            var hiEnd = hiStart + sliceAngle;
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(sc[0], sc[1], 22, hiStart, hiEnd);
                            ctx.stroke();

                            // Info
                            viz.screenText(numSlices + ' equal slices', viz.width / 2, 22, viz.colors.blue, 15);
                            viz.screenText('Central angle = ' + angleDeg.toFixed(1) + '\u00b0', viz.width / 2, viz.height - 48, viz.colors.yellow, 12);
                            viz.screenText('Arc length = ' + arcLen.toFixed(2) + ' units    Sector area = ' + sectorArea.toFixed(2) + ' sq units', viz.width / 2, viz.height - 28, viz.colors.teal, 11);
                            viz.screenText('(radius = ' + radius + ')', viz.width / 2, viz.height - 10, viz.colors.text, 10);

                            // Center dot
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath();
                            ctx.arc(sc[0], sc[1], 3, 0, Math.PI * 2);
                            ctx.fill();
                        }

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left - viz.width / 2;
                            var my = e.clientY - rect.top - viz.height * 0.525;
                            var clickAngle = Math.atan2(my, mx) + Math.PI / 2;
                            if (clickAngle < 0) clickAngle += 2 * Math.PI;
                            highlightIdx = Math.floor(clickAngle / (2 * Math.PI / numSlices)) % numSlices;
                            draw();
                        });

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A circle with radius 10 cm has a sector with central angle \\(90^\\circ\\). What is the arc length of this sector?',
                    hint: '\\(\\text{Arc length} = \\frac{\\theta}{360} \\times 2\\pi r\\).',
                    solution: '\\(\\frac{90}{360} \\times 2\\pi(10) = \\frac{1}{4} \\times 20\\pi = 5\\pi \\approx 15.71\\) cm.'
                },
                {
                    question: 'What fraction of a circle is a sector with central angle \\(120^\\circ\\)?',
                    hint: 'A full circle is \\(360^\\circ\\).',
                    solution: '\\(\\frac{120}{360} = \\frac{1}{3}\\). The sector is one-third of the circle.'
                },
                {
                    question: 'A sector has an arc length of \\(4\\pi\\) cm and a radius of 6 cm. What is its central angle?',
                    hint: 'Use \\(\\text{arc length} = \\frac{\\theta}{360} \\times 2\\pi r\\) and solve for \\(\\theta\\).',
                    solution: '\\(4\\pi = \\frac{\\theta}{360} \\times 12\\pi\\), so \\(\\frac{\\theta}{360} = \\frac{4}{12} = \\frac{1}{3}\\), giving \\(\\theta = 120^\\circ\\).'
                }
            ]
        }
    ]
});
