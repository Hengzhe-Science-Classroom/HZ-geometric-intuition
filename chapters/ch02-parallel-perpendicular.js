// === Chapter 2: Parallel & Perpendicular Lines ===
window.CHAPTERS.push({
    id: 'ch02', number: 2,
    title: 'Parallel & Perpendicular Lines',
    subtitle: 'When lines run together or meet at right angles',
    sections: [
        // ─── Section 1: Parallel Lines ──────────────────────────────────
        {
            id: 'parallel-lines',
            title: 'Parallel Lines',
            content: `
<h2>Parallel Lines</h2>
<p>Imagine railroad tracks stretching to the horizon. They go in the same direction
and never touch. Those are <strong>parallel lines</strong>!</p>

<div class="concept-box">
<h3>Definition</h3>
<p>Two lines are <strong>parallel</strong> if they lie in the same plane and never
intersect, no matter how far they are extended. We write \\(\\ell_1 \\parallel \\ell_2\\).</p>
</div>

<div class="concept-box">
<h3>Transversal</h3>
<p>A <strong>transversal</strong> is a line that crosses two or more other lines. When a
transversal crosses parallel lines, it creates special angle pairs!</p>
</div>

<div class="concept-box">
<h3>Corresponding Angles</h3>
<p>When a transversal crosses parallel lines, <strong>corresponding angles</strong>
are in the same position at each intersection. They are always <strong>equal</strong>.</p>
</div>

<div class="viz-placeholder" data-viz="parallel-transversal-viz"></div>
<p class="viz-hint">Drag the transversal angle. Notice how corresponding angles (same color) stay equal!</p>
`,
            visualizations: [{
                id: 'parallel-transversal-viz',
                title: 'Parallel Lines with a Transversal',
                description: 'Drag the blue point to tilt the transversal. Corresponding angles are highlighted!',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    const pT = viz.addDraggable('T', 2, 5, viz.colors.blue);
                    let gap = 3;
                    VizEngine.createSlider(controls, 'Gap:', 1.5, 5, 3, 0.5, v => { gap = v; });

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid();
                        const y1 = gap / 2, y2 = -gap / 2;
                        // Parallel lines (horizontal)
                        const ctx = viz.ctx;
                        const [, sy1] = viz.toScreen(0, y1);
                        const [, sy2] = viz.toScreen(0, y2);
                        ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2.5;
                        ctx.beginPath(); ctx.moveTo(0, sy1); ctx.lineTo(viz.width, sy1); ctx.stroke();
                        ctx.beginPath(); ctx.moveTo(0, sy2); ctx.lineTo(viz.width, sy2); ctx.stroke();

                        // Parallel arrows
                        viz.screenText('\u2225', 30, sy1 - 12, viz.colors.teal, 16);
                        viz.screenText('\u2225', 30, sy2 - 12, viz.colors.teal, 16);

                        // Transversal through origin toward pT
                        viz.drawLine(0, 0, pT.x, pT.y, viz.colors.white, 2);

                        // Intersection points
                        const dx = pT.x, dy = pT.y;
                        const len = Math.sqrt(dx * dx + dy * dy) || 1;
                        // Line: parametric (t*dx, t*dy), hits y=y1 when t*dy = y1
                        const t1 = (Math.abs(dy) > 0.01) ? y1 / dy : 0;
                        const t2 = (Math.abs(dy) > 0.01) ? y2 / dy : 0;
                        const ix1 = t1 * dx, iy1 = y1;
                        const ix2 = t2 * dx, iy2 = y2;

                        // Angle of transversal with horizontal
                        const angle = Math.atan2(dy, dx);
                        const deg = ((angle * 180 / Math.PI) % 360 + 360) % 360;
                        const acute = deg > 90 ? 180 - deg : deg;

                        // Draw angle arcs at each intersection
                        const r = 25;
                        const colors4 = [viz.colors.green, viz.colors.purple, viz.colors.orange, viz.colors.pink];
                        const angleLabels = ['a', 'b', 'c', 'd'];

                        for (let k = 0; k < 2; k++) {
                            const cx = k === 0 ? ix1 : ix2;
                            const cy = k === 0 ? iy1 : iy2;
                            const [scx, scy] = viz.toScreen(cx, cy);
                            viz.drawPoint(cx, cy, viz.colors.white, '', 4);

                            // Four angles at each intersection
                            const baseAngles = [0, Math.PI - angle, Math.PI, -angle];
                            for (let i = 0; i < 4; i++) {
                                const start = baseAngles[i];
                                const end = baseAngles[(i + 1) % 4];
                                let diff = end - start;
                                while (diff < 0) diff += 2 * Math.PI;
                                while (diff > 2 * Math.PI) diff -= 2 * Math.PI;
                                if (diff > Math.PI) diff = 2 * Math.PI - diff;

                                ctx.strokeStyle = colors4[i]; ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.arc(scx, scy, r, -start, -(start + (end - start > 0 ? diff : -diff)),
                                    end - start > 0);
                                ctx.stroke();

                                const mid = start + diff / 2;
                                const lbl = (diff * 180 / Math.PI).toFixed(0) + '\u00B0';
                                const lx = scx + Math.cos(-mid) * (r + 15);
                                const ly = scy + Math.sin(-mid) * (r + 15);
                                viz.screenText(lbl, lx, ly, colors4[i], 10);
                            }
                        }

                        viz.screenText('Corresponding angles (same color) are EQUAL!',
                            viz.width / 2, viz.height - 15, viz.colors.white, 12);
                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'A transversal crosses two parallel lines. One corresponding angle is \\(72^\\circ\\). What is its corresponding angle at the other intersection?',
                    hint: 'Corresponding angles with parallel lines are...',
                    solution: '\\(72^\\circ\\). Corresponding angles are <strong>equal</strong> when lines are parallel.'
                },
                {
                    question: 'Name three real-world examples of parallel lines.',
                    hint: 'Think about roads, buildings, and everyday objects.',
                    solution: 'Examples: (1) Railroad tracks, (2) Opposite edges of a door, (3) Lines on notebook paper, (4) Lanes on a highway.'
                },
                {
                    question: 'If corresponding angles are NOT equal, what does that tell you about the two lines?',
                    hint: 'Corresponding angles are equal only if the lines are parallel.',
                    solution: 'The two lines are <strong>not parallel</strong>. They will eventually intersect somewhere.'
                }
            ]
        },

        // ─── Section 2: Perpendicular Lines ─────────────────────────────
        {
            id: 'perpendicular-lines',
            title: 'Perpendicular Lines',
            content: `
<h2>Perpendicular Lines</h2>

<div class="concept-box">
<h3>Definition</h3>
<p>Two lines are <strong>perpendicular</strong> if they intersect at a \\(90^\\circ\\)
angle (a right angle). We write \\(\\ell_1 \\perp \\ell_2\\).</p>
</div>

<div class="concept-box">
<h3>The Right Angle Symbol</h3>
<p>We mark right angles with a small square in the corner. When you see that square,
you know the angle is exactly \\(90^\\circ\\)!</p>
</div>

<div class="concept-box">
<h3>Slope Connection</h3>
<p>If line 1 has slope \\(m_1\\) and line 2 has slope \\(m_2\\), they are perpendicular when:</p>
\\[
m_1 \\times m_2 = -1
\\]
<p>In other words, one slope is the <strong>negative reciprocal</strong> of the other.</p>
</div>

<div class="viz-placeholder" data-viz="perpendicular-viz"></div>
<p class="viz-hint">Drag the line endpoint. When the angle hits exactly 90 degrees, you will see
the right-angle square appear!</p>
`,
            visualizations: [{
                id: 'perpendicular-viz',
                title: 'Making Perpendicular Lines',
                description: 'Drag the blue point to rotate the second line. Try to make it perpendicular!',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    const pA = viz.addDraggable('A', 3, 1, viz.colors.blue);

                    VizEngine.createButton(controls, 'Snap to 90\u00B0', () => {
                        // Perpendicular to (1, 0) is (0, 1)
                        pA.x = 0; pA.y = 4;
                    });

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid(); viz.drawAxes();
                        // Fixed line along (1, 0) direction
                        viz.drawLine(0, 0, 5, 0, viz.colors.teal, 2.5);
                        // Second line
                        viz.drawLine(0, 0, pA.x, pA.y, viz.colors.blue, 2.5);

                        const angle = Math.atan2(pA.y, pA.x);
                        const deg = Math.abs(angle * 180 / Math.PI);
                        const isPerp = Math.abs(deg - 90) < 2;

                        // Draw angle arc
                        const ctx = viz.ctx;
                        const [sx, sy] = viz.toScreen(0, 0);
                        const r = 35;
                        ctx.strokeStyle = isPerp ? viz.colors.green : viz.colors.yellow;
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.arc(sx, sy, r, 0, -angle, angle > 0);
                        ctx.stroke();

                        // Right angle marker
                        if (isPerp) {
                            const sq = 14;
                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(sx + sq, sy); ctx.lineTo(sx + sq, sy - sq);
                            ctx.lineTo(sx, sy - sq); ctx.stroke();
                            viz.screenText('PERPENDICULAR!  \u22A5', viz.width / 2, 25,
                                viz.colors.green, 18);
                        } else {
                            viz.screenText(deg.toFixed(1) + '\u00B0  (need 90\u00B0)',
                                viz.width / 2, 25, viz.colors.yellow, 16);
                        }

                        // Slope info
                        const m1 = 0; // horizontal
                        const m2 = Math.abs(pA.x) > 0.01 ? (pA.y / pA.x) : Infinity;
                        const prodText = isFinite(m2)
                            ? 'Slope product: ' + (m1 * m2).toFixed(2)
                            : 'Slopes: 0 and undefined (vertical)';
                        viz.screenText(prodText, viz.width / 2, viz.height - 20,
                            viz.colors.text, 12);

                        viz.drawPoint(0, 0, viz.colors.red, '', 5);
                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'Line 1 has slope \\(\\frac{2}{3}\\). What slope must line 2 have to be perpendicular to it?',
                    hint: 'Perpendicular slopes multiply to \\(-1\\). What is the negative reciprocal of \\(\\frac{2}{3}\\)?',
                    solution: '\\(m_2 = -\\frac{3}{2}\\). Check: \\(\\frac{2}{3} \\times (-\\frac{3}{2}) = -1\\).'
                },
                {
                    question: 'Are the lines \\(y = 4x + 1\\) and \\(y = -\\frac{1}{4}x + 3\\) perpendicular?',
                    hint: 'Multiply their slopes.',
                    solution: 'Slopes are \\(4\\) and \\(-\\frac{1}{4}\\). Product: \\(4 \\times (-\\frac{1}{4}) = -1\\). Yes, they are <strong>perpendicular</strong>!'
                },
                {
                    question: 'Can a horizontal line be perpendicular to a vertical line?',
                    hint: 'What angle do they form?',
                    solution: 'Yes! A horizontal line (slope 0) and a vertical line (undefined slope) always meet at \\(90^\\circ\\). The x-axis and y-axis are a perfect example.'
                }
            ]
        },

        // ─── Section 3: Angles with Parallel Lines ──────────────────────
        {
            id: 'angle-pairs',
            title: 'Angles with Parallel Lines',
            content: `
<h2>Angles with Parallel Lines</h2>
<p>When a transversal cuts through two parallel lines, it creates <strong>eight</strong>
angles. These angles come in special pairs with beautiful relationships!</p>

<div class="concept-box">
<h3>Corresponding Angles</h3>
<p>Same position at each intersection. They are <strong>equal</strong>.</p>
</div>

<div class="concept-box">
<h3>Alternate Interior Angles</h3>
<p>On opposite sides of the transversal, between the parallel lines.
They are <strong>equal</strong>.</p>
</div>

<div class="concept-box">
<h3>Co-Interior (Same-Side Interior) Angles</h3>
<p>On the same side of the transversal, between the parallel lines.
They are <strong>supplementary</strong> (add to \\(180^\\circ\\)).</p>
</div>

<div class="concept-box">
<h3>Alternate Exterior Angles</h3>
<p>On opposite sides of the transversal, outside the parallel lines.
They are <strong>equal</strong>.</p>
</div>

<div class="viz-placeholder" data-viz="angle-pairs-viz"></div>
<p class="viz-hint">Use the buttons to highlight different angle pairs. Drag the point to change the transversal angle!</p>
`,
            visualizations: [{
                id: 'angle-pairs-viz',
                title: 'Angle Pair Explorer',
                description: 'Switch between pair types to see which angles match up!',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    const pT = viz.addDraggable('T', 1.5, 5, viz.colors.blue);
                    let mode = 'corresponding';
                    VizEngine.createButton(controls, 'Corresponding', () => { mode = 'corresponding'; });
                    VizEngine.createButton(controls, 'Alt. Interior', () => { mode = 'alt-interior'; });
                    VizEngine.createButton(controls, 'Co-Interior', () => { mode = 'co-interior'; });
                    VizEngine.createButton(controls, 'Alt. Exterior', () => { mode = 'alt-exterior'; });

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid();
                        const ctx = viz.ctx;
                        const y1 = 2, y2 = -2;
                        // Parallel lines
                        const [, sy1] = viz.toScreen(0, y1);
                        const [, sy2] = viz.toScreen(0, y2);
                        ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2.5;
                        ctx.beginPath(); ctx.moveTo(0, sy1); ctx.lineTo(viz.width, sy1); ctx.stroke();
                        ctx.beginPath(); ctx.moveTo(0, sy2); ctx.lineTo(viz.width, sy2); ctx.stroke();
                        viz.screenText('\u2225', 15, sy1, viz.colors.teal, 14);
                        viz.screenText('\u2225', 15, sy2, viz.colors.teal, 14);

                        // Transversal
                        viz.drawLine(0, 0, pT.x, pT.y, viz.colors.white, 2);

                        const angle = Math.atan2(pT.y, pT.x);
                        const deg = ((angle * 180 / Math.PI) % 180 + 180) % 180;
                        const acuteDeg = deg > 90 ? 180 - deg : deg;
                        const obtuseDeg = 180 - acuteDeg;

                        // Intersection points
                        const dy = pT.y, dx = pT.x;
                        const t1 = Math.abs(dy) > 0.01 ? y1 / dy : 0;
                        const t2 = Math.abs(dy) > 0.01 ? y2 / dy : 0;
                        const ix1 = t1 * dx, ix2 = t2 * dx;
                        const [sx1] = viz.toScreen(ix1, y1);
                        const [sx2] = viz.toScreen(ix2, y2);

                        viz.drawPoint(ix1, y1, viz.colors.white, '', 4);
                        viz.drawPoint(ix2, y2, viz.colors.white, '', 4);

                        // Label angles (8 total: 4 at each intersection)
                        // Numbering at intersection 1 (top): 1,2,3,4
                        // Numbering at intersection 2 (bottom): 5,6,7,8
                        // 1=top-right, 2=top-left, 3=bottom-left, 4=bottom-right
                        // 5=top-right, 6=top-left, 7=bottom-left, 8=bottom-right

                        let highlight = [];
                        let label = '';
                        if (mode === 'corresponding') {
                            highlight = [[1,5],[2,6],[3,7],[4,8]];
                            label = 'CORRESPONDING: Equal angles (same position)';
                        } else if (mode === 'alt-interior') {
                            highlight = [[3,5],[4,6]];
                            label = 'ALT. INTERIOR: Equal angles (opposite sides, inside)';
                        } else if (mode === 'co-interior') {
                            highlight = [[3,6],[4,5]];
                            label = 'CO-INTERIOR: Supplementary (same side, add to 180\u00B0)';
                        } else {
                            highlight = [[1,7],[2,8]];
                            label = 'ALT. EXTERIOR: Equal angles (opposite sides, outside)';
                        }

                        // Draw highlighted angle arcs
                        const pairColors = [viz.colors.green, viz.colors.orange, viz.colors.pink, viz.colors.purple];
                        const r = 25;

                        const drawAngleArc = (num, color) => {
                            const isTop = num <= 4;
                            const scx = isTop ? sx1 : sx2;
                            const scy = isTop ? sy1 : sy2;
                            const idx = isTop ? num : num - 4; // 1-4

                            let startA, endA;
                            if (idx === 1) { startA = -angle; endA = 0; }        // top-right
                            else if (idx === 2) { startA = Math.PI; endA = Math.PI - angle; } // top-left
                            else if (idx === 3) { startA = Math.PI - angle; endA = 0; }       // bottom-left
                            else { startA = -angle; endA = -Math.PI; }           // bottom-right

                            // Simplify: just draw from startA to endA
                            ctx.fillStyle = color + '33';
                            ctx.beginPath(); ctx.moveTo(scx, scy);
                            ctx.arc(scx, scy, r, startA, endA, endA < startA);
                            ctx.closePath(); ctx.fill();

                            ctx.strokeStyle = color; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.arc(scx, scy, r, startA, endA, endA < startA);
                            ctx.stroke();
                        };

                        highlight.forEach((pair, pi) => {
                            const c = pairColors[pi % pairColors.length];
                            pair.forEach(num => drawAngleArc(num, c));
                        });

                        viz.screenText(label, viz.width / 2, viz.height - 15, viz.colors.white, 12);
                        viz.screenText('Acute = ' + acuteDeg.toFixed(1) + '\u00B0   Obtuse = ' + obtuseDeg.toFixed(1) + '\u00B0',
                            viz.width / 2, 18, viz.colors.yellow, 12);
                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'A transversal crosses two parallel lines. One alternate interior angle is \\(48^\\circ\\). What is the other alternate interior angle?',
                    hint: 'Alternate interior angles with parallel lines are...',
                    solution: '\\(48^\\circ\\). Alternate interior angles are <strong>equal</strong>.'
                },
                {
                    question: 'Two co-interior angles are \\(x\\) and \\(3x\\). Find \\(x\\).',
                    hint: 'Co-interior angles add to \\(180^\\circ\\).',
                    solution: '\\(x + 3x = 180\\), so \\(4x = 180\\), giving \\(x = 45^\\circ\\). The angles are \\(45^\\circ\\) and \\(135^\\circ\\).'
                },
                {
                    question: 'If a transversal is perpendicular to one of two parallel lines, what can you say about its angle with the other parallel line?',
                    hint: 'Corresponding angles are equal with parallel lines.',
                    solution: 'It is also perpendicular to the other parallel line! The corresponding angle is also \\(90^\\circ\\).'
                }
            ]
        }
    ]
});
