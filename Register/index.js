        const canvas = document.getElementById('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const gridSize = 30;
        const cols = Math.ceil(canvas.width / gridSize);
        const rows = Math.ceil(canvas.height / gridSize);

        // Grid cells state
        const grid = [];
        for (let i = 0; i < rows; i++) {
            grid[i] = [];
            for (let j = 0; j < cols; j++) {
                grid[i][j] = {
                    active: false,
                    brightness: 0,
                    fadeSpeed: 0
                };
            }
        }

        let mouseX = canvas.width / 2;
        let mouseY = canvas.height / 2;

        // Track mouse movement
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function drawGrid() {
            ctx.strokeStyle = 'rgba(154, 255, 0, 0.2)';
            ctx.lineWidth = 1;

            // Draw vertical lines
            for (let i = 0; i <= cols; i++) {
                ctx.beginPath();
                ctx.moveTo(i * gridSize, 0);
                ctx.lineTo(i * gridSize, canvas.height);
                ctx.stroke();
            }

            // Draw horizontal lines
            for (let i = 0; i <= rows; i++) {
                ctx.beginPath();
                ctx.moveTo(0, i * gridSize);
                ctx.lineTo(canvas.width, i * gridSize);
                ctx.stroke();
            }
        }

        function updateGrid() {
            const col = Math.floor(mouseX / gridSize);
            const row = Math.floor(mouseY / gridSize);

            // Activate cells around mouse cursor
            for (let i = -2; i <= 2; i++) {
                for (let j = -2; j <= 2; j++) {
                    const r = row + i;
                    const c = col + j;
                    if (r >= 0 && r < rows && c >= 0 && c < cols) {
                        const distance = Math.sqrt(i * i + j * j);
                        if (distance <= 2) {
                            grid[r][c].active = true;
                            grid[r][c].brightness = Math.max(grid[r][c].brightness, 1 - distance / 2);
                            grid[r][c].fadeSpeed = 0.01 + Math.random() * 0.02;
                        }
                    }
                }
            }

            // Draw filled cells
            for (let i = 0; i < rows; i++) {
                for (let j = 0; j < cols; j++) {
                    if (grid[i][j].active && grid[i][j].brightness > 0) {
                        const alpha = grid[i][j].brightness;
                        ctx.fillStyle = `rgba(154, 255, 0, ${alpha * 0.8})`;
                        ctx.fillRect(j * gridSize, i * gridSize, gridSize, gridSize);

                        // Fade out
                        grid[i][j].brightness -= grid[i][j].fadeSpeed;
                        if (grid[i][j].brightness <= 0) {
                            grid[i][j].active = false;
                            grid[i][j].brightness = 0;
                        }
                    }
                }
            }
        }

        // Tetris pieces animation
        const tetrisPieces = [];

        function createTetrisPiece() {
            const shapes = [
                [[1, 1, 1, 1]], // I
                [[1, 1], [1, 1]], // O
                [[1, 1, 1], [0, 1, 0]], // T
                [[1, 1, 0], [0, 1, 1]], // S
                [[0, 1, 1], [1, 1, 0]], // Z
                [[1, 1, 1], [1, 0, 0]], // L
                [[1, 1, 1], [0, 0, 1]]  // J
            ];

            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            
            return {
                x: Math.random() * canvas.width,
                y: -50,
                shape: shape,
                speed: 0.5 + Math.random() * 1,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.02
            };
        }

        // Create initial pieces
        for (let i = 0; i < 5; i++) {
            tetrisPieces.push(createTetrisPiece());
        }

        function drawTetrisPieces() {
            tetrisPieces.forEach((piece, index) => {
                ctx.save();
                ctx.translate(piece.x, piece.y);
                ctx.rotate(piece.rotation);

                piece.shape.forEach((row, i) => {
                    row.forEach((cell, j) => {
                        if (cell) {
                            ctx.fillStyle = 'rgba(154, 255, 0, 0.3)';
                            ctx.fillRect(j * 15 - 15, i * 15 - 15, 14, 14);
                            ctx.strokeStyle = 'rgba(154, 255, 0, 0.5)';
                            ctx.lineWidth = 2;
                            ctx.strokeRect(j * 15 - 15, i * 15 - 15, 14, 14);
                        }
                    });
                });

                ctx.restore();

                piece.y += piece.speed;
                piece.rotation += piece.rotationSpeed;

                if (piece.y > canvas.height + 50) {
                    tetrisPieces[index] = createTetrisPiece();
                }
            });
        }

        function animate() {
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            drawGrid();
            updateGrid();
            drawTetrisPieces();

            requestAnimationFrame(animate);
        }

        animate();

        // Handle window resize
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });

        // Prevent form submission
        document.querySelector('form').addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Login functionality not implemented in demo');
        });