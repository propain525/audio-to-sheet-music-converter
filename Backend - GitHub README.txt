# Audio-to-Sheet Music Converter

A web application that converts MP4 video files containing musical performances into editable sheet music. This tool uses advanced audio processing and machine learning techniques to transcribe video content into musical notation.

## Features

*   **Video Processing**: Extracts audio from MP4, AVI, MOV, MKV files using FFmpeg
    
*   **Audio Analysis**: Uses Librosa for pitch detection and onset analysis
    
*   **Machine Learning**: Enhanced transcription using TensorFlow/Keras models
    
*   **Sheet Music Generation**: Creates MusicXML, MIDI, and PDF outputs using Music21
    
*   **Web Interface**: User-friendly interface for uploading and editing transcriptions
    

## Technical Stack

*   **Backend**: Python/Flask
    
*   **Audio Processing**: LibROSA, FFmpeg
    
*   **Machine Learning**: TensorFlow/Keras, Scikit-learn
    
*   **Music Processing**: Music21
    
*   **Frontend**: HTML5, CSS3, JavaScript (jQuery + Bootstrap)
    
*   **Container**: Docker
    

## Installation

### Prerequisites

*   Python 3.8+
    
*   FFmpeg
    
*   LilyPond (optional, for PDF export)
    

### Setup

1.  Clone this repository:
    
    ```bash
    git clone https://github.com/USERNAME/audio-to-sheet-music-converter.git
    cd audio-to-sheet-music-converter
    ```
    
2.  Create and activate a virtual environment:
    
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```
    
3.  Install dependencies:
    
    ```bash
    pip install -r requirements.txt
    ```
    
4.  Run the application:
    
    ```bash
    python app.py
    ```
    
5.  Open your browser and navigate to `http://localhost:5000`
    

## Docker Deployment

Build and run the Docker container:

```bash
docker build -t audio-to-sheet-music-converter .
docker run -p 5000:5000 audio-to-sheet-music-converter
```

## Usage

1.  Upload a video file containing musical performance
    
2.  Wait for processing to complete
    
3.  Review and edit the transcribed sheet music
    
4.  Export in your preferred format (MusicXML, MIDI, or PDF)
    

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

*   [LibROSA](https://librosa.org/) for audio analysis tools
    
*   [Music21](https://web.mit.edu/music_cnt//362/lib/python2.7/music21/) for music processing
    
*   [FFmpeg](https://ffmpeg.org/) for multimedia processing