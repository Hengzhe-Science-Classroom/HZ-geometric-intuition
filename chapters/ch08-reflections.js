window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch08',
    number: 8,
    title: 'Reflections',
    subtitle: 'Mirror images, flipping over lines, and why your reflection writes backwards',
    sections: [
        // ===================== Section 1: Mirror Images =====================
        {
            id: 'ch08-sec01',
            title: 'Mirror Images',
            content: `<h2>Mirror Images</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Big Idea</div>
                    <div class="env-body"><p>Hold this page up to a mirror. Every letter flips! A <strong>reflection</strong> does the same thing to shapes: it creates a mirror image across a line. The line acts like the mirror, and every point "jumps" to the other side, landing at the exact same distance from the mirror line.</p></div>
                </div>

                <h3>What Is a Reflection?</h3>
                <p>A <strong>reflection</strong> takes every point in a shape and flips it across a line called the <strong>mirror line</strong> (or <strong>line of reflection</strong>). Imagine folding your paper along the mirror line: the original shape and its reflection would land right on top of each other.</p>

                <div class="env-block definition">
                    <div class="env-title">Definition (Reflection)</div>
                    <div class="env-body"><p>A <strong>reflection</strong> across a line \\(\\ell\\) maps each point \\(P\\) to a point \\(P'\\) so that:</p>
                    <ul>
                        <li>The mirror line \\(\\ell\\) is the <strong>perpendicular bisector</strong> of segment \\(\\overline{PP'}\\).</li>
                        <li>\\(P\\) and \\(P'\\) are the same distance from \\(\\ell\\), but on opposite sides.</li>
                    </ul></div>
                </div>

                <h3>How to Find a Reflected Point</h3>
                <ol>
                    <li>Draw a line from your point <strong>straight to the mirror</strong> (perpendicular).</li>
                    <li>Measure that distance.</li>
                    <li>Continue the same distance on the <strong>other side</strong>. That is the reflected point!</li>
                </ol>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Reflect the point \\((3, 2)\\) across the y-axis. The y-axis is a vertical mirror. The point is 3 units to the right of the y-axis, so its reflection is 3 units to the left: \\((-3, 2)\\).</p></div>
                </div>

                <p>Try it yourself! Drag the mirror line in the visualization below and watch the triangle flip in real time.</p>

                <div class="viz-placeholder" data-viz="viz-mirror-line"></div>`,

            visualizations: [
                {
                    id: 'viz-mirror-line',
                    title: 'Draggable Mirror Line',
                    description: 'Drag the two blue handles to move and tilt the mirror line. The orange triangle is reflected in real time!',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var triangle = [[1, 1], [3, 1], [2, 3]];
                        var m1 = viz.addDraggable('m1', 0, -4, viz.colors.blue, 8);
                        var m2 = viz.addDraggable('m2', 0, 4, viz.colors.blue, 8);

                        function reflectPoint(px, py, ax, ay, bx, by) {
                            var dx = bx - ax, dy = by - ay;
                            var len2 = dx * dx + dy * dy;
                            if (len2 < 1e-10) return [px, py];
                            var t = ((px - ax) * dx + (py - ay) * dy) / len2;
                            var fx = ax + t * dx, fy = ay + t * dy;
                            return [2 * fx - px, 2 * fy - py];
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            viz.drawLine(m1.x, m1.y, m2.x, m2.y, viz.colors.blue, 2, true);
                            viz.drawPolygon(triangle, viz.colors.orange + '44', viz.colors.orange, 2);
                            for (var i = 0; i < triangle.length; i++) {
                                viz.drawPoint(triangle[i][0], triangle[i][1], viz.colors.orange, '', 4);
                            }
                            var reflected = triangle.map(function(p) {
                                return reflectPoint(p[0], p[1], m1.x, m1.y, m2.x, m2.y);
                            });
                            viz.drawPolygon(reflected, viz.colors.teal + '44', viz.colors.teal, 2);
                            for (var i = 0; i < reflected.length; i++) {
                                viz.drawPoint(reflected[i][0], reflected[i][1], viz.colors.teal, '', 4);
                                viz.drawSegment(triangle[i][0], triangle[i][1],
                                    reflected[i][0], reflected[i][1], viz.colors.white + '33', 1, true);
                            }
                            viz.screenText('Mirror line (drag blue handles)', viz.width / 2, 18, viz.colors.blue, 12);
                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch08-sec01-ex01',
                    type: 'short-answer',
                    question: 'Reflect the point \\((4, 1)\\) across a horizontal mirror line at \\(y = 3\\). What are the coordinates of the reflected point?',
                    hint: 'The point is 2 units below the line \\(y = 3\\). Its reflection should be 2 units above.',
                    solution: 'The point \\((4, 1)\\) is \\(3 - 1 = 2\\) units below the mirror. Reflecting gives \\((4, 3 + 2) = (4, 5)\\).'
                },
                {
                    id: 'ch08-sec01-ex02',
                    type: 'short-answer',
                    question: 'A shape and its reflection together look like a butterfly. Where is the mirror line?',
                    hint: 'Think about folding the butterfly so both wings match up perfectly.',
                    solution: 'The mirror line runs right down the <strong>middle of the butterfly\'s body</strong>, because folding along that line makes the left wing land exactly on the right wing.'
                },
                {
                    id: 'ch08-sec01-ex03',
                    type: 'short-answer',
                    question: 'If you reflect a point across a mirror line and the point does not move, what must be true about that point?',
                    hint: 'What distance is it from the mirror line?',
                    solution: 'The point must be <strong>on the mirror line itself</strong>. Its distance to the line is 0, so it maps to itself.'
                }
            ]
        },

        // ===================== Section 2: Reflecting on Axes =====================
        {
            id: 'ch08-sec02',
            title: 'Reflecting on Axes',
            content: `<h2>Reflecting on Axes</h2>

                <p>The most common mirror lines are the <strong>x-axis</strong> and the <strong>y-axis</strong>. Each one has a simple coordinate rule that makes reflections super quick.</p>

                <div class="env-block definition">
                    <div class="env-title">Reflection Rules for the Axes</div>
                    <div class="env-body">
                    <ul>
                        <li><strong>Reflect over the x-axis:</strong> \\((x, y) \\to (x, -y)\\). The x-coordinate stays the same; the y-coordinate flips sign.</li>
                        <li><strong>Reflect over the y-axis:</strong> \\((x, y) \\to (-x, y)\\). The y-coordinate stays the same; the x-coordinate flips sign.</li>
                    </ul></div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Why Does This Work?</div>
                    <div class="env-body"><p>Reflecting over the x-axis means the point stays in the same column but jumps to the opposite row: if it was 3 above the x-axis, it goes 3 below. That is exactly what changing the sign of \\(y\\) does. Same idea for the y-axis, but with \\(x\\).</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>A triangle has vertices \\(A(1, 4)\\), \\(B(3, 1)\\), \\(C(5, 4)\\).</p>
                    <ul>
                        <li><strong>Reflected over x-axis:</strong> \\(A'(1,-4)\\), \\(B'(3,-1)\\), \\(C'(5,-4)\\).</li>
                        <li><strong>Reflected over y-axis:</strong> \\(A'(-1,4)\\), \\(B'(-3,1)\\), \\(C'(-5,4)\\).</li>
                    </ul></div>
                </div>

                <p>Toggle between axes in the visualization below and watch the shape jump!</p>

                <div class="viz-placeholder" data-viz="viz-axis-reflect"></div>`,

            visualizations: [
                {
                    id: 'viz-axis-reflect',
                    title: 'Reflect over Axes',
                    description: 'Click the buttons to reflect the shape over the x-axis or y-axis. Watch how the coordinates change!',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var shape = [[1, 1], [3, 1], [4, 3], [2, 4]];
                        var mode = 'x'; // 'x' or 'y'

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            viz.drawPolygon(shape, viz.colors.orange + '44', viz.colors.orange, 2);
                            var labels = ['A', 'B', 'C', 'D'];
                            for (var i = 0; i < shape.length; i++) {
                                viz.drawPoint(shape[i][0], shape[i][1], viz.colors.orange,
                                    labels[i] + '(' + shape[i][0] + ',' + shape[i][1] + ')', 4);
                            }
                            var reflected;
                            if (mode === 'x') {
                                reflected = shape.map(function(p) { return [p[0], -p[1]]; });
                                viz.drawSegment(-7, 0, 7, 0, viz.colors.red, 3);
                                viz.screenText('Mirror: x-axis  |  (x, y) -> (x, -y)', viz.width / 2, 18, viz.colors.red, 12);
                            } else {
                                reflected = shape.map(function(p) { return [-p[0], p[1]]; });
                                viz.drawSegment(0, -5, 0, 5, viz.colors.purple, 3);
                                viz.screenText('Mirror: y-axis  |  (x, y) -> (-x, y)', viz.width / 2, 18, viz.colors.purple, 12);
                            }
                            viz.drawPolygon(reflected, viz.colors.teal + '44', viz.colors.teal, 2);
                            for (var i = 0; i < reflected.length; i++) {
                                viz.drawPoint(reflected[i][0], reflected[i][1], viz.colors.teal,
                                    labels[i] + "'(" + reflected[i][0] + ',' + reflected[i][1] + ')', 4);
                                viz.drawSegment(shape[i][0], shape[i][1],
                                    reflected[i][0], reflected[i][1], viz.colors.white + '22', 1, true);
                            }
                        }

                        VizEngine.createButton(controls, 'Reflect over x-axis', function() { mode = 'x'; draw(); });
                        VizEngine.createButton(controls, 'Reflect over y-axis', function() { mode = 'y'; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch08-sec02-ex01',
                    type: 'short-answer',
                    question: 'Reflect the point \\((-2, 5)\\) over the x-axis. Then reflect the result over the y-axis. Where do you end up?',
                    hint: 'First flip the y-coordinate, then flip the x-coordinate.',
                    solution: 'Over x-axis: \\((-2, 5) \\to (-2, -5)\\). Then over y-axis: \\((-2, -5) \\to (2, -5)\\). The final point is \\((2, -5)\\).'
                },
                {
                    id: 'ch08-sec02-ex02',
                    type: 'short-answer',
                    question: 'A rectangle has corners at \\((1,1)\\), \\((4,1)\\), \\((4,3)\\), \\((1,3)\\). What are the corners after reflecting over the y-axis?',
                    hint: 'Apply the rule \\((x,y) \\to (-x, y)\\) to each corner.',
                    solution: 'The reflected corners are \\((-1,1)\\), \\((-4,1)\\), \\((-4,3)\\), \\((-1,3)\\).'
                },
                {
                    id: 'ch08-sec02-ex03',
                    type: 'short-answer',
                    question: 'If you reflect a point over the x-axis and then reflect the result over the x-axis again, where does it end up?',
                    hint: 'Try it with a specific point, like \\((3, 2)\\). Flip once, then flip again.',
                    solution: 'You end up right back where you started! \\((x,y) \\to (x,-y) \\to (x,y)\\). A double reflection over the same line is the same as doing nothing.'
                }
            ]
        },

        // ===================== Section 3: Properties of Reflections =====================
        {
            id: 'ch08-sec03',
            title: 'Properties of Reflections',
            content: `<h2>Properties of Reflections</h2>

                <div class="env-block intuition">
                    <div class="env-title">What Stays the Same? What Changes?</div>
                    <div class="env-body"><p>Look in a mirror. You are the same height, your nose is the same size, and the distance between your eyes has not changed. But your left hand looks like a right hand! Reflections <strong>preserve distances and angles</strong> but <strong>reverse orientation</strong> (left-right swap).</p></div>
                </div>

                <h3>What Reflections Preserve</h3>

                <div class="env-block theorem">
                    <div class="env-title">Properties of Reflections</div>
                    <div class="env-body">
                    <ol>
                        <li><strong>Distance is preserved:</strong> If two points are 5 units apart, their reflections are also 5 units apart. Side lengths never change.</li>
                        <li><strong>Angle measure is preserved:</strong> A \\(60^\\circ\\) angle stays \\(60^\\circ\\) after reflection.</li>
                        <li><strong>Shape and size are preserved:</strong> The reflected shape is <em>congruent</em> to the original.</li>
                    </ol></div>
                </div>

                <h3>What Reflections Change</h3>

                <div class="env-block warning">
                    <div class="env-title">Orientation Reverses!</div>
                    <div class="env-body"><p>If you trace the original shape going clockwise (A, B, C), the reflected shape goes <strong>counterclockwise</strong> (A', B', C'). This is like how your mirror image writes with the "wrong" hand. We say the <strong>orientation</strong> is reversed.</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example: Checking Distances</div>
                    <div class="env-body"><p>Triangle with vertices \\(A(0,0)\\), \\(B(4,0)\\), \\(C(0,3)\\). Side \\(AB = 4\\), side \\(AC = 3\\), side \\(BC = 5\\) (a 3-4-5 right triangle!).</p>
                    <p>Reflect over the y-axis: \\(A'(0,0)\\), \\(B'(-4,0)\\), \\(C'(0,3)\\). Side \\(A'B' = 4\\), side \\(A'C' = 3\\), side \\(B'C' = 5\\). All distances match!</p></div>
                </div>

                <p>Drag the triangle below and compare distances before and after reflection.</p>

                <div class="viz-placeholder" data-viz="viz-reflection-props"></div>`,

            visualizations: [
                {
                    id: 'viz-reflection-props',
                    title: 'Distance Preserved Under Reflection',
                    description: 'Drag vertex A of the triangle. The reflected triangle updates and both sets of side lengths are shown. They always match!',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var pA = viz.addDraggable('pA', 1, 3, viz.colors.orange, 7);
                        var pB = [3, 0];
                        var pC = [1, 0];

                        function dist(a, b) {
                            return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1]));
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var orig = [[pA.x, pA.y], pB, pC];
                            var refl = orig.map(function(p) { return [-p[0], p[1]]; });
                            viz.drawPolygon(orig, viz.colors.orange + '33', viz.colors.orange, 2);
                            viz.drawPolygon(refl, viz.colors.teal + '33', viz.colors.teal, 2);
                            viz.drawSegment(0, -5, 0, 5, viz.colors.purple, 2, true);
                            viz.screenText('Mirror: y-axis', viz.width / 2, 18, viz.colors.purple, 12);
                            var labels = ['A', 'B', 'C'];
                            for (var i = 0; i < 3; i++) {
                                viz.drawPoint(orig[i][0], orig[i][1], viz.colors.orange, labels[i], 4);
                                viz.drawPoint(refl[i][0], refl[i][1], viz.colors.teal, labels[i] + "'", 4);
                            }
                            var dAB = dist(orig[0], orig[1]).toFixed(2);
                            var dBC = dist(orig[1], orig[2]).toFixed(2);
                            var dCA = dist(orig[2], orig[0]).toFixed(2);
                            var dABr = dist(refl[0], refl[1]).toFixed(2);
                            var dBCr = dist(refl[1], refl[2]).toFixed(2);
                            var dCAr = dist(refl[2], refl[0]).toFixed(2);
                            viz.screenText('Original: AB=' + dAB + '  BC=' + dBC + '  CA=' + dCA,
                                viz.width / 2, viz.height - 32, viz.colors.orange, 11);
                            viz.screenText("Reflected: A'B'=" + dABr + "  B'C'=" + dBCr + "  C'A'=" + dCAr,
                                viz.width / 2, viz.height - 16, viz.colors.teal, 11);
                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch08-sec03-ex01',
                    type: 'short-answer',
                    question: 'A triangle has sides of length 5, 7, and 8. After reflecting it over a line, what are the side lengths of the reflected triangle?',
                    hint: 'Reflections preserve distances.',
                    solution: 'The side lengths are still <strong>5, 7, and 8</strong>. Reflections never change distances, so the reflected triangle is congruent to the original.'
                },
                {
                    id: 'ch08-sec03-ex02',
                    type: 'short-answer',
                    question: 'You trace around a shape going A, B, C, D in clockwise order. After reflecting over a mirror line, in what order do you trace the reflected shape going clockwise?',
                    hint: 'Reflection reverses orientation: clockwise becomes counterclockwise.',
                    solution: 'The reflected vertices in the "same" order (A\', B\', C\', D\') go <strong>counterclockwise</strong>. To go clockwise, you would trace D\', C\', B\', A\' instead. This orientation reversal is the key difference between reflections and translations/rotations.'
                },
                {
                    id: 'ch08-sec03-ex03',
                    type: 'short-answer',
                    question: 'The letter "b" reflected in a mirror looks like "d". Name two other lowercase letters that are mirror images of each other.',
                    hint: 'Think about letters that look the same when you hold them up to a mirror held to their right side.',
                    solution: 'Several answers work: "p" and "q" are mirror images. Also "b" reflected vertically looks like "p", and "d" reflected vertically looks like "q".'
                }
            ]
        }
    ]
});
