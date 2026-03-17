window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch09',
    number: 9,
    title: 'Rotations & Translations',
    subtitle: 'Slide shapes without turning, spin them around a point, and discover why order matters',
    sections: [
        // ===================== Section 1: Translations =====================
        {
            id: 'ch09-sec01',
            title: 'Translations',
            content: `<h2>Translations</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Big Idea</div>
                    <div class="env-body"><p>Imagine picking up a chess piece and sliding it to a new square without turning it. That is a <strong>translation</strong>: every point moves the <em>same direction</em> and the <em>same distance</em>. The shape does not spin, flip, or change size. It just glides.</p></div>
                </div>

                <h3>What Is a Translation?</h3>
                <p>A <strong>translation</strong> slides every point of a figure by the same amount in the same direction. We describe it with a <strong>translation vector</strong>, written \\(\\langle a, b \\rangle\\), which means "move \\(a\\) units right and \\(b\\) units up."</p>

                <div class="env-block definition">
                    <div class="env-title">Definition (Translation)</div>
                    <div class="env-body"><p>A translation by vector \\(\\langle a, b \\rangle\\) maps every point \\((x, y)\\) to:</p>
                    \\[(x, y) \\to (x + a,\\; y + b)\\]
                    <p>If \\(a\\) is negative, the shape moves left. If \\(b\\) is negative, the shape moves down.</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Translate triangle \\(A(1,2)\\), \\(B(4,2)\\), \\(C(2,5)\\) by \\(\\langle -3, 1 \\rangle\\) (left 3, up 1).</p>
                    <ul>
                        <li>\\(A' = (1-3,\\; 2+1) = (-2, 3)\\)</li>
                        <li>\\(B' = (4-3,\\; 2+1) = (1, 3)\\)</li>
                        <li>\\(C' = (2-3,\\; 5+1) = (-1, 6)\\)</li>
                    </ul></div>
                </div>

                <p>Drag the arrow below to translate the shape. The original stays behind as a ghost so you can see the slide.</p>

                <div class="viz-placeholder" data-viz="viz-translation"></div>`,

            visualizations: [
                {
                    id: 'viz-translation',
                    title: 'Drag to Translate',
                    description: 'Drag the green arrow tip to translate the shape. The ghost (dashed) shows where it started.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var shape = [[-1, -1], [1, -1], [1.5, 0.5], [0, 1.5], [-1.5, 0.5]];
                        var arrow = viz.addDraggable('arrow', 2, 1, viz.colors.green, 8);

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            var ghostFill = viz.colors.text + '11';
                            var ghostStroke = viz.colors.text + '44';
                            viz.drawPolygon(shape, ghostFill, ghostStroke, 1);
                            var dx = arrow.x, dy = arrow.y;
                            var translated = shape.map(function(p) { return [p[0] + dx, p[1] + dy]; });
                            viz.drawPolygon(translated, viz.colors.green + '44', viz.colors.green, 2);
                            viz.drawVector(0, 0, arrow.x, arrow.y, viz.colors.green,
                                '<' + arrow.x.toFixed(1) + ', ' + arrow.y.toFixed(1) + '>', 2);
                            viz.screenText('Translation vector: <' + arrow.x.toFixed(1) + ', ' + arrow.y.toFixed(1) + '>',
                                viz.width / 2, 18, viz.colors.green, 12);
                            viz.drawDraggables();
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch09-sec01-ex01',
                    type: 'short-answer',
                    question: 'Translate the point \\((5, -2)\\) by the vector \\(\\langle -4, 3 \\rangle\\). Where does it land?',
                    hint: 'Add the vector components: \\(x + a\\) and \\(y + b\\).',
                    solution: '\\((5 + (-4),\\; -2 + 3) = (1, 1)\\).'
                },
                {
                    id: 'ch09-sec01-ex02',
                    type: 'short-answer',
                    question: 'A square has corners at \\((0,0)\\), \\((2,0)\\), \\((2,2)\\), \\((0,2)\\). After a translation, one corner is at \\((3,5)\\). What is the translation vector?',
                    hint: 'Figure out which corner moved to \\((3,5)\\) and compute the difference.',
                    solution: 'The corner \\((0,0)\\) must have moved to \\((3,5)\\), giving vector \\(\\langle 3, 5 \\rangle\\). (Any other corner gives the same vector, which is the whole point of translations.)'
                },
                {
                    id: 'ch09-sec01-ex03',
                    type: 'short-answer',
                    question: 'You translate a shape by \\(\\langle 3, 2 \\rangle\\), and then translate the result by \\(\\langle -1, 4 \\rangle\\). What single translation vector would have the same effect?',
                    hint: 'Add the two vectors component-wise.',
                    solution: '\\(\\langle 3 + (-1),\\; 2 + 4 \\rangle = \\langle 2, 6 \\rangle\\). Two translations in a row combine into one by adding their vectors.'
                }
            ]
        },

        // ===================== Section 2: Rotations =====================
        {
            id: 'ch09-sec02',
            title: 'Rotations',
            content: `<h2>Rotations</h2>

                <div class="env-block intuition">
                    <div class="env-title">The Big Idea</div>
                    <div class="env-body"><p>Put your finger on the center of a clock face and spin the minute hand. The hand turns around your finger, which is the <strong>center of rotation</strong>. The amount it turns is the <strong>angle of rotation</strong>. A rotation spins every point of a shape by the same angle around the same center.</p></div>
                </div>

                <h3>What Is a Rotation?</h3>

                <div class="env-block definition">
                    <div class="env-title">Definition (Rotation)</div>
                    <div class="env-body"><p>A <strong>rotation</strong> turns every point of a figure around a fixed point called the <strong>center of rotation</strong> by a given <strong>angle</strong>.</p>
                    <ul>
                        <li><strong>Positive angle:</strong> counterclockwise (the math convention)</li>
                        <li><strong>Negative angle:</strong> clockwise</li>
                    </ul>
                    <p>For a rotation of angle \\(\\theta\\) around the origin:</p>
                    \\[(x, y) \\to (x\\cos\\theta - y\\sin\\theta,\\; x\\sin\\theta + y\\cos\\theta)\\]</div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Common Rotations (Around the Origin)</div>
                    <div class="env-body">
                    <ul>
                        <li><strong>90° counterclockwise:</strong> \\((x, y) \\to (-y, x)\\)</li>
                        <li><strong>180°:</strong> \\((x, y) \\to (-x, -y)\\)</li>
                        <li><strong>270° counterclockwise</strong> (= 90° clockwise): \\((x, y) \\to (y, -x)\\)</li>
                    </ul></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body"><p>Rotate point \\((3, 1)\\) by \\(90^\\circ\\) counterclockwise around the origin.</p>
                    <p>Using the rule \\((x,y) \\to (-y, x)\\): the answer is \\((-1, 3)\\). The point swung from the right side of the grid up to the top!</p></div>
                </div>

                <p>Use the angle slider below to spin the shape. Try dragging the center of rotation to see how different centers change things.</p>

                <div class="viz-placeholder" data-viz="viz-rotation"></div>`,

            visualizations: [
                {
                    id: 'viz-rotation',
                    title: 'Rotation Explorer',
                    description: 'Use the slider to set the rotation angle. Drag the red center point to change the center of rotation.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var shape = [[1, 0], [3, 0], [3, 1], [2, 2], [1, 1]];
                        var center = viz.addDraggable('center', 0, 0, viz.colors.red, 7);
                        var angle = 0;

                        function rotatePoint(px, py, cx, cy, a) {
                            var rad = a * Math.PI / 180;
                            var dx = px - cx, dy = py - cy;
                            var rx = dx * Math.cos(rad) - dy * Math.sin(rad);
                            var ry = dx * Math.sin(rad) + dy * Math.cos(rad);
                            return [cx + rx, cy + ry];
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            viz.drawPolygon(shape, viz.colors.orange + '33', viz.colors.orange, 1.5);
                            var rotated = shape.map(function(p) {
                                return rotatePoint(p[0], p[1], center.x, center.y, angle);
                            });
                            viz.drawPolygon(rotated, viz.colors.blue + '44', viz.colors.blue, 2);
                            for (var i = 0; i < shape.length; i++) {
                                var d = Math.sqrt(
                                    (shape[i][0] - center.x) * (shape[i][0] - center.x) +
                                    (shape[i][1] - center.y) * (shape[i][1] - center.y)
                                );
                                if (d > 0.2) {
                                    viz.drawCircle(center.x, center.y, d,
                                        null, viz.colors.text + '15', 0.5);
                                }
                            }
                            viz.drawPoint(center.x, center.y, viz.colors.red, 'center', 6);
                            var label = 'Rotation: ' + angle.toFixed(0) + '\u00B0';
                            if (angle > 0) label += ' (counterclockwise)';
                            else if (angle < 0) label += ' (clockwise)';
                            viz.screenText(label, viz.width / 2, 18, viz.colors.blue, 12);
                            viz.drawDraggables();
                        }

                        VizEngine.createSlider(controls, 'Angle (\u00B0)', -360, 360, 0, 5, function(v) {
                            angle = v; draw();
                        });
                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch09-sec02-ex01',
                    type: 'short-answer',
                    question: 'Rotate the point \\((4, 0)\\) by \\(90^\\circ\\) counterclockwise around the origin.',
                    hint: 'Use the rule \\((x, y) \\to (-y, x)\\).',
                    solution: '\\((4, 0) \\to (0, 4)\\). The point moves from the positive x-axis up to the positive y-axis.'
                },
                {
                    id: 'ch09-sec02-ex02',
                    type: 'short-answer',
                    question: 'What single rotation has the same effect as rotating \\(90^\\circ\\) counterclockwise three times in a row?',
                    hint: 'Add the angles: \\(90 + 90 + 90 = ?\\)',
                    solution: '\\(90^\\circ \\times 3 = 270^\\circ\\) counterclockwise, which is the same as \\(90^\\circ\\) clockwise. The rule becomes \\((x,y) \\to (y, -x)\\).'
                },
                {
                    id: 'ch09-sec02-ex03',
                    type: 'short-answer',
                    question: 'A shape is rotated \\(180^\\circ\\) around the origin. The point \\((2, -3)\\) is on the original shape. Where is it on the rotated shape?',
                    hint: 'A \\(180^\\circ\\) rotation maps \\((x,y) \\to (-x, -y)\\).',
                    solution: '\\((2, -3) \\to (-2, 3)\\). Both coordinates change sign.'
                }
            ]
        },

        // ===================== Section 3: Combining Transformations =====================
        {
            id: 'ch09-sec03',
            title: 'Combining Transformations',
            content: `<h2>Combining Transformations</h2>

                <div class="env-block intuition">
                    <div class="env-title">Order Matters!</div>
                    <div class="env-body"><p>Putting on socks then shoes is not the same as putting on shoes then socks. The same is true for transformations! If you translate first and then rotate, you usually get a different result than if you rotate first and then translate.</p></div>
                </div>

                <h3>Sequences of Transformations</h3>
                <p>We can apply transformations one after another. The result of the first transformation becomes the input for the second. This is called a <strong>composition</strong> of transformations.</p>

                <div class="env-block definition">
                    <div class="env-title">Composition of Transformations</div>
                    <div class="env-body"><p>When we write "translate then rotate," we mean:</p>
                    <ol>
                        <li>Apply the translation to every point.</li>
                        <li>Take the translated points and apply the rotation.</li>
                    </ol>
                    <p>The order in which you apply transformations usually changes the final result.</p></div>
                </div>

                <div class="env-block example">
                    <div class="env-title">Example: Order Matters</div>
                    <div class="env-body"><p>Start with point \\(P(2, 0)\\).</p>
                    <p><strong>Order A:</strong> Translate by \\(\\langle 0, 3 \\rangle\\), then rotate \\(90^\\circ\\) counterclockwise around origin.</p>
                    <ul>
                        <li>Translate: \\((2, 0) \\to (2, 3)\\)</li>
                        <li>Rotate: \\((2, 3) \\to (-3, 2)\\)</li>
                    </ul>
                    <p><strong>Order B:</strong> Rotate \\(90^\\circ\\) counterclockwise, then translate by \\(\\langle 0, 3 \\rangle\\).</p>
                    <ul>
                        <li>Rotate: \\((2, 0) \\to (0, 2)\\)</li>
                        <li>Translate: \\((0, 2) \\to (0, 5)\\)</li>
                    </ul>
                    <p>\\((-3, 2) \\neq (0, 5)\\), so the order really does matter!</p></div>
                </div>

                <div class="env-block remark">
                    <div class="env-title">Fun Fact</div>
                    <div class="env-body"><p>Two reflections across <em>parallel</em> lines give a translation. Two reflections across <em>intersecting</em> lines give a rotation! Try it in the visualization.</p></div>
                </div>

                <p>Use the buttons below to apply transformations in different orders and compare the results.</p>

                <div class="viz-placeholder" data-viz="viz-compose"></div>`,

            visualizations: [
                {
                    id: 'viz-compose',
                    title: 'Transformation Sequencer',
                    description: 'Apply "Translate then Rotate" or "Rotate then Translate" and compare the results. Hit Reset to start over.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { scale: 35 });
                        var base = [[1, 0], [2.5, 0], [2.5, 1], [1, 1]];
                        var mode = 'none'; // 'none', 'TR', 'RT'

                        function rotPt(px, py, a) {
                            var r = a * Math.PI / 180;
                            return [px * Math.cos(r) - py * Math.sin(r),
                                    px * Math.sin(r) + py * Math.cos(r)];
                        }

                        function draw() {
                            viz.clear(); viz.drawGrid(); viz.drawAxes();
                            viz.drawPolygon(base, viz.colors.text + '15', viz.colors.text + '44', 1);
                            viz.screenText('Original', 1.75 * viz.scale + viz.originX, viz.originY + 20, viz.colors.text, 10);
                            var tx = 0, ty = 3;
                            if (mode === 'TR') {
                                var step1 = base.map(function(p) { return [p[0] + tx, p[1] + ty]; });
                                viz.drawPolygon(step1, viz.colors.green + '22', viz.colors.green + '66', 1);
                                viz.drawVector(base[0][0], base[0][1], step1[0][0], step1[0][1], viz.colors.green + '88', '', 1);
                                var step2 = step1.map(function(p) { return rotPt(p[0], p[1], 90); });
                                viz.drawPolygon(step2, viz.colors.blue + '55', viz.colors.blue, 2);
                                viz.screenText('1. Translate <0,3>  then  2. Rotate 90\u00B0', viz.width / 2, 18, viz.colors.blue, 12);
                                viz.drawPoint(step2[0][0], step2[0][1], viz.colors.blue, 'Final', 5);
                            } else if (mode === 'RT') {
                                var step1 = base.map(function(p) { return rotPt(p[0], p[1], 90); });
                                viz.drawPolygon(step1, viz.colors.purple + '22', viz.colors.purple + '66', 1);
                                var step2 = step1.map(function(p) { return [p[0] + tx, p[1] + ty]; });
                                viz.drawPolygon(step2, viz.colors.orange + '55', viz.colors.orange, 2);
                                viz.screenText('1. Rotate 90\u00B0  then  2. Translate <0,3>', viz.width / 2, 18, viz.colors.orange, 12);
                                viz.drawPoint(step2[0][0], step2[0][1], viz.colors.orange, 'Final', 5);
                            } else {
                                viz.screenText('Click a button to apply transformations', viz.width / 2, 18, viz.colors.text, 12);
                            }
                            if (mode === 'both') {
                                var trStep1 = base.map(function(p) { return [p[0] + tx, p[1] + ty]; });
                                var trStep2 = trStep1.map(function(p) { return rotPt(p[0], p[1], 90); });
                                viz.drawPolygon(trStep2, viz.colors.blue + '55', viz.colors.blue, 2);
                                viz.drawPoint(trStep2[0][0], trStep2[0][1], viz.colors.blue, 'T then R', 5);
                                var rtStep1 = base.map(function(p) { return rotPt(p[0], p[1], 90); });
                                var rtStep2 = rtStep1.map(function(p) { return [p[0] + tx, p[1] + ty]; });
                                viz.drawPolygon(rtStep2, viz.colors.orange + '55', viz.colors.orange, 2);
                                viz.drawPoint(rtStep2[0][0], rtStep2[0][1], viz.colors.orange, 'R then T', 5);
                                viz.screenText('Blue = Translate then Rotate  |  Orange = Rotate then Translate',
                                    viz.width / 2, 18, viz.colors.white, 11);
                            }
                        }

                        VizEngine.createButton(controls, 'Translate then Rotate', function() { mode = 'TR'; draw(); });
                        VizEngine.createButton(controls, 'Rotate then Translate', function() { mode = 'RT'; draw(); });
                        VizEngine.createButton(controls, 'Compare Both', function() { mode = 'both'; draw(); });
                        VizEngine.createButton(controls, 'Reset', function() { mode = 'none'; draw(); });
                        draw();
                        return viz;
                    }
                }
            ],

            exercises: [
                {
                    id: 'ch09-sec03-ex01',
                    type: 'short-answer',
                    question: 'Start with point \\((1, 0)\\). First translate by \\(\\langle 2, 0 \\rangle\\), then rotate \\(180^\\circ\\) around the origin. Where do you end up?',
                    hint: 'First add the vector, then apply \\((x,y) \\to (-x,-y)\\).',
                    solution: 'Translate: \\((1,0) \\to (3,0)\\). Rotate \\(180^\\circ\\): \\((3,0) \\to (-3, 0)\\).'
                },
                {
                    id: 'ch09-sec03-ex02',
                    type: 'short-answer',
                    question: 'Now reverse the order from Exercise 1: rotate \\((1,0)\\) by \\(180^\\circ\\) first, then translate by \\(\\langle 2, 0 \\rangle\\). Where do you end up?',
                    hint: 'Rotate first: \\((1,0) \\to (-1,0)\\). Then translate.',
                    solution: 'Rotate: \\((1,0) \\to (-1,0)\\). Translate: \\((-1,0) \\to (1,0)\\). The final point is \\((1,0)\\), which is different from \\((-3,0)\\). Order matters!'
                },
                {
                    id: 'ch09-sec03-ex03',
                    type: 'short-answer',
                    question: 'You reflect a shape over the x-axis, then reflect the result over the y-axis. What single transformation gives the same result?',
                    hint: 'Apply both reflections to \\((x,y)\\): first \\((x,-y)\\), then \\((-x,-y)\\).',
                    solution: 'Reflecting over x-axis: \\((x,y) \\to (x,-y)\\). Then over y-axis: \\((x,-y) \\to (-x,-y)\\). This is the same as a <strong>180-degree rotation</strong> around the origin!'
                }
            ]
        }
    ]
});
