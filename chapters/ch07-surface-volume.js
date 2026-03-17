window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: 'Surface Area & Volume',
    subtitle: 'Step into the third dimension: wrapping, filling, and measuring 3D shapes!',
    sections: [
        // ============================================================
        // SECTION 1: 3D Shapes
        // ============================================================
        {
            id: 'ch07-sec01',
            title: '3D Shapes',
            content: `
                <h2>3D Shapes</h2>

                <div class="env-block intuition">
                    <div class="env-title">Welcome to 3D!</div>
                    <div class="env-body">
                        <p>Until now, all our shapes have been flat (2D). But the real world is three-dimensional! In this chapter we explore shapes that have length, width, AND height. These are called <strong>3D solids</strong> or <strong>space figures</strong>.</p>
                    </div>
                </div>

                <div class="env-block definition">
                    <div class="env-title">Key 3D Shapes</div>
                    <div class="env-body">
                        <ul>
                            <li><strong>Prism:</strong> Two identical polygon bases connected by rectangular faces. (e.g., rectangular prism = box)</li>
                            <li><strong>Pyramid:</strong> A polygon base with triangular faces that meet at a point (apex).</li>
                            <li><strong>Cylinder:</strong> Two circular bases connected by a curved surface. (e.g., a can)</li>
                            <li><strong>Cone:</strong> A circular base with a curved surface tapering to a point.</li>
                            <li><strong>Sphere:</strong> Every point on the surface is the same distance from the center. (e.g., a ball)</li>
                        </ul>
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="viz-3d-gallery"></div>

                <h3>Faces, Edges, Vertices</h3>
                <p>Every polyhedron (3D shape with flat faces) has:</p>
                <ul>
                    <li><strong>Faces</strong> (flat surfaces), <strong>Edges</strong> (line segments where faces meet), <strong>Vertices</strong> (corner points)</li>
                </ul>
                <p>Euler's formula connects them: \\(V - E + F = 2\\).</p>

                <div class="env-block example">
                    <div class="env-title">Cube Check</div>
                    <div class="env-body">
                        <p>A cube has 8 vertices, 12 edges, 6 faces. Check: \\(8 - 12 + 6 = 2\\). It works!</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'viz-3d-gallery',
                    title: '3D Shape Gallery',
                    description: 'Click a shape name to view its rotating wireframe. Drag to rotate manually!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 400, scale: 1, originX: 280, originY: 200 });
                        var ctx = viz.ctx;
                        var currentShape = 'cube';
                        var rotX = 0.4, rotY = 0;
                        var autoRotate = true;

                        VizEngine.createButton(controls, 'Cube', function() { currentShape = 'cube'; });
                        VizEngine.createButton(controls, 'Pyramid', function() { currentShape = 'pyramid'; });
                        VizEngine.createButton(controls, 'Cylinder', function() { currentShape = 'cylinder'; });
                        VizEngine.createButton(controls, 'Cone', function() { currentShape = 'cone'; });
                        VizEngine.createButton(controls, 'Sphere', function() { currentShape = 'sphere'; });

                        function project(x, y, z) {
                            var cosX = Math.cos(rotX), sinX = Math.sin(rotX);
                            var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
                            var y1 = y * cosX - z * sinX;
                            var z1 = y * sinX + z * cosX;
                            var x1 = x * cosY + z1 * sinY;
                            var sc = 90;
                            return [280 + x1 * sc, 200 - y1 * sc];
                        }

                        function drawEdge(p1, p2, col) {
                            var a = project(p1[0], p1[1], p1[2]), b = project(p2[0], p2[1], p2[2]);
                            ctx.strokeStyle = col; ctx.lineWidth = 1.8;
                            ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
                        }
                        function drawVertex(p, col) {
                            var s = project(p[0], p[1], p[2]);
                            ctx.fillStyle = col; ctx.beginPath(); ctx.arc(s[0], s[1], 3, 0, Math.PI * 2); ctx.fill();
                        }

                        var dragging = false, lastMx = 0, lastMy = 0;
                        viz.canvas.addEventListener('mousedown', function(e) { dragging = true; autoRotate = false; lastMx = e.clientX; lastMy = e.clientY; });
                        viz.canvas.addEventListener('mousemove', function(e) { if (!dragging) return; rotY += (e.clientX - lastMx) * 0.01; rotX += (e.clientY - lastMy) * 0.01; lastMx = e.clientX; lastMy = e.clientY; });
                        viz.canvas.addEventListener('mouseup', function() { dragging = false; });
                        viz.canvas.addEventListener('mouseleave', function() { dragging = false; });

                        function draw(t) {
                            viz.clear();
                            if (autoRotate) rotY = t * 0.0008;

                            var col = viz.colors.blue;
                            var info = '';

                            if (currentShape === 'cube') {
                                col = viz.colors.blue; info = 'Cube: 6 faces, 12 edges, 8 vertices';
                                var v = []; for (var i = 0; i < 8; i++) v.push([(i&1)?1:-1,(i&2)?1:-1,(i&4)?1:-1]);
                                var edges = [[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
                                for (var i = 0; i < edges.length; i++) drawEdge(v[edges[i][0]], v[edges[i][1]], col);
                                for (var i = 0; i < 8; i++) drawVertex(v[i], viz.colors.white);
                            } else if (currentShape === 'pyramid') {
                                col = viz.colors.orange; info = 'Square Pyramid: 5 faces, 8 edges, 5 vertices';
                                var base = [[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]], apex = [0,1.2,0];
                                for (var i = 0; i < 4; i++) { drawEdge(base[i], base[(i+1)%4], col); drawEdge(base[i], apex, viz.colors.yellow); }
                                for (var i = 0; i < 4; i++) drawVertex(base[i], viz.colors.white);
                                drawVertex(apex, viz.colors.yellow);
                            } else if (currentShape === 'cylinder') {
                                col = viz.colors.teal; info = 'Cylinder: 2 circular faces + curved surface';
                                for (var i = 0; i < 20; i++) {
                                    var a1 = (2*Math.PI*i)/20, a2 = (2*Math.PI*(i+1))/20;
                                    drawEdge([Math.cos(a1),1,Math.sin(a1)],[Math.cos(a2),1,Math.sin(a2)], col);
                                    drawEdge([Math.cos(a1),-1,Math.sin(a1)],[Math.cos(a2),-1,Math.sin(a2)], col);
                                    if (i % 4 === 0) drawEdge([Math.cos(a1),1,Math.sin(a1)],[Math.cos(a1),-1,Math.sin(a1)], col+'66');
                                }
                            } else if (currentShape === 'cone') {
                                col = viz.colors.purple; info = 'Cone: 1 circular face + curved surface + apex';
                                var apex = [0,1.5,0];
                                for (var i = 0; i < 20; i++) {
                                    var a1 = (2*Math.PI*i)/20, a2 = (2*Math.PI*(i+1))/20;
                                    drawEdge([Math.cos(a1),-1,Math.sin(a1)],[Math.cos(a2),-1,Math.sin(a2)], col);
                                    if (i % 4 === 0) drawEdge([Math.cos(a1),-1,Math.sin(a1)], apex, viz.colors.pink+'88');
                                }
                                drawVertex(apex, viz.colors.pink);
                            } else if (currentShape === 'sphere') {
                                col = viz.colors.green; info = 'Sphere: every surface point is distance r from center';
                                for (var lat = -2; lat <= 2; lat++) {
                                    var y = lat*0.4, rr = Math.sqrt(1-y*y); if (rr < 0.01) continue;
                                    for (var i = 0; i < 24; i++) { var a1 = (2*Math.PI*i)/24, a2 = (2*Math.PI*(i+1))/24; drawEdge([rr*Math.cos(a1),y,rr*Math.sin(a1)],[rr*Math.cos(a2),y,rr*Math.sin(a2)], col+'66'); }
                                }
                                for (var lon = 0; lon < 6; lon++) {
                                    var a = (Math.PI*lon)/6;
                                    for (var i = 0; i < 24; i++) { var b1 = (2*Math.PI*i)/24, b2 = (2*Math.PI*(i+1))/24; drawEdge([Math.cos(a)*Math.cos(b1),Math.sin(b1),Math.sin(a)*Math.cos(b1)],[Math.cos(a)*Math.cos(b2),Math.sin(b2),Math.sin(a)*Math.cos(b2)], col+'44'); }
                                }
                                drawVertex([0,0,0], viz.colors.white);
                            }

                            ctx.fillStyle = col;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(currentShape.charAt(0).toUpperCase() + currentShape.slice(1), 280, 24);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText(info, 280, viz.height - 14);
                            ctx.fillText('Drag to rotate', 280, viz.height - 34);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A triangular prism has 2 triangular faces. How many rectangular faces does it have? How many edges and vertices total?',
                    hint: 'A triangle has 3 sides, so the two triangles are connected by 3 rectangles.',
                    solution: 'It has <strong>3 rectangular faces</strong> (total 5 faces). It has <strong>9 edges</strong> and <strong>6 vertices</strong>. Check Euler: \\(6 - 9 + 5 = 2\\).'
                },
                {
                    question: 'Verify Euler\'s formula for a square pyramid: \\(V - E + F = 2\\).',
                    hint: 'Count: 4 base corners + 1 apex = vertices; 4 base edges + 4 lateral edges = edges; 1 base + 4 triangles = faces.',
                    solution: '\\(V = 5\\), \\(E = 8\\), \\(F = 5\\). Check: \\(5 - 8 + 5 = 2\\). Euler confirmed!'
                },
                {
                    question: 'Name a 3D shape that has no vertices at all.',
                    hint: 'Think about shapes with curved surfaces.',
                    solution: 'A <strong>sphere</strong> has no vertices, no edges, and no flat faces. A <strong>cylinder</strong> also has no vertices (it has two circular edges but no corner points).'
                }
            ]
        },
        // ============================================================
        // SECTION 2: Surface Area
        // ============================================================
        {
            id: 'ch07-sec02',
            title: 'Surface Area',
            content: `
                <h2>Surface Area</h2>

                <div class="env-block definition">
                    <div class="env-title">Surface Area</div>
                    <div class="env-body">
                        <p>The <strong>surface area</strong> is the total area of all the faces (outer surfaces) of a 3D shape. Imagine wrapping a present; the amount of wrapping paper you need is the surface area!</p>
                    </div>
                </div>

                <h3>Nets: Unfolding a 3D Shape</h3>
                <p>A <strong>net</strong> is what you get when you "unfold" a 3D shape flat. You can see all the faces laid out and calculate the total area.</p>

                <div class="viz-placeholder" data-viz="viz-unfold-net"></div>

                <h3>Surface Area Formulas</h3>
                <ul>
                    <li><strong>Rectangular prism:</strong> \\(SA = 2(lw + lh + wh)\\)</li>
                    <li><strong>Cube:</strong> \\(SA = 6s^2\\)</li>
                    <li><strong>Cylinder:</strong> \\(SA = 2\\pi r^2 + 2\\pi rh\\) (two circles + rectangle)</li>
                    <li><strong>Sphere:</strong> \\(SA = 4\\pi r^2\\)</li>
                </ul>

                <div class="env-block intuition">
                    <div class="env-title">Sphere Surprise</div>
                    <div class="env-body">
                        <p>The surface area of a sphere is exactly \\(4\\) times the area of a circle with the same radius! \\(4\\pi r^2\\) vs. \\(\\pi r^2\\). That is a beautiful fact discovered by Archimedes over 2000 years ago.</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'viz-unfold-net',
                    title: 'Unfold a Cube into Its Net',
                    description: 'Click Play to watch the cube unfold into a flat net. Count the faces and calculate the surface area!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 420, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;
                        var progress = 0;
                        var playing = false;
                        var sideLen = 2;

                        VizEngine.createButton(controls, 'Play', function() { progress = 0; playing = true; });
                        VizEngine.createButton(controls, 'Reset', function() { progress = 0; playing = false; });

                        VizEngine.createSlider(controls, 'Side', 1, 5, 2, 1, function(val) { sideLen = Math.round(val); });

                        function draw() {
                            viz.clear();
                            if (playing) {
                                progress = Math.min(1, progress + 0.006);
                                if (progress >= 1) playing = false;
                            }

                            var s = 50; // pixel size per unit
                            var ease = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;

                            if (progress < 0.5) {
                                var rotY = (1 - ease * 2) * 0.5, rotX = (1 - ease * 2) * 0.4;
                                function proj(x, y, z) { var cX=Math.cos(rotX),sX=Math.sin(rotX),cY=Math.cos(rotY),sY=Math.sin(rotY); return [W/2+(x*cY+(y*sX+z*cX)*sY)*s, H/2-(y*cX-z*sX)*s]; }
                                var v = []; for (var i = 0; i < 8; i++) v.push([(i&1)?1:-1,(i&2)?1:-1,(i&4)?1:-1]);
                                var faces = [[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]];
                                var faceColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.pink];
                                for (var f = 0; f < 6; f++) {
                                    ctx.fillStyle = faceColors[f]+'33'; ctx.strokeStyle = faceColors[f]; ctx.lineWidth = 1.5;
                                    ctx.beginPath(); var cx2 = 0, cy2 = 0;
                                    for (var j = 0; j < 4; j++) { var p = proj(v[faces[f][j]][0],v[faces[f][j]][1],v[faces[f][j]][2]); j===0?ctx.moveTo(p[0],p[1]):ctx.lineTo(p[0],p[1]); cx2+=p[0]; cy2+=p[1]; }
                                    ctx.closePath(); ctx.fill(); ctx.stroke();
                                    ctx.fillStyle = faceColors[f]; ctx.font = '12px -apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.fillText(f+1, cx2/4, cy2/4+4);
                                }
                            } else {
                                var fade = (ease - 0.5) * 2, baseX = W/2-s, baseY = H/2-s;
                                var netPos = [[0,0],[0,-1],[0,1],[-1,0],[1,0],[0,2]];
                                var faceColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.green, viz.colors.purple, viz.colors.pink];
                                var faceNames = ['Front','Top','Bottom','Left','Right','Back'];
                                for (var i = 0; i < 6; i++) {
                                    var nx = baseX+netPos[i][0]*2*s, ny = baseY+netPos[i][1]*2*s;
                                    ctx.globalAlpha = fade; ctx.fillStyle = faceColors[i]+'33'; ctx.strokeStyle = faceColors[i]; ctx.lineWidth = 2;
                                    ctx.fillRect(nx,ny,2*s,2*s); ctx.strokeRect(nx,ny,2*s,2*s);
                                    ctx.fillStyle = faceColors[i]; ctx.font = '11px -apple-system,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                                    ctx.fillText(faceNames[i], nx+s, ny+s-8); ctx.fillText(sideLen+'\u00d7'+sideLen+'='+(sideLen*sideLen), nx+s, ny+s+10);
                                    ctx.globalAlpha = 1;
                                }
                            }

                            // Info
                            var sa = 6 * sideLen * sideLen;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                            ctx.fillText('Cube (side = ' + sideLen + ')', W/2, 22);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillText('SA = 6 \u00d7 ' + sideLen + '\u00b2 = 6 \u00d7 ' + (sideLen*sideLen) + ' = ' + sa + ' sq units', W/2, H - 14);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A rectangular prism (box) has length 4, width 3, and height 2. What is its surface area?',
                    hint: '\\(SA = 2(lw + lh + wh)\\).',
                    solution: '\\(SA = 2(4\\times3 + 4\\times2 + 3\\times2) = 2(12 + 8 + 6) = 2(26) = 52\\) square units.'
                },
                {
                    question: 'A cube has surface area 150 cm\\(^2\\). What is the side length?',
                    hint: '\\(SA = 6s^2\\). Solve for \\(s\\).',
                    solution: '\\(6s^2 = 150\\), so \\(s^2 = 25\\), giving \\(s = 5\\) cm.'
                },
                {
                    question: 'A sphere has radius 3 cm. What is its surface area?',
                    hint: '\\(SA = 4\\pi r^2\\).',
                    solution: '\\(SA = 4\\pi(3)^2 = 36\\pi \\approx 113.1\\) cm\\(^2\\).'
                }
            ]
        },
        // ============================================================
        // SECTION 3: Volume of Prisms & Cylinders
        // ============================================================
        {
            id: 'ch07-sec03',
            title: 'Volume of Prisms & Cylinders',
            content: `
                <h2>Volume of Prisms & Cylinders</h2>

                <div class="env-block definition">
                    <div class="env-title">Volume</div>
                    <div class="env-body">
                        <p><strong>Volume</strong> measures how much space a 3D shape takes up. We measure it in <strong>cubic units</strong> (like cm\\(^3\\) or m\\(^3\\)).</p>
                    </div>
                </div>

                <h3>The Big Idea: Base Area Times Height</h3>
                <p>For any prism or cylinder, the volume is beautifully simple:</p>
                \\[ V = \\text{Base area} \\times \\text{height} \\]

                <ul>
                    <li><strong>Rectangular prism:</strong> \\(V = l \\times w \\times h\\)</li>
                    <li><strong>Cube:</strong> \\(V = s^3\\)</li>
                    <li><strong>Triangular prism:</strong> \\(V = \\frac{1}{2}bh_{\\text{tri}} \\times H\\)</li>
                    <li><strong>Cylinder:</strong> \\(V = \\pi r^2 \\times h\\)</li>
                </ul>

                <div class="viz-placeholder" data-viz="viz-fill-cubes"></div>

                <div class="env-block intuition">
                    <div class="env-title">Stack of Slices</div>
                    <div class="env-body">
                        <p>Think of a prism as a stack of identical slices. Each slice has the same base area. Stack \\(h\\) slices and you get \\(V = \\text{base area} \\times h\\). It works for any base shape!</p>
                    </div>
                </div>
            `,
            visualizations: [
                {
                    id: 'viz-fill-cubes',
                    title: 'Fill with Unit Cubes',
                    description: 'Adjust length, width, and height. Watch the box fill with unit cubes and count the volume!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 420, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;
                        var dimL = 4, dimW = 3, dimH = 3;
                        var rotY = 0.6, rotX = 0.5;

                        VizEngine.createSlider(controls, 'L', 1, 6, 4, 1, function(v) { dimL = Math.round(v); });
                        VizEngine.createSlider(controls, 'W', 1, 6, 3, 1, function(v) { dimW = Math.round(v); });
                        VizEngine.createSlider(controls, 'H', 1, 6, 3, 1, function(v) { dimH = Math.round(v); });

                        function proj(x, y, z) { return [W/2+(x-z)*0.866*28, H/2+80-(x+z)*0.5*28-y*28]; }
                        function drawCubeFace(corners, color) {
                            ctx.fillStyle = color; ctx.strokeStyle = '#0c0c20'; ctx.lineWidth = 0.5; ctx.beginPath();
                            for (var i = 0; i < corners.length; i++) { var p = proj(corners[i][0],corners[i][1],corners[i][2]); i===0?ctx.moveTo(p[0],p[1]):ctx.lineTo(p[0],p[1]); }
                            ctx.closePath(); ctx.fill(); ctx.stroke();
                        }

                        function draw() {
                            viz.clear();

                            // Draw unit cubes
                            for (var y = 0; y < dimH; y++) {
                                for (var z = dimW - 1; z >= 0; z--) {
                                    for (var x = 0; x < dimL; x++) {
                                        // Top face
                                        drawCubeFace([[x,y+1,z],[x+1,y+1,z],[x+1,y+1,z+1],[x,y+1,z+1]], viz.colors.blue + '55');
                                        // Right face
                                        drawCubeFace([[x+1,y,z],[x+1,y+1,z],[x+1,y+1,z+1],[x+1,y,z+1]], viz.colors.teal + '44');
                                        // Front face
                                        drawCubeFace([[x,y,z+1],[x+1,y,z+1],[x+1,y+1,z+1],[x,y+1,z+1]], viz.colors.purple + '44');
                                    }
                                }
                            }

                            ctx.font = 'bold 13px -apple-system,sans-serif'; ctx.textAlign = 'center';
                            var pL1 = proj(0,0,dimW+0.3), pL2 = proj(dimL,0,dimW+0.3);
                            ctx.fillStyle = viz.colors.blue; ctx.fillText('L='+dimL, (pL1[0]+pL2[0])/2, (pL1[1]+pL2[1])/2+18);
                            var pW1 = proj(dimL+0.3,0,0), pW2 = proj(dimL+0.3,0,dimW);
                            ctx.fillStyle = viz.colors.teal; ctx.fillText('W='+dimW, (pW1[0]+pW2[0])/2, (pW1[1]+pW2[1])/2+18);
                            var pH1 = proj(-0.3,0,dimW+0.3), pH2 = proj(-0.3,dimH,dimW+0.3);
                            ctx.fillStyle = viz.colors.purple; ctx.fillText('H='+dimH, (pH1[0]+pH2[0])/2-18, (pH1[1]+pH2[1])/2);

                            // Volume info
                            var vol = dimL * dimW * dimH;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Volume = ' + dimL + ' \u00d7 ' + dimW + ' \u00d7 ' + dimH + ' = ' + vol + ' unit cubes', W/2, 24);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Base area = ' + dimL + ' \u00d7 ' + dimW + ' = ' + (dimL*dimW) + '    \u00d7    height = ' + dimH, W/2, 46);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A rectangular prism has length 5 cm, width 4 cm, and height 3 cm. What is its volume?',
                    hint: '\\(V = l \\times w \\times h\\).',
                    solution: '\\(V = 5 \\times 4 \\times 3 = 60\\) cm\\(^3\\).'
                },
                {
                    question: 'A cylinder has radius 3 cm and height 10 cm. What is its volume?',
                    hint: '\\(V = \\pi r^2 h\\).',
                    solution: '\\(V = \\pi \\times 3^2 \\times 10 = 90\\pi \\approx 282.74\\) cm\\(^3\\).'
                },
                {
                    question: 'You have 1 liter of water (1000 cm\\(^3\\)). A cylindrical cup has radius 4 cm and height 20 cm. Can it hold all the water?',
                    hint: 'Calculate the cup\'s volume: \\(V = \\pi r^2 h\\).',
                    solution: '\\(V = \\pi \\times 16 \\times 20 = 320\\pi \\approx 1005.3\\) cm\\(^3\\). Yes, the cup can just barely hold 1 liter!'
                }
            ]
        },
        // ============================================================
        // SECTION 4: Volume of Pyramids, Cones & Spheres
        // ============================================================
        {
            id: 'ch07-sec04',
            title: 'Volume of Pyramids, Cones & Spheres',
            content: `
                <h2>Volume of Pyramids, Cones & Spheres</h2>

                <h3>The One-Third Rule</h3>
                <p>Here is one of the most surprising facts in geometry:</p>

                <div class="env-block theorem">
                    <div class="env-title">Pyramid and Cone Volume</div>
                    <div class="env-body">
                        <p>A pyramid (or cone) has exactly <strong>one-third</strong> the volume of a prism (or cylinder) with the same base and height:</p>
                        \\[ V_{\\text{pyramid}} = \\frac{1}{3} \\times \\text{Base area} \\times h \\]
                        \\[ V_{\\text{cone}} = \\frac{1}{3} \\pi r^2 h \\]
                    </div>
                </div>

                <div class="viz-placeholder" data-viz="viz-pour-pyramid"></div>

                <h3>Volume of a Sphere</h3>
                <p>The sphere has its own special formula:</p>
                \\[ V_{\\text{sphere}} = \\frac{4}{3} \\pi r^3 \\]

                <div class="env-block intuition">
                    <div class="env-title">Archimedes' Discovery</div>
                    <div class="env-body">
                        <p>Archimedes showed that a sphere fits perfectly inside a cylinder of the same radius and height \\(2r\\). The sphere's volume is exactly \\(\\frac{2}{3}\\) of that cylinder's volume! He was so proud of this that it was engraved on his tombstone.</p>
                        <p>Check: Cylinder volume = \\(\\pi r^2 \\times 2r = 2\\pi r^3\\). Two-thirds of that is \\(\\frac{4}{3}\\pi r^3\\). It matches!</p>
                    </div>
                </div>

                <h3>Summary of Volume Formulas</h3>
                <table style="width:100%; border-collapse:collapse; font-size:0.9rem; margin:16px 0;">
                    <tr style="border-bottom:2px solid var(--border-default);">
                        <th style="text-align:left; padding:8px; color:var(--accent-teal);">Shape</th>
                        <th style="text-align:left; padding:8px; color:var(--accent-teal);">Volume Formula</th>
                    </tr>
                    <tr style="border-bottom:1px solid var(--border-subtle);"><td style="padding:8px;">Rectangular Prism</td><td style="padding:8px;">\\(V = lwh\\)</td></tr>
                    <tr style="border-bottom:1px solid var(--border-subtle);"><td style="padding:8px;">Cylinder</td><td style="padding:8px;">\\(V = \\pi r^2 h\\)</td></tr>
                    <tr style="border-bottom:1px solid var(--border-subtle);"><td style="padding:8px;">Pyramid</td><td style="padding:8px;">\\(V = \\frac{1}{3} B h\\)</td></tr>
                    <tr style="border-bottom:1px solid var(--border-subtle);"><td style="padding:8px;">Cone</td><td style="padding:8px;">\\(V = \\frac{1}{3} \\pi r^2 h\\)</td></tr>
                    <tr><td style="padding:8px;">Sphere</td><td style="padding:8px;">\\(V = \\frac{4}{3} \\pi r^3\\)</td></tr>
                </table>
            `,
            visualizations: [
                {
                    id: 'viz-pour-pyramid',
                    title: 'Three Pyramids Fill One Prism',
                    description: 'Click Pour to watch three pyramids worth of water fill a prism, proving the one-third rule!',
                    setup: function(container, controls) {
                        var viz = new VizEngine(container, { width: 560, height: 420, scale: 1, originX: 0, originY: 0 });
                        var ctx = viz.ctx;
                        var W = viz.width, H = viz.height;
                        var pourCount = 0;
                        var animProgress = 0;
                        var pouring = false;

                        VizEngine.createButton(controls, 'Pour', function() {
                            if (pourCount < 3 && !pouring) { pouring = true; animProgress = 0; }
                        });
                        VizEngine.createButton(controls, 'Reset', function() { pourCount = 0; animProgress = 0; pouring = false; });

                        function draw() {
                            viz.clear();

                            if (pouring) {
                                animProgress = Math.min(1, animProgress + 0.015);
                                if (animProgress >= 1) {
                                    pourCount++;
                                    pouring = false;
                                    animProgress = 0;
                                }
                            }

                            var prismX = W/2 + 60, prismY = 100;
                            var prismW = 120, prismH = 200;

                            // Draw prism (right side)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.strokeRect(prismX - prismW/2, prismY, prismW, prismH);

                            // Fill level in prism
                            var totalFill = pourCount + (pouring ? animProgress : 0);
                            var fillH = (totalFill / 3) * prismH;
                            if (fillH > 0) {
                                ctx.fillStyle = viz.colors.teal + '55';
                                ctx.fillRect(prismX - prismW/2 + 1, prismY + prismH - fillH, prismW - 2, fillH);
                            }

                            // Fill markers
                            for (var i = 1; i <= 3; i++) {
                                var my = prismY + prismH - (i / 3) * prismH;
                                ctx.strokeStyle = viz.colors.text + '44';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([3, 3]);
                                ctx.beginPath(); ctx.moveTo(prismX - prismW/2, my); ctx.lineTo(prismX + prismW/2, my); ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText(i + '/3', prismX + prismW/2 + 4, my + 4);
                            }

                            ctx.fillStyle = viz.colors.blue;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Prism', prismX, prismY - 8);

                            // Draw pyramid (left side)
                            var pyrX = W/2 - 100, pyrY = 100;
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(pyrX - 60, pyrY + prismH);
                            ctx.lineTo(pyrX + 60, pyrY + prismH);
                            ctx.lineTo(pyrX, pyrY);
                            ctx.closePath();
                            ctx.stroke();

                            // Fill in pyramid
                            if (pouring) {
                                var waterLevel = 1 - animProgress;
                                var fillTop = pyrY + prismH * (waterLevel);
                                var halfW = 60 * (1 - waterLevel);
                                if (halfW > 0) {
                                    // Actually show draining
                                    ctx.fillStyle = viz.colors.teal + '44';
                                    ctx.beginPath();
                                    ctx.moveTo(pyrX - halfW, fillTop);
                                    ctx.lineTo(pyrX + halfW, fillTop);
                                    ctx.lineTo(pyrX + 60, pyrY + prismH);
                                    ctx.lineTo(pyrX - 60, pyrY + prismH);
                                    ctx.closePath();
                                    ctx.fill();
                                }

                                // Pour stream
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(pyrX + 60, pyrY + prismH);
                                ctx.quadraticCurveTo(pyrX + 100, pyrY + prismH + 20, prismX - prismW/2, prismY + prismH - fillH);
                                ctx.stroke();
                            } else if (pourCount < 3) {
                                // Show full pyramid
                                ctx.fillStyle = viz.colors.teal + '44';
                                ctx.beginPath();
                                ctx.moveTo(pyrX, pyrY);
                                ctx.lineTo(pyrX + 60, pyrY + prismH);
                                ctx.lineTo(pyrX - 60, pyrY + prismH);
                                ctx.closePath();
                                ctx.fill();
                            }

                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Pyramid', pyrX, pyrY - 8);

                            // Counter
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Pours: ' + pourCount + ' / 3', W/2, 30);

                            if (pourCount >= 3) {
                                ctx.fillStyle = viz.colors.green;
                                ctx.font = 'bold 14px -apple-system,sans-serif';
                                ctx.fillText('3 pyramids = 1 prism!', W/2, 54);
                                ctx.font = '13px -apple-system,sans-serif';
                                ctx.fillText('V(pyramid) = 1/3 \u00d7 V(prism) = 1/3 \u00d7 Base \u00d7 Height', W/2, H - 14);
                            } else {
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '12px -apple-system,sans-serif';
                                ctx.fillText('Same base and height. Click Pour to fill the prism!', W/2, H - 14);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A square pyramid has a base with side 6 cm and height 10 cm. What is its volume?',
                    hint: 'Base area = \\(6^2 = 36\\). Then \\(V = \\frac{1}{3} \\times 36 \\times 10\\).',
                    solution: '\\(V = \\frac{1}{3} \\times 36 \\times 10 = 120\\) cm\\(^3\\).'
                },
                {
                    question: 'A cone has radius 5 cm and height 12 cm. What is its volume?',
                    hint: '\\(V = \\frac{1}{3}\\pi r^2 h\\).',
                    solution: '\\(V = \\frac{1}{3} \\pi \\times 25 \\times 12 = 100\\pi \\approx 314.16\\) cm\\(^3\\).'
                },
                {
                    question: 'A basketball has a diameter of 24 cm. What is its volume?',
                    hint: 'Radius = 12 cm. Use \\(V = \\frac{4}{3}\\pi r^3\\).',
                    solution: '\\(V = \\frac{4}{3}\\pi(12)^3 = \\frac{4}{3}\\pi \\times 1728 = 2304\\pi \\approx 7238.2\\) cm\\(^3\\).'
                }
            ]
        }
    ]
});
