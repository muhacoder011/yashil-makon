/**
 * VideoAnalyzer — Real AI video analysis using TensorFlow.js COCO-SSD
 * 
 * How it works:
 * 1. Loads the COCO-SSD pre-trained model (~13MB, cached after first load)
 * 2. Extracts key frames from the uploaded video (every ~2 seconds)
 * 3. Runs object detection on each frame
 * 4. Merges detections and analyzes eco-friendly activity
 * 5. Returns detailed analysis report with coin rewards
 */

import * as tf from '@tensorflow/tfjs';
import * as cocossd from '@tensorflow-models/coco-ssd';
import { analyzeDetections } from './ecoActions';

// Analysis configuration
const CONFIG = {
  FRAME_INTERVAL_SEC: 2,       // Extract a frame every N seconds
  MAX_FRAMES: 20,              // Max frames to analyze (for long videos)
  MIN_CONFIDENCE: 0.3,         // Minimum detection confidence (0-1)
};

let model = null;

/**
 * Initialize the COCO-SSD model (lazy-loaded, cached after first use)
 */
async function getModel() {
  if (!model) {
    // Load the model with progress tracking
    model = await cocossd.load({
      base: 'mobilenet_v2',
    });
  }
  return model;
}

/**
 * Extract a frame from a video at a given time
 * @param {HTMLVideoElement} videoEl
 * @param {number} time - Time in seconds
 * @returns {Promise<HTMLCanvasElement>}
 */
function extractFrame(videoEl, time) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = videoEl.videoWidth;
    canvas.height = videoEl.videoHeight;
    
    // Seek to the desired time
    videoEl.currentTime = time;
    
    const onSeeked = () => {
      videoEl.removeEventListener('seeked', onSeeked);
      // Draw the current frame onto the canvas
      ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
      resolve(canvas);
    };
    
    videoEl.addEventListener('seeked', onSeeked);
    
    // If already at the right time, trigger immediately
    if (Math.abs(videoEl.currentTime - time) < 0.05) {
      videoEl.dispatchEvent(new Event('seeked'));
    }
  });
}

/**
 * Run detection on a single canvas frame
 * @param {HTMLCanvasElement} canvas
 * @param {cocossd.ObjectDetection} modelInstance
 * @returns {Promise<Array>}
 */
async function detectFrame(canvas, modelInstance) {
  const predictions = await modelInstance.detect(canvas);
  
  // Filter by minimum confidence
  return predictions
    .filter((p) => p.score >= CONFIG.MIN_CONFIDENCE)
    .map((p) => ({
      class: p.class,
      score: p.score,
      bbox: p.bbox,
    }));
}

/**
 * Merge detections from multiple frames, removing duplicates
 * @param {Array<Array>} framesDetections
 * @returns {Array} Merged deduplicated detections
 */
function mergeDetections(framesDetections) {
  const seen = new Map();
  const all = [];
  
  for (const frameDetections of framesDetections) {
    for (const det of frameDetections) {
      const key = det.class;
      // Keep the highest confidence detection for each class
      if (!seen.has(key) || seen.get(key).score < det.score) {
        seen.set(key, det);
      }
      all.push(det);
    }
  }
  
  // Return unique classes with their best scores
  return Array.from(seen.values());
}

/**
 * Main analysis function
 * @param {File} videoFile - The uploaded video file
 * @param {Function} onProgress - Progress callback (0-100)
 * @returns {Promise<Object>} Analysis result
 */
export async function analyzeVideo(videoFile, onProgress) {
  if (!videoFile) {
    throw new Error('Video fayl tanlanmagan');
  }

  // Validate file type
  if (!videoFile.type.startsWith('video/')) {
    throw new Error('Faqat video fayllar qabul qilinadi');
  }

  // --- Step 1: Load AI Model ---
  onProgress?.(5, 'AI modeli yuklanmoqda...');
  
  let modelInstance;
  try {
    modelInstance = await getModel();
  } catch (err) {
    console.error('Model loading error:', err);
    throw new Error('AI modelini yuklashda xatolik yuz berdi. Iltimos, sahifani qayta yuklang.');
  }

  // --- Step 2: Load video into HTML element ---
  onProgress?.(15, 'Video yuklanmoqda...');
  
  const videoUrl = URL.createObjectURL(videoFile);
  const videoEl = document.createElement('video');
  videoEl.src = videoUrl;
  videoEl.crossOrigin = 'anonymous';
  
  // Wait for video metadata to load
  await new Promise((resolve, reject) => {
    videoEl.addEventListener('loadedmetadata', resolve);
    videoEl.addEventListener('error', () => reject(new Error('Video yuklanmadi')));
    videoEl.load();
  });

  const duration = videoEl.duration;
  const fps = 1 / CONFIG.FRAME_INTERVAL_SEC;
  const totalFrames = Math.min(
    Math.floor(duration * fps),
    CONFIG.MAX_FRAMES
  );

  // Build frame times (uniformly spaced)
  const frameTimes = [];
  for (let i = 0; i < totalFrames; i++) {
    const t = (i / totalFrames) * duration;
    frameTimes.push(t);
  }

  // --- Step 3: Extract and analyze frames ---
  onProgress?.(20, 'Video kadrlari tahlil qilinmoqda...');
  
  const allFrameDetections = [];
  
  for (let i = 0; i < frameTimes.length; i++) {
    const pct = 20 + Math.round((i / frameTimes.length) * 60);
    onProgress?.(pct, `Tahlil: ${i + 1}/${frameTimes.length} kadr...`);

    try {
      const canvas = await extractFrame(videoEl, frameTimes[i]);
      const detections = await detectFrame(canvas, modelInstance);
      allFrameDetections.push(detections);
      
      // Clean up canvas
      canvas.width = 0;
      canvas.height = 0;
    } catch (err) {
      console.warn(`Frame ${i} analysis failed:`, err);
      // Continue with next frame
    }
  }

  // Clean up
  URL.revokeObjectURL(videoUrl);
  videoEl.remove();

  // --- Step 4: Merge and analyze results ---
  onProgress?.(85, 'Natijalar tahlil qilinmoqda...');
  
  const mergedDetections = mergeDetections(allFrameDetections);
  const result = analyzeDetections(mergedDetections);

  // Add metadata
  result.totalFramesAnalyzed = allFrameDetections.length;
  result.totalDetectionsInFrames = allFrameDetections.reduce(
    (sum, f) => sum + f.length,
    0
  );
  result.uniqueObjectsDetected = mergedDetections.length;
  result.videoDuration = Math.round(duration);
  result.analysisTimestamp = new Date().toISOString();

  onProgress?.(100, "Tahlil yakunlandi! ✅");

  return result;
}

/**
 * Check if TensorFlow.js is available (WebGL/CPU backend)
 */
export async function isAIAvailable() {
  try {
    await tf.ready();
    const backend = tf.getBackend();
    return {
      available: true,
      backend,
      backendInfo: backend === 'webgl' ? 'GPU tezlashtirish' : 'CPU (sekinroq)',
    };
  } catch {
    return {
      available: false,
      backend: null,
      backendInfo: 'AI mavjud emas',
    };
  }
}
