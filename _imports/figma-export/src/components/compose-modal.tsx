import React, { useState, useEffect } from 'react';
import { X, Mic, Square, Play, Pause, AudioWaveform } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';

interface ComposeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (
    content: string, 
    category: string, 
    hasVoice?: boolean, 
    voiceEffect?: 'none' | 'reverb' | 'pitch-up' | 'echo',
    voiceDuration?: number
  ) => void;
  categories: string[];
  venueScope: 'inside' | 'outside';
}

export function ComposeModal({ isOpen, onClose, onSubmit, categories, venueScope }: ComposeModalProps) {
  const [content, setContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecording, setHasRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceEffect, setVoiceEffect] = useState<'none' | 'reverb' | 'pitch-up' | 'echo'>('none');
  const [isSpeechToText, setIsSpeechToText] = useState(false);

  // Recording timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // Auto-play simulation
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isPlaying) {
      timeout = setTimeout(() => {
        setIsPlaying(false);
      }, recordingDuration * 1000);
    }
    return () => clearTimeout(timeout);
  }, [isPlaying, recordingDuration]);

  const handleStartRecording = () => {
    setIsRecording(true);
    setRecordingDuration(0);
    setHasRecording(false);
    toast.info('Recording started 🎤', {
      description: 'Speak your confession...'
    });
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setHasRecording(true);
    toast.success('Recording saved!', {
      description: 'You can now play it back or add effects.'
    });
  };

  const handleStartSpeechToText = () => {
    setIsSpeechToText(true);
    toast.info('Listening... 🎧', {
      description: 'Speak now to convert to text'
    });
    // Simulate speech-to-text
    setTimeout(() => {
      const sampleText = "This is a simulated speech-to-text confession...";
      setContent(prev => prev + (prev ? ' ' : '') + sampleText);
      setIsSpeechToText(false);
      toast.success('Speech converted to text!');
    }, 2000);
  };

  const handleDeleteRecording = () => {
    setHasRecording(false);
    setRecordingDuration(0);
    setIsPlaying(false);
  };

  const handleSubmit = () => {
    if (content.trim() && selectedCategory) {
      onSubmit(
        content.trim(), 
        selectedCategory, 
        hasRecording, 
        hasRecording ? voiceEffect : undefined,
        hasRecording ? recordingDuration : undefined
      );
      handleReset();
      onClose();
    }
  };

  const handleReset = () => {
    setContent('');
    setSelectedCategory('');
    setHasRecording(false);
    setRecordingDuration(0);
    setIsRecording(false);
    setIsPlaying(false);
    setVoiceEffect('none');
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Generate waveform animation
  const waveformBars = Array.from({ length: 30 }, (_, i) => {
    const height = isRecording ? 20 + Math.random() * 60 : 30;
    return height;
  });

  return (
    <Sheet open={isOpen} onOpenChange={handleClose}>
      <SheetContent side="bottom" className="h-[90vh] rounded-t-xl">
        <SheetHeader className="space-y-2 mb-4">
          <div className="flex items-center justify-between">
            <SheetTitle>New Confession</SheetTitle>
            <Button variant="ghost" size="sm" onClick={handleClose} className="h-6 w-6 p-0">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            {venueScope === 'inside' 
              ? 'Posting to Inside the Venue: Raves & Concerts'
              : 'Posting to Outside the Venue — choose a category below'
            }
          </p>
          <p className="text-xs text-muted-foreground">
            No names, no doxxing, be kind. Heavy moderation enforced.
          </p>
        </SheetHeader>

        <div className="space-y-4 flex flex-col h-[calc(100%-140px)] overflow-y-auto">
          {/* Category Selection */}
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Category</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Voice Recording Section */}
          <div className="space-y-3 p-4 bg-muted/50 rounded-lg border">
            <div className="flex items-center justify-between">
              <label className="text-sm">Voice Confession</label>
              {hasRecording && (
                <Badge variant="secondary" className="text-xs">
                  {formatTime(recordingDuration)}
                </Badge>
              )}
            </div>

            {/* Recording/Playback Controls */}
            <div className="flex items-center gap-2">
              {!hasRecording && !isRecording && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleStartRecording}
                    className="flex-1"
                  >
                    <Mic className="h-4 w-4 mr-2" />
                    Record Voice
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleStartSpeechToText}
                    disabled={isSpeechToText}
                    className="flex-1"
                  >
                    <AudioWaveform className="h-4 w-4 mr-2" />
                    {isSpeechToText ? 'Listening...' : 'Speech-to-Text'}
                  </Button>
                </>
              )}

              {isRecording && (
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={handleStopRecording}
                  className="flex-1"
                >
                  <Square className="h-4 w-4 mr-2 fill-current" />
                  Stop Recording ({formatTime(recordingDuration)})
                </Button>
              )}

              {hasRecording && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleDeleteRecording}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </>
              )}
            </div>

            {/* Waveform Visualization */}
            {(isRecording || hasRecording) && (
              <div className="flex items-center gap-0.5 h-16 bg-background rounded p-2">
                {waveformBars.map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-primary/60 rounded-full transition-all duration-100"
                    style={{
                      height: `${height}%`,
                      opacity: isRecording ? 0.8 : isPlaying ? 0.8 : 0.3,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Voice Effect Selection */}
            {hasRecording && (
              <div className="space-y-2">
                <label className="text-xs text-muted-foreground">Add DJ Effect (Optional)</label>
                <Select value={voiceEffect} onValueChange={(value: any) => setVoiceEffect(value)}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="reverb">🎚️ Reverb</SelectItem>
                    <SelectItem value="pitch-up">🎵 Pitch Up</SelectItem>
                    <SelectItem value="echo">🔊 Echo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {/* Content Input */}
          <div className="space-y-2 flex-1 flex flex-col">
            <label className="text-sm text-muted-foreground">Your confession (optional if you added voice)</label>
            <Textarea
              placeholder="I confess..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="flex-1 resize-none min-h-[150px]"
              maxLength={1000}
            />
            <div className="text-xs text-muted-foreground text-right">
              {content.length}/1000
            </div>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={(!content.trim() && !hasRecording) || !selectedCategory}
            className="w-full"
          >
            Post Confession
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
