window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch06',
    number: 6,
    title: 'Perimeter & Area',
    subtitle: 'How far around? How much inside? Measure shapes like a pro!',
    sections: [
        // ============================================================
        // SECTION 1: Perimeter
        // ============================================================
        {
            id: 'ch06-sec01',
            title: 'Perimeter',
            content: `
                <h2>Perimeter</h2>

                <div class="env-block intuition">
                    <div class="env-title">What Is Perimeter?</div>
                    <div class="env-body">
                        <p>Imagine an ant walking around the outside of a shape, following every edge. The total distance the ant walks is the <strong>perimeter</strong>. It is just the sum of all the side lengths!</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Perimeter</div>
                    <div class="env-body">
                        <p>The <strong>perimeter</strong> of a polygon is the total length of all its sides added together.</p>
                        <p>For a rectangle with length \\(l\\) and width \\(w\\): \\(P = 2l + 2w = 2(l + w)\\).</p>
                        <p>For a square with side \\(s\\): \\(P = 4s\\).</p>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="viz-ant-walk"></div>

                <div class="env-block example">
                    <div class="env-title">Real-World Example</div>
                    <div class="env-body">
                        <p>You want to build a fence around a rectangular garden that is 12 m long and 8 m wide. How much fencing do you need?</p>
                        <p>\\(P = 2(12 + 8) = 2 \\times 20 = 40\\) m of fencing.</p>
                    </div>
                </div>

                <h3>Perimeter of Any Polygon</h3>
                <p>For any polygon, just add up all the sides. If a triangle has sides 3, 4, and 5:</p>
                \\[ P = 3 + 4 + 5 = 12 \\]
                <p>For a circle, the "perimeter" has a special name: <strong>circumference</strong> (\\(C = 2\\pi r\\)).</p>
            `,
            visualizations: [
                {
                    id: 'viz-ant-walk',
                    title: 'Ant Walking Around Shapes',
                    description: 'Click Play to watch the ant walk around the shape. Choose different shapes to compare perimeters!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 380, scale: 40, originX: 280, originY: 200 });
                        var ctx = viz.ctx;

                        var shapeList = {
                            rectangle: { pts: [[-3,-1.5],[3,-1.5],[3,1.5],[-3,1.5]], name: 'Rectangle 6\u00d73' },
                            square: { pts: [[-2,-2],[2,-2],[2,2],[-2,2]], name: 'Square 4\u00d74' },
                            triangle: { pts: [[-3,-2],[3,-2],[0,2.5]], name: 'Triangle' },
                            pentagon: { pts: (function() { var p = []; for (var i = 0; i < 5; i++) { var a = -Math.PI/2 + 2*Math.PI*i/5; p.push([2.5*Math.cos(a), 2.5*Math.sin(a)]); } return p; })(), name: 'Pentagon' }
                        };

                        var currentKey = 'rectangle';
                        var progress = 0;
                        var playing = false;

                        VizEngine.createButton(controls, 'Rectangle', function() { currentKey = 'rectangle'; progress = 0; playing = false; });
                        VizEngine.createButton(controls, 'Square', function() { currentKey = 'square'; progress = 0; playing = false; });
                        VizEngine.createButton(controls, 'Triangle', function() { currentKey = 'triangle'; progress = 0; playing = false; });
                        VizEngine.createButton(controls, 'Pentagon', function() { currentKey = 'pentagon'; progress = 0; playing = false; });
                        VizEngine.createButton(controls, 'Play', function() { progress = 0; playing = true; });

                        function getPerimeter(pts) {
                            var total = 0;
                            for (var i = 0; i < pts.length; i++) {
                                var j = (i + 1) % pts.length;
                                var dx = pts[j][0] - pts[i][0], dy = pts[j][1] - pts[i][1];
                                total += Math.sqrt(dx * dx + dy * dy);
                            }
                            return total;
                        }

                        function getPointOnPath(pts, frac) {
                            var totalLen = getPerimeter(pts);
                            var target = frac * totalLen;
                            var walked = 0;
                            for (var i = 0; i < pts.length; i++) {
                                var j = (i + 1) % pts.length;
                                var dx = pts[j][0] - pts[i][0], dy = pts[j][1] - pts[i][1];
                                var segLen = Math.sqrt(dx * dx + dy * dy);
                                if (walked + segLen >= target) {
                                    var t = (target - walked) / segLen;
                                    return [pts[i][0] + dx * t, pts[i][1] + dy * t, i];
                                }
                                walked += segLen;
                            }
                            return [pts[0][0], pts[0][1], 0];
                        }

                        function draw() {
                            viz.clear();
                            var shape = shapeList[currentKey];
                            var pts = shape.pts;
                            var perim = getPerimeter(pts);

                            if (playing) {
                                progress = Math.min(1, progress + 0.004);
                                if (progress >= 1) playing = false;
                            }

                            // Draw shape
                            viz.drawPolygon(pts, viz.colors.blue + '15', viz.colors.blue, 2);

                            // Highlight walked portion
                            if (progress > 0) {
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 4;
                                ctx.beginPath();
                                var sp = viz.toScreen(pts[0][0], pts[0][1]);
                                ctx.moveTo(sp[0], sp[1]);
                                var totalLen = perim;
                                var walked = 0;
                                for (var i = 0; i < pts.length; i++) {
                                    var j = (i + 1) % pts.length;
                                    var dx = pts[j][0] - pts[i][0], dy = pts[j][1] - pts[i][1];
                                    var segLen = Math.sqrt(dx * dx + dy * dy);
                                    if (walked + segLen <= progress * totalLen) {
                                        var ep = viz.toScreen(pts[j][0], pts[j][1]);
                                        ctx.lineTo(ep[0], ep[1]);
                                        walked += segLen;
                                    } else {
                                        var remain = progress * totalLen - walked;
                                        var t = remain / segLen;
                                        var ex = pts[i][0] + dx * t, ey = pts[i][1] + dy * t;
                                        var ep = viz.toScreen(ex, ey);
                                        ctx.lineTo(ep[0], ep[1]);
                                        break;
                                    }
                                }
                                ctx.stroke();
                            }

                            // Side length labels
                            for (var i = 0; i < pts.length; i++) {
                                var j = (i + 1) % pts.length;
                                var dx = pts[j][0] - pts[i][0], dy = pts[j][1] - pts[i][1];
                                var len = Math.sqrt(dx * dx + dy * dy);
                                var mx = (pts[i][0] + pts[j][0]) / 2;
                                var my = (pts[i][1] + pts[j][1]) / 2;
                                var nx = -dy / len * 0.4, ny = dx / len * 0.4;
                                viz.drawText(len.toFixed(1), mx + nx, my + ny, viz.colors.text, 11);
                            }

                            // Ant
                            if (progress > 0 && progress < 1) {
                                var antPos = getPointOnPath(pts, progress);
                                viz.drawPoint(antPos[0], antPos[1], viz.colors.orange, '', 6);
                                viz.drawText('\ud83d\udc1c', antPos[0] + 0.3, antPos[1] + 0.3, viz.colors.orange, 16);
                            }

                            // Vertices
                            for (var i = 0; i < pts.length; i++) {
                                viz.drawPoint(pts[i][0], pts[i][1], viz.colors.white, '', 4);
                            }

                            // Info
                            var walkedDist = (progress * perim).toFixed(1);
                            viz.screenText(shape.name, viz.width / 2, 20, viz.colors.blue, 15);
                            viz.screenText('Perimeter = ' + perim.toFixed(1) + ' units', viz.width / 2, viz.height - 32, viz.colors.teal, 13);
                            if (playing || progress > 0) {
                                viz.screenText('Walked: ' + walkedDist + ' / ' + perim.toFixed(1), viz.width / 2, viz.height - 12, viz.colors.orange, 11);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A rectangular field is 25 m long and 15 m wide. What is its perimeter?',
                    hint: '\\(P = 2(l + w)\\).',
                    solution: '\\(P = 2(25 + 15) = 2 \\times 40 = 80\\) m.'
                },
                {
                    question: 'A regular hexagon has a perimeter of 42 cm. What is the length of each side?',
                    hint: 'A regular hexagon has 6 equal sides.',
                    solution: 'Each side = \\(\\frac{42}{6} = 7\\) cm.'
                },
                {
                    question: 'Which has a greater perimeter: a square with side 5 cm, or a rectangle with length 7 cm and width 2 cm?',
                    hint: 'Compute both: \\(P_{\\text{square}} = 4 \\times 5\\) and \\(P_{\\text{rect}} = 2(7 + 2)\\).',
                    solution: 'Square: \\(P = 20\\) cm. Rectangle: \\(P = 2(9) = 18\\) cm. The square has a greater perimeter.'
                }
            ]
        },
        // ============================================================
        // SECTION 2: Area of Rectangles & Triangles
        // ============================================================
        {
            id: 'ch06-sec02',
            title: 'Area of Rectangles & Triangles',
            content: `
                <h2>Area of Rectangles & Triangles</h2>

                <div class="env-block definition">
                    <div class="env-title">Area</div>
                    <div class="env-body">
                        <p><strong>Area</strong> measures how much flat space a shape covers. We measure it in <strong>square units</strong> (like cm\\(^2\\) or m\\(^2\\)).</p>
                    </div>
                </div>

                <h3>Area of a Rectangle</h3>
                <p>Count the unit squares that fill the rectangle. A rectangle with length \\(l\\) and width \\(w\\) has:</p>
                \\[ A = l \\times w \\]

                <h3>Area of a Triangle</h3>
                <p>Every triangle is exactly <strong>half of a rectangle</strong> (or parallelogram). Draw a diagonal through a rectangle and you get two equal triangles. So:</p>
                \\[ A = \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{bh}{2} \\]

                <div class="viz-placeholder" data-viz="viz-grid-area"></div>

                <div class="env-block intuition">
                    <div class="env-title">Why Half?</div>
                    <div class="env-body">
                        <p>If you cut a rectangle diagonally, you get two identical triangles. Each one is exactly half the rectangle. That's where the \\(\\frac{1}{2}\\) comes from!</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'viz-grid-area',
                    title: 'Grid Area Counter',
                    description: 'Toggle between rectangle and triangle mode. Drag the handle to resize and watch the grid squares fill up!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 40, originX: 120, originY: 320 });
                        var showTriangle = false;
                        var handle = viz.addDraggable('sz', 5, 4, viz.colors.orange, 8, function(x, y) {
                            handle.x = Math.max(1, Math.min(9, Math.round(x)));
                            handle.y = Math.max(1, Math.min(6, Math.round(y)));
                        });

                        VizEngine.createButton(controls, 'Rectangle', function() { showTriangle = false; });
                        VizEngine.createButton(controls, 'Triangle', function() { showTriangle = true; });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var w = Math.round(handle.x), h = Math.round(handle.y);

                            // Grid lines
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var i = 0; i <= w; i++) {
                                var p1 = viz.toScreen(i, 0), p2 = viz.toScreen(i, h);
                                ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
                            }
                            for (var j = 0; j <= h; j++) {
                                var p1 = viz.toScreen(0, j), p2 = viz.toScreen(w, j);
                                ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
                            }

                            // Fill squares
                            var fullCount = 0, halfCount = 0;
                            for (var i = 0; i < w; i++) {
                                for (var j = 0; j < h; j++) {
                                    if (!showTriangle) {
                                        ctx.fillStyle = viz.colors.blue + '33';
                                        var tl = viz.toScreen(i, j + 1);
                                        ctx.fillRect(tl[0] + 1, tl[1] + 1, viz.scale - 2, viz.scale - 2);
                                        fullCount++;
                                    } else {
                                        // Triangle: base = w, height = h, diagonal from (0,0) to (w,h)
                                        var cellRight = i + 1, cellTop = j + 1;
                                        var diagAtRight = (h / w) * cellRight;
                                        if (cellTop <= diagAtRight - 1) {
                                            ctx.fillStyle = viz.colors.teal + '33';
                                            var tl = viz.toScreen(i, j + 1);
                                            ctx.fillRect(tl[0] + 1, tl[1] + 1, viz.scale - 2, viz.scale - 2);
                                            fullCount++;
                                        } else if (j < diagAtRight) {
                                            ctx.fillStyle = viz.colors.teal + '1a';
                                            var tl = viz.toScreen(i, j + 1);
                                            ctx.fillRect(tl[0] + 1, tl[1] + 1, viz.scale - 2, viz.scale - 2);
                                            halfCount++;
                                        }
                                    }
                                }
                            }

                            // Shape outline
                            if (showTriangle) {
                                viz.drawPolygon([[0,0],[w,0],[0,h]], null, viz.colors.teal, 2.5);
                                // The rectangle too (dashed)
                                ctx.strokeStyle = viz.colors.blue + '44';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath();
                                var p = viz.toScreen(0, 0);
                                ctx.moveTo(p[0], p[1]);
                                p = viz.toScreen(w, 0); ctx.lineTo(p[0], p[1]);
                                p = viz.toScreen(w, h); ctx.lineTo(p[0], p[1]);
                                p = viz.toScreen(0, h); ctx.lineTo(p[0], p[1]);
                                ctx.closePath(); ctx.stroke();
                                ctx.setLineDash([]);
                            } else {
                                viz.drawPolygon([[0,0],[w,0],[w,h],[0,h]], null, viz.colors.blue, 2.5);
                            }

                            // Labels
                            viz.drawText(w, w / 2, -0.5, viz.colors.white, 14);
                            viz.drawText(h, -0.5, h / 2, viz.colors.white, 14);

                            var area = showTriangle ? (w * h / 2) : (w * h);
                            var formula = showTriangle ? (w + ' \u00d7 ' + h + ' \u00f7 2 = ' + area) : (w + ' \u00d7 ' + h + ' = ' + area);
                            viz.screenText(showTriangle ? 'Triangle' : 'Rectangle', viz.width / 2, 20, showTriangle ? viz.colors.teal : viz.colors.blue, 15);
                            viz.screenText('Area = ' + formula + ' square units', viz.width / 2, 42, viz.colors.white, 13);

                            viz.drawDraggables();
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A rectangle has length 12 cm and width 7 cm. What is its area?',
                    hint: '\\(A = l \\times w\\).',
                    solution: '\\(A = 12 \\times 7 = 84\\) cm\\(^2\\).'
                },
                {
                    question: 'A triangle has base 10 m and height 6 m. What is its area?',
                    hint: '\\(A = \\frac{1}{2} \\times b \\times h\\).',
                    solution: '\\(A = \\frac{1}{2} \\times 10 \\times 6 = 30\\) m\\(^2\\).'
                },
                {
                    question: 'A rectangle and a triangle have the same base (8 cm) and the same height (5 cm). How do their areas compare?',
                    hint: 'Compute both areas.',
                    solution: 'Rectangle: \\(A = 8 \\times 5 = 40\\) cm\\(^2\\). Triangle: \\(A = \\frac{1}{2} \\times 8 \\times 5 = 20\\) cm\\(^2\\). The triangle has exactly half the area of the rectangle.'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Area of Parallelograms & Trapezoids
        // ============================================================
        {
            id: 'ch06-sec03',
            title: 'Area of Parallelograms & Trapezoids',
            content: `
                <h2>Area of Parallelograms & Trapezoids</h2>

                <h3>Parallelogram Area: The Cut-and-Rearrange Trick</h3>
                <p>Here is a beautiful idea: take a parallelogram, cut off a triangle from one side, and slide it to the other side. You get a rectangle! So the area is the same:</p>
                \\[ A_{\\text{parallelogram}} = \\text{base} \\times \\text{height} \\]
                <p>Notice: the "height" is the <em>perpendicular</em> distance between the two parallel sides, not the slanted side.</p>

                <div class="viz-placeholder" data-viz="viz-para-proof"></div>

                <h3>Trapezoid Area</h3>
                <p>A trapezoid has two parallel sides (bases) of different lengths \\(a\\) and \\(b\\), and height \\(h\\). Its area is the average of the two bases, times the height:</p>
                \\[ A_{\\text{trapezoid}} = \\frac{(a + b)}{2} \\times h \\]

                <div class="env-block intuition">
                    <div class="env-title">Why the Average?</div>
                    <div class="env-body">
                        <p>Place two identical trapezoids together (one flipped upside down). You get a parallelogram with base \\((a + b)\\) and height \\(h\\). Its area is \\((a+b)h\\). Since you used two trapezoids, each one has area \\(\\frac{(a+b)h}{2}\\)!</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'viz-para-proof',
                    title: 'Animated Proof: Parallelogram to Rectangle',
                    description: 'Click Play to watch the parallelogram get cut and rearranged into a rectangle with equal area!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 380, scale: 40, originX: 280, originY: 210 });
                        var ctx = viz.ctx;
                        var progress = 0;
                        var playing = false;
                        var base = 5, height = 3, slant = 1.5;

                        VizEngine.createButton(controls, 'Play', function() { progress = 0; playing = true; });
                        VizEngine.createButton(controls, 'Reset', function() { progress = 0; playing = false; });

                        function draw() {
                            viz.clear();
                            if (playing) {
                                progress = Math.min(1, progress + 0.008);
                                if (progress >= 1) playing = false;
                            }

                            var ease = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
                            var shift = ease * slant;

                            // Original parallelogram (main body minus cut triangle)
                            var mainPts = [
                                [-base/2, -height/2],
                                [base/2, -height/2],
                                [base/2 + slant - shift, height/2],
                                [-base/2 + slant, height/2]
                            ];

                            // Cut triangle (slides from right to left)
                            var triPts = [
                                [base/2 + slant - shift, height/2],
                                [base/2 + slant - shift, -height/2],
                                [base/2, -height/2]
                            ];

                            // The arriving triangle on the left
                            var triLeftPts = [
                                [-base/2 + slant - shift, height/2],
                                [-base/2 + slant - shift, -height/2],
                                [-base/2, -height/2]
                            ];

                            // Draw main body
                            viz.drawPolygon(mainPts, viz.colors.blue + '22', viz.colors.blue, 2);

                            // Draw cut triangle
                            if (progress < 1) {
                                // Dashed cut line
                                if (progress < 0.1) {
                                    viz.drawSegment(base/2, -height/2, base/2 + slant, height/2, viz.colors.red + '88', 1.5, true);
                                }
                                // Moving triangle
                                viz.drawPolygon(triLeftPts, viz.colors.orange + '33', viz.colors.orange, 2);
                            }

                            // Height marker
                            var hx = -base/2 - 0.8;
                            viz.drawSegment(hx, -height/2, hx, height/2, viz.colors.teal, 1.5);
                            viz.drawText('h=' + height, hx - 0.7, 0, viz.colors.teal, 11);

                            // Base marker
                            viz.drawText('base=' + base, 0, -height/2 - 0.5, viz.colors.blue, 12);

                            // Area
                            var area = base * height;
                            viz.screenText('Area = base \u00d7 height = ' + base + ' \u00d7 ' + height + ' = ' + area, viz.width / 2, 22, viz.colors.blue, 14);

                            if (progress >= 1) {
                                viz.screenText('It is a rectangle! Same area = ' + area, viz.width / 2, viz.height - 16, viz.colors.green, 13);
                            } else if (progress > 0) {
                                viz.screenText('Sliding the triangle...', viz.width / 2, viz.height - 16, viz.colors.orange, 12);
                            } else {
                                viz.screenText('Click Play to cut and rearrange!', viz.width / 2, viz.height - 16, viz.colors.text, 12);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A parallelogram has base 9 cm and height 4 cm. What is its area?',
                    hint: '\\(A = \\text{base} \\times \\text{height}\\).',
                    solution: '\\(A = 9 \\times 4 = 36\\) cm\\(^2\\).'
                },
                {
                    question: 'A trapezoid has parallel sides of 6 cm and 10 cm, and a height of 5 cm. What is its area?',
                    hint: '\\(A = \\frac{(a + b)}{2} \\times h\\).',
                    solution: '\\(A = \\frac{(6 + 10)}{2} \\times 5 = \\frac{16}{2} \\times 5 = 8 \\times 5 = 40\\) cm\\(^2\\).'
                },
                {
                    question: 'A parallelogram has a slanted side of 5 cm and a height of 3 cm. Is the area \\(5 \\times 3 = 15\\) cm\\(^2\\)?',
                    hint: 'Be careful: which measurement is the "base"?',
                    solution: 'Not necessarily! The area formula uses the <strong>base</strong> (the side parallel to the height direction), not the slanted side. You need to know the base length. If the base is 5 cm and the height is 3 cm, then yes. But if the slanted side is 5 cm, that is not the base.'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Area of Circles
        // ============================================================
        {
            id: 'ch06-sec04',
            title: 'Area of Circles',
            content: `
                <h2>Area of Circles</h2>

                <div class="env-block definition">
                    <div class="env-title">Circle Area</div>
                    <div class="env-body">
                        <p>The area of a circle with radius \\(r\\) is:</p>
                        \\[ A = \\pi r^2 \\]
                    </div>
                </div>

                <h3>The Pizza Slice Proof</h3>
                <p>Here is a brilliant way to understand why \\(A = \\pi r^2\\):</p>
                <ol>
                    <li>Cut a circle into many thin "pizza slices" (sectors).</li>
                    <li>Rearrange them into a shape that looks like a rectangle.</li>
                    <li>The "width" of this rectangle is half the circumference: \\(\\frac{C}{2} = \\pi r\\).</li>
                    <li>The "height" is the radius: \\(r\\).</li>
                    <li>Area = width \\(\\times\\) height = \\(\\pi r \\times r = \\pi r^2\\).</li>
                </ol>

                <div class="viz-placeholder" data-viz="viz-circle-area"></div>

                <div class="env-block example">
                    <div class="env-title">Example</div>
                    <div class="env-body">
                        <p>A circular pool has radius 4 m. What area of tarp do you need to cover it?</p>
                        <p>\\(A = \\pi \\times 4^2 = 16\\pi \\approx 50.27\\) m\\(^2\\).</p>
                    </div>
                </div>

                <div class="env-block intuition">
                    <div class="env-title">Doubling the Radius</div>
                    <div class="env-body">
                        <p>If you double the radius, the area does not just double; it <strong>quadruples</strong>! Because \\(\\pi(2r)^2 = 4\\pi r^2\\). Area grows with the <em>square</em> of the radius.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'viz-circle-area',
                    title: 'Pizza Slice Rearrangement',
                    description: 'Use the slider to increase the number of slices. Watch how the rearranged shape approaches a rectangle!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 420, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;
                        var numSlices = 8;
                        var radius = 60;

                        VizEngine.createSlider(controls, 'Slices', 4, 24, 8, 2, function(val) {
                            numSlices = Math.round(val / 2) * 2;
                        });

                        function draw() {
                            viz.clear();
                            var n = numSlices;
                            var half = n / 2;
                            var sliceAngle = (2 * Math.PI) / n;

                            // Draw the original circle (top left)
                            var cxO = 140, cyO = 110;
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(cxO, cyO, radius, 0, Math.PI * 2);
                            ctx.stroke();

                            // Draw slices in original circle
                            for (var i = 0; i < n; i++) {
                                var a1 = -Math.PI / 2 + i * sliceAngle;
                                var a2 = a1 + sliceAngle;
                                ctx.fillStyle = (i % 2 === 0) ? viz.colors.blue + '44' : viz.colors.teal + '44';
                                ctx.beginPath();
                                ctx.moveTo(cxO, cyO);
                                ctx.arc(cxO, cyO, radius, a1, a2);
                                ctx.closePath();
                                ctx.fill();
                                ctx.strokeStyle = viz.colors.bg;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                            }

                            // Arrow
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '24px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u2192', W / 2, 110);

                            // Rearranged shape (right side)
                            var rxBase = W / 2 + 40;
                            var ryBase = 110 + radius;
                            var totalWidth = Math.PI * radius;
                            var sliceWidth = totalWidth / half;

                            for (var i = 0; i < half; i++) {
                                var x = rxBase + i * sliceWidth;

                                // Bottom slice (pointing up)
                                ctx.fillStyle = viz.colors.blue + '44';
                                ctx.beginPath();
                                ctx.moveTo(x, ryBase);
                                ctx.lineTo(x + sliceWidth / 2, ryBase - radius);
                                ctx.lineTo(x + sliceWidth, ryBase);
                                ctx.closePath();
                                ctx.fill();
                                ctx.strokeStyle = viz.colors.bg; ctx.lineWidth = 1;
                                ctx.stroke();

                                // Top slice (pointing down)
                                ctx.fillStyle = viz.colors.teal + '44';
                                ctx.beginPath();
                                ctx.moveTo(x + sliceWidth / 2, ryBase);
                                ctx.lineTo(x + sliceWidth, ryBase - radius);
                                ctx.lineTo(x + sliceWidth * 1.5 > rxBase + totalWidth ? x + sliceWidth : x + sliceWidth * 1.5, ryBase);
                                ctx.closePath();
                                ctx.fill();
                                ctx.strokeStyle = viz.colors.bg; ctx.lineWidth = 1;
                                ctx.stroke();
                            }

                            // Approximate rectangle outline
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 4]);
                            ctx.strokeRect(rxBase, ryBase - radius, totalWidth, radius);
                            ctx.setLineDash([]);

                            // Dimension labels
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u03c0r (half circumference)', rxBase + totalWidth / 2, ryBase + 18);
                            ctx.textAlign = 'right';
                            ctx.fillText('r', rxBase - 6, ryBase - radius / 2 + 4);

                            // Title and result
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(n + ' slices rearranged', W / 2, 22);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('Area \u2248 \u03c0r \u00d7 r = \u03c0r\u00b2', W / 2, H - 16);

                            if (n >= 20) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.fillText('Looks almost like a perfect rectangle!', W / 2, H - 36);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A circle has radius 5 cm. What is its area?',
                    hint: '\\(A = \\pi r^2\\).',
                    solution: '\\(A = \\pi \\times 5^2 = 25\\pi \\approx 78.54\\) cm\\(^2\\).'
                },
                {
                    question: 'A circular pizza has diameter 30 cm. What is its area?',
                    hint: 'First find the radius: \\(r = d/2\\).',
                    solution: '\\(r = 15\\) cm. \\(A = \\pi \\times 15^2 = 225\\pi \\approx 706.86\\) cm\\(^2\\).'
                },
                {
                    question: 'If you triple the radius of a circle, by what factor does the area increase?',
                    hint: 'Compare \\(\\pi r^2\\) with \\(\\pi (3r)^2\\).',
                    solution: '\\(\\pi(3r)^2 = 9\\pi r^2\\). The area increases by a factor of \\(9\\). (Area scales with the square of the radius.)'
                }
            ]
        }
    ]
});
