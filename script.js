class GameOfLife {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.cellSize = 15;
        this.cols = 50;
        this.rows = 40;
        this.grid = [];
        this.running = false;
        this.intervalId = null;
        this.speed = 200;
        this.generation = 0;
        this.statusElement = document.getElementById('status');
        this.generationElement = document.getElementById('generation');
        this.startButton = document.getElementById('start');
        this.pauseButton = document.getElementById('pause');
        this.cellColors = [];
        
        this.initializeGrid();
        this.setupCanvas();
        this.setupEventListeners();
        this.updateStatus('stopped');
        this.draw();
    }
    
    initializeGrid() {
        this.grid = Array(this.rows).fill(null).map(() => Array(this.cols).fill(false));
        this.cellColors = Array(this.rows).fill(null).map(() => 
            Array(this.cols).fill(null).map(() => this.getRandomColor())
        );
    }
    
    getRandomColor() {
        const colors = [
            '#FF1744', '#F50057', '#D500F9', '#651FFF',
            '#2979FF', '#00B0FF', '#00E5FF', '#1DE9B6',
            '#00E676', '#76FF03', '#FFEA00', '#FFC400',
            '#FF9100', '#FF3D00', '#FF6E40', '#FF4081'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    setupCanvas() {
        this.canvas.width = this.cols * this.cellSize;
        this.canvas.height = this.rows * this.cellSize;
    }
    
    setupEventListeners() {
        document.getElementById('createGrid').addEventListener('click', () => this.createNewGrid());
        document.getElementById('start').addEventListener('click', () => this.start());
        document.getElementById('pause').addEventListener('click', () => this.pause());
        document.getElementById('clear').addEventListener('click', () => this.clear());
        document.getElementById('random').addEventListener('click', () => this.randomize());
        document.getElementById('speed').addEventListener('input', (e) => {
            this.speed = 1050 - parseInt(e.target.value);
            if (this.running) {
                this.pause();
                this.start();
            }
        });
        
        this.canvas.addEventListener('click', (e) => this.handleClick(e));
    }
    
    createNewGrid() {
        this.pause();
        this.cols = parseInt(document.getElementById('width').value);
        this.rows = parseInt(document.getElementById('height').value);
        this.generation = 0;
        this.updateGeneration();
        this.initializeGrid();
        this.setupCanvas();
        this.draw();
    }
    
    handleClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = Math.floor((e.clientX - rect.left) / this.cellSize);
        const y = Math.floor((e.clientY - rect.top) / this.cellSize);
        
        if (x >= 0 && x < this.cols && y >= 0 && y < this.rows) {
            this.grid[y][x] = !this.grid[y][x];
            this.draw();
        }
    }
    
    drawBug(x, y, size) {
        const ctx = this.ctx;
        const centerX = x + size / 2;
        const centerY = y + size / 2;
        const gridX = Math.floor(x / this.cellSize);
        const gridY = Math.floor(y / this.cellSize);
        const color = this.cellColors[gridY][gridX];
        
        // Célula irregular con forma orgánica
        ctx.fillStyle = color;
        ctx.beginPath();
        
        const points = 8;
        const baseRadius = size * 0.35;
        
        for (let i = 0; i < points; i++) {
            const angle = (i / points) * Math.PI * 2;
            const randomVariation = 0.7 + Math.sin(gridX * gridY + i) * 0.3;
            const radius = baseRadius * randomVariation;
            const px = centerX + Math.cos(angle) * radius;
            const py = centerY + Math.sin(angle) * radius;
            
            if (i === 0) {
                ctx.moveTo(px, py);
            } else {
                const prevAngle = ((i - 1) / points) * Math.PI * 2;
                const prevRadius = baseRadius * (0.7 + Math.sin(gridX * gridY + i - 1) * 0.3);
                const cpx = centerX + Math.cos(prevAngle + Math.PI / points) * prevRadius * 1.2;
                const cpy = centerY + Math.sin(prevAngle + Math.PI / points) * prevRadius * 1.2;
                ctx.quadraticCurveTo(cpx, cpy, px, py);
            }
        }
        
        ctx.closePath();
        ctx.fill();
        
        // Borde más oscuro
        ctx.strokeStyle = this.darkenColor(color);
        ctx.lineWidth = 1;
        ctx.stroke();
        
        // Núcleo
        ctx.fillStyle = this.darkenColor(color);
        ctx.beginPath();
        ctx.arc(centerX, centerY, size * 0.15, 0, Math.PI * 2);
        ctx.fill();
    }
    
    darkenColor(color) {
        const hex = color.replace('#', '');
        const r = Math.max(0, parseInt(hex.substr(0, 2), 16) - 40);
        const g = Math.max(0, parseInt(hex.substr(2, 2), 16) - 40);
        const b = Math.max(0, parseInt(hex.substr(4, 2), 16) - 40);
        return `rgb(${r}, ${g}, ${b})`;
    }
    
    draw() {
        this.ctx.fillStyle = '#f5f5f5';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Dibujar grilla
        this.ctx.strokeStyle = '#ddd';
        this.ctx.lineWidth = 1;
        for (let i = 0; i <= this.cols; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.cellSize, 0);
            this.ctx.lineTo(i * this.cellSize, this.canvas.height);
            this.ctx.stroke();
        }
        for (let i = 0; i <= this.rows; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, i * this.cellSize);
            this.ctx.lineTo(this.canvas.width, i * this.cellSize);
            this.ctx.stroke();
        }
        
        // Dibujar células
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                if (this.grid[y][x]) {
                    this.drawBug(x * this.cellSize, y * this.cellSize, this.cellSize);
                }
            }
        }
    }
    
    countNeighbors(x, y) {
        let count = 0;
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue;
                const newX = (x + dx + this.cols) % this.cols;
                const newY = (y + dy + this.rows) % this.rows;
                if (this.grid[newY][newX]) count++;
            }
        }
        return count;
    }
    
    update() {
        const newGrid = Array(this.rows).fill(null).map(() => Array(this.cols).fill(false));
        
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                const neighbors = this.countNeighbors(x, y);
                const alive = this.grid[y][x];
                
                if (alive && (neighbors === 2 || neighbors === 3)) {
                    newGrid[y][x] = true;
                } else if (!alive && neighbors === 3) {
                    newGrid[y][x] = true;
                }
            }
        }
        
        this.grid = newGrid;
        this.generation++;
        this.updateGeneration();
        this.draw();
    }
    
    updateStatus(status) {
        this.statusElement.className = 'status-text ' + status;
        
        // Resetear botones
        this.startButton.classList.remove('active');
        this.pauseButton.classList.remove('active');
        
        if (status === 'running') {
            this.statusElement.textContent = 'CORRIENDO';
            this.startButton.classList.add('active');
        } else if (status === 'paused') {
            this.statusElement.textContent = 'PAUSADO';
            this.pauseButton.classList.add('active');
        } else {
            this.statusElement.textContent = 'DETENIDO';
        }
    }
    
    updateGeneration() {
        this.generationElement.textContent = this.generation;
    }
    
    start() {
        if (!this.running) {
            this.running = true;
            this.updateStatus('running');
            this.intervalId = setInterval(() => this.update(), this.speed);
        }
    }
    
    pause() {
        this.running = false;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
            this.updateStatus('paused');
        }
    }
    
    clear() {
        this.pause();
        this.generation = 0;
        this.updateGeneration();
        this.updateStatus('stopped');
        this.initializeGrid();
        this.draw();
    }
    
    randomize() {
        this.pause();
        this.generation = 0;
        this.updateGeneration();
        this.updateStatus('stopped');
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                this.grid[y][x] = Math.random() < 0.3;
            }
        }
        this.draw();
    }
}

// Inicializar el juego
const game = new GameOfLife();
