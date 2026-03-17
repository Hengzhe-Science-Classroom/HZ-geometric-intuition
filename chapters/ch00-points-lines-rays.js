// === Chapter 0: Points, Lines & Rays ===
window.CHAPTERS.push({
    id: 'ch00', number: 0,
    title: 'Points, Lines & Rays',
    subtitle: 'The building blocks of all geometry',
    sections: [
        // ─── Section 1: Points & Lines ──────────────────────────────────
        {
            id: 'points-lines',
            title: 'Points & Lines',
            content: `
<h2>Points & Lines</h2>
<p>Every shape you have ever seen, every building, every star, is built from the
simplest idea in geometry: a <strong>point</strong>.</p>

<div class="concept-box">
<h3>What is a Point?</h3>
<p>A point is an exact <em>location</em>. It has no size, no width, no height.
We draw a tiny dot and label it with a capital letter like \\(A\\), \\(B\\), or \\(C\\).</p>
</div>

<div class="concept-box">
<h3>What is a Line?</h3>
<p>A <strong>line</strong> is a perfectly straight path that goes on forever in both
directions. We write it as \\(\\overleftrightarrow{AB}\\). It never ends!</p>
</div>

<div class="concept-box">
<h3>Line Segment</h3>
<p>A <strong>line segment</strong> is a piece of a line with two endpoints. We write
it \\(\\overline{AB}\\). It has a definite length you can measure.</p>
</div>

<div class="concept-box">
<h3>Collinear Points</h3>
<p>Points that lie on the same line are called <strong>collinear</strong>. If you can
draw one straight line through all of them, they are collinear!</p>
</div>

<div class="viz-placeholder" data-viz="points-lines-viz"></div>
<p class="viz-hint">Click on the canvas to place points. The visualization connects them
with a line segment, and extends it to show the full line and a ray.</p>
`,
            visualizations: [{
                id: 'points-lines-viz',
                title: 'Draw Points & Connect Them',
                description: 'Drag the colored points around. Watch the segment, line, and ray update!',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    const pA = viz.addDraggable('A', -3, 1, viz.colors.blue);
                    const pB = viz.addDraggable('B', 3, -1, viz.colors.orange);
                    const pC = viz.addDraggable('C', 0, 3, viz.colors.green);

                    let showSegment = true, showLine = true, showRay = true;
                    VizEngine.createButton(controls, 'Toggle Segment', () => { showSegment = !showSegment; });
                    VizEngine.createButton(controls, 'Toggle Line', () => { showLine = !showLine; });
                    VizEngine.createButton(controls, 'Toggle Ray', () => { showRay = !showRay; });

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid(); viz.drawAxes();
                        // Segment A-B
                        if (showSegment) {
                            viz.drawSegment(pA.x, pA.y, pB.x, pB.y, viz.colors.teal, 2.5);
                            const len = Math.sqrt((pB.x - pA.x) ** 2 + (pB.y - pA.y) ** 2);
                            viz.drawText(len.toFixed(1), (pA.x + pB.x) / 2, (pA.y + pB.y) / 2 + 0.6,
                                viz.colors.teal, 13);
                        }
                        // Full line through A-B
                        if (showLine) viz.drawLine(pA.x, pA.y, pB.x, pB.y, viz.colors.purple + '66', 1, true);
                        // Ray from A through B
                        if (showRay) {
                            const dx = pB.x - pA.x, dy = pB.y - pA.y;
                            const far = 50;
                            const l = Math.sqrt(dx * dx + dy * dy) || 1;
                            viz.drawVector(pA.x, pA.y, pA.x + dx / l * far, pA.y + dy / l * far,
                                viz.colors.yellow + '55', '', 1);
                        }
                        // Collinear check with C
                        const cross = (pB.x - pA.x) * (pC.y - pA.y) - (pB.y - pA.y) * (pC.x - pA.x);
                        const collinear = Math.abs(cross) < 0.3;
                        viz.drawPoint(pA.x, pA.y, viz.colors.blue, 'A', 6);
                        viz.drawPoint(pB.x, pB.y, viz.colors.orange, 'B', 6);
                        viz.drawPoint(pC.x, pC.y, collinear ? viz.colors.green : viz.colors.red, 'C', 6);

                        viz.screenText(collinear ? 'A, B, C are COLLINEAR!' : 'A, B, C are NOT collinear',
                            viz.width / 2, 20, collinear ? viz.colors.green : viz.colors.text, 14);
                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'How many points do you need to define a unique line?',
                    hint: 'Think about it: through one point, you can draw many lines. What about two?',
                    solution: 'You need exactly <strong>2 points</strong>. Through any two distinct points, there is exactly one line.'
                },
                {
                    question: 'What is the difference between a line and a line segment?',
                    hint: 'One of them goes on forever...',
                    solution: 'A <strong>line</strong> extends infinitely in both directions. A <strong>line segment</strong> has two endpoints and a measurable length.'
                },
                {
                    question: 'Points \\(P\\), \\(Q\\), and \\(R\\) are collinear. If \\(P = (0, 0)\\) and \\(Q = (2, 4)\\), which of these could be \\(R\\)? (a) \\((3, 6)\\) (b) \\((1, 3)\\) (c) \\((4, 8)\\)',
                    hint: 'Collinear means all three points lie on the same line. Check if the slope stays the same.',
                    solution: 'The slope from \\(P\\) to \\(Q\\) is \\(4/2 = 2\\). (a) slope = \\(6/3 = 2\\) yes! (b) slope = \\(3/1 = 3\\) no. (c) slope = \\(8/4 = 2\\) yes! So <strong>(a) and (c)</strong> work.'
                }
            ]
        },

        // ─── Section 2: Rays & Line Segments ───────────────────────────
        {
            id: 'rays-segments',
            title: 'Rays & Line Segments',
            content: `
<h2>Rays & Line Segments</h2>

<div class="concept-box">
<h3>What is a Ray?</h3>
<p>A <strong>ray</strong> starts at one point (the <em>endpoint</em>) and goes on
forever in one direction. Think of a flashlight beam! We write \\(\\overrightarrow{AB}\\),
meaning "start at \\(A\\), pass through \\(B\\), and keep going."</p>
</div>

<div class="concept-box">
<h3>Measuring Segments</h3>
<p>A line segment has a <strong>length</strong>. If \\(A = (x_1, y_1)\\) and \\(B = (x_2, y_2)\\), the length is:</p>
\\[
|AB| = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}
\\]
<p>This is just the <strong>distance formula</strong>, which comes from the Pythagorean theorem!</p>
</div>

<div class="concept-box">
<h3>Midpoint</h3>
<p>The <strong>midpoint</strong> of \\(\\overline{AB}\\) splits the segment into two equal halves:</p>
\\[
M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)
\\]
</div>

<div class="viz-placeholder" data-viz="rays-segments-viz"></div>
<p class="viz-hint">Drag the endpoints to see the segment length and midpoint update in real time!</p>
`,
            visualizations: [{
                id: 'rays-segments-viz',
                title: 'Draggable Segment with Length & Midpoint',
                description: 'Move A and B. Watch the length and midpoint update live!',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    const pA = viz.addDraggable('A', -4, -2, viz.colors.blue);
                    const pB = viz.addDraggable('B', 4, 3, viz.colors.orange);

                    let showRay = true, showMidpoint = true;
                    VizEngine.createButton(controls, 'Toggle Ray', () => { showRay = !showRay; });
                    VizEngine.createButton(controls, 'Toggle Midpoint', () => { showMidpoint = !showMidpoint; });

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid(); viz.drawAxes();
                        const dx = pB.x - pA.x, dy = pB.y - pA.y;
                        const len = Math.sqrt(dx * dx + dy * dy);
                        // Ray from A through B
                        if (showRay && len > 0.01) {
                            const ux = dx / len, uy = dy / len;
                            viz.drawVector(pA.x, pA.y, pA.x + ux * 20, pA.y + uy * 20,
                                viz.colors.yellow + '44', '', 1);
                        }
                        // Segment
                        viz.drawSegment(pA.x, pA.y, pB.x, pB.y, viz.colors.teal, 3);
                        // Length label
                        const mx = (pA.x + pB.x) / 2, my = (pA.y + pB.y) / 2;
                        viz.drawText('Length = ' + len.toFixed(2), mx, my + 0.8, viz.colors.white, 13);
                        // Midpoint
                        if (showMidpoint) {
                            viz.drawPoint(mx, my, viz.colors.pink, 'M', 5);
                            viz.drawText('(' + mx.toFixed(1) + ', ' + my.toFixed(1) + ')',
                                mx + 0.5, my - 0.6, viz.colors.pink, 11);
                        }
                        viz.drawPoint(pA.x, pA.y, viz.colors.blue, 'A', 6);
                        viz.drawPoint(pB.x, pB.y, viz.colors.orange, 'B', 6);
                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'A segment has endpoints \\(A = (1, 2)\\) and \\(B = (4, 6)\\). What is its length?',
                    hint: 'Use the distance formula: \\(\\sqrt{(4-1)^2 + (6-2)^2}\\).',
                    solution: '\\(|AB| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\).'
                },
                {
                    question: 'Find the midpoint of the segment from \\((0, 0)\\) to \\((8, 6)\\).',
                    hint: 'Average the x-coordinates, then average the y-coordinates.',
                    solution: '\\(M = \\left(\\frac{0+8}{2}, \\frac{0+6}{2}\\right) = (4, 3)\\).'
                },
                {
                    question: 'How is a ray different from a line? How is it different from a segment?',
                    hint: 'Count the endpoints: a line has ___, a ray has ___, a segment has ___.',
                    solution: 'A <strong>line</strong> has 0 endpoints (infinite in both directions). A <strong>ray</strong> has 1 endpoint (infinite in one direction). A <strong>segment</strong> has 2 endpoints (finite length).'
                }
            ]
        },

        // ─── Section 3: Intersecting & Parallel Lines ──────────────────
        {
            id: 'intersecting-parallel',
            title: 'Intersecting & Parallel Lines',
            content: `
<h2>Intersecting & Parallel Lines</h2>

<div class="concept-box">
<h3>Intersecting Lines</h3>
<p>Two lines that cross each other at exactly one point are <strong>intersecting lines</strong>.
The point where they meet is called the <strong>point of intersection</strong>.</p>
</div>

<div class="concept-box">
<h3>Parallel Lines</h3>
<p>Two lines in a plane that <em>never meet</em>, no matter how far you extend them,
are <strong>parallel</strong>. We write \\(\\ell_1 \\parallel \\ell_2\\).</p>
<p>Parallel lines have the <strong>same slope</strong>. If line 1 has slope \\(m_1\\) and
line 2 has slope \\(m_2\\), they are parallel when \\(m_1 = m_2\\).</p>
</div>

<div class="concept-box">
<h3>Quick Test</h3>
<p>Given two lines \\(y = 2x + 1\\) and \\(y = 2x - 3\\), are they parallel?
Yes! Both have slope 2, so they never cross.</p>
</div>

<div class="viz-placeholder" data-viz="intersecting-parallel-viz"></div>
<p class="viz-hint">Drag the points to change the lines. Make them parallel (same slope) or
watch them intersect!</p>
`,
            visualizations: [{
                id: 'intersecting-parallel-viz',
                title: 'Parallel vs. Intersecting Lines',
                description: 'Drag endpoints to change line slopes. Can you make them parallel?',
                setup(container, controls) {
                    const viz = new VizEngine(container, { scale: 30 });
                    // Line 1 defined by two points
                    const p1 = viz.addDraggable('p1', -4, -1, viz.colors.blue);
                    const p2 = viz.addDraggable('p2', 2, 2, viz.colors.blue);
                    // Line 2 defined by two points
                    const p3 = viz.addDraggable('p3', -3, 3, viz.colors.orange);
                    const p4 = viz.addDraggable('p4', 3, 0, viz.colors.orange);

                    VizEngine.createButton(controls, 'Make Parallel', () => {
                        const dx = p2.x - p1.x, dy = p2.y - p1.y;
                        p4.x = p3.x + dx; p4.y = p3.y + dy;
                    });

                    viz.animate(() => {
                        viz.clear(); viz.drawGrid(); viz.drawAxes();
                        // Draw both full lines
                        viz.drawLine(p1.x, p1.y, p2.x, p2.y, viz.colors.blue, 2);
                        viz.drawLine(p3.x, p3.y, p4.x, p4.y, viz.colors.orange, 2);

                        // Compute slopes
                        const dx1 = p2.x - p1.x, dy1 = p2.y - p1.y;
                        const dx2 = p4.x - p3.x, dy2 = p4.y - p3.y;
                        const slope1 = Math.abs(dx1) < 0.01 ? Infinity : dy1 / dx1;
                        const slope2 = Math.abs(dx2) < 0.01 ? Infinity : dy2 / dx2;

                        const parallel = Math.abs(slope1 - slope2) < 0.08;

                        // Find intersection if not parallel
                        if (!parallel) {
                            // Using parametric: P1 + t*(P2-P1) = P3 + s*(P4-P3)
                            const denom = dx1 * dy2 - dy1 * dx2;
                            if (Math.abs(denom) > 0.001) {
                                const t = ((p3.x - p1.x) * dy2 - (p3.y - p1.y) * dx2) / denom;
                                const ix = p1.x + t * dx1, iy = p1.y + t * dy1;
                                viz.drawPoint(ix, iy, viz.colors.red, 'Intersection', 7);
                            }
                        }

                        const s1 = isFinite(slope1) ? slope1.toFixed(2) : 'undefined';
                        const s2 = isFinite(slope2) ? slope2.toFixed(2) : 'undefined';

                        viz.screenText('Line 1 slope: ' + s1, viz.width / 2 - 100, 20, viz.colors.blue, 12);
                        viz.screenText('Line 2 slope: ' + s2, viz.width / 2 + 100, 20, viz.colors.orange, 12);
                        viz.screenText(parallel ? 'PARALLEL!' : 'INTERSECTING',
                            viz.width / 2, 40, parallel ? viz.colors.green : viz.colors.red, 15);

                        viz.drawDraggables();
                    });
                    return viz;
                }
            }],
            exercises: [
                {
                    question: 'Are the lines \\(y = 3x + 5\\) and \\(y = 3x - 2\\) parallel, intersecting, or the same line?',
                    hint: 'Compare the slopes. If slopes are equal and y-intercepts differ, the lines are...',
                    solution: 'Both slopes are 3, but the y-intercepts differ (5 vs. -2). They are <strong>parallel</strong>.'
                },
                {
                    question: 'Two lines intersect at the point \\((2, 5)\\). One line is \\(y = x + 3\\). Find a possible equation for the second line.',
                    hint: 'Any line through \\((2, 5)\\) with a different slope will work.',
                    solution: 'For example, \\(y = 2x + 1\\). Check: \\(2(2) + 1 = 5\\). It passes through \\((2,5)\\) and has slope 2 (different from 1).'
                },
                {
                    question: 'Can two different lines intersect at more than one point? Why or why not?',
                    hint: 'Two points determine a unique line...',
                    solution: 'No! If two lines share two points, they must be the <strong>same line</strong>. Two distinct lines can intersect at most once.'
                }
            ]
        }
    ]
});
