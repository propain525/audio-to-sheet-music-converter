"""  
Configuration settings for the Audio-to-Sheet Music Converter  
"""
import os
class Config:  
# File upload settings  
UPLOAD_FOLDER = os.path.join(os.path.dirname(**file**), 'uploads')  
RESULTS_FOLDER = os.path.join(os.path.dirname(**file**), 'results')  
MAX_CONTENT_LENGTH = 1024 * 1024 * 1024 # 1GB max file size

```
# FFmpeg path (adjust based on system)
FFMPEG_PATH = 'ffmpeg'  # Assumes ffmpeg is in system PATH

# Model paths
MODELS_FOLDER = os.path.join(os.path.dirname(__file__), 'models')
PITCH_DETECTION_MODEL = os.path.join(MODELS_FOLDER, 'pitch_detection_model.h5')
ONSET_DETECTION_MODEL = os.path.join(MODELS_FOLDER, 'onset_detection_model.h5')

# Audio processing settings
SAMPLE_RATE = 22050
FRAME_LENGTH = 2048
HOP_LENGTH = 512
```