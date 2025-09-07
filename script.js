const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const instructions = document.getElementById('instructions');
const loader = document.getElementById('loader');
const status = document.getElementById('status');

let model = null;
let isModelLoaded = false;
let isCameraActive = false;

// Function to show/hide loader
function toggleLoader(show) {
    if (show) {
        loader.style.display = 'block';
        status.textContent = 'Loading model...';
    } else {
        loader.style.display = 'none';
        status.textContent = '';
    }
}

// Function to update status
function updateStatus(message) {
    status.textContent = message;
}

// Function to set up video stream and handle permissions
async function setupCamera() {
    try {
        updateStatus('Requesting camera access...');
        
        // Prompt user for camera access
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                width: { ideal: 1280 },
                height: { ideal: 720 },
                facingMode: 'user'
            } 
        });
        
        video.srcObject = stream;
        isCameraActive = true;

        // Update canvas size to match video size
        video.onloadedmetadata = () => {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            
            // Hide instructions once the camera is active
            instructions.classList.add('hidden');
            updateStatus('Camera active. Detecting objects...');
        };

        video.onerror = (error) => {
            console.error('Video error:', error);
            updateStatus('Error: Video stream failed to load');
        };

    } catch (err) {
        // Handle the error if user denies camera access or other issues occur
        console.error("Error accessing video stream: ", err);
        isCameraActive = false;
        
        if (err.name === 'NotAllowedError') {
            instructions.textContent = "Camera access denied. Please allow camera access and refresh the page.";
        } else if (err.name === 'NotFoundError') {
            instructions.textContent = "No camera found. Please connect a camera and refresh the page.";
        } else {
            instructions.textContent = "Camera access error. Please check your camera and refresh the page.";
        }
        
        updateStatus('Camera access failed');
    }
}

// Load COCO-SSD model
async function loadModel() {
    try {
        toggleLoader(true);
        updateStatus('Loading object detection model...');
        
        // Check if TensorFlow.js is available
        if (typeof tf === 'undefined') {
            throw new Error('TensorFlow.js not loaded');
        }
        
        // Check if COCO-SSD is available
        if (typeof cocoSsd === 'undefined') {
            throw new Error('COCO-SSD model not loaded');
        }

        model = await cocoSsd.load();
        isModelLoaded = true;
        
        toggleLoader(false);
        updateStatus('Model loaded successfully!');
        console.log('COCO-SSD model loaded successfully.');
        
    } catch (error) {
        console.error('Error loading model:', error);
        toggleLoader(false);
        updateStatus('Failed to load model');
        
        if (error.message.includes('TensorFlow.js not loaded')) {
            instructions.textContent = "Error: TensorFlow.js failed to load. Please check your internet connection and refresh the page.";
        } else if (error.message.includes('COCO-SSD model not loaded')) {
            instructions.textContent = "Error: Object detection model failed to load. Please check your internet connection and refresh the page.";
        } else {
            instructions.textContent = "Error: Failed to load object detection model. Please refresh the page.";
        }
    }
}

// Draw bounding boxes and labels on canvas
function drawPredictions(predictions) {
    if (!ctx || !canvas.width || !canvas.height) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    if (!predictions || predictions.length === 0) {
        return;
    }

    predictions.forEach(prediction => {
        const [x, y, width, height] = prediction.bbox;
        
        // Draw bounding box
        ctx.beginPath();
        ctx.rect(x, y, width, height);
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#00ff00';
        ctx.stroke();

        // Draw filled background for text
        const text = `${prediction.class}: ${Math.round(prediction.score * 100)}%`;
        ctx.font = 'bold 16px Arial';
        const textWidth = ctx.measureText(text).width;
        const textHeight = 20;
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(x, y - textHeight - 5, textWidth + 10, textHeight + 5);

        // Draw text
        ctx.fillStyle = '#ffffff';
        ctx.fillText(text, x + 5, y - 10);
    });
}

// Object detection function
async function detectObjects() {
    if (!isModelLoaded || !isCameraActive || !model) {
        setTimeout(detectObjects, 1000);
        return;
    }

    try {
        const predictions = await model.detect(video);
        drawPredictions(predictions);
        
        // Update status with detection info
        if (predictions && predictions.length > 0) {
            const objects = predictions.map(p => p.class).join(', ');
            updateStatus(`Detected: ${objects}`);
        } else {
            updateStatus('No objects detected');
        }
        
    } catch (error) {
        console.error('Error during object detection:', error);
        updateStatus('Detection error occurred');
    }

    // Continue detection loop
    requestAnimationFrame(detectObjects);
}

// Initialize the application
async function initialize() {
    try {
        // Load model first
        await loadModel();
        
        // Setup camera
        await setupCamera();
        
        // Start object detection if both model and camera are ready
        if (isModelLoaded && isCameraActive) {
            detectObjects();
        }
        
    } catch (error) {
        console.error('Initialization error:', error);
        updateStatus('Failed to initialize application');
    }
}

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        updateStatus('Page hidden - detection paused');
    } else if (isModelLoaded && isCameraActive) {
        updateStatus('Page visible - detection resumed');
        detectObjects();
    }
});

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initialize);

// Fallback initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
} else {
    initialize();
}
