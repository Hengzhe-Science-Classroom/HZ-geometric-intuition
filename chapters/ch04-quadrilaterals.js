window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: 'Quadrilaterals',
    subtitle: 'Four-sided shapes and the family tree that connects them all!',
    sections: [
        // ============================================================
        // SECTION 1: Rectangle & Square
        // ============================================================
        {
            id: 'ch04-sec01',
            title: 'Rectangle & Square',
            content: `
                <h2>Rectangle & Square</h2>

                <div class="env-block intuition">
                    <div class="env-title">Welcome to Quadrilaterals!</div>
                    <div class="env-body">
                        <p>A <strong>quadrilateral</strong> is any shape with exactly four straight sides. In this chapter you will meet the most important members of the quadrilateral family, starting with two shapes you already know: the rectangle and the square.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Rectangle</div>
                    <div class="env-body">
                        <p>A rectangle is a quadrilateral with <strong>four right angles</strong> (each angle is \\(90^\\circ\\)). Opposite sides are equal in length and parallel to each other.</p>
                    </div>
                </div>

                <p>Look around the room. Books, screens, doors, windows: rectangles are everywhere! What makes them special?</p>
                <ul>
                    <li>All four corners are <strong>right angles</strong> (perfectly square corners).</li>
                    <li>The two longer sides (called the <em>length</em>) are equal, and the two shorter sides (called the <em>width</em>) are equal.</li>
                    <li>The diagonals (lines connecting opposite corners) are <strong>equal in length</strong> and <strong>bisect each other</strong> (cut each other exactly in half).</li>
                </ul>

                <div class="viz-placeholder" data-viz="viz-rect-drag"></div>

                <div class="env-block definition">
                    <div class="env-title">Square</div>
                    <div class="env-body">
                        <p>A square is a rectangle where <strong>all four sides are equal</strong>. It has four right angles AND four equal sides. A square is a special rectangle!</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Key Insight</div>
                    <div class="env-body">
                        <p>Every square is a rectangle, but not every rectangle is a square. A square is just a rectangle that happens to have all sides the same length.</p>
                    </div>
                </div>

                <h3>Diagonal Properties</h3>
                <p>In a rectangle, the two diagonals have the same length. You can check this: if the sides are \\(l\\) and \\(w\\), each diagonal has length:</p>
                \\[ d = \\sqrt{l^2 + w^2} \\]
                <p>In a square with side \\(s\\), the diagonal is \\(d = s\\sqrt{2}\\).</p>
            `,
            visualizations: [
                {
                    id: 'viz-rect-drag',
                    title: 'Drag the Rectangle Corners',
                    description: 'Drag the orange handle to resize. Watch how the properties update in real time!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 380, scale: 40, originX: 280, originY: 200 });
                        var hw = viz.addDraggable('hw', 3, 2, viz.colors.orange, 8, function(x, y) {
                            hw.x = Math.max(0.5, Math.min(6, Math.abs(x)));
                            hw.y = Math.max(0.5, Math.min(4, Math.abs(y)));
                        });

                        function draw() {
                            viz.clear();
                            var w = hw.x, h = hw.y;
                            var pts = [[-w, -h], [w, -h], [w, h], [-w, h]];

                            // Fill
                            viz.drawPolygon(pts, viz.colors.blue + '22', viz.colors.blue, 2);

                            // Right angle markers
                            var ctx = viz.ctx;
                            var sz = 0.3;
                            var corners = [[-w,-h,1,1],[w,-h,-1,1],[w,h,-1,-1],[-w,h,1,-1]];
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1.5;
                            for (var i = 0; i < 4; i++) {
                                var c = corners[i];
                                var p0 = viz.toScreen(c[0] + sz * c[2], c[1]);
                                var p1 = viz.toScreen(c[0] + sz * c[2], c[1] + sz * c[3]);
                                var p2 = viz.toScreen(c[0], c[1] + sz * c[3]);
                                ctx.beginPath();
                                ctx.moveTo(p0[0], p0[1]);
                                ctx.lineTo(p1[0], p1[1]);
                                ctx.lineTo(p2[0], p2[1]);
                                ctx.stroke();
                            }

                            // Diagonals (dashed)
                            viz.drawSegment(-w, -h, w, h, viz.colors.purple + '88', 1, true);
                            viz.drawSegment(w, -h, -w, h, viz.colors.purple + '88', 1, true);

                            // Labels
                            var diag = Math.sqrt(4*w*w + 4*h*h);
                            viz.drawText('Width = ' + (2*w).toFixed(1), 0, -h - 0.5, viz.colors.blue, 13);
                            viz.drawText('Height = ' + (2*h).toFixed(1), w + 0.8, 0, viz.colors.blue, 13);
                            viz.drawText('d = ' + diag.toFixed(2), 0.3, 0.4, viz.colors.purple, 12);

                            // Corners
                            for (var i = 0; i < 4; i++) {
                                viz.drawPoint(pts[i][0], pts[i][1], viz.colors.white, '', 4);
                            }

                            var isSquare = Math.abs(w - h) < 0.15;
                            viz.screenText(isSquare ? 'SQUARE!' : 'RECTANGLE', viz.width / 2, 22, isSquare ? viz.colors.green : viz.colors.blue, 16);
                            viz.screenText('90\u00b0 at every corner', viz.width / 2, viz.height - 16, viz.colors.teal, 12);

                            viz.drawDraggables();
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A rectangle has length 8 cm and width 6 cm. What is the length of each diagonal?',
                    hint: 'Use the diagonal formula: \\(d = \\sqrt{l^2 + w^2}\\).',
                    solution: '\\(d = \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = \\sqrt{100} = 10\\) cm. This is a 6-8-10 right triangle!'
                },
                {
                    question: 'True or false: "All squares are rectangles, but not all rectangles are squares."',
                    hint: 'Think about what extra property a square has that a rectangle does not require.',
                    solution: '<strong>True.</strong> A square satisfies every requirement of a rectangle (four right angles, opposite sides equal and parallel). But a rectangle only needs opposite sides equal; it does not require all four sides to be the same length.'
                },
                {
                    question: 'A square has a diagonal of length \\(10\\) cm. What is the side length?',
                    hint: 'For a square, \\(d = s\\sqrt{2}\\), so \\(s = d / \\sqrt{2}\\).',
                    solution: '\\(s = \\dfrac{10}{\\sqrt{2}} = \\dfrac{10\\sqrt{2}}{2} = 5\\sqrt{2} \\approx 7.07\\) cm.'
                }
            ]
        },
        // ============================================================
        // SECTION 2: Parallelogram & Rhombus
        // ============================================================
        {
            id: 'ch04-sec02',
            title: 'Parallelogram & Rhombus',
            content: `
                <h2>Parallelogram & Rhombus</h2>

                <p>What happens if we take a rectangle and tilt it? The right angles disappear, but the opposite sides stay parallel. That gives us a <strong>parallelogram</strong>!</p>

                <div class="env-block definition">
                    <div class="env-title">Parallelogram</div>
                    <div class="env-body">
                        <p>A quadrilateral where <strong>both pairs of opposite sides are parallel</strong> (and equal in length). Opposite angles are equal, and consecutive angles add up to \\(180^\\circ\\).</p>
                    </div>
                </div>

                <p>Key properties of a parallelogram:</p>
                <ul>
                    <li>Opposite sides are parallel AND equal: \\(AB \\parallel CD\\) and \\(AB = CD\\).</li>
                    <li>Opposite angles are equal: \\(\\angle A = \\angle C\\) and \\(\\angle B = \\angle D\\).</li>
                    <li>Consecutive (neighboring) angles are supplementary: \\(\\angle A + \\angle B = 180^\\circ\\).</li>
                    <li>The diagonals <strong>bisect each other</strong> (each cuts the other in half).</li>
                </ul>

                <div class="viz-placeholder" data-viz="viz-para-drag"></div>

                <div class="env-block definition">
                    <div class="env-title">Rhombus</div>
                    <div class="env-body">
                        <p>A rhombus is a parallelogram where <strong>all four sides are equal</strong>. Think of it as a "tilted square." Its diagonals cross at right angles and bisect each other.</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Family Connection</div>
                    <div class="env-body">
                        <p>A square is both a rectangle AND a rhombus. It is the only shape that belongs to both families!</p>
                    </div>
                </div>

                <h3>Diagonal Magic in a Rhombus</h3>
                <p>In a rhombus, the diagonals are <strong>perpendicular</strong> (they cross at \\(90^\\circ\\)). Each diagonal also cuts the opposite angles exactly in half. This makes the rhombus a diamond shape with beautiful symmetry.</p>
            `,
            visualizations: [
                {
                    id: 'viz-para-drag',
                    title: 'Draggable Parallelogram',
                    description: 'Drag the orange handle to change the slant. Watch side lengths and angles update!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 380, scale: 40, originX: 280, originY: 200 });
                        var tilt = viz.addDraggable('tilt', 1.5, 2, viz.colors.orange, 8, function(x, y) {
                            tilt.x = Math.max(-3, Math.min(3, x));
                            tilt.y = Math.max(0.5, Math.min(4, y));
                        });
                        var baseW = 3;

                        function draw() {
                            viz.clear();
                            var sx = tilt.x, h = tilt.y;
                            var pts = [[-baseW, -h], [baseW, -h], [baseW + sx, h], [-baseW + sx, h]];
                            viz.drawPolygon(pts, viz.colors.teal + '22', viz.colors.teal, 2);

                            // Diagonals
                            viz.drawSegment(pts[0][0], pts[0][1], pts[2][0], pts[2][1], viz.colors.purple + '66', 1, true);
                            viz.drawSegment(pts[1][0], pts[1][1], pts[3][0], pts[3][1], viz.colors.purple + '66', 1, true);

                            // Midpoint of diagonals (should be the same!)
                            var mx = (pts[0][0] + pts[2][0]) / 2, my = (pts[0][1] + pts[2][1]) / 2;
                            viz.drawPoint(mx, my, viz.colors.purple, '', 4);

                            // Side lengths
                            var sideTop = 2 * baseW;
                            var sideLeft = Math.sqrt(sx * sx + 4 * h * h);

                            // Angles
                            var angleBot = Math.atan2(2 * h, sx) * 180 / Math.PI;
                            if (angleBot < 0) angleBot += 180;

                            // Labels
                            viz.drawText('top = ' + sideTop.toFixed(1), sx / 2, h + 0.5, viz.colors.teal, 12);
                            viz.drawText('bottom = ' + sideTop.toFixed(1), 0, -h - 0.5, viz.colors.teal, 12);
                            viz.drawText('side = ' + sideLeft.toFixed(2), -baseW + sx / 2 - 1.2, 0, viz.colors.orange, 11);

                            var isRhombus = Math.abs(sideLeft - sideTop) < 0.3;
                            viz.screenText(isRhombus ? 'RHOMBUS!' : 'PARALLELOGRAM', viz.width / 2, 20, isRhombus ? viz.colors.green : viz.colors.teal, 15);
                            viz.screenText('\u2220 = ' + angleBot.toFixed(0) + '\u00b0 and ' + (180 - angleBot).toFixed(0) + '\u00b0', viz.width / 2, viz.height - 16, viz.colors.yellow, 12);

                            for (var i = 0; i < 4; i++) viz.drawPoint(pts[i][0], pts[i][1], viz.colors.white, '', 4);
                            viz.drawDraggables();
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In a parallelogram, one angle is \\(70^\\circ\\). What are the other three angles?',
                    hint: 'Opposite angles are equal, and consecutive angles add up to \\(180^\\circ\\).',
                    solution: 'The opposite angle is also \\(70^\\circ\\). Each consecutive angle is \\(180^\\circ - 70^\\circ = 110^\\circ\\). So the four angles are \\(70^\\circ, 110^\\circ, 70^\\circ, 110^\\circ\\).'
                },
                {
                    question: 'A rhombus has diagonals of length 6 cm and 8 cm. What is the side length?',
                    hint: 'The diagonals of a rhombus bisect each other at right angles, creating four right triangles with legs 3 and 4.',
                    solution: 'Each half-diagonal is 3 cm and 4 cm. By the Pythagorean theorem, the side is \\(\\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\) cm.'
                },
                {
                    question: 'True or false: "The diagonals of a parallelogram are always equal in length."',
                    hint: 'Think about a very tilted parallelogram versus a rectangle.',
                    solution: '<strong>False.</strong> The diagonals of a parallelogram bisect each other, but they are only equal in length when the parallelogram is a rectangle.'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Trapezoid & Kite
        // ============================================================
        {
            id: 'ch04-sec03',
            title: 'Trapezoid & Kite',
            content: `
                <h2>Trapezoid & Kite</h2>

                <p>Not all quadrilaterals have two pairs of parallel sides. Let's meet two shapes that play by different rules.</p>

                <div class="env-block definition">
                    <div class="env-title">Trapezoid (Trapezium)</div>
                    <div class="env-body">
                        <p>A quadrilateral with <strong>exactly one pair of parallel sides</strong>. The parallel sides are called <em>bases</em>, and the other two sides are called <em>legs</em>.</p>
                    </div>
                </div>

                <p>When the two legs are equal in length, we call it an <strong>isosceles trapezoid</strong>. It has a nice symmetry: the base angles are equal and the diagonals are equal.</p>

                <div class="env-block definition">
                    <div class="env-title">Kite</div>
                    <div class="env-body">
                        <p>A quadrilateral with <strong>two pairs of consecutive sides that are equal</strong>. One pair of opposite angles (between the unequal sides) are equal. The diagonals are perpendicular, and one diagonal bisects the other.</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="viz-quad-morph"></div>

                <div class="env-block intuition">
                    <div class="env-title">Spot the Difference</div>
                    <div class="env-body">
                        <p>In a <strong>parallelogram</strong>, both pairs of opposite sides are parallel. In a <strong>trapezoid</strong>, only one pair is parallel. In a <strong>kite</strong>, no sides need to be parallel, but two pairs of adjacent sides are equal.</p>
                    </div>
                </div>

                <h3>Angle Sum</h3>
                <p>Every quadrilateral, no matter the shape, has interior angles that add up to \\(360^\\circ\\). This works because you can split any quadrilateral into two triangles, and each triangle has \\(180^\\circ\\):</p>
                \\[ 180^\\circ + 180^\\circ = 360^\\circ \\]
            `,
            visualizations: [
                {
                    id: 'viz-quad-morph',
                    title: 'Shape Morpher',
                    description: 'Click a button to morph between different quadrilaterals. Watch the shape transform!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 380, scale: 40, originX: 280, originY: 200 });

                        var shapes = {
                            trapezoid: [[-3, -1.5], [3, -1.5], [2, 1.5], [-2, 1.5]],
                            isosceles: [[-3, -1.5], [3, -1.5], [1.5, 1.5], [-1.5, 1.5]],
                            kite:      [[0, -2.5], [1.8, 0], [0, 3], [-1.8, 0]],
                            rectangle: [[-3, -1.5], [3, -1.5], [3, 1.5], [-3, 1.5]],
                            rhombus:   [[0, -2], [2.5, 0], [0, 2], [-2.5, 0]]
                        };

                        var current = shapes.trapezoid.map(function(p) { return [p[0], p[1]]; });
                        var target = current;
                        var label = 'Trapezoid';
                        var t = 1;

                        VizEngine.createButton(controls, 'Trapezoid', function() { target = shapes.trapezoid; label = 'Trapezoid'; t = 0; });
                        VizEngine.createButton(controls, 'Isosceles', function() { target = shapes.isosceles; label = 'Isosceles Trapezoid'; t = 0; });
                        VizEngine.createButton(controls, 'Kite', function() { target = shapes.kite; label = 'Kite'; t = 0; });
                        VizEngine.createButton(controls, 'Rectangle', function() { target = shapes.rectangle; label = 'Rectangle'; t = 0; });
                        VizEngine.createButton(controls, 'Rhombus', function() { target = shapes.rhombus; label = 'Rhombus'; t = 0; });

                        function lerp(a, b, f) { return a + (b - a) * f; }

                        function draw() {
                            viz.clear();
                            if (t < 1) {
                                t = Math.min(1, t + 0.03);
                                var ease = t * t * (3 - 2 * t);
                                for (var i = 0; i < 4; i++) {
                                    current[i][0] = lerp(current[i][0], target[i][0], ease * 0.15);
                                    current[i][1] = lerp(current[i][1], target[i][1], ease * 0.15);
                                }
                            }

                            viz.drawPolygon(current, viz.colors.orange + '22', viz.colors.orange, 2.5);

                            // Draw diagonal
                            viz.drawSegment(current[0][0], current[0][1], current[2][0], current[2][1], viz.colors.purple + '55', 1, true);

                            // Side lengths
                            var ctx = viz.ctx;
                            for (var i = 0; i < 4; i++) {
                                var j = (i + 1) % 4;
                                var dx = current[j][0] - current[i][0];
                                var dy = current[j][1] - current[i][1];
                                var len = Math.sqrt(dx * dx + dy * dy);
                                var mx = (current[i][0] + current[j][0]) / 2;
                                var my = (current[i][1] + current[j][1]) / 2;
                                var nx = -dy / len * 0.4, ny = dx / len * 0.4;
                                viz.drawText(len.toFixed(1), mx + nx, my + ny, viz.colors.text, 11);
                            }

                            // Corners
                            for (var i = 0; i < 4; i++) viz.drawPoint(current[i][0], current[i][1], viz.colors.white, '', 4);

                            viz.screenText(label, viz.width / 2, 22, viz.colors.orange, 16);

                            // Angle sum
                            var angles = [];
                            for (var i = 0; i < 4; i++) {
                                var p = current[(i + 3) % 4], c = current[i], n = current[(i + 1) % 4];
                                var a1 = Math.atan2(p[1] - c[1], p[0] - c[0]);
                                var a2 = Math.atan2(n[1] - c[1], n[0] - c[0]);
                                var a = (a1 - a2) * 180 / Math.PI;
                                while (a < 0) a += 360;
                                if (a > 180) a = 360 - a;
                                angles.push(a);
                            }
                            var sum = angles.reduce(function(s, v) { return s + v; }, 0);
                            viz.screenText('Angles: ' + angles.map(function(a) { return a.toFixed(0) + '\u00b0'; }).join(' + ') + ' = ' + sum.toFixed(0) + '\u00b0', viz.width / 2, viz.height - 16, viz.colors.teal, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A trapezoid has bases of 10 cm and 6 cm. One base angle is \\(75^\\circ\\). If it is an isosceles trapezoid, what are all four angles?',
                    hint: 'In an isosceles trapezoid, both base angles on the same base are equal.',
                    solution: 'The two angles on the longer base are both \\(75^\\circ\\). Since the angle sum is \\(360^\\circ\\), the two angles on the shorter base are each \\(\\frac{360 - 150}{2} = 105^\\circ\\).'
                },
                {
                    question: 'A kite has two sides of length 5 cm and two sides of length 8 cm. Its diagonals are 6 cm and 12 cm. Do the diagonals cross at right angles?',
                    hint: 'In a kite, the diagonals are always perpendicular.',
                    solution: '<strong>Yes.</strong> One of the defining properties of a kite is that its diagonals are perpendicular (they meet at \\(90^\\circ\\)).'
                },
                {
                    question: 'Three angles of a quadrilateral are \\(90^\\circ\\), \\(90^\\circ\\), and \\(80^\\circ\\). What is the fourth angle?',
                    hint: 'All four angles must add up to \\(360^\\circ\\).',
                    solution: '\\(360^\\circ - 90^\\circ - 90^\\circ - 80^\\circ = 100^\\circ\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Quadrilateral Family Tree
        // ============================================================
        {
            id: 'ch04-sec04',
            title: 'Quadrilateral Family Tree',
            content: `
                <h2>Quadrilateral Family Tree</h2>

                <p>All the shapes we've met are part of one big family. The family tree shows how they are related. Each shape <strong>inherits</strong> properties from its parent.</p>

                <div class="env-block intuition">
                    <div class="env-title">The Big Picture</div>
                    <div class="env-body">
                        <p>Think of it like this: a <strong>quadrilateral</strong> is the most general. Add one pair of parallel sides and you get a <strong>trapezoid</strong>. Make both pairs parallel to get a <strong>parallelogram</strong>. Make all angles right to get a <strong>rectangle</strong>. Make all sides equal to get a <strong>rhombus</strong>. A <strong>square</strong> is both a rectangle and a rhombus!</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="viz-family-tree"></div>

                <h3>Summary Table</h3>
                <table style="width:100%; border-collapse:collapse; font-size:0.9rem; margin:16px 0;">
                    <tr style="border-bottom:2px solid var(--border-default);">
                        <th style="text-align:left; padding:8px; color:var(--accent-teal);">Shape</th>
                        <th style="text-align:center; padding:8px; color:var(--accent-teal);">Parallel Sides</th>
                        <th style="text-align:center; padding:8px; color:var(--accent-teal);">Equal Sides</th>
                        <th style="text-align:center; padding:8px; color:var(--accent-teal);">Right Angles</th>
                    </tr>
                    <tr style="border-bottom:1px solid var(--border-subtle);">
                        <td style="padding:8px;">Trapezoid</td><td style="text-align:center;">1 pair</td><td style="text-align:center;">-</td><td style="text-align:center;">-</td>
                    </tr>
                    <tr style="border-bottom:1px solid var(--border-subtle);">
                        <td style="padding:8px;">Parallelogram</td><td style="text-align:center;">2 pairs</td><td style="text-align:center;">Opposite</td><td style="text-align:center;">-</td>
                    </tr>
                    <tr style="border-bottom:1px solid var(--border-subtle);">
                        <td style="padding:8px;">Rectangle</td><td style="text-align:center;">2 pairs</td><td style="text-align:center;">Opposite</td><td style="text-align:center;">4</td>
                    </tr>
                    <tr style="border-bottom:1px solid var(--border-subtle);">
                        <td style="padding:8px;">Rhombus</td><td style="text-align:center;">2 pairs</td><td style="text-align:center;">All 4</td><td style="text-align:center;">-</td>
                    </tr>
                    <tr>
                        <td style="padding:8px;">Square</td><td style="text-align:center;">2 pairs</td><td style="text-align:center;">All 4</td><td style="text-align:center;">4</td>
                    </tr>
                </table>

                <div class="env-block remark">
                    <div class="env-title">Remember</div>
                    <div class="env-body">
                        <p>Every shape lower on the family tree has ALL the properties of every shape above it. A square has all the properties of a rectangle, a rhombus, a parallelogram, and a quadrilateral.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'viz-family-tree',
                    title: 'Interactive Family Tree',
                    description: 'Click any shape name to highlight its relationships and see a preview!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 420, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;

                        var nodes = [
                            { name: 'Quadrilateral', x: W/2, y: 40, color: viz.colors.text, shape: [[0,-1],[1.5,0],[1,-1.2],[-1,-1.2]] },
                            { name: 'Trapezoid', x: W/2 - 120, y: 120, color: viz.colors.yellow, shape: [[-1.5,-1],[1.5,-1],[1,1],[-1,1]] },
                            { name: 'Kite', x: W/2 + 120, y: 120, color: viz.colors.pink, shape: [[0,-1.5],[1,0],[0,1.8],[-1,0]] },
                            { name: 'Parallelogram', x: W/2, y: 200, color: viz.colors.orange, shape: [[-1.5,-0.8],[1.5,-0.8],[2.2,0.8],[-0.8,0.8]] },
                            { name: 'Rectangle', x: W/2 - 100, y: 290, color: viz.colors.blue, shape: [[-1.5,-0.8],[1.5,-0.8],[1.5,0.8],[-1.5,0.8]] },
                            { name: 'Rhombus', x: W/2 + 100, y: 290, color: viz.colors.teal, shape: [[0,-1.2],[1.5,0],[0,1.2],[-1.5,0]] },
                            { name: 'Square', x: W/2, y: 370, color: viz.colors.green, shape: [[-1,-1],[1,-1],[1,1],[-1,1]] }
                        ];

                        var edges = [[0,1],[0,2],[1,3],[3,4],[3,5],[4,6],[5,6]];
                        var selected = -1;

                        function getAncestors(idx) {
                            var anc = [idx];
                            var parents = { 1:[0], 2:[0], 3:[1], 4:[3], 5:[3], 6:[4,5] };
                            var queue = [idx];
                            while (queue.length > 0) {
                                var cur = queue.shift();
                                if (parents[cur]) {
                                    for (var i = 0; i < parents[cur].length; i++) {
                                        if (anc.indexOf(parents[cur][i]) === -1) {
                                            anc.push(parents[cur][i]);
                                            queue.push(parents[cur][i]);
                                        }
                                    }
                                }
                            }
                            return anc;
                        }

                        function draw() {
                            viz.clear();
                            var highlighted = selected >= 0 ? getAncestors(selected) : [];

                            // Draw edges
                            for (var i = 0; i < edges.length; i++) {
                                var a = nodes[edges[i][0]], b = nodes[edges[i][1]];
                                var isHi = highlighted.indexOf(edges[i][0]) >= 0 && highlighted.indexOf(edges[i][1]) >= 0;
                                ctx.strokeStyle = isHi ? viz.colors.green : viz.colors.text + '44';
                                ctx.lineWidth = isHi ? 2.5 : 1;
                                ctx.beginPath(); ctx.moveTo(a.x, a.y + 16); ctx.lineTo(b.x, b.y - 16); ctx.stroke();
                            }

                            // Draw nodes
                            for (var i = 0; i < nodes.length; i++) {
                                var n = nodes[i];
                                var isHi = highlighted.indexOf(i) >= 0;
                                var isSel = i === selected;

                                // Box
                                var bw = 72, bh = 16;
                                ctx.fillStyle = isSel ? n.color + '44' : (isHi ? n.color + '22' : viz.colors.bg);
                                ctx.strokeStyle = isHi ? n.color : viz.colors.text + '44';
                                ctx.lineWidth = isSel ? 2.5 : 1.5;
                                ctx.beginPath();
                                ctx.roundRect(n.x - bw, n.y - bh, bw * 2, bh * 2, 8);
                                ctx.fill(); ctx.stroke();

                                // Mini shape
                                var sc = 6;
                                ctx.fillStyle = n.color + '55';
                                ctx.strokeStyle = n.color;
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var j = 0; j < n.shape.length; j++) {
                                    var px = n.x - 50 + n.shape[j][0] * sc;
                                    var py = n.y + n.shape[j][1] * sc;
                                    j === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                }
                                ctx.closePath(); ctx.fill(); ctx.stroke();

                                // Label
                                ctx.fillStyle = isHi ? n.color : viz.colors.text;
                                ctx.font = (isSel ? 'bold ' : '') + '12px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                ctx.fillText(n.name, n.x + 8, n.y);
                            }

                            if (selected >= 0) {
                                ctx.fillStyle = nodes[selected].color;
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText('Click another shape to compare!', W/2, H - 18);
                            }
                        }

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left, my = e.clientY - rect.top;
                            selected = -1;
                            for (var i = 0; i < nodes.length; i++) {
                                if (Math.abs(mx - nodes[i].x) < 72 && Math.abs(my - nodes[i].y) < 16) {
                                    selected = i; break;
                                }
                            }
                            draw();
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Name all the quadrilateral types that a square belongs to.',
                    hint: 'Start from the bottom of the family tree and follow the arrows upward.',
                    solution: 'A square is also a <strong>rectangle</strong>, a <strong>rhombus</strong>, a <strong>parallelogram</strong>, a <strong>trapezoid</strong> (it has at least one pair of parallel sides), and of course a <strong>quadrilateral</strong>.'
                },
                {
                    question: 'Is every rhombus a rectangle? Is every rectangle a rhombus?',
                    hint: 'Check: does a rhombus always have right angles? Does a rectangle always have all sides equal?',
                    solution: 'No to both. A rhombus does not need right angles, so it is not always a rectangle. A rectangle does not need all sides equal, so it is not always a rhombus. Only when both conditions hold do we get a square.'
                },
                {
                    question: 'Draw a quadrilateral that is NOT a trapezoid, parallelogram, rectangle, rhombus, kite, or square. Describe it.',
                    hint: 'You need a four-sided shape with no parallel sides and no two pairs of equal adjacent sides.',
                    solution: 'Any four-sided shape with no parallel sides and no special symmetry works. For example, a "random" quadrilateral with vertices at (0,0), (3,1), (4,4), (1,5) has no pairs of parallel sides and is just a plain quadrilateral.'
                }
            ]
        }
    ]
});
