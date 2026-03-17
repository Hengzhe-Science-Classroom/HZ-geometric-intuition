window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch11',
    number: 11,
    title: 'The Coordinate Plane',
    subtitle: 'Navigate the grid, plot points like a treasure map, and discover shapes with coordinates',
    sections: [
        // ===================== Section 1: The Grid =====================
        {
            id: 'ch11-sec01',
            title: 'The Grid',
            content: `<h2>The Grid</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Big Idea</div>
                    <div class="env-body"><p>How do you tell someone <em>exactly</em> where you are? You could say "three blocks east and two blocks north." That is exactly what the <strong>coordinate plane</strong> does: it uses two number lines (one horizontal, one vertical) to pinpoint any location with just two numbers.</p></div>
                </div>

                <h3>The Axes and the Origin</h3>
                <p>The coordinate plane is built from two perpendicular number lines:</p>
                <ul>
                    <li>The <strong>x-axis</strong> runs horizontally (left-right).</li>
                    <li>The <strong>y-axis</strong> runs vertically (up-down).</li>
                    <li>They cross at the <strong>origin</strong>, which is the point \\((0, 0)\\).</li>
                </ul>

                <div class="env-block definition">
                    <div class="env-title">Definition (Coordinate Plane)</div>
                    <div class="env-body"><p>The <strong>coordinate plane</strong> (or <strong>Cartesian plane</strong>) is a flat surface defined by two perpendicular number lines. Every point on the plane has an <strong>ordered pair</strong> \\((x, y)\\): the x-coordinate tells how far right (positive) or left (negative), and the y-coordinate tells how far up (positive) or down (negative).</p></div>
                </div>

                <h3>The Four Quadrants</h3>
                <p>The axes divide the plane into four regions called <strong>quadrants</strong>:</p>
                <ul>
                    <li><strong>Quadrant I</strong> (top-right): \\(x &gt; 0\\), \\(y &gt; 0\\)</li>
                    <li><strong>Quadrant II</strong> (top-left): \\(x &lt; 0\\), \\(y &gt; 0\\)</li>
                    <li><strong>Quadrant III</strong> (bottom-left): \\(x &lt; 0\\), \\(y &lt; 0\\)</li>
                    <li><strong>Quadrant IV</strong> (bottom-right): \\(x &gt; 0\\), \\(y &lt; 0\\)</li>
                </ul>

                <div class="env-block remark">
                    <div class="env-title">Memory Trick</div>
                    <div class="env-body"><p>Quadrants are numbered <strong>counterclockwise</strong> starting from the top-right, like reading backward on a clock. Quadrant I is where both coordinates are positive (the "happy" corner).</p></div>
                </div>

                <p>Click anywhere on the grid below to plot a point and see its coordinates and quadrant!</p>

                <div class="viz-placeholder" data-viz="viz-grid-click"></div>`,

            visualizations: [
                {
                    id: 'viz-grid-click',
                    title: 'Click to Plot Points',
                    description: 'Click anywhere on the grid. The point\'s coordinates and quadrant will be shown.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var points = [];

                        function getQuadrant(x, y) {
                            if (x > 0 && y > 0) return 'I';
                            if (x < 0 && y > 0) return 'II';
                            if (x < 0 && y < 0) return 'III';
                            if (x > 0 && y < 0) return 'IV';
                            return 'on axis';
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            viz.screenText('Quadrant II (-,+)', viz.originX / 2, viz.originY / 2,
                                viz.colors.text + '44', 11);
                            viz.screenText('Quadrant I (+,+)', (viz.width + viz.originX) / 2, viz.originY / 2,
                                viz.colors.text + '44', 11);
                            viz.screenText('Quadrant III (-,-)', viz.originX / 2, (viz.height + viz.originY) / 2,
                                viz.colors.text + '44', 11);
                            viz.screenText('Quadrant IV (+,-)', (viz.width + viz.originX) / 2, (viz.height + viz.originY) / 2,
                                viz.colors.text + '44', 11);
                            var colors = [viz.colors.blue, viz.colors.green, viz.colors.orange,
                                          viz.colors.purple, viz.colors.teal, viz.colors.pink];
                            for (var i = 0; i < points.length; i++) {
                                var p = points[i];
                                var c = colors[i % colors.length];
                                viz.drawPoint(p[0], p[1], c, '', 5);
                                viz.drawSegment(p[0], 0, p[0], p[1], c + '44', 1, true);
                                viz.drawSegment(0, p[1], p[0], p[1], c + '44', 1, true);
                                var label = '(' + p[0] + ', ' + p[1] + ') Q' + getQuadrant(p[0], p[1]);
                                var sx = viz.toScreen(p[0], p[1]);
                                viz.screenText(label, sx[0] + 8, sx[1] - 10, c, 10, 'left');
                            }
                            viz.drawPoint(0, 0, viz.colors.white, 'Origin', 4);
                            viz.screenText('Click on the grid to plot points!', viz.width / 2, 18, viz.colors.white, 12);
                        }

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var sx = e.clientX - rect.left;
                            var sy = e.clientY - rect.top;
                            var coords = viz.toMath(sx, sy);
                            var rx = Math.round(coords[0]);
                            var ry = Math.round(coords[1]);
                            points.push([rx, ry]);
                            if (points.length > 8) points.shift();
                            draw();
                        });

                        VizEngine.createButton(controls, 'Clear Points', function() { points = []; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch11-sec01-ex01',
                    type: 'short-answer',
                    question: 'In which quadrant is the point \\((-3, 5)\\)?',
                    hint: 'Check the signs: x is negative, y is positive.',
                    solution: '<strong>Quadrant II</strong> (top-left). In Quadrant II, x is negative and y is positive.'
                },
                {
                    id: 'ch11-sec01-ex02',
                    type: 'short-answer',
                    question: 'A point is on the y-axis. What do you know about its x-coordinate?',
                    hint: 'What is the x-value everywhere along the y-axis?',
                    solution: 'The x-coordinate is <strong>0</strong>. Every point on the y-axis has the form \\((0, y)\\).'
                },
                {
                    id: 'ch11-sec01-ex03',
                    type: 'short-answer',
                    question: 'Which quadrant(s) could contain a point where both coordinates have the same sign?',
                    hint: 'Same sign means both positive or both negative.',
                    solution: '<strong>Quadrant I</strong> (both positive) and <strong>Quadrant III</strong> (both negative).'
                }
            ]
        },

        // ===================== Section 2: Plotting Points =====================
        {
            id: 'ch11-sec02',
            title: 'Plotting Points',
            content: `<h2>Plotting Points</h2>

                <div class="env-block intuition">
                    <div class="env-title">Think of a Treasure Map</div>
                    <div class="env-body"><p>A pirate's treasure map says: "Walk 4 steps east and 3 steps north." On the coordinate plane, that is the point \\((4, 3)\\). The first number (x) is the east-west direction, and the second number (y) is the north-south direction. Always go sideways first, then up or down. <strong>"Run before you jump!"</strong></p></div>
                </div>

                <h3>How to Plot a Point</h3>
                <ol>
                    <li>Start at the <strong>origin</strong> \\((0, 0)\\).</li>
                    <li>Move <strong>right</strong> (positive x) or <strong>left</strong> (negative x) by the first number.</li>
                    <li>Move <strong>up</strong> (positive y) or <strong>down</strong> (negative y) by the second number.</li>
                    <li>Mark the spot!</li>
                </ol>

                <div class="env-block warning">
                    <div class="env-title">Order Matters!</div>
                    <div class="env-body"><p>\\((3, 5)\\) is NOT the same as \\((5, 3)\\). The first number is always the x-coordinate (horizontal) and the second is always the y-coordinate (vertical). That is why we call them <strong>ordered pairs</strong>.</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example: Plotting in All Four Quadrants</div>
                    <div class="env-body">
                    <ul>
                        <li>\\((2, 4)\\): right 2, up 4 (Quadrant I)</li>
                        <li>\\((-3, 1)\\): left 3, up 1 (Quadrant II)</li>
                        <li>\\((-2, -3)\\): left 2, down 3 (Quadrant III)</li>
                        <li>\\((4, -2)\\): right 4, down 2 (Quadrant IV)</li>
                    </ul></div>
                </div>

                <p>Follow the coordinates to find the treasure in the visualization below!</p>

                <div class="viz-placeholder" data-viz="viz-treasure-hunt"></div>`,

            visualizations: [
                {
                    id: 'viz-treasure-hunt',
                    title: 'Treasure Hunt!',
                    description: 'A treasure is hidden at a random coordinate. Click the grid to guess! The game tells you how close you are.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var tx = Math.round(Math.random() * 8 - 4);
                        var ty = Math.round(Math.random() * 6 - 3);
                        var guesses = [];
                        var found = false;

                        function newGame() {
                            tx = Math.round(Math.random() * 8 - 4);
                            ty = Math.round(Math.random() * 6 - 3);
                            if (tx === 0 && ty === 0) tx = 2;
                            guesses = []; found = false; draw();
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            for (var i = 0; i < guesses.length; i++) {
                                var g = guesses[i];
                                var d = Math.sqrt((g[0] - tx) * (g[0] - tx) + (g[1] - ty) * (g[1] - ty));
                                var c = d < 0.5 ? viz.colors.green : (d < 3 ? viz.colors.yellow : viz.colors.red);
                                viz.drawPoint(g[0], g[1], c, '(' + g[0] + ',' + g[1] + ')', 4);
                            }
                            if (found) {
                                viz.drawPoint(tx, ty, viz.colors.green, 'TREASURE!', 8);
                                viz.screenText('You found the treasure at (' + tx + ', ' + ty + ')! Guesses: ' + guesses.length,
                                    viz.width / 2, 18, viz.colors.green, 13);
                            } else {
                                var msg = 'Click to guess! ';
                                if (guesses.length > 0) {
                                    var last = guesses[guesses.length - 1];
                                    var d = Math.sqrt((last[0] - tx) * (last[0] - tx) + (last[1] - ty) * (last[1] - ty));
                                    if (d < 2) msg += 'Very warm!';
                                    else if (d < 4) msg += 'Getting warmer...';
                                    else msg += 'Cold!';
                                    msg += ' (' + guesses.length + ' guesses)';
                                }
                                viz.screenText(msg, viz.width / 2, 18, viz.colors.yellow, 12);
                            }
                        }

                        viz.canvas.addEventListener('click', function(e) {
                            if (found) return;
                            var rect = viz.canvas.getBoundingClientRect();
                            var coords = viz.toMath(e.clientX - rect.left, e.clientY - rect.top);
                            var gx = Math.round(coords[0]);
                            var gy = Math.round(coords[1]);
                            guesses.push([gx, gy]);
                            if (gx === tx && gy === ty) found = true;
                            draw();
                        });

                        VizEngine.createButton(controls, 'New Game', newGame);
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch11-sec02-ex01',
                    type: 'short-answer',
                    question: 'Plot these points and connect them in order: \\((0,0)\\), \\((3,0)\\), \\((3,4)\\), \\((0,0)\\). What shape do you get?',
                    hint: 'Connect the dots! What does the shape look like?',
                    solution: 'You get a <strong>right triangle</strong> with legs of length 3 (horizontal) and 4 (vertical). The hypotenuse goes from \\((0,0)\\) to \\((3,4)\\), and its length is 5 (a 3-4-5 right triangle!).'
                },
                {
                    id: 'ch11-sec02-ex02',
                    type: 'short-answer',
                    question: 'The point \\((a, b)\\) is in Quadrant III. What can you say about \\(a\\) and \\(b\\)?',
                    hint: 'What are the signs of coordinates in Quadrant III?',
                    solution: 'Both \\(a\\) and \\(b\\) are <strong>negative</strong>. Quadrant III is the bottom-left region where \\(x &lt; 0\\) and \\(y &lt; 0\\).'
                },
                {
                    id: 'ch11-sec02-ex03',
                    type: 'short-answer',
                    question: 'Is the point \\((5, 3)\\) the same as the point \\((3, 5)\\)? Explain.',
                    hint: 'Plot both points. Where does each one land?',
                    solution: '<strong>No!</strong> \\((5,3)\\) is 5 units right and 3 units up, while \\((3,5)\\) is 3 units right and 5 units up. They are in different locations. Order matters in an ordered pair.'
                }
            ]
        },

        // ===================== Section 3: Distance & Midpoint =====================
        {
            id: 'ch11-sec03',
            title: 'Distance & Midpoint',
            content: `<h2>Distance &amp; Midpoint</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Big Idea</div>
                    <div class="env-body"><p>If two points are on the same horizontal or vertical line, finding the distance between them is easy: just count grid squares. But what if they are diagonal? That is where the <strong>distance formula</strong> comes in. It is really just the Pythagorean theorem in disguise!</p></div>
                </div>

                <h3>The Distance Formula</h3>

                <div class="env-block theorem">
                    <div class="env-title">Distance Formula</div>
                    <div class="env-body"><p>The distance between two points \\((x_1, y_1)\\) and \\((x_2, y_2)\\) is:</p>
                    \\[d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\]
                    <p>This works because the horizontal distance is \\(|x_2 - x_1|\\), the vertical distance is \\(|y_2 - y_1|\\), and these form the legs of a right triangle whose hypotenuse is the distance we want.</p></div>
                </div>

                <h3>The Midpoint Formula</h3>

                <div class="env-block definition">
                    <div class="env-title">Midpoint Formula</div>
                    <div class="env-body"><p>The <strong>midpoint</strong> of the segment from \\((x_1, y_1)\\) to \\((x_2, y_2)\\) is the point exactly halfway between them:</p>
                    \\[M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)\\]
                    <p>Just average the x-coordinates and average the y-coordinates!</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Find the distance and midpoint between \\(A(1, 2)\\) and \\(B(4, 6)\\).</p>
                    <p><strong>Distance:</strong> \\(d = \\sqrt{(4-1)^2 + (6-2)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\).</p>
                    <p><strong>Midpoint:</strong> \\(M = \\left(\\frac{1+4}{2},\\; \\frac{2+6}{2}\\right) = (2.5,\\; 4)\\).</p></div>
                </div>

                <p>Drag the two points below and watch the distance and midpoint update in real time!</p>

                <div class="viz-placeholder" data-viz="viz-distance-midpoint"></div>`,

            visualizations: [
                {
                    id: 'viz-distance-midpoint',
                    title: 'Distance &amp; Midpoint Explorer',
                    description: 'Drag the two points and watch the distance, midpoint, and right triangle update live!',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var pA = viz.addDraggable('pA', -2, -1, viz.colors.orange, 7);
                        var pB = viz.addDraggable('pB', 3, 3, viz.colors.blue, 7);

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var dx = pB.x - pA.x, dy = pB.y - pA.y;
                            var dist = Math.sqrt(dx * dx + dy * dy);
                            var mx = (pA.x + pB.x) / 2, my = (pA.y + pB.y) / 2;
                            viz.drawSegment(pA.x, pA.y, pB.x, pA.y, viz.colors.red + '88', 1.5, true);
                            viz.drawSegment(pB.x, pA.y, pB.x, pB.y, viz.colors.green + '88', 1.5, true);
                            var midH = [(pA.x + pB.x) / 2, pA.y];
                            var midV = [pB.x, (pA.y + pB.y) / 2];
                            viz.screenText('|dx|=' + Math.abs(dx).toFixed(1),
                                viz.toScreen(midH[0], midH[1])[0],
                                viz.toScreen(midH[0], midH[1])[1] + 14, viz.colors.red, 10, 'center');
                            viz.screenText('|dy|=' + Math.abs(dy).toFixed(1),
                                viz.toScreen(midV[0], midV[1])[0] + 20,
                                viz.toScreen(midV[0], midV[1])[1], viz.colors.green, 10, 'left');
                            viz.drawSegment(pA.x, pA.y, pB.x, pB.y, viz.colors.purple, 2);
                            viz.drawPoint(mx, my, viz.colors.yellow, 'M(' + mx.toFixed(1) + ',' + my.toFixed(1) + ')', 5);
                            var ax = Math.round(pA.x * 10) / 10;
                            var ay = Math.round(pA.y * 10) / 10;
                            var bx = Math.round(pB.x * 10) / 10;
                            var by = Math.round(pB.y * 10) / 10;
                            viz.drawPoint(pA.x, pA.y, viz.colors.orange,
                                'A(' + ax.toFixed(1) + ',' + ay.toFixed(1) + ')', 6);
                            viz.drawPoint(pB.x, pB.y, viz.colors.blue,
                                'B(' + bx.toFixed(1) + ',' + by.toFixed(1) + ')', 6);
                            viz.screenText('Distance = ' + dist.toFixed(2), viz.width / 2, 18, viz.colors.purple, 13);
                            viz.screenText('Midpoint = (' + mx.toFixed(1) + ', ' + my.toFixed(1) + ')',
                                viz.width / 2, 36, viz.colors.yellow, 12);
                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch11-sec03-ex01',
                    type: 'short-answer',
                    question: 'Find the distance between \\((-1, 3)\\) and \\((5, -5)\\).',
                    hint: 'Use \\(d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\\).',
                    solution: '\\(d = \\sqrt{(5-(-1))^2 + (-5-3)^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\).'
                },
                {
                    id: 'ch11-sec03-ex02',
                    type: 'short-answer',
                    question: 'Find the midpoint of the segment from \\((2, 8)\\) to \\((6, -2)\\).',
                    hint: 'Average the x-coordinates and average the y-coordinates.',
                    solution: '\\(M = \\left(\\frac{2+6}{2},\\; \\frac{8+(-2)}{2}\\right) = (4, 3)\\).'
                },
                {
                    id: 'ch11-sec03-ex03',
                    type: 'short-answer',
                    question: 'The midpoint of a segment is \\((3, 5)\\) and one endpoint is \\((1, 2)\\). What is the other endpoint?',
                    hint: 'If \\(M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)\\) and you know \\(M\\) and one endpoint, solve for the other.',
                    solution: 'We need \\(\\frac{1 + x_2}{2} = 3\\), so \\(x_2 = 5\\). And \\(\\frac{2 + y_2}{2} = 5\\), so \\(y_2 = 8\\). The other endpoint is \\((5, 8)\\).'
                }
            ]
        },

        // ===================== Section 4: Shapes on the Coordinate Plane =====================
        {
            id: 'ch11-sec04',
            title: 'Shapes on the Coordinate Plane',
            content: `<h2>Shapes on the Coordinate Plane</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Big Idea</div>
                    <div class="env-body"><p>When you plot vertices on the coordinate plane, you can use <strong>coordinates and distances</strong> to figure out exactly what kind of shape you have. Is that quadrilateral a rectangle, a square, a parallelogram, or something else? The numbers tell the truth!</p></div>
                </div>

                <h3>Identifying Shapes with Coordinates</h3>

                <div class="env-block definition">
                    <div class="env-title">Coordinate Tests for Quadrilaterals</div>
                    <div class="env-body">
                    <ul>
                        <li><strong>Parallelogram:</strong> Opposite sides are parallel (same slope) and equal in length.</li>
                        <li><strong>Rectangle:</strong> A parallelogram where adjacent sides are perpendicular (slopes multiply to \\(-1\\)).</li>
                        <li><strong>Rhombus:</strong> A parallelogram where all four sides are equal length.</li>
                        <li><strong>Square:</strong> All four sides are equal AND all angles are \\(90^\\circ\\). (It is both a rectangle and a rhombus!)</li>
                    </ul></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example: Is It a Rectangle?</div>
                    <div class="env-body"><p>Vertices: \\(A(0,0)\\), \\(B(4,0)\\), \\(C(4,3)\\), \\(D(0,3)\\).</p>
                    <ul>
                        <li>\\(AB = 4\\), \\(BC = 3\\), \\(CD = 4\\), \\(DA = 3\\). Opposite sides are equal.</li>
                        <li>Slope of \\(AB = 0\\), slope of \\(BC\\) is undefined (vertical). They are perpendicular.</li>
                    </ul>
                    <p>Opposite sides equal and right angles: it is a <strong>rectangle</strong>!</p></div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">The Slope Trick</div>
                    <div class="env-body"><p>The <strong>slope</strong> between \\((x_1,y_1)\\) and \\((x_2,y_2)\\) is \\(\\frac{y_2 - y_1}{x_2 - x_1}\\). Two lines are <strong>parallel</strong> if their slopes are equal, and <strong>perpendicular</strong> if their slopes multiply to \\(-1\\) (or one is horizontal and the other vertical).</p></div>
                </div>

                <p>Plot 4 points in the visualization below and it will automatically detect what kind of quadrilateral you made!</p>

                <div class="viz-placeholder" data-viz="viz-shape-detect"></div>`,

            visualizations: [
                {
                    id: 'viz-shape-detect',
                    title: 'Shape Detector',
                    description: 'Drag the four vertices. The app computes side lengths and identifies the quadrilateral type!',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var pA = viz.addDraggable('vA', 0, 0, viz.colors.orange, 7);
                        var pB = viz.addDraggable('vB', 3, 0, viz.colors.blue, 7);
                        var pC = viz.addDraggable('vC', 3, 2, viz.colors.green, 7);
                        var pD = viz.addDraggable('vD', 0, 2, viz.colors.purple, 7);

                        function dist(a, b) {
                            return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
                        }
                        function slope(a, b) {
                            if (Math.abs(b.x - a.x) < 0.01) return Infinity;
                            return (b.y - a.y) / (b.x - a.x);
                        }
                        function slopesParallel(s1, s2) {
                            if (s1 === Infinity && s2 === Infinity) return true;
                            if (s1 === Infinity || s2 === Infinity) return false;
                            return Math.abs(s1 - s2) < 0.15;
                        }
                        function slopesPerp(s1, s2) {
                            if (s1 === Infinity && Math.abs(s2) < 0.15) return true;
                            if (s2 === Infinity && Math.abs(s1) < 0.15) return true;
                            if (s1 === Infinity || s2 === Infinity) return false;
                            return Math.abs(s1 * s2 + 1) < 0.2;
                        }
                        function eq(a, b) { return Math.abs(a - b) < 0.2; }

                        function classify() {
                            var ab = dist(pA, pB), bc = dist(pB, pC);
                            var cd = dist(pC, pD), da = dist(pD, pA);
                            var sAB = slope(pA, pB), sBC = slope(pB, pC);
                            var sCD = slope(pC, pD), sDA = slope(pD, pA);
                            var parAC = slopesParallel(sAB, sCD);
                            var parBD = slopesParallel(sBC, sDA);
                            var isPara = parAC && parBD;
                            var allEqual = eq(ab, bc) && eq(bc, cd) && eq(cd, da);
                            var perpAB_BC = slopesPerp(sAB, sBC);
                            if (!isPara) return 'Quadrilateral (not a parallelogram)';
                            if (allEqual && perpAB_BC) return 'Square!';
                            if (perpAB_BC) return 'Rectangle!';
                            if (allEqual) return 'Rhombus!';
                            return 'Parallelogram!';
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var pts = [[pA.x, pA.y], [pB.x, pB.y], [pC.x, pC.y], [pD.x, pD.y]];
                            viz.drawPolygon(pts, viz.colors.teal + '22', viz.colors.teal, 2);
                            var labels = ['A', 'B', 'C', 'D'];
                            var drags = [pA, pB, pC, pD];
                            var dColors = [viz.colors.orange, viz.colors.blue, viz.colors.green, viz.colors.purple];
                            for (var i = 0; i < 4; i++) {
                                var rx = Math.round(drags[i].x * 10) / 10;
                                var ry = Math.round(drags[i].y * 10) / 10;
                                viz.drawPoint(drags[i].x, drags[i].y, dColors[i],
                                    labels[i] + '(' + rx.toFixed(1) + ',' + ry.toFixed(1) + ')', 5);
                            }
                            var ab = dist(pA, pB).toFixed(2);
                            var bc = dist(pB, pC).toFixed(2);
                            var cd = dist(pC, pD).toFixed(2);
                            var da = dist(pD, pA).toFixed(2);
                            viz.screenText('AB=' + ab + '  BC=' + bc + '  CD=' + cd + '  DA=' + da,
                                viz.width / 2, viz.height - 16, viz.colors.text, 10);
                            var type = classify();
                            var typeColor = type.indexOf('Square') >= 0 ? viz.colors.green :
                                           (type.indexOf('Rectangle') >= 0 ? viz.colors.blue :
                                           (type.indexOf('Rhombus') >= 0 ? viz.colors.purple :
                                           (type.indexOf('Parallelogram') >= 0 ? viz.colors.teal : viz.colors.text)));
                            viz.screenText(type, viz.width / 2, 18, typeColor, 14);
                            viz.drawDraggables();
                        }

                        VizEngine.createButton(controls, 'Reset: Rectangle', function() {
                            pA.x = 0; pA.y = 0; pB.x = 3; pB.y = 0; pC.x = 3; pC.y = 2; pD.x = 0; pD.y = 2; draw();
                        });
                        VizEngine.createButton(controls, 'Reset: Square', function() {
                            pA.x = -1.5; pA.y = -1.5; pB.x = 1.5; pB.y = -1.5; pC.x = 1.5; pC.y = 1.5; pD.x = -1.5; pD.y = 1.5; draw();
                        });
                        VizEngine.createButton(controls, 'Reset: Rhombus', function() {
                            pA.x = 0; pA.y = -2; pB.x = 2; pB.y = 0; pC.x = 0; pC.y = 2; pD.x = -2; pD.y = 0; draw();
                        });
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch11-sec04-ex01',
                    type: 'short-answer',
                    question: 'A quadrilateral has vertices \\(A(1,1)\\), \\(B(5,1)\\), \\(C(5,4)\\), \\(D(1,4)\\). What type of quadrilateral is it? Calculate all four side lengths.',
                    hint: 'Find AB, BC, CD, and DA using the distance formula. Check if sides are equal and if angles are right angles.',
                    solution: '\\(AB = 4\\), \\(BC = 3\\), \\(CD = 4\\), \\(DA = 3\\). Opposite sides are equal, and all sides are horizontal or vertical (so all angles are \\(90^\\circ\\)). It is a <strong>rectangle</strong>. Since \\(AB \\neq BC\\), it is not a square.'
                },
                {
                    id: 'ch11-sec04-ex02',
                    type: 'short-answer',
                    question: 'Show that the triangle with vertices \\(A(0,0)\\), \\(B(6,0)\\), \\(C(3,4)\\) is isosceles.',
                    hint: 'Compute all three side lengths. If two are equal, the triangle is isosceles.',
                    solution: '\\(AB = 6\\), \\(AC = \\sqrt{9 + 16} = 5\\), \\(BC = \\sqrt{9 + 16} = 5\\). Since \\(AC = BC = 5\\), the triangle is <strong>isosceles</strong>.'
                },
                {
                    id: 'ch11-sec04-ex03',
                    type: 'short-answer',
                    question: 'A quadrilateral has vertices \\(P(0,0)\\), \\(Q(3,1)\\), \\(R(4,4)\\), \\(S(1,3)\\). Is it a parallelogram? Is it a rhombus?',
                    hint: 'Check if opposite sides are parallel (same slope) and equal in length. For a rhombus, check if all four sides are equal.',
                    solution: 'Slope of \\(PQ = 1/3\\), slope of \\(SR = 1/3\\) (parallel). Slope of \\(QR = 3\\), slope of \\(PS = 3\\) (parallel). So it is a <strong>parallelogram</strong>. Side lengths: \\(PQ = \\sqrt{10}\\), \\(QR = \\sqrt{10}\\), \\(RS = \\sqrt{10}\\), \\(SP = \\sqrt{10}\\). All sides are equal, so it is also a <strong>rhombus</strong>!'
                }
            ]
        }
    ]
});
