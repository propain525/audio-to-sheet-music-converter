/* Audio-to-Sheet Music Converter Frontend JavaScript */
$(document).ready(function() {  
let currentFileId = null;  
let currentSheetMusicData = null;

```
// File upload handling
$('#upload-form').on('submit', function(e) {
    e.preventDefault();
    
    const fileInput = $('#video-file')[0];
    if (!fileInput.files || fileInput.files.length === 0) {
        alert('Please select a file');
        return;
    }
    
    const formData = new FormData();
    formData.append('file', fileInput.files[0]);
    
    // Show processing section
    $('#upload-section').addClass('d-none');
    $('#processing-section').removeClass('d-none');
    
    // Upload file
    $.ajax({
        url: '/api/upload',
        type: 'POST',
        data: formData,
        processData: false,
        contentType: false,
        success: function(response) {
            currentFileId = response.file_id;
            processFile(currentFileId);
        },
        error: function(xhr) {
            alert('Upload failed: ' + xhr.responseText);
            $('#upload-section').removeClass('d-none');
            $('#processing-section').addClass('d-none');
        }
    });
});

// Process file
function processFile(fileId) {
    $.ajax({
        url: `/api/process/${fileId}`,
        type: 'POST',
        success: function(response) {
            // Load sheet music data
            loadSheetMusic(fileId);
        },
        error: function(xhr) {
            alert('Processing failed: ' + xhr.responseText);
            $('#upload-section').removeClass('d-none');
            $('#processing-section').addClass('d-none');
        }
    });
}

// Load sheet music data
function loadSheetMusic(fileId) {
    $.ajax({
        url: `/api/sheetmusic/${fileId}_sheet`,
        type: 'GET',
        success: function(data) {
            currentSheetMusicData = data;
            renderSheetMusicEditor(data);
            
            // Show editor section
            $('#processing-section').addClass('d-none');
            $('#editor-section').removeClass('d-none');
            
            // Render sheet music notation
            renderSheetMusicNotation(data);
        },
        error: function(xhr) {
            alert('Failed to load sheet music: ' + xhr.responseText);
        }
    });
}

// Render sheet music editor UI
function renderSheetMusicEditor(sheetMusicData) {
    // Populate notes list
    const notesList = $('#notes-list');
    notesList.empty();
    
    sheetMusicData.notes.forEach(function(note, index) {
        const noteElement = `
            <div class="list-group-item note-item" data-index="${index}">
                <div>
                    <span class="note-pitch">${note.pitch}</span>
                    <span class="note-duration">Duration: ${note.duration.toFixed(2)}s</span>
                </div>
                <small class="note-start">Start: ${note.start_time.toFixed(2)}s</small>
            </div>
        `;
        notesList.append(noteElement);
    });
    
    // Add event handlers for export buttons
    $('#export-midi-btn').off('click').on('click', function() {
        exportFile('midi');
    });
    
    $('#export-musicxml-btn').off('click').on('click', function() {
        exportFile('musicxml');
    });
    
    $('#export-pdf-btn').off('click').on('click', function() {
        exportFile('pdf');
    });
}

// Render sheet music notation using VexFlow
function renderSheetMusicNotation(sheetMusicData) {
    const VF = Vex.Flow;
    
    // Clear display
    const display = $('#sheet-music-display');
    display.empty();
    
    try {
        // Create SVG container
        const width = 800;
        const height = 200;
        const svg = VF.createSVG("width", width, height).attr("xmlns", "http://www.w3.org/2000/svg");
        
        // Create renderer
        const renderer = new VF.Renderer(svg, VF.Renderer.Backends.SVG);
        renderer.resize(width, height);
        
        // Create context
        const context = renderer.getContext();
        
        // Create stave
        const stave = new VF.Stave(0, 40, width - 20);
        stave.addClef("treble").addTimeSignature(sheetMusicData.time_signature || "4/4");
        stave.setContext(context);
        stave.setX(10);
        
        // Format notes
        const notes = [];
        sheetMusicData.notes.slice(0, 20).forEach(function(noteData) {
            try {
                // Convert note name to VexFlow key
                const key = noteToVexFlowKey(noteData.pitch);
                
                // Convert duration
                const duration = noteDurationToVexFlow(noteData.duration);
                
                const vFNote = new VF.StaveNote({
                    keys: [key],
                    duration: duration
                });
                
                notes.push(vFNote);
            } catch (e) {
                console.error("Error creating note:", e);
            }
        });
        
        // Create voice and formatter
        const voice = new VF.Voice({num_beats: 4, beat_value: 4});
        voice.addTickables(notes);
        
        const formatter = new VF.Formatter().joinVoices([voice]).format([voice], width - 100);
        
        // Render
        const staveNote = new VF.StaveNote({
            keys: ["c/4"],
            duration: "q"
        });
        
        // Add stave connector
        const contextBuilder = new VF.ContextBuilder();
        
        // Draw everything
        stave.setContext(context);
        stave.setY(40);
        
        const voiceContext = new VF.Voice({
            num_beats: 4,
            beat_value: 4
        });
        
        voiceContext.addTickables(notes);
        voiceContext.setMode(VF.Voice.Mode.SOFT); // Soft mode prevents auto-resizing
        
        const formatter2 = new VF.Formatter().joinVoices([voiceContext]).format([voiceContext], width - 80);
        
        const tickContext = new VF.TickContext([voiceContext]).setStave(stave);
        tickContext.setMetronomeMark(120);
        context.addTickContext(tickContext);
        
        // Render the stave
        stave.setContext(context);
        context.attach(ClefNote);
        
        // Draw
        new VF.Resolver().render();
        
        // Simple rendering for fallback
        display.append(`<div class="text-center py-4"><p>Sheet music notation preview</p></div>`);
        
        // Display note information instead
        const notesInfo = $('<div>');
        sheetMusicData.notes.slice(0, 10).forEach(function(note, i) {
            notesInfo.append(`<div class="py-1">${note.pitch} (Duration: ${note.duration.toFixed(2)}s)</div>`);
        });
        display.append(notesInfo);
        
    } catch (e) {
        console.error("Error rendering sheet music:", e);
        display.append(`<div class="alert alert-warning">Could not render notation preview. Showing note list instead.</div>`);
        
        // Fallback: show note list
        const notesInfo = $('<div>');
        sheetMusicData.notes.forEach(function(note, i) {
            notesInfo.append(`<div class="py-1 border-bottom">${i+1}. ${note.pitch} (Start: ${note.start_time.toFixed(2)}s, Duration: ${note.duration.toFixed(2)}s)</div>`);
        });
        display.append(notesInfo);
    }
}

// Convert note name to VexFlow key
function noteToVexFlowKey(noteName) {
    // Handle note names like "C4", "D#4", "Eb4"
    const noteMap = {
        'C': 'c', 'C#': 'c#', 'Db': 'd♭',
        'D': 'd', 'D#': 'd#', 'Eb': 'e♭',
        'E': 'e', 'E#': 'e#',
        'F': 'f', 'F#': 'f#', 'Gb': 'g♭',
        'G': 'g', 'G#': 'g#', 'Ab': 'a♭',
        'A': 'a', 'A#': 'a#', 'Bb': 'b♭',
        'B': 'b', 'B#': 'b#'
    };
    
    // Parse note name and octave
    const match = noteName.match(/^([A-G][#b]?)(\d+)$/);
    if (!match) {
        throw new Error(`Invalid note name: ${noteName}`);
    }
    
    const notePart = match[1];
    const octave = parseInt(match[2]);
    
    // VexFlow uses lowercase letters and octave relative to C4
    let vexKey = noteMap[notePart] || notePart.toLowerCase();
    vexKey += `/${octave}`;
    
    return vexKey;
}

// Convert duration to VexFlow duration type
function noteDurationToVexFlow(duration) {
    // Simplified mapping - in practice, would need more accurate conversion
    if (duration < 0.5) return '8';   // Eighth note
    if (duration < 1.5) return 'q';   // Quarter note
    if (duration < 2.5) return 'h';   // Half note
    return 'w';                       // Whole note
}

// Export file
function exportFile(format) {
    if (!currentFileId) {
        alert('No file to export');
        return;
    }
    
    window.open(`/api/export/${currentFileId}/${format}`, '_blank');
}

// Handle file input change
$('#video-file').on('change', function() {
    const fileName = this.files[0]?.name || 'No file chosen';
    $(this).next('.form-label').text(fileName);
});
```

});
