// === Chapter 1: Angles & Measurement ===
window.CHAPTERS.push({
    id: 'ch01', number: 1,
    title: 'Angles & Measurement',
    subtitle: 'Turning, measuring, and classifying angles',
    sections: [
        // ─── Section 1: What is an Angle? ───────────────────────────────
        {
            id: 'what-is-angle',
            title: 'What is an Angle?',
            content: `
<h2>What is an Angle?</h2>
<p>Imagine standing at a corner and looking in one direction, then turning your head.
The amount you turned is an <strong>angle</strong>!</p>

<div class="concept-box">
<h3>Definition</h3>
<p>An <strong>angle</strong> is formed by two <strong>rays</strong> that share the same endpoint.
That shared endpoint is called the <strong>vertex</strong>.</p>
<p>We name angles using three letters like \\(\\angle ABC\\), where \\(B\\) is the vertex,
or sometimes just \\(\\angle B\\).</p>
</div>

<div class="concept-box">
<h3>Measuring in Degrees</h3>
<p>We measure angles in <strong>degrees</strong> (written \\(^\\circ\\)).
A full turn is \\(360^\\circ\\). A half turn is \\(180^\\circ\\). A quarter turn is \\(90^\\circ\\).</p>
</div>

<div class="viz-placeholder" data-viz="angle-intro-viz"></div>
<p class="viz-hint">Drag the ray endpoint to change the angle. The protractor shows the measurement!</p>
`,
            visualizations: [{
                id: 'angle-intro-viz',
                title: 'Interactive Protractor',
                description: 'Drag the blue point to rotate the ray. Watch the angle change!',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    const pRay = viz.addDraggable('ray', 4, 3, viz.colors.blue);

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid(); viz.drawAxes();
                        const cx = 0, cy = 0;
                        // Fixed ray along positive x-axis
                        viz.drawVector(cx, cy, 6, 0, viz.colors.teal, '', 2);
                        // Movable ray
                        const dx = pRay.x - cx, dy = pRay.y - cy;
                        const len = Math.sqrt(dx * dx + dy * dy) || 1;
                        viz.drawVector(cx, cy, dx / len * 6, dy / len * 6, viz.colors.blue, '', 2);

                        // Compute angle
                        let angle = Math.atan2(dy, dx) * 180 / Math.PI;
                        if (angle < 0) angle += 360;

                        // Draw arc
                        const ctx = viz.ctx;
                        const [sx, sy] = viz.toScreen(cx, cy);
                        const r = 45;
                        ctx.strokeStyle = viz.colors.yellow;
                        ctx.lineWidth = 2.5;
                        ctx.beginPath();
                        const startAngle = 0;
                        const endAngle = -angle * Math.PI / 180;
                        ctx.arc(sx, sy, r, startAngle, endAngle, true);
                        ctx.stroke();

                        // Angle label
                        const midAngle = angle / 2 * Math.PI / 180;
                        const lx = Math.cos(midAngle) * 70 / viz.scale;
                        const ly = Math.sin(midAngle) * 70 / viz.scale;
                        viz.drawText(angle.toFixed(1) + '\u00B0', lx, ly, viz.colors.yellow, 16);

                        // Vertex point
                        viz.drawPoint(cx, cy, viz.colors.red, 'Vertex', 6);

                        // Protractor markings
                        ctx.strokeStyle = viz.colors.text + '44';
                        ctx.lineWidth = 0.5;
                        for (let a = 0; a < 360; a += 10) {
                            const rad = -a * Math.PI / 180;
                            const inner = a % 30 === 0 ? r - 10 : r - 5;
                            ctx.beginPath();
                            ctx.moveTo(sx + Math.cos(rad) * inner, sy + Math.sin(rad) * inner);
                            ctx.lineTo(sx + Math.cos(rad) * (r + 3), sy + Math.sin(rad) * (r + 3));
                            ctx.stroke();
                        }
                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'What are the two rays and the vertex of \\(\\angle PQR\\)?',
                    hint: 'The middle letter is always the vertex.',
                    solution: 'The vertex is \\(Q\\). The two rays are \\(\\overrightarrow{QP}\\) and \\(\\overrightarrow{QR}\\).'
                },
                {
                    question: 'How many degrees are in a full turn? A half turn? A quarter turn?',
                    hint: 'A clock hand going all the way around is a full turn.',
                    solution: 'Full turn = \\(360^\\circ\\). Half turn = \\(180^\\circ\\). Quarter turn = \\(90^\\circ\\).'
                },
                {
                    question: 'If you face North and turn clockwise to face East, how many degrees did you turn?',
                    hint: 'East is one quarter of the way around from North.',
                    solution: '\\(90^\\circ\\). North to East is a quarter turn clockwise.'
                }
            ]
        },

        // ─── Section 2: Types of Angles ─────────────────────────────────
        {
            id: 'types-of-angles',
            title: 'Types of Angles',
            content: `
<h2>Types of Angles</h2>
<p>Angles come in different sizes, and each size has a special name!</p>

<div class="concept-box">
<h3>The Five Types</h3>
<ul>
<li><strong>Acute</strong>: less than \\(90^\\circ\\) (sharp, like a needle)</li>
<li><strong>Right</strong>: exactly \\(90^\\circ\\) (like the corner of a book)</li>
<li><strong>Obtuse</strong>: between \\(90^\\circ\\) and \\(180^\\circ\\) (wide open)</li>
<li><strong>Straight</strong>: exactly \\(180^\\circ\\) (a flat line)</li>
<li><strong>Reflex</strong>: between \\(180^\\circ\\) and \\(360^\\circ\\) (more than half a turn)</li>
</ul>
</div>

<div class="viz-placeholder" data-viz="angle-types-viz"></div>
<p class="viz-hint">Drag the ray to see the angle change type. The classification updates automatically!</p>
`,
            visualizations: [{
                id: 'angle-types-viz',
                title: 'Angle Classifier',
                description: 'Move the blue point to create different angle types.',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    const pRay = viz.addDraggable('ray', 3, 3, viz.colors.blue);

                    let showReflex = false;
                    VizEngine.createButton(controls, 'Toggle Reflex Mode', () => { showReflex = !showReflex; });

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid(); viz.drawAxes();
                        // Fixed ray
                        viz.drawVector(0, 0, 6, 0, viz.colors.teal, '', 2);
                        // Movable ray
                        const dx = pRay.x, dy = pRay.y;
                        const len = Math.sqrt(dx * dx + dy * dy) || 1;
                        viz.drawVector(0, 0, dx / len * 6, dy / len * 6, viz.colors.blue, '', 2);

                        let angle = Math.atan2(dy, dx) * 180 / Math.PI;
                        if (angle < 0) angle += 360;
                        const displayAngle = showReflex ? (360 - angle) : angle;
                        const useAngle = showReflex ? (360 - angle) : angle;

                        // Classification
                        let type, color;
                        if (Math.abs(useAngle - 90) < 1) { type = 'RIGHT ANGLE'; color = viz.colors.green; }
                        else if (Math.abs(useAngle - 180) < 1) { type = 'STRAIGHT ANGLE'; color = viz.colors.purple; }
                        else if (useAngle < 90) { type = 'ACUTE'; color = viz.colors.blue; }
                        else if (useAngle < 180) { type = 'OBTUSE'; color = viz.colors.orange; }
                        else { type = 'REFLEX'; color = viz.colors.red; }

                        // Arc
                        const ctx = viz.ctx;
                        const [sx, sy] = viz.toScreen(0, 0);
                        const r = 40;
                        ctx.strokeStyle = color; ctx.lineWidth = 3;
                        ctx.beginPath();
                        if (showReflex) {
                            ctx.arc(sx, sy, r, -angle * Math.PI / 180, 0, false);
                        } else {
                            ctx.arc(sx, sy, r, 0, -angle * Math.PI / 180, true);
                        }
                        ctx.stroke();

                        // Fill arc region
                        ctx.fillStyle = color + '22';
                        ctx.beginPath();
                        ctx.moveTo(sx, sy);
                        if (showReflex) {
                            ctx.arc(sx, sy, r, -angle * Math.PI / 180, 0, false);
                        } else {
                            ctx.arc(sx, sy, r, 0, -angle * Math.PI / 180, true);
                        }
                        ctx.closePath();
                        ctx.fill();

                        // Right angle marker
                        if (Math.abs(useAngle - 90) < 3) {
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                            const sq = 15;
                            ctx.beginPath();
                            ctx.moveTo(sx + sq, sy); ctx.lineTo(sx + sq, sy - sq);
                            ctx.lineTo(sx, sy - sq); ctx.stroke();
                        }

                        viz.screenText(displayAngle.toFixed(1) + '\u00B0  ' + type,
                            viz.width / 2, 25, color, 18);

                        viz.drawPoint(0, 0, viz.colors.red, '', 5);
                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'Classify each angle: (a) \\(45^\\circ\\), (b) \\(90^\\circ\\), (c) \\(120^\\circ\\), (d) \\(180^\\circ\\), (e) \\(270^\\circ\\).',
                    hint: 'Compare each one to 90 and 180.',
                    solution: '(a) Acute, (b) Right, (c) Obtuse, (d) Straight, (e) Reflex.'
                },
                {
                    question: 'An angle is 5 degrees less than a right angle. What type is it, and how many degrees?',
                    hint: 'A right angle is \\(90^\\circ\\).',
                    solution: '\\(90 - 5 = 85^\\circ\\). Since \\(85 &lt; 90\\), it is <strong>acute</strong>.'
                },
                {
                    question: 'Can a triangle have a reflex angle? Why or why not?',
                    hint: 'What do the three angles of a triangle add up to?',
                    solution: 'No! A triangle\'s angles sum to \\(180^\\circ\\). A reflex angle is more than \\(180^\\circ\\) by itself, so it can\'t fit inside a triangle.'
                }
            ]
        },

        // ─── Section 3: Complementary & Supplementary ───────────────────
        {
            id: 'comp-supp',
            title: 'Complementary & Supplementary',
            content: `
<h2>Complementary & Supplementary Angles</h2>

<div class="concept-box">
<h3>Complementary Angles</h3>
<p>Two angles are <strong>complementary</strong> if they add up to \\(90^\\circ\\).
They fit together to make a perfect corner!</p>
\\[
\\alpha + \\beta = 90^\\circ
\\]
</div>

<div class="concept-box">
<h3>Supplementary Angles</h3>
<p>Two angles are <strong>supplementary</strong> if they add up to \\(180^\\circ\\).
They fit together to make a straight line!</p>
\\[
\\alpha + \\beta = 180^\\circ
\\]
</div>

<div class="viz-placeholder" data-viz="comp-supp-viz"></div>
<p class="viz-hint">Use the slider to adjust one angle. Its complement and supplement are shown!</p>
`,
            visualizations: [{
                id: 'comp-supp-viz',
                title: 'Complementary & Supplementary Pairs',
                description: 'Slide to change the angle. See how the complement (adds to 90) and supplement (adds to 180) change!',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    let angle = 55;
                    VizEngine.createSlider(controls, 'Angle:', 1, 179, 55, 1, v => { angle = v; });

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid(2);
                        const ctx = viz.ctx;
                        const comp = 90 - angle;
                        const supp = 180 - angle;

                        // --- Complementary (left side) ---
                        const lx = viz.width * 0.28, ly = viz.height * 0.55;
                        const armLen = 80;
                        // First angle
                        const a1End = angle * Math.PI / 180;
                        ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 3;
                        ctx.beginPath(); ctx.moveTo(lx, ly);
                        ctx.lineTo(lx + armLen, ly); ctx.stroke();
                        ctx.beginPath(); ctx.moveTo(lx, ly);
                        ctx.lineTo(lx + armLen * Math.cos(-a1End), ly + armLen * Math.sin(-a1End)); ctx.stroke();
                        // Second angle (complement)
                        if (comp > 0) {
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 3;
                            ctx.beginPath(); ctx.moveTo(lx, ly);
                            ctx.lineTo(lx + armLen * Math.cos(-Math.PI / 2), ly + armLen * Math.sin(-Math.PI / 2)); ctx.stroke();
                        }
                        // Arcs
                        ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                        ctx.beginPath(); ctx.arc(lx, ly, 30, 0, -a1End, true); ctx.stroke();
                        if (comp > 0) {
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.arc(lx, ly, 40, -a1End, -Math.PI / 2, true); ctx.stroke();
                        }
                        // Right angle marker
                        ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 1.5;
                        const sq = 12;
                        ctx.beginPath(); ctx.moveTo(lx + sq, ly); ctx.lineTo(lx + sq, ly - sq);
                        ctx.lineTo(lx, ly - sq); ctx.stroke();

                        viz.screenText('COMPLEMENTARY', lx, ly - armLen - 30, viz.colors.white, 13);
                        viz.screenText(angle.toFixed(0) + '\u00B0', lx + 45, ly - 12, viz.colors.blue, 12);
                        if (comp > 0) viz.screenText(comp.toFixed(0) + '\u00B0', lx + 20, ly - 50, viz.colors.orange, 12);
                        viz.screenText(angle.toFixed(0) + ' + ' + Math.max(0, comp).toFixed(0) + ' = ' +
                            (comp >= 0 ? '90' : angle.toFixed(0)), lx, ly + 30, comp >= 0 ? viz.colors.green : viz.colors.red, 12);

                        // --- Supplementary (right side) ---
                        const rx = viz.width * 0.72, ry = ly;
                        const sEnd = angle * Math.PI / 180;
                        ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 3;
                        ctx.beginPath(); ctx.moveTo(rx, ry);
                        ctx.lineTo(rx + armLen, ry); ctx.stroke();
                        ctx.beginPath(); ctx.moveTo(rx, ry);
                        ctx.lineTo(rx + armLen * Math.cos(-sEnd), ry + armLen * Math.sin(-sEnd)); ctx.stroke();
                        ctx.strokeStyle = viz.colors.purple; ctx.lineWidth = 3;
                        ctx.beginPath(); ctx.moveTo(rx, ry);
                        ctx.lineTo(rx - armLen, ry); ctx.stroke();

                        // Arcs
                        ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                        ctx.beginPath(); ctx.arc(rx, ry, 30, 0, -sEnd, true); ctx.stroke();
                        ctx.strokeStyle = viz.colors.purple; ctx.lineWidth = 2;
                        ctx.beginPath(); ctx.arc(rx, ry, 40, -sEnd, -Math.PI, true); ctx.stroke();

                        viz.screenText('SUPPLEMENTARY', rx, ry - armLen - 30, viz.colors.white, 13);
                        viz.screenText(angle.toFixed(0) + '\u00B0', rx + 45, ry - 12, viz.colors.blue, 12);
                        viz.screenText(supp.toFixed(0) + '\u00B0', rx - 30, ry - 50, viz.colors.purple, 12);
                        viz.screenText(angle.toFixed(0) + ' + ' + supp.toFixed(0) + ' = 180',
                            rx, ry + 30, viz.colors.green, 12);

                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'What is the complement of \\(35^\\circ\\)?',
                    hint: 'Complementary angles add to \\(90^\\circ\\).',
                    solution: '\\(90 - 35 = 55^\\circ\\).'
                },
                {
                    question: 'What is the supplement of \\(110^\\circ\\)?',
                    hint: 'Supplementary angles add to \\(180^\\circ\\).',
                    solution: '\\(180 - 110 = 70^\\circ\\).'
                },
                {
                    question: 'Can two obtuse angles be supplementary?',
                    hint: 'An obtuse angle is more than \\(90^\\circ\\). What happens when you add two of them?',
                    solution: 'No! If both angles are more than \\(90^\\circ\\), their sum exceeds \\(180^\\circ\\), so they cannot be supplementary.'
                }
            ]
        },

        // ─── Section 4: Vertical Angles ─────────────────────────────────
        {
            id: 'vertical-angles',
            title: 'Vertical Angles',
            content: `
<h2>Vertical Angles</h2>

<div class="concept-box">
<h3>What Happens When Two Lines Cross?</h3>
<p>When two lines intersect, they create <strong>four</strong> angles.
The angles that are across from each other (opposite) are called
<strong>vertical angles</strong>, and they are always <strong>equal</strong>!</p>
</div>

<div class="concept-box">
<h3>Why Are They Equal?</h3>
<p>Look at angles \\(\\alpha\\) and \\(\\beta\\) that sit next to each other. They form a straight line, so:</p>
\\[
\\alpha + \\beta = 180^\\circ
\\]
<p>But \\(\\beta\\) also pairs with the angle opposite \\(\\alpha\\) (call it \\(\\alpha'\\)):
\\(\\beta + \\alpha' = 180^\\circ\\).</p>
<p>Therefore \\(\\alpha = \\alpha'\\). Opposite angles are equal!</p>
</div>

<div class="viz-placeholder" data-viz="vertical-angles-viz"></div>
<p class="viz-hint">Drag the line endpoints. Watch all four angles update, and notice the equal pairs!</p>
`,
            visualizations: [{
                id: 'vertical-angles-viz',
                title: 'Vertical Angles Explorer',
                description: 'Two intersecting lines create four angles. Opposite angles are always equal!',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    const pA = viz.addDraggable('A', 5, 2, viz.colors.blue);
                    const pB = viz.addDraggable('B', -3, 4, viz.colors.orange);

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid(); viz.drawAxes();
                        // Two lines through origin
                        viz.drawLine(0, 0, pA.x, pA.y, viz.colors.blue, 2);
                        viz.drawLine(0, 0, pB.x, pB.y, viz.colors.orange, 2);

                        const a1 = Math.atan2(pA.y, pA.x);
                        const a2 = Math.atan2(pB.y, pB.x);

                        // Sort angles for the four regions
                        let angles = [a1, a2, a1 + Math.PI, a2 + Math.PI].map(a => {
                            while (a < 0) a += 2 * Math.PI;
                            while (a >= 2 * Math.PI) a -= 2 * Math.PI;
                            return a;
                        }).sort((a, b) => a - b);

                        const ctx = viz.ctx;
                        const [sx, sy] = viz.toScreen(0, 0);
                        const r = 45;
                        const pairColors = [viz.colors.green, viz.colors.purple, viz.colors.green, viz.colors.purple];

                        for (let i = 0; i < 4; i++) {
                            const start = angles[i];
                            const end = angles[(i + 1) % 4];
                            let diff = end - start;
                            if (diff < 0) diff += 2 * Math.PI;
                            const deg = diff * 180 / Math.PI;

                            // Fill arc
                            ctx.fillStyle = pairColors[i] + '22';
                            ctx.beginPath(); ctx.moveTo(sx, sy);
                            ctx.arc(sx, sy, r, -start, -(start + diff), true);
                            ctx.closePath(); ctx.fill();

                            // Arc outline
                            ctx.strokeStyle = pairColors[i]; ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(sx, sy, r, -start, -(start + diff), true);
                            ctx.stroke();

                            // Label
                            const mid = start + diff / 2;
                            const lx = sx + Math.cos(-mid) * (r + 20);
                            const ly = sy + Math.sin(-mid) * (r + 20);
                            viz.screenText(deg.toFixed(1) + '\u00B0', lx, ly, pairColors[i], 13);
                        }

                        viz.screenText('Vertical angles are EQUAL (same color)!',
                            viz.width / 2, viz.height - 20, viz.colors.white, 13);

                        viz.drawPoint(0, 0, viz.colors.red, '', 5);
                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'Two lines intersect. One angle is \\(65^\\circ\\). Find the other three angles.',
                    hint: 'Adjacent angles are supplementary (add to 180). Vertical angles are equal.',
                    solution: 'The vertical angle is also \\(65^\\circ\\). Each adjacent angle is \\(180 - 65 = 115^\\circ\\). The four angles are: \\(65^\\circ, 115^\\circ, 65^\\circ, 115^\\circ\\).'
                },
                {
                    question: 'Two vertical angles are \\((3x + 10)^\\circ\\) and \\((5x - 20)^\\circ\\). Find \\(x\\).',
                    hint: 'Vertical angles are equal, so set them equal to each other.',
                    solution: '\\(3x + 10 = 5x - 20\\). Solving: \\(30 = 2x\\), so \\(x = 15\\). Each angle is \\(3(15) + 10 = 55^\\circ\\).'
                },
                {
                    question: 'If two intersecting lines create four angles that are all equal, what is each angle?',
                    hint: 'All four angles are equal and they must go around a full circle.',
                    solution: '\\(360 \\div 4 = 90^\\circ\\). Each angle is \\(90^\\circ\\). The lines are perpendicular!'
                }
            ]
        }
    ]
});
