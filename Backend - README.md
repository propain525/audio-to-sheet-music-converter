# Audio-to-Sheet Music Converter

A web application that converts MP4 video files containing musical performances into editable sheet music.

## Features

*   **Video Processing**: Extracts audio from MP4 files using FFmpeg
    
*   **Audio Analysis**: Uses Librosa for pitch detection and onset analysis
    
*   **Machine Learning**: Enhanced transcription using TensorFlow models
    
*   **Sheet Music Generation**: Creates MusicXML, MIDI, and PDF outputs
    
*   **Web Interface**: User-friendly interface for uploading and editing transcriptions
    

## Architecture

```
Frontend (React/Vue.js) 
    ↓
Flask API Server
    ↓
Audio Processor (LibROSA, FFmpeg)
    ↓
ML Transcriber (TensorFlow)
    ↓
Sheet Music Generator (Music21)
    ↓
Export Formats (MusicXML, MIDI, PDF)
```

## Core Components

### 1. Audio Processing (`audio_processor.py`)

*   `extract_audio()`: Extract audio track from video file
    
*   `load_audio()`: Load audio file and resample
    
*   `detect_note_onsets()`: Detect note start times
    
*   `detect_pitches()`: Estimate pitch frequencies using YIN algorithm
    
*   `frequency_to_note()`: Convert frequencies to musical notes
    
*   `segment_notes()`: Segment audio into individual notes with durations
    

### 2. Machine Learning Transcriber (`ml_transcriber.py`)

*   `MLTranscriber Class`: Enhanced transcription with ML models
    
*   `ml_onset_detection()`: Improved onset detection with neural networks
    
*   `ml_pitch_detection()`: Accurate pitch estimation using trained models
    
*   `detect_polyphony()`: Handle multiple simultaneous notes
    
*   `estimate_tempo()`: Determine timing from audio signal
    
*   `detect_key_signature()`: Identify musical key
    

### 3. Sheet Music Generator (`sheet_music_generator.py`)

*   `generate_sheet_music()`: Create Music21 Score objects
    
*   `group_notes_into_measures()`: Organize notes into measures
    
*   `export_musicxml()`: Generate MusicXML files
    
*   `export_midi()`: Generate MIDI files
    
*   `export_pdf()`: Generate printable PDF sheet music
    

### 4. Web Application (`app.py`)

*   Flask REST API endpoints:
    *   `POST /api/upload`: Upload video files
        
    *   `POST /api/process/<file_id>`: Process uploaded files
        
    *   `GET /api/export/<file_id>/<format>`: Export sheet music
        
    *   `GET /api/sheetmusic/<sheet_music_id>`: Retrieve transcription data
        
    *   `PUT /api/sheetmusic/<sheet_music_id>`: Update transcription
        

## Limitations

1.  **Monophonic Focus**: Current implementation primarily handles single-instrument melodies
    
2.  **Accuracy**: Transcription accuracy depends on audio quality and instrument type
    
3.  **Processing Time**: May take several minutes for longer videos
    
4.  **System Dependencies**: Requires FFmpeg and LilyPond installations
    

## Future Enhancements

- [ ] Support for polyphonic music transcription
- [ ] Multiple instrument classification
- [ ] Real-time processing capabilities
- [ ] Integration with online model repositories for continuous improvement
- [ ] User authentication and cloud storage integration