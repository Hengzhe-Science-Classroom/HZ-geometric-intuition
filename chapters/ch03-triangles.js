// === Chapter 3: Triangles ===
window.CHAPTERS.push({
    id: 'ch03', number: 3,
    title: 'Triangles',
    subtitle: 'The strongest shape in nature',
    sections: [
        // ─── Section 1: Triangle Basics ─────────────────────────────────
        {
            id: 'triangle-basics',
            title: 'Triangle Basics',
            content: `
<h2>Triangle Basics</h2>
<p>A <strong>triangle</strong> is the simplest polygon: three sides, three vertices,
three angles. Bridges, roofs, and even sandwiches use triangles because they are
incredibly <strong>rigid</strong> and strong!</p>

<div class="concept-box">
<h3>Parts of a Triangle</h3>
<ul>
<li><strong>Vertices</strong>: the three corner points (\\(A\\), \\(B\\), \\(C\\))</li>
<li><strong>Sides</strong>: the segments connecting them (\\(\\overline{AB}\\), \\(\\overline{BC}\\), \\(\\overline{CA}\\))</li>
<li><strong>Angles</strong>: \\(\\angle A\\), \\(\\angle B\\), \\(\\angle C\\)</li>
</ul>
</div>

<div class="concept-box">
<h3>The Angle-Sum Property</h3>
<p>The three interior angles of <em>every</em> triangle always add up to exactly
\\(180^\\circ\\):</p>
\\[
\\angle A + \\angle B + \\angle C = 180^\\circ
\\]
<p>No matter how you stretch or squish the triangle, this rule never breaks!</p>
</div>

<div class="viz-placeholder" data-viz="triangle-basics-viz"></div>
<p class="viz-hint">Drag the vertices anywhere you like. The three angles always sum to 180 degrees!</p>
`,
            visualizations: [{
                id: 'triangle-basics-viz',
                title: 'Angle Sum = 180\u00B0 (Always!)',
                description: 'Drag vertices A, B, C. The angle readouts always add to 180\u00B0.',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    const pA = viz.addDraggable('A', -4, -2, viz.colors.blue);
                    const pB = viz.addDraggable('B', 4, -2, viz.colors.orange);
                    const pC = viz.addDraggable('C', 0, 4, viz.colors.green);

                    const angleDeg = (px, py, qx, qy, rx, ry) => {
                        const v1x = px - qx, v1y = py - qy;
                        const v2x = rx - qx, v2y = ry - qy;
                        const dot = v1x * v2x + v1y * v2y;
                        const l1 = Math.sqrt(v1x * v1x + v1y * v1y);
                        const l2 = Math.sqrt(v2x * v2x + v2y * v2y);
                        if (l1 < 0.001 || l2 < 0.001) return 0;
                        return Math.acos(Math.max(-1, Math.min(1, dot / (l1 * l2)))) * 180 / Math.PI;
                    };

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid();
                        // Triangle
                        viz.drawPolygon(
                            [[pA.x, pA.y], [pB.x, pB.y], [pC.x, pC.y]],
                            viz.colors.teal + '18', viz.colors.teal, 2.5
                        );
                        // Angles
                        const aA = angleDeg(pB.x, pB.y, pA.x, pA.y, pC.x, pC.y);
                        const aB = angleDeg(pA.x, pA.y, pB.x, pB.y, pC.x, pC.y);
                        const aC = angleDeg(pA.x, pA.y, pC.x, pC.y, pB.x, pB.y);
                        const sum = aA + aB + aC;

                        // Draw angle arcs at each vertex
                        const ctx = viz.ctx;
                        const drawArc = (vx, vy, p1x, p1y, p2x, p2y, color, label) => {
                            const [sx, sy] = viz.toScreen(vx, vy);
                            const a1 = Math.atan2(-(p1y - vy), p1x - vx);
                            const a2 = Math.atan2(-(p2y - vy), p2x - vx);
                            ctx.fillStyle = color + '33';
                            ctx.beginPath(); ctx.moveTo(sx, sy);
                            ctx.arc(sx, sy, 22, a1, a2, false);
                            // Pick shorter arc
                            ctx.closePath(); ctx.fill();
                            ctx.strokeStyle = color; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(sx, sy, 22, a1, a2, false);
                            ctx.stroke();
                        };
                        drawArc(pA.x, pA.y, pB.x, pB.y, pC.x, pC.y, viz.colors.blue);
                        drawArc(pB.x, pB.y, pC.x, pC.y, pA.x, pA.y, viz.colors.orange);
                        drawArc(pC.x, pC.y, pA.x, pA.y, pB.x, pB.y, viz.colors.green);

                        // Labels
                        const off = 0.7;
                        const cx = (pA.x + pB.x + pC.x) / 3;
                        const cy = (pA.y + pB.y + pC.y) / 3;
                        const labelPos = (px, py) => {
                            const dx = px - cx, dy = py - cy;
                            const l = Math.sqrt(dx * dx + dy * dy) || 1;
                            return [px + dx / l * off, py + dy / l * off];
                        };
                        const [lax, lay] = labelPos(pA.x, pA.y);
                        const [lbx, lby] = labelPos(pB.x, pB.y);
                        const [lcx, lcy] = labelPos(pC.x, pC.y);
                        viz.drawText('A: ' + aA.toFixed(1) + '\u00B0', lax, lay, viz.colors.blue, 12);
                        viz.drawText('B: ' + aB.toFixed(1) + '\u00B0', lbx, lby, viz.colors.orange, 12);
                        viz.drawText('C: ' + aC.toFixed(1) + '\u00B0', lcx, lcy, viz.colors.green, 12);

                        // Sum display
                        const sumColor = Math.abs(sum - 180) < 0.5 ? viz.colors.green : viz.colors.yellow;
                        viz.screenText('Sum = ' + aA.toFixed(1) + ' + ' + aB.toFixed(1) + ' + ' + aC.toFixed(1) +
                            ' = ' + sum.toFixed(1) + '\u00B0', viz.width / 2, 22, sumColor, 14);

                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'A triangle has angles \\(50^\\circ\\) and \\(60^\\circ\\). What is the third angle?',
                    hint: 'The three angles must add to \\(180^\\circ\\).',
                    solution: '\\(180 - 50 - 60 = 70^\\circ\\).'
                },
                {
                    question: 'Can a triangle have two right angles? Why or why not?',
                    hint: 'Two right angles would be \\(90 + 90 = ?\\)',
                    solution: 'No! Two right angles already sum to \\(180^\\circ\\), leaving \\(0^\\circ\\) for the third angle, which is impossible.'
                },
                {
                    question: 'The angles of a triangle are \\(x\\), \\(2x\\), and \\(3x\\). Find all three angles.',
                    hint: 'Set up the equation: \\(x + 2x + 3x = 180\\).',
                    solution: '\\(6x = 180\\), so \\(x = 30\\). The angles are \\(30^\\circ\\), \\(60^\\circ\\), and \\(90^\\circ\\). It is a right triangle!'
                }
            ]
        },

        // ─── Section 2: Types of Triangles ──────────────────────────────
        {
            id: 'triangle-types',
            title: 'Types of Triangles',
            content: `
<h2>Types of Triangles</h2>

<div class="concept-box">
<h3>By Sides</h3>
<ul>
<li><strong>Equilateral</strong>: all 3 sides equal (and all angles are \\(60^\\circ\\))</li>
<li><strong>Isosceles</strong>: at least 2 sides equal</li>
<li><strong>Scalene</strong>: all 3 sides different</li>
</ul>
</div>

<div class="concept-box">
<h3>By Angles</h3>
<ul>
<li><strong>Acute</strong>: all angles less than \\(90^\\circ\\)</li>
<li><strong>Right</strong>: one angle is exactly \\(90^\\circ\\)</li>
<li><strong>Obtuse</strong>: one angle is greater than \\(90^\\circ\\)</li>
</ul>
</div>

<p>You can combine both classifications! For example, a triangle can be an
"isosceles right triangle" or a "scalene obtuse triangle."</p>

<div class="viz-placeholder" data-viz="triangle-types-viz"></div>
<p class="viz-hint">Drag the vertices. The triangle is classified automatically by both sides and angles!</p>
`,
            visualizations: [{
                id: 'triangle-types-viz',
                title: 'Triangle Auto-Classifier',
                description: 'Drag vertices to create different triangle types.',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    const pA = viz.addDraggable('A', -3, -2, viz.colors.blue);
                    const pB = viz.addDraggable('B', 4, -2, viz.colors.orange);
                    const pC = viz.addDraggable('C', 0, 3, viz.colors.green);

                    VizEngine.createButton(controls, 'Equilateral', () => {
                        pA.x = -3; pA.y = -1.7; pB.x = 3; pB.y = -1.7;
                        pC.x = 0; pC.y = 3.5;
                    });
                    VizEngine.createButton(controls, 'Right', () => {
                        pA.x = -4; pA.y = -3; pB.x = 4; pB.y = -3; pC.x = -4; pC.y = 3;
                    });

                    const dist = (x1, y1, x2, y2) => Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
                    const angleDeg = (px, py, qx, qy, rx, ry) => {
                        const v1x = px - qx, v1y = py - qy, v2x = rx - qx, v2y = ry - qy;
                        const d = v1x * v2x + v1y * v2y;
                        const l1 = Math.sqrt(v1x * v1x + v1y * v1y);
                        const l2 = Math.sqrt(v2x * v2x + v2y * v2y);
                        if (l1 < 0.001 || l2 < 0.001) return 0;
                        return Math.acos(Math.max(-1, Math.min(1, d / (l1 * l2)))) * 180 / Math.PI;
                    };

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid();
                        const sAB = dist(pA.x, pA.y, pB.x, pB.y);
                        const sBC = dist(pB.x, pB.y, pC.x, pC.y);
                        const sCA = dist(pC.x, pC.y, pA.x, pA.y);
                        const aA = angleDeg(pB.x, pB.y, pA.x, pA.y, pC.x, pC.y);
                        const aB = angleDeg(pA.x, pA.y, pB.x, pB.y, pC.x, pC.y);
                        const aC = angleDeg(pA.x, pA.y, pC.x, pC.y, pB.x, pB.y);

                        // By sides
                        const tol = 0.15;
                        let sideType;
                        if (Math.abs(sAB - sBC) < tol && Math.abs(sBC - sCA) < tol) sideType = 'Equilateral';
                        else if (Math.abs(sAB - sBC) < tol || Math.abs(sBC - sCA) < tol || Math.abs(sCA - sAB) < tol) sideType = 'Isosceles';
                        else sideType = 'Scalene';

                        // By angles
                        const maxAngle = Math.max(aA, aB, aC);
                        let angleType;
                        if (Math.abs(maxAngle - 90) < 2) angleType = 'Right';
                        else if (maxAngle > 90) angleType = 'Obtuse';
                        else angleType = 'Acute';

                        // Draw triangle
                        const typeColor = angleType === 'Right' ? viz.colors.green :
                            angleType === 'Obtuse' ? viz.colors.red : viz.colors.blue;
                        viz.drawPolygon(
                            [[pA.x, pA.y], [pB.x, pB.y], [pC.x, pC.y]],
                            typeColor + '18', typeColor, 2.5
                        );

                        // Side lengths
                        const mid = (x1, y1, x2, y2) => [(x1 + x2) / 2, (y1 + y2) / 2];
                        const [m1x, m1y] = mid(pA.x, pA.y, pB.x, pB.y);
                        const [m2x, m2y] = mid(pB.x, pB.y, pC.x, pC.y);
                        const [m3x, m3y] = mid(pC.x, pC.y, pA.x, pA.y);
                        viz.drawText(sAB.toFixed(1), m1x, m1y - 0.5, viz.colors.text, 11);
                        viz.drawText(sBC.toFixed(1), m2x + 0.4, m2y, viz.colors.text, 11);
                        viz.drawText(sCA.toFixed(1), m3x - 0.4, m3y, viz.colors.text, 11);

                        // Angle values
                        const cx = (pA.x + pB.x + pC.x) / 3;
                        const cy = (pA.y + pB.y + pC.y) / 3;
                        const lbl = (px, py, val, col) => {
                            const dx = px - cx, dy = py - cy;
                            const l = Math.sqrt(dx * dx + dy * dy) || 1;
                            viz.drawText(val.toFixed(0) + '\u00B0', px + dx / l * 0.6, py + dy / l * 0.6, col, 11);
                        };
                        lbl(pA.x, pA.y, aA, viz.colors.blue);
                        lbl(pB.x, pB.y, aB, viz.colors.orange);
                        lbl(pC.x, pC.y, aC, viz.colors.green);

                        // Classification display
                        viz.screenText(sideType + ' + ' + angleType, viz.width / 2, 22, typeColor, 18);

                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'Classify a triangle with sides 5, 5, 5 by sides and by angles.',
                    hint: 'All three sides are equal. What does that force the angles to be?',
                    solution: '<strong>Equilateral</strong> (all sides equal) and <strong>Acute</strong> (all angles are \\(60^\\circ\\), which is less than \\(90^\\circ\\)).'
                },
                {
                    question: 'A triangle has angles \\(30^\\circ\\), \\(60^\\circ\\), \\(90^\\circ\\). Classify it by angles. Can you tell the side classification?',
                    hint: 'One angle is \\(90^\\circ\\). Are any angles equal?',
                    solution: 'It is a <strong>right</strong> triangle (has a \\(90^\\circ\\) angle). Since all three angles differ, no two sides can be equal, so it is <strong>scalene</strong>.'
                },
                {
                    question: 'Can an equilateral triangle be obtuse?',
                    hint: 'All angles of an equilateral triangle are \\(60^\\circ\\).',
                    solution: 'No! An equilateral triangle has all angles equal to \\(60^\\circ\\), which is less than \\(90^\\circ\\). It is always <strong>acute</strong>.'
                }
            ]
        },

        // ─── Section 3: Triangle Inequality ─────────────────────────────
        {
            id: 'triangle-inequality',
            title: 'Triangle Inequality',
            content: `
<h2>Triangle Inequality</h2>

<div class="concept-box">
<h3>The Rule</h3>
<p>To form a triangle, the sum of any two sides must be <strong>greater than</strong>
the third side:</p>
\\[
a + b &gt; c, \\quad a + c &gt; b, \\quad b + c &gt; a
\\]
<p>If this fails for even one pair, the triangle is <strong>impossible</strong>!</p>
</div>

<div class="concept-box">
<h3>Why?</h3>
<p>Imagine two sticks of length 3 and 4. The third stick must be shorter than
\\(3 + 4 = 7\\) (otherwise the two short sticks cannot reach each other) and longer than
\\(4 - 3 = 1\\) (otherwise there is a gap).</p>
</div>

<div class="viz-placeholder" data-viz="triangle-inequality-viz"></div>
<p class="viz-hint">Use the sliders to set three side lengths. Can they form a triangle? Watch and find out!</p>
`,
            visualizations: [{
                id: 'triangle-inequality-viz',
                title: 'Can These Sides Form a Triangle?',
                description: 'Adjust the three side lengths. The visualization shows whether a triangle is possible!',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    let a = 4, b = 5, c = 6;
                    VizEngine.createSlider(controls, 'Side a:', 0.5, 10, 4, 0.5, v => { a = v; });
                    VizEngine.createSlider(controls, 'Side b:', 0.5, 10, 5, 0.5, v => { b = v; });
                    VizEngine.createSlider(controls, 'Side c:', 0.5, 10, 6, 0.5, v => { c = v; });

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid();
                        const ok1 = a + b > c, ok2 = a + c > b, ok3 = b + c > a;
                        const valid = ok1 && ok2 && ok3;

                        if (valid) {
                            // Use law of cosines to find angle A
                            const cosA = (b * b + c * c - a * a) / (2 * b * c);
                            const angA = Math.acos(Math.max(-1, Math.min(1, cosA)));
                            // Place triangle: B at origin, C along x-axis
                            const bx = -c / 2, by = -1.5;
                            const cx = c / 2, cy = -1.5;
                            const ax = bx + b * Math.cos(angA), ay = by + b * Math.sin(angA);

                            viz.drawPolygon(
                                [[ax, ay], [bx, by], [cx, cy]],
                                viz.colors.green + '22', viz.colors.green, 2.5
                            );
                            viz.drawText('a = ' + a.toFixed(1), (bx + cx) / 2, (by + cy) / 2 - 0.6, viz.colors.blue, 12);
                            // side b is A to C
                            viz.drawText('b = ' + b.toFixed(1), (ax + bx) / 2 - 0.6, (ay + by) / 2, viz.colors.orange, 12);
                            // side c is A to B
                            viz.drawText('c = ' + c.toFixed(1), (ax + cx) / 2 + 0.6, (ay + cy) / 2, viz.colors.teal, 12);
                            viz.drawPoint(ax, ay, viz.colors.green, 'A', 5);
                            viz.drawPoint(bx, by, viz.colors.green, 'B', 5);
                            viz.drawPoint(cx, cy, viz.colors.green, 'C', 5);

                            viz.screenText('Valid triangle!', viz.width / 2, 22, viz.colors.green, 18);
                        } else {
                            // Show the failing sides as disconnected sticks
                            viz.drawSegment(-a / 2, 1, a / 2, 1, viz.colors.blue, 3);
                            viz.drawText('a = ' + a.toFixed(1), 0, 1.6, viz.colors.blue, 12);
                            viz.drawSegment(-b / 2, -0.5, b / 2, -0.5, viz.colors.orange, 3);
                            viz.drawText('b = ' + b.toFixed(1), 0, 0.1, viz.colors.orange, 12);
                            viz.drawSegment(-c / 2, -2, c / 2, -2, viz.colors.teal, 3);
                            viz.drawText('c = ' + c.toFixed(1), 0, -1.4, viz.colors.teal, 12);

                            viz.screenText('IMPOSSIBLE! Triangle inequality violated', viz.width / 2, 22, viz.colors.red, 16);
                        }

                        // Show checks
                        const y0 = viz.height - 50;
                        viz.screenText('a + b = ' + (a + b).toFixed(1) + (ok1 ? ' > ' : ' \u2264 ') + c.toFixed(1) + ' = c',
                            viz.width * 0.2, y0, ok1 ? viz.colors.green : viz.colors.red, 11);
                        viz.screenText('a + c = ' + (a + c).toFixed(1) + (ok2 ? ' > ' : ' \u2264 ') + b.toFixed(1) + ' = b',
                            viz.width * 0.5, y0, ok2 ? viz.colors.green : viz.colors.red, 11);
                        viz.screenText('b + c = ' + (b + c).toFixed(1) + (ok3 ? ' > ' : ' \u2264 ') + a.toFixed(1) + ' = a',
                            viz.width * 0.8, y0, ok3 ? viz.colors.green : viz.colors.red, 11);

                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'Can a triangle have sides 3, 4, 8?',
                    hint: 'Check: is \\(3 + 4 &gt; 8\\)?',
                    solution: '\\(3 + 4 = 7\\), which is NOT greater than 8. <strong>No</strong>, this triangle is impossible.'
                },
                {
                    question: 'Two sides of a triangle are 5 and 9. What is the range of possible lengths for the third side?',
                    hint: 'The third side must be less than \\(5 + 9\\) and greater than \\(9 - 5\\).',
                    solution: 'The third side \\(x\\) must satisfy \\(9 - 5 &lt; x &lt; 9 + 5\\), so \\(4 &lt; x &lt; 14\\).'
                },
                {
                    question: 'A triangle has sides 7, 7, and \\(x\\). For what values of \\(x\\) does the triangle exist?',
                    hint: 'Apply the triangle inequality three times.',
                    solution: 'We need \\(7 + 7 &gt; x\\) (so \\(x &lt; 14\\)) and \\(7 + x &gt; 7\\) (so \\(x &gt; 0\\)). Answer: \\(0 &lt; x &lt; 14\\).'
                }
            ]
        },

        // ─── Section 4: Special Lines ───────────────────────────────────
        {
            id: 'special-lines',
            title: 'Special Lines',
            content: `
<h2>Special Lines in a Triangle</h2>
<p>Every triangle hides four families of special lines. Each one has a unique job!</p>

<div class="concept-box">
<h3>Median</h3>
<p>A <strong>median</strong> connects a vertex to the midpoint of the opposite side.
Every triangle has three medians, and they all meet at the <strong>centroid</strong>
(the triangle's balance point!).</p>
</div>

<div class="concept-box">
<h3>Altitude</h3>
<p>An <strong>altitude</strong> drops from a vertex <strong>perpendicular</strong> to the
opposite side. The three altitudes meet at the <strong>orthocenter</strong>.</p>
</div>

<div class="concept-box">
<h3>Angle Bisector</h3>
<p>An <strong>angle bisector</strong> splits a vertex angle into two equal halves.
The three angle bisectors meet at the <strong>incenter</strong>
(the center of the inscribed circle).</p>
</div>

<div class="concept-box">
<h3>Perpendicular Bisector</h3>
<p>A <strong>perpendicular bisector</strong> is perpendicular to a side at its midpoint.
The three perpendicular bisectors meet at the <strong>circumcenter</strong>
(the center of the circumscribed circle).</p>
</div>

<div class="viz-placeholder" data-viz="special-lines-viz"></div>
<p class="viz-hint">Toggle each type of special line. Drag the vertices to see how they change!</p>
`,
            visualizations: [{
                id: 'special-lines-viz',
                title: 'Special Lines Explorer',
                description: 'Toggle medians, altitudes, angle bisectors, and perpendicular bisectors!',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    const pA = viz.addDraggable('A', -4, -2, viz.colors.blue);
                    const pB = viz.addDraggable('B', 5, -2, viz.colors.orange);
                    const pC = viz.addDraggable('C', 1, 4, viz.colors.green);

                    let showMedian = true, showAltitude = false;
                    let showBisector = false, showPerpBisector = false;
                    VizEngine.createButton(controls, 'Medians', () => {
                        showMedian = !showMedian;
                    });
                    VizEngine.createButton(controls, 'Altitudes', () => {
                        showAltitude = !showAltitude;
                    });
                    VizEngine.createButton(controls, 'Angle Bisectors', () => {
                        showBisector = !showBisector;
                    });
                    VizEngine.createButton(controls, 'Perp. Bisectors', () => {
                        showPerpBisector = !showPerpBisector;
                    });

                    const footPerp = (px, py, ax, ay, bx, by) => {
                        const dx = bx - ax, dy = by - ay;
                        const len2 = dx * dx + dy * dy;
                        if (len2 < 0.0001) return [ax, ay];
                        const t = ((px - ax) * dx + (py - ay) * dy) / len2;
                        return [ax + t * dx, ay + t * dy];
                    };

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid();
                        // Triangle
                        viz.drawPolygon(
                            [[pA.x, pA.y], [pB.x, pB.y], [pC.x, pC.y]],
                            viz.colors.white + '08', viz.colors.white, 2
                        );

                        // Midpoints
                        const mAB = [(pA.x + pB.x) / 2, (pA.y + pB.y) / 2];
                        const mBC = [(pB.x + pC.x) / 2, (pB.y + pC.y) / 2];
                        const mCA = [(pC.x + pA.x) / 2, (pC.y + pA.y) / 2];

                        // Medians
                        if (showMedian) {
                            viz.drawSegment(pA.x, pA.y, mBC[0], mBC[1], viz.colors.yellow, 1.5);
                            viz.drawSegment(pB.x, pB.y, mCA[0], mCA[1], viz.colors.yellow, 1.5);
                            viz.drawSegment(pC.x, pC.y, mAB[0], mAB[1], viz.colors.yellow, 1.5);
                            const gx = (pA.x + pB.x + pC.x) / 3;
                            const gy = (pA.y + pB.y + pC.y) / 3;
                            viz.drawPoint(gx, gy, viz.colors.yellow, 'Centroid', 5);
                        }

                        // Altitudes
                        if (showAltitude) {
                            const fA = footPerp(pA.x, pA.y, pB.x, pB.y, pC.x, pC.y);
                            const fB = footPerp(pB.x, pB.y, pA.x, pA.y, pC.x, pC.y);
                            const fC = footPerp(pC.x, pC.y, pA.x, pA.y, pB.x, pB.y);
                            viz.drawSegment(pA.x, pA.y, fA[0], fA[1], viz.colors.red, 1.5, true);
                            viz.drawSegment(pB.x, pB.y, fB[0], fB[1], viz.colors.red, 1.5, true);
                            viz.drawSegment(pC.x, pC.y, fC[0], fC[1], viz.colors.red, 1.5, true);
                            // Right angle markers at feet
                            [fA, fB, fC].forEach(f => viz.drawPoint(f[0], f[1], viz.colors.red, '', 3));
                            // Orthocenter (intersection of altitudes)
                            // Use two altitudes to find intersection
                            const d1x = fA[0] - pA.x, d1y = fA[1] - pA.y;
                            const d2x = fB[0] - pB.x, d2y = fB[1] - pB.y;
                            const det = d1x * d2y - d1y * d2x;
                            if (Math.abs(det) > 0.001) {
                                const t = ((pB.x - pA.x) * d2y - (pB.y - pA.y) * d2x) / det;
                                const ox = pA.x + t * d1x, oy = pA.y + t * d1y;
                                viz.drawPoint(ox, oy, viz.colors.red, 'Orthocenter', 5);
                            }
                        }

                        // Angle bisectors
                        if (showBisector) {
                            const bisectorFoot = (vx, vy, ax, ay, bx, by) => {
                                const la = Math.sqrt((ax - vx) ** 2 + (ay - vy) ** 2) || 1;
                                const lb = Math.sqrt((bx - vx) ** 2 + (by - vy) ** 2) || 1;
                                const ux = (ax - vx) / la + (bx - vx) / lb;
                                const uy = (ay - vy) / la + (by - vy) / lb;
                                // Intersect ray (vx + t*ux, vy + t*uy) with segment (ax,ay)-(bx,by)
                                const dax = bx - ax, day = by - ay;
                                const det = ux * day - uy * dax;
                                if (Math.abs(det) < 0.001) return [(ax + bx) / 2, (ay + by) / 2];
                                const t = ((ax - vx) * day - (ay - vy) * dax) / det;
                                return [vx + t * ux, vy + t * uy];
                            };
                            const fA = bisectorFoot(pA.x, pA.y, pB.x, pB.y, pC.x, pC.y);
                            const fB = bisectorFoot(pB.x, pB.y, pA.x, pA.y, pC.x, pC.y);
                            const fC = bisectorFoot(pC.x, pC.y, pA.x, pA.y, pB.x, pB.y);
                            viz.drawSegment(pA.x, pA.y, fA[0], fA[1], viz.colors.purple, 1.5);
                            viz.drawSegment(pB.x, pB.y, fB[0], fB[1], viz.colors.purple, 1.5);
                            viz.drawSegment(pC.x, pC.y, fC[0], fC[1], viz.colors.purple, 1.5);
                            // Incenter approx
                            const la = Math.sqrt((pB.x - pC.x) ** 2 + (pB.y - pC.y) ** 2);
                            const lb = Math.sqrt((pA.x - pC.x) ** 2 + (pA.y - pC.y) ** 2);
                            const lc = Math.sqrt((pA.x - pB.x) ** 2 + (pA.y - pB.y) ** 2);
                            const p = la + lb + lc;
                            if (p > 0.01) {
                                const ix = (la * pA.x + lb * pB.x + lc * pC.x) / p;
                                const iy = (la * pA.y + lb * pB.y + lc * pC.y) / p;
                                viz.drawPoint(ix, iy, viz.colors.purple, 'Incenter', 5);
                            }
                        }

                        // Perpendicular bisectors
                        if (showPerpBisector) {
                            const perpBi = (ax, ay, bx, by) => {
                                const mx = (ax + bx) / 2, my = (ay + by) / 2;
                                const dx = bx - ax, dy = by - ay;
                                // Perpendicular direction: (-dy, dx)
                                return { mx, my, dx: -dy, dy: dx };
                            };
                            const pb1 = perpBi(pA.x, pA.y, pB.x, pB.y);
                            const pb2 = perpBi(pB.x, pB.y, pC.x, pC.y);
                            const pb3 = perpBi(pC.x, pC.y, pA.x, pA.y);
                            [pb1, pb2, pb3].forEach(pb => {
                                viz.drawLine(pb.mx, pb.my, pb.mx + pb.dx, pb.my + pb.dy,
                                    viz.colors.pink, 1.5, true);
                                viz.drawPoint(pb.mx, pb.my, viz.colors.pink, '', 3);
                            });
                            // Circumcenter
                            const det = pb1.dx * pb2.dy - pb1.dy * pb2.dx;
                            if (Math.abs(det) > 0.001) {
                                const t = ((pb2.mx - pb1.mx) * pb2.dy - (pb2.my - pb1.my) * pb2.dx) / det;
                                const ccx = pb1.mx + t * pb1.dx;
                                const ccy = pb1.my + t * pb1.dy;
                                viz.drawPoint(ccx, ccy, viz.colors.pink, 'Circumcenter', 5);
                                const r = Math.sqrt((ccx - pA.x) ** 2 + (ccy - pA.y) ** 2);
                                viz.drawCircle(ccx, ccy, r, null, viz.colors.pink + '44', 1);
                            }
                        }

                        // Vertex labels
                        viz.drawPoint(pA.x, pA.y, viz.colors.blue, 'A', 5);
                        viz.drawPoint(pB.x, pB.y, viz.colors.orange, 'B', 5);
                        viz.drawPoint(pC.x, pC.y, viz.colors.green, 'C', 5);

                        // Legend
                        let legendY = 15;
                        if (showMedian) { viz.screenText('\u25CF Medians \u2192 Centroid', 80, legendY, viz.colors.yellow, 11); legendY += 15; }
                        if (showAltitude) { viz.screenText('\u25CF Altitudes \u2192 Orthocenter', 80, legendY, viz.colors.red, 11); legendY += 15; }
                        if (showBisector) { viz.screenText('\u25CF Angle Bisectors \u2192 Incenter', 80, legendY, viz.colors.purple, 11); legendY += 15; }
                        if (showPerpBisector) { viz.screenText('\u25CF Perp. Bisectors \u2192 Circumcenter', 80, legendY, viz.colors.pink, 11); }

                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'A triangle has vertices \\(A = (0, 0)\\), \\(B = (6, 0)\\), \\(C = (0, 8)\\). Where is the centroid?',
                    hint: 'The centroid is the average of the three vertices: \\(\\left(\\frac{x_A + x_B + x_C}{3}, \\frac{y_A + y_B + y_C}{3}\\right)\\).',
                    solution: 'Centroid \\(= \\left(\\frac{0+6+0}{3}, \\frac{0+0+8}{3}\\right) = (2, \\frac{8}{3}) \\approx (2, 2.67)\\).'
                },
                {
                    question: 'In which type of triangle does the orthocenter lie inside the triangle?',
                    hint: 'Try obtuse and acute triangles in the visualization above!',
                    solution: 'In an <strong>acute</strong> triangle, the orthocenter is inside. In an obtuse triangle, it falls outside. In a right triangle, it is at the vertex of the right angle.'
                },
                {
                    question: 'What is special about the circumcenter of a right triangle?',
                    hint: 'Move a vertex to create a right angle and toggle the perpendicular bisectors.',
                    solution: 'The circumcenter of a right triangle lies at the <strong>midpoint of the hypotenuse</strong>. The circumscribed circle has the hypotenuse as its diameter!'
                }
            ]
        }
    ]
});
