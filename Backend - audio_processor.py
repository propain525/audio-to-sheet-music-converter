"""  
Audio processing module for extracting audio from video files  
and performing basic audio analysis  
"""
import os  
import subprocess  
import librosa  
import numpy as np  
from scipy import signal  
from config import Config
def extract_audio(video_path):  
"""  
Extract audio from video file using FFmpeg  
Returns path to extracted audio file  
"""  
audio_path = video_path.rsplit('.', 1)[0] + '.wav'

```
command = [
    Config.FFMPEG_PATH,
    '-i', video_path,
    '-ab', '160k',
    '-ac', '2',  # Stereo audio
    '-ar', str(Config.SAMPLE_RATE),  # Sample rate
    '-y',  # Overwrite output file if it exists
    audio_path
]

try:
    subprocess.run(command, check=True, capture_output=True)
    return audio_path
except subprocess.CalledProcessError as e:
    raise Exception(f"FFmpeg error: {e.stderr.decode()}")
```

def load_audio(audio_path):  
"""  
Load audio file using librosa  
Returns time series audio data and sample rate  
"""  
y, sr = librosa.load(audio_path, sr=Config.SAMPLE_RATE)  
return y, sr
def detect_note_onsets(y, sr):  
"""  
Detect note onset times in audio signal  
Returns list of onset times in seconds  
"""  
# Compute onset strength  
onset_env = librosa.onset.onset_strength(y=y, sr=sr)

```
# Detect onsets
onset_times = librosa.onset.onset_detect(
    onset_envelope=onset_env,
    sr=sr,
    units='time'
)

return onset_times
```

def detect_pitches(y, sr, onset_times):  
"""  
Detect pitches at each onset time  
Returns list of pitch frequencies  
"""  
pitches = []

```
for onset_time in onset_times:
    # Find the frame index corresponding to onset time
    frame_idx = int(onset_time * sr)
    
    # Define window around onset (50ms before, 100ms after)
    window_before = max(0, frame_idx - int(0.05 * sr))
    window_after = min(len(y), frame_idx + int(0.1 * sr))
    
    # Extract window
    window = y[window_before:window_after]
    
    if len(window) > 0:
        # Use YIN algorithm for pitch detection
        f0, voiced_flag, _ = librosa.pyin(
            window,
            fmin=librosa.note_to_hz('C2'),
            fmax=librosa.note_to_hz('C7'),
            sr=sr
        )
        
        # Take the median F0 value for the window
        valid_f0 = f0[voiced_flag]
        if len(valid_f0) > 0:
            pitch = np.median(valid_f0)
            pitches.append(pitch)
        else:
            pitches.append(0)  # No pitch detected
    else:
        pitches.append(0)

return pitches
```

def frequency_to_note(frequency):  
"""  
Convert frequency to musical note name and MIDI number  
"""  
if frequency == 0:  
return None, None

```
# Convert to MIDI number
midi_number = librosa.hz_to_midi(frequency)
note_number = round(midi_number)

# Get note name
note_name = librosa.midi_to_note(note_number, octave=True)

return note_name, note_number
```

def segment_notes(y, sr, onset_times, pitches):  
"""  
Segment audio into individual notes with durations  
Returns list of dictionaries containing note information  
"""  
notes = []

```
# Add end time as last onset
end_time = len(y) / sr
all_onsets = np.append(onset_times, end_time)

for i, onset_time in enumerate(onset_times):
    # Find pitch for this onset
    pitch_freq = pitches[i] if i < len(pitches) else 0
    note_name, midi_number = frequency_to_note(pitch_freq)
    
    # Calculate duration until next onset
    duration = all_onsets[i + 1] - onset_time
    
    if note_name:
        notes.append({
            'start_time': float(onset_time),
            'duration': float(duration),
            'pitch': note_name,
            'midi_number': int(midi_number),
            'frequency': float(pitch_freq)
        })

return notes
```