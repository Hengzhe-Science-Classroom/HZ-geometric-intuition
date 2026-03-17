window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: 'Symmetry',
    subtitle: 'Line symmetry, rotational symmetry, and the beautiful patterns of nature and art',
    sections: [
        // ===================== Section 1: Line Symmetry =====================
        {
            id: 'ch10-sec01',
            title: 'Line Symmetry',
            content: `<h2>Line Symmetry</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Big Idea</div>
                    <div class="env-body"><p>Cut a heart shape out of paper by folding the paper in half first and cutting along one side. When you unfold it, both halves match perfectly. The fold is a <strong>line of symmetry</strong>. A shape has line symmetry when you can fold it along a line and the two halves overlap exactly.</p></div>
                </div>

                <h3>What Is a Line of Symmetry?</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition (Line of Symmetry)</div>
                    <div class="env-body"><p>A <strong>line of symmetry</strong> divides a shape into two halves that are mirror images of each other. If you fold the shape along this line, both halves match up perfectly. This is also called <strong>reflective symmetry</strong> or <strong>bilateral symmetry</strong>.</p></div>
                </div>

                <h3>How Many Lines of Symmetry?</h3>
                <p>Different shapes have different numbers of symmetry lines:</p>
                <ul>
                    <li>An <strong>isosceles triangle</strong> has <strong>1</strong> line of symmetry (down the middle).</li>
                    <li>A <strong>rectangle</strong> has <strong>2</strong> lines of symmetry (horizontal and vertical through the center).</li>
                    <li>A <strong>square</strong> has <strong>4</strong> lines of symmetry (horizontal, vertical, and both diagonals).</li>
                    <li>An <strong>equilateral triangle</strong> has <strong>3</strong> lines of symmetry.</li>
                    <li>A <strong>circle</strong> has <strong>infinitely many</strong> lines of symmetry (any diameter works!).</li>
                </ul>

                <div class="env-block example">
                    <div class="env-title">Example: The Folding Test</div>
                    <div class="env-body"><p>Does the letter "A" have a line of symmetry? Imagine folding it vertically down the middle: the left and right halves match. So yes, it has <strong>1 vertical line of symmetry</strong>. The letter "B" has a horizontal line of symmetry instead. The letter "X" has both!</p></div>
                </div>

                <p>Drag the symmetry line in the visualization below. When it is a true line of symmetry, the shape will "fold" to show the match!</p>

                <div class="viz-placeholder" data-viz="viz-line-symmetry"></div>`,

            visualizations: [
                {
                    id: 'viz-line-symmetry',
                    title: 'Symmetry Line Explorer',
                    description: 'Pick a shape with the buttons, then drag the line handles. When it is a real line of symmetry, the shape highlights green!',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var shapes = {
                            square: [[-2,-2],[2,-2],[2,2],[-2,2]],
                            eqTriangle: [[0,2.3],[-2,-1.15],[2,-1.15]],
                            rectangle: [[-3,-1.5],[3,-1.5],[3,1.5],[-3,1.5]],
                            isoTriangle: [[0,2.5],[-1.5,-1.5],[1.5,-1.5]]
                        };
                        var current = 'square';
                        var m1 = viz.addDraggable('m1', 0, -4, viz.colors.blue, 7);
                        var m2 = viz.addDraggable('m2', 0, 4, viz.colors.blue, 7);

                        function reflectPoint(px, py, ax, ay, bx, by) {
                            var dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy;
                            if (len2 < 1e-10) return [px, py];
                            var t = ((px - ax) * dx + (py - ay) * dy) / len2;
                            return [2 * (ax + t * dx) - px, 2 * (ay + t * dy) - py];
                        }

                        function isSymmetryLine() {
                            var pts = shapes[current];
                            var reflected = pts.map(function(p) {
                                return reflectPoint(p[0], p[1], m1.x, m1.y, m2.x, m2.y);
                            });
                            for (var i = 0; i < reflected.length; i++) {
                                var found = false;
                                for (var j = 0; j < pts.length; j++) {
                                    var dx = reflected[i][0] - pts[j][0];
                                    var dy = reflected[i][1] - pts[j][1];
                                    if (Math.sqrt(dx * dx + dy * dy) < 0.25) { found = true; break; }
                                }
                                if (!found) return false;
                            }
                            return true;
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var pts = shapes[current];
                            var isSym = isSymmetryLine();
                            var fillColor = isSym ? viz.colors.green + '44' : viz.colors.orange + '33';
                            var strokeColor = isSym ? viz.colors.green : viz.colors.orange;
                            viz.drawPolygon(pts, fillColor, strokeColor, 2);
                            viz.drawLine(m1.x, m1.y, m2.x, m2.y, viz.colors.blue, 2, true);
                            if (isSym) {
                                viz.screenText('Line of symmetry found!', viz.width / 2, 18, viz.colors.green, 13);
                            } else {
                                viz.screenText('Not a line of symmetry. Keep trying!', viz.width / 2, 18, viz.colors.red, 12);
                            }
                            viz.drawDraggables();
                        }

                        VizEngine.createButton(controls, 'Square', function() { current = 'square'; m1.x = 0; m1.y = -4; m2.x = 0; m2.y = 4; draw(); });
                        VizEngine.createButton(controls, 'Equil. Triangle', function() { current = 'eqTriangle'; m1.x = 0; m1.y = -4; m2.x = 0; m2.y = 4; draw(); });
                        VizEngine.createButton(controls, 'Rectangle', function() { current = 'rectangle'; m1.x = 0; m1.y = -4; m2.x = 0; m2.y = 4; draw(); });
                        VizEngine.createButton(controls, 'Iso. Triangle', function() { current = 'isoTriangle'; m1.x = 0; m1.y = -4; m2.x = 0; m2.y = 4; draw(); });
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch10-sec01-ex01',
                    type: 'short-answer',
                    question: 'How many lines of symmetry does a regular hexagon (6-sided polygon) have?',
                    hint: 'A regular polygon with \\(n\\) sides has \\(n\\) lines of symmetry.',
                    solution: 'A regular hexagon has <strong>6</strong> lines of symmetry: 3 connecting opposite vertices and 3 connecting midpoints of opposite sides.'
                },
                {
                    id: 'ch10-sec01-ex02',
                    type: 'short-answer',
                    question: 'Does a parallelogram (that is not a rectangle) have any lines of symmetry?',
                    hint: 'Try folding a parallelogram along its diagonals, or along horizontal/vertical lines through the center.',
                    solution: '<strong>No.</strong> A non-rectangular parallelogram has zero lines of symmetry. No fold line will make both halves match. (It does have rotational symmetry, though, as we will see next!)'
                },
                {
                    id: 'ch10-sec01-ex03',
                    type: 'short-answer',
                    question: 'Which uppercase letters of the English alphabet have exactly two lines of symmetry?',
                    hint: 'Look for letters that are symmetric both horizontally and vertically.',
                    solution: 'The letters with exactly two lines of symmetry include: <strong>H, I, O, X</strong>. (O technically has infinitely many if drawn as a circle, but in most fonts it has two.)'
                }
            ]
        },

        // ===================== Section 2: Rotational Symmetry =====================
        {
            id: 'ch10-sec02',
            title: 'Rotational Symmetry',
            content: `<h2>Rotational Symmetry</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Big Idea</div>
                    <div class="env-body"><p>Put a square piece of paper on the table and mark one corner with a dot. Spin the paper around its center. At \\(90^\\circ\\), \\(180^\\circ\\), and \\(270^\\circ\\), the square looks exactly the same (except for the dot). We say the square has <strong>rotational symmetry of order 4</strong> because it matches itself 4 times during a full \\(360^\\circ\\) turn.</p></div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Definition (Rotational Symmetry)</div>
                    <div class="env-body"><p>A shape has <strong>rotational symmetry</strong> if it looks the same after being rotated by some angle less than \\(360^\\circ\\). The <strong>order of rotational symmetry</strong> is the number of times the shape matches itself during a full \\(360^\\circ\\) rotation (including the starting position).</p>
                    <p>The smallest angle of rotation is:</p>
                    \\[\\text{angle} = \\frac{360^\\circ}{\\text{order}}\\]</div>
                </div>

                <h3>Examples of Rotational Symmetry</h3>
                <ul>
                    <li><strong>Equilateral triangle:</strong> order 3 (matches at \\(120^\\circ\\), \\(240^\\circ\\), \\(360^\\circ\\))</li>
                    <li><strong>Square:</strong> order 4 (matches at \\(90^\\circ\\), \\(180^\\circ\\), \\(270^\\circ\\), \\(360^\\circ\\))</li>
                    <li><strong>Regular pentagon:</strong> order 5 (matches every \\(72^\\circ\\))</li>
                    <li><strong>Circle:</strong> infinite order (matches at <em>every</em> angle!)</li>
                </ul>

                <div class="env-block warning">
                    <div class="env-title">Order 1 Means "No Rotational Symmetry"</div>
                    <div class="env-body"><p>Every shape matches itself at \\(360^\\circ\\) (a full turn), so every shape has order at least 1. We say a shape has rotational symmetry only if its order is <strong>2 or more</strong>.</p></div>
                </div>

                <p>Watch the shape below rotate. It flashes green every time it matches its original position!</p>

                <div class="viz-placeholder" data-viz="viz-rotational-sym"></div>`,

            visualizations: [
                {
                    id: 'viz-rotational-sym',
                    title: 'Rotational Symmetry Detector',
                    description: 'Pick a shape and watch it rotate. It highlights green each time it matches its starting position!',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 40 });
                        var shapeData = {
                            triangle: { order: 3, pts: [] },
                            square: { order: 4, pts: [] },
                            pentagon: { order: 5, pts: [] },
                            hexagon: { order: 6, pts: [] }
                        };
                        function makePoly(n, r) {
                            var pts = [];
                            for (var i = 0; i < n; i++) {
                                var a = (Math.PI / 2) + (2 * Math.PI * i / n);
                                pts.push([r * Math.cos(a), r * Math.sin(a)]);
                            }
                            return pts;
                        }
                        shapeData.triangle.pts = makePoly(3, 2.5);
                        shapeData.square.pts = makePoly(4, 2.2);
                        shapeData.pentagon.pts = makePoly(5, 2.3);
                        shapeData.hexagon.pts = makePoly(6, 2.3);

                        var current = 'square';
                        var animAngle = 0;
                        var spinning = false;

                        function rotPoly(pts, angle) {
                            var r = angle * Math.PI / 180;
                            var c = Math.cos(r), s = Math.sin(r);
                            return pts.map(function(p) {
                                return [p[0] * c - p[1] * s, p[0] * s + p[1] * c];
                            });
                        }

                        function draw(t) {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var data = shapeData[current];
                            var ord = data.order;
                            var stepAngle = 360 / ord;
                            if (spinning) animAngle = (t * 0.03) % 360;
                            var nearMatch = false;
                            for (var k = 0; k < ord; k++) {
                                var target = k * stepAngle;
                                if (Math.abs(animAngle % 360 - target) < 4 ||
                                    Math.abs(animAngle % 360 - target - 360) < 4) {
                                    nearMatch = true; break;
                                }
                            }
                            viz.drawPolygon(data.pts, viz.colors.text + '11', viz.colors.text + '33', 1);
                            var rotated = rotPoly(data.pts, animAngle);
                            var fillC = nearMatch ? viz.colors.green + '55' : viz.colors.orange + '33';
                            var strokeC = nearMatch ? viz.colors.green : viz.colors.orange;
                            viz.drawPolygon(rotated, fillC, strokeC, 2);
                            viz.drawPoint(rotated[0][0], rotated[0][1], viz.colors.red, '', 5);
                            var info = 'Order ' + ord + '  |  Angle: ' + (animAngle % 360).toFixed(0) + '\u00B0';
                            if (nearMatch) info += '  \u2714 MATCH!';
                            viz.screenText(info, viz.width / 2, 18, nearMatch ? viz.colors.green : viz.colors.white, 12);
                            viz.drawPoint(0, 0, viz.colors.text, '', 3);
                        }

                        VizEngine.createButton(controls, 'Triangle (3)', function() { current = 'triangle'; animAngle = 0; });
                        VizEngine.createButton(controls, 'Square (4)', function() { current = 'square'; animAngle = 0; });
                        VizEngine.createButton(controls, 'Pentagon (5)', function() { current = 'pentagon'; animAngle = 0; });
                        VizEngine.createButton(controls, 'Hexagon (6)', function() { current = 'hexagon'; animAngle = 0; });
                        VizEngine.createButton(controls, 'Spin / Stop', function() { spinning = !spinning; });
                        viz.animate(function(t) { draw(t); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch10-sec02-ex01',
                    type: 'short-answer',
                    question: 'What is the order of rotational symmetry of a regular octagon (8 sides)?',
                    hint: 'A regular \\(n\\)-gon has rotational symmetry of order \\(n\\).',
                    solution: 'Order <strong>8</strong>. The smallest rotation angle is \\(360^\\circ / 8 = 45^\\circ\\).'
                },
                {
                    id: 'ch10-sec02-ex02',
                    type: 'short-answer',
                    question: 'A pinwheel with 3 blades has rotational symmetry. What is the smallest angle you can rotate it so it looks the same?',
                    hint: 'The order is 3 (for 3 blades). Use \\(360^\\circ / \\text{order}\\).',
                    solution: '\\(360^\\circ / 3 = 120^\\circ\\). Rotating \\(120^\\circ\\) brings each blade to where the next blade was.'
                },
                {
                    id: 'ch10-sec02-ex03',
                    type: 'short-answer',
                    question: 'Does the letter "S" have rotational symmetry? If so, what is the order and the angle?',
                    hint: 'Try rotating the letter \\(180^\\circ\\). Does it look the same?',
                    solution: 'Yes! The letter "S" has <strong>rotational symmetry of order 2</strong>. Rotating it \\(180^\\circ\\) makes it look the same. (However, it does not have any line of symmetry.)'
                }
            ]
        },

        // ===================== Section 3: Symmetry in Nature & Art =====================
        {
            id: 'ch10-sec03',
            title: 'Symmetry in Nature & Art',
            content: `<h2>Symmetry in Nature &amp; Art</h2>

                <div class="env-block intuition">
                    <div class="env-title">Symmetry Is Everywhere!</div>
                    <div class="env-body"><p>Snowflakes have 6-fold symmetry. Butterflies have bilateral (line) symmetry. Starfish have 5-fold rotational symmetry. Honeycombs are made of hexagons that tile the plane with no gaps. Nature loves symmetry because symmetric structures are often stronger and more efficient.</p></div>
                </div>

                <h3>Symmetry in Nature</h3>
                <ul>
                    <li><strong>Snowflakes:</strong> 6-fold rotational symmetry plus 6 lines of symmetry. Every snowflake is hexagonal because of how water molecules bond.</li>
                    <li><strong>Butterflies:</strong> Bilateral (line) symmetry. One line of symmetry down the body.</li>
                    <li><strong>Starfish:</strong> 5-fold rotational symmetry. Five lines of symmetry through each arm.</li>
                    <li><strong>Sunflowers:</strong> The spiral pattern follows the Fibonacci sequence, creating approximate rotational symmetry.</li>
                </ul>

                <h3>Tessellations</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition (Tessellation)</div>
                    <div class="env-body"><p>A <strong>tessellation</strong> (or <strong>tiling</strong>) is a pattern of shapes that covers a flat surface with <em>no gaps</em> and <em>no overlaps</em>. The shapes fit together like puzzle pieces that go on forever.</p></div>
                </div>

                <div class="env-block theorem">
                    <div class="env-title">Which Regular Polygons Tessellate?</div>
                    <div class="env-body"><p>Only three regular polygons can tile the plane by themselves:</p>
                    <ul>
                        <li><strong>Equilateral triangles</strong> (interior angle \\(60^\\circ\\), six fit around a point: \\(6 \\times 60^\\circ = 360^\\circ\\))</li>
                        <li><strong>Squares</strong> (interior angle \\(90^\\circ\\), four fit: \\(4 \\times 90^\\circ = 360^\\circ\\))</li>
                        <li><strong>Regular hexagons</strong> (interior angle \\(120^\\circ\\), three fit: \\(3 \\times 120^\\circ = 360^\\circ\\))</li>
                    </ul>
                    <p>The angles around any meeting point must add up to exactly \\(360^\\circ\\).</p></div>
                </div>

                <p>Build your own tessellation in the visualization below! Choose a tile shape and watch it fill the plane.</p>

                <div class="viz-placeholder" data-viz="viz-tessellation"></div>`,

            visualizations: [
                {
                    id: 'viz-tessellation',
                    title: 'Tessellation Builder',
                    description: 'Choose a regular polygon and watch it tile the plane. Only triangles, squares, and hexagons work perfectly!',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 30 });
                        var tileType = 'square';
                        var tileColors = [viz.colors.blue + '44', viz.colors.teal + '44',
                                          viz.colors.orange + '44', viz.colors.purple + '44',
                                          viz.colors.green + '44', viz.colors.pink + '44'];

                        function drawTri() {
                            var s = 1.8;
                            var h = s * Math.sqrt(3) / 2;
                            for (var row = -4; row <= 4; row++) {
                                for (var col = -6; col <= 6; col++) {
                                    var cx = col * s / 2;
                                    var cy = row * h;
                                    var upward = (row + col) % 2 === 0;
                                    var pts;
                                    if (upward) {
                                        pts = [[cx - s / 2, cy - h / 3], [cx + s / 2, cy - h / 3], [cx, cy + 2 * h / 3]];
                                    } else {
                                        pts = [[cx - s / 2, cy + h / 3], [cx + s / 2, cy + h / 3], [cx, cy - 2 * h / 3]];
                                    }
                                    var ci = ((row + 10) * 7 + col + 10) % tileColors.length;
                                    viz.drawPolygon(pts, tileColors[ci], viz.colors.text + '66', 1);
                                }
                            }
                        }

                        function drawSquare() {
                            var s = 1.5;
                            for (var row = -4; row <= 4; row++) {
                                for (var col = -6; col <= 6; col++) {
                                    var cx = col * s, cy = row * s;
                                    var pts = [[cx - s / 2, cy - s / 2], [cx + s / 2, cy - s / 2],
                                               [cx + s / 2, cy + s / 2], [cx - s / 2, cy + s / 2]];
                                    var ci = ((row + 10) * 3 + col + 10) % tileColors.length;
                                    viz.drawPolygon(pts, tileColors[ci], viz.colors.text + '66', 1);
                                }
                            }
                        }

                        function drawHex() {
                            var r = 1.2;
                            var w = r * Math.sqrt(3);
                            var h = r * 1.5;
                            for (var row = -3; row <= 3; row++) {
                                for (var col = -4; col <= 4; col++) {
                                    var cx = col * w + (row % 2 !== 0 ? w / 2 : 0);
                                    var cy = row * h;
                                    var pts = [];
                                    for (var k = 0; k < 6; k++) {
                                        var a = Math.PI / 6 + k * Math.PI / 3;
                                        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
                                    }
                                    var ci = ((row + 10) * 5 + col + 10) % tileColors.length;
                                    viz.drawPolygon(pts, tileColors[ci], viz.colors.text + '66', 1);
                                }
                            }
                        }

                        function drawPentagonFail() {
                            viz.clear();
                            viz.ctx.fillStyle = viz.colors.bg;
                            viz.ctx.fillRect(0, 0, viz.width, viz.height);
                            var r = 1.6;
                            var pts = [];
                            for (var k = 0; k < 5; k++) {
                                var a = Math.PI / 2 + k * 2 * Math.PI / 5;
                                pts.push([r * Math.cos(a), r * Math.sin(a)]);
                            }
                            viz.drawPolygon(pts, viz.colors.orange + '44', viz.colors.orange, 2);
                            viz.screenText('Pentagons cannot tile the plane!', viz.width / 2, 20, viz.colors.red, 14);
                            viz.screenText('Interior angle = 108\u00B0. No whole number of them adds to 360\u00B0.',
                                viz.width / 2, 40, viz.colors.text, 11);
                        }

                        function draw() {
                            viz.clear();
                            if (tileType === 'triangle') drawTri();
                            else if (tileType === 'square') drawSquare();
                            else if (tileType === 'hexagon') drawHex();
                            else if (tileType === 'pentagon') { drawPentagonFail(); return; }
                            viz.screenText(tileType.charAt(0).toUpperCase() + tileType.slice(1) + ' tessellation',
                                viz.width / 2, 18, viz.colors.white, 13);
                        }

                        VizEngine.createButton(controls, 'Triangles', function() { tileType = 'triangle'; draw(); });
                        VizEngine.createButton(controls, 'Squares', function() { tileType = 'square'; draw(); });
                        VizEngine.createButton(controls, 'Hexagons', function() { tileType = 'hexagon'; draw(); });
                        VizEngine.createButton(controls, 'Pentagons (fails!)', function() { tileType = 'pentagon'; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch10-sec03-ex01',
                    type: 'short-answer',
                    question: 'The interior angle of a regular polygon is \\(135^\\circ\\). Can it tessellate the plane by itself? Why or why not?',
                    hint: 'Check if some whole number of \\(135^\\circ\\) angles add up to \\(360^\\circ\\).',
                    solution: '\\(360 / 135 = 2.\\overline{6}\\), which is not a whole number. So no, a regular polygon with \\(135^\\circ\\) angles (a regular octagon) <strong>cannot tessellate</strong> the plane by itself.'
                },
                {
                    id: 'ch10-sec03-ex02',
                    type: 'short-answer',
                    question: 'A snowflake has 6 lines of symmetry and rotational symmetry of order 6. What is the smallest rotation angle that maps it onto itself?',
                    hint: 'Use \\(360^\\circ / \\text{order}\\).',
                    solution: '\\(360^\\circ / 6 = 60^\\circ\\). Every \\(60^\\circ\\) rotation brings the snowflake back to looking the same.'
                },
                {
                    id: 'ch10-sec03-ex03',
                    type: 'short-answer',
                    question: 'Name a shape that has rotational symmetry but does NOT have any lines of symmetry.',
                    hint: 'Think of shapes that look the same after a turn, but cannot be folded to match.',
                    solution: 'A <strong>parallelogram</strong> (that is not a rectangle or rhombus) has rotational symmetry of order 2 (it looks the same after \\(180^\\circ\\)), but has zero lines of symmetry. The letter "S" is another example.'
                }
            ]
        }
    ]
});
