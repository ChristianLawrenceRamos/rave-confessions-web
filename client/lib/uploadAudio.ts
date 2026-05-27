import { supabase } from './supabase';

export async function uploadAudio(audioBlob: Blob, userId: string): Promise<{ path: string; url: string }> {
  try {
    // Generate unique filename with timestamp
    const timestamp = Date.now();
    const path = `user/${userId}/${timestamp}.webm`;
    
    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('confess-audio')
      .upload(path, audioBlob, {
        contentType: 'audio/webm',
        upsert: false
      });

    if (error) {
      console.error('Upload error:', error);
      throw new Error(`Upload failed: ${error.message}`);
    }

    // Get public URL
    const { data: publicUrlData } = supabase.storage
      .from('confess-audio')
      .getPublicUrl(path);

    return {
      path: data.path,
      url: publicUrlData.publicUrl
    };
  } catch (error) {
    console.error('Audio upload error:', error);
    throw error;
  }
}

export async function deleteAudio(path: string): Promise<void> {
  try {
    const { error } = await supabase.storage
      .from('confess-audio')
      .remove([path]);

    if (error) {
      console.error('Delete error:', error);
      throw new Error(`Delete failed: ${error.message}`);
    }
  } catch (error) {
    console.error('Audio delete error:', error);
    throw error;
  }
}
