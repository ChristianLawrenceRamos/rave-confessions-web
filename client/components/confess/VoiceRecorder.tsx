import React, { useState, useRef } from 'react';
import { Mic, Square } from 'lucide-react';

interface VoiceRecorderProps {
  onRecorded: (uri: string) => void;
  className?: string;
}

export function VoiceRecorder({ onRecorded, className }: VoiceRecorderProps) {
  const [recording, setRecording] = useState<MediaRecorder | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];

      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioBlob(blob);
        setAudioUrl(url);
        onRecorded(url);
        
        // Stop all tracks to release microphone
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setRecording(mediaRecorder);
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (recording && isRecording) {
      recording.stop();
      setRecording(null);
      setIsRecording(false);
    }
  };

  const clearRecording = () => {
    setAudioBlob(null);
    setAudioUrl(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
  };

  return (
    <div className={`space-y-3 ${className || ''}`}>
      {!audioUrl ? (
        <button
          onMouseDown={startRecording}
          onMouseUp={stopRecording}
          onTouchStart={startRecording}
          onTouchEnd={stopRecording}
          className={`w-full touch-target flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-colors ${
            isRecording
              ? 'bg-danger text-white border-danger'
              : 'bg-surface border-stroke hover:bg-stroke/50 text-text-primary'
          }`}
        >
          {isRecording ? (
            <>
              <Square className="h-5 w-5" />
              <span>Release to Stop</span>
            </>
          ) : (
            <>
              <Mic className="h-5 w-5" />
              <span>Hold to Record</span>
            </>
          )}
        </button>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-surface border border-stroke rounded-xl">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-text-secondary">Recording saved</span>
            </div>
            <button
              onClick={clearRecording}
              className="text-xs text-text-tertiary hover:text-text-primary transition-colors"
            >
              Clear
            </button>
          </div>
          <audio controls className="w-full">
            <source src={audioUrl} type="audio/webm" />
            Your browser does not support the audio element.
          </audio>
        </div>
      )}
    </div>
  );
}
