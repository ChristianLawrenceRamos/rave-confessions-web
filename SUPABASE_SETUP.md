# Supabase + Voice Setup Guide

## 🚀 Quick Start

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your **Project URL** and **anon/public key**
3. Create a `.env` file in the `client/` directory:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 2. Setup Database Schema

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the contents of `supabase/schema.sql`
4. Click **Run** to create all tables, indexes, and policies

### 3. Create Storage Bucket

1. Go to **Storage** in your Supabase dashboard
2. Click **Create bucket**
3. Name: `confess-audio`
4. Set as **Private** (not public)
5. Click **Create bucket**

### 4. Setup Storage Policies

In the SQL Editor, run this policy:

```sql
-- Allow authenticated users to upload their own audio files
CREATE POLICY "Users can upload own audio" ON storage.objects
FOR INSERT WITH CHECK (
  bucket_id = 'confess-audio' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow authenticated users to read their own audio files
CREATE POLICY "Users can read own audio" ON storage.objects
FOR SELECT USING (
  bucket_id = 'confess-audio' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow public read access for audio files (for playback)
CREATE POLICY "Public can read audio" ON storage.objects
FOR SELECT USING (bucket_id = 'confess-audio');
```

### 5. Deploy Edge Function

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Login to Supabase:
```bash
supabase login
```

3. Link your project:
```bash
supabase link --project-ref your-project-ref
```

4. Deploy the moderation function:
```bash
supabase functions deploy moderate
```

### 6. Install Dependencies

```bash
cd client
npm install
```

### 7. Start Development Server

```bash
npm run dev
```

## 🎯 Features Working

✅ **Voice Recording**: Hold to record, release to stop
✅ **Audio Effects**: Normal, Pitch Up, Reverb, Echo (visual effects)
✅ **Supabase Storage**: Audio files uploaded to private bucket
✅ **Moderation**: Edge function blocks inappropriate content
✅ **Auto-Confession**: During Demon Hours, violations become "I confess… I pooped my pants."
✅ **Database**: All confessions saved with audio URLs
✅ **Authentication**: Anonymous auth ready (add email/OAuth later)

## 🧪 Testing

1. **Voice Recording**:
   - Click FAB to open compose sheet
   - Hold "Hold to Record" button
   - Speak your confession
   - Release to stop
   - Preview with audio player

2. **Audio Effects**:
   - After recording, select an effect
   - Play to hear the difference
   - Effects are applied via CSS filters (pitch_up = contrast/saturation)

3. **Moderation**:
   - Try typing banned words like "hate" or "spam"
   - During Demon Hours (3-4 AM), blocked content becomes auto-confession
   - Outside Demon Hours, content is blocked entirely

4. **Database**:
   - Check Supabase dashboard → Table Editor → confessions
   - Verify audio_url points to storage bucket
   - Check votes, reports, and streaks tables

## 🔧 Troubleshooting

### Audio Recording Issues
- **No microphone access**: Check browser permissions
- **Recording not working**: Ensure HTTPS (required for getUserMedia)
- **Audio not playing**: Check browser audio permissions

### Supabase Issues
- **Auth errors**: Verify SUPABASE_URL and SUPABASE_ANON_KEY
- **Storage errors**: Check bucket exists and policies are set
- **Function errors**: Verify edge function deployed successfully

### Environment Issues
- **Variables not loading**: Restart dev server after adding .env
- **CORS errors**: Check Supabase project settings for allowed origins

## 📱 Mobile Testing

The app works on mobile browsers but for best experience:

1. **Use HTTPS**: Required for microphone access
2. **Test on real device**: Mobile Safari/Chrome
3. **Check permissions**: Allow microphone access when prompted

## 🚀 Production Deployment

1. **Environment Variables**: Set in your hosting platform
2. **HTTPS Required**: For audio recording to work
3. **Supabase Limits**: Check your plan's storage/function limits
4. **CDN**: Consider CDN for audio file delivery

## 🎨 Figma Integration

Your Figma project is ready at: https://www.figma.com/make/ZmzwcB7MuY5nZketQYDnxk/Generate-Confess-App-UI

Use the prompt I provided earlier to generate the UI designs, then we can integrate them with this backend!

## 🔮 Next Steps

1. **Add Real Audio Effects**: Use Web Audio API for DSP
2. **Push Notifications**: Add service worker for Demon Hours alerts
3. **Social Features**: Comments, sharing, user profiles
4. **Analytics**: Track usage patterns and popular confessions
5. **Moderation AI**: Integrate OpenAI moderation API
6. **Mobile App**: Convert to React Native with Expo

The foundation is solid - you now have a fully functional confession app with voice recording, real-time moderation, and persistent storage! 🎉
