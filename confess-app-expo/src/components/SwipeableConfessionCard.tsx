import React, { useRef, useState } from 'react';
import { View, PanGestureHandler, Animated, Text } from 'react-native';
import { PanGestureHandlerGestureEvent, State } from 'react-native-gesture-handler';
import ConfessionCard from './ConfessionCard';
import { SwipeableConfessionCardProps } from '../types';
import { useTime } from '../hooks/useTime';

export default function SwipeableConfessionCard({
  confession,
  onSwipeLeft,
  onSwipeRight,
  onDoubleTap,
  onVote,
  onReport,
  isActive,
  className
}: SwipeableConfessionCardProps) {
  const { isDemonActive } = useTime();
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const [isDragging, setIsDragging] = useState(false);

  const handleGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX, translationY: translateY } }],
    { useNativeDriver: true }
  );

  const handleStateChange = (event: PanGestureHandlerGestureEvent) => {
    const { state, translationX, translationY } = event.nativeEvent;

    if (state === State.BEGAN) {
      setIsDragging(true);
    } else if (state === State.ACTIVE) {
      // Scale down slightly while dragging
      scale.setValue(0.95);
    } else if (state === State.END) {
      setIsDragging(false);
      
      const absTranslationX = Math.abs(translationX);
      const absTranslationY = Math.abs(translationY);
      
      // Determine if it's a swipe based on threshold
      if (absTranslationX > 100 && absTranslationX > absTranslationY * 2) {
        if (translationX > 0) {
          // Swipe right - like
          onSwipeRight();
          handleSwipeAnimation('right');
        } else {
          // Swipe left - dislike
          onSwipeLeft();
          handleSwipeAnimation('left');
        }
      } else {
        // Return to center
        handleReturnAnimation();
      }
    }
  };

  const handleSwipeAnimation = (direction: 'left' | 'right') => {
    const toValue = direction === 'right' ? 300 : -300;
    
    Animated.parallel([
      Animated.timing(translateX, {
        toValue,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 0.8,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Reset values after animation
      translateX.setValue(0);
      translateY.setValue(0);
      scale.setValue(1);
      opacity.setValue(1);
    });
  };

  const handleReturnAnimation = () => {
    Animated.parallel([
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }),
    ]).start();
  };

  const handleDoubleTap = () => {
    onDoubleTap();
    
    // Quick scale animation for feedback
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Calculate rotation based on horizontal translation
  const rotate = translateX.interpolate({
    inputRange: [-300, 0, 300],
    outputRange: ['-15deg', '0deg', '15deg'],
    extrapolate: 'clamp',
  });

  // Calculate overlay opacity based on translation
  const leftOverlayOpacity = translateX.interpolate({
    inputRange: [-300, -100],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const rightOverlayOpacity = translateX.interpolate({
    inputRange: [100, 300],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  if (!isActive) {
    return null;
  }

  return (
    <View className={`flex-1 ${className || ''}`}>
      <PanGestureHandler
        onGestureEvent={handleGestureEvent}
        onHandlerStateChange={handleStateChange}
      >
        <Animated.View
          style={{
            transform: [
              { translateX },
              { translateY },
              { scale },
              { rotate },
            ],
            opacity,
          }}
          className="flex-1"
        >
          <ConfessionCard
            confession={confession}
            onVote={onVote}
            onReport={onReport}
            onDoubleTap={handleDoubleTap}
            isAuthor={confession.ownerId === 'current-user'}
          />

          {/* Swipe Overlays */}
          {isDragging && (
            <>
              {/* Left overlay (dislike) */}
              <Animated.View
                style={{
                  opacity: leftOverlayOpacity,
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(220, 38, 38, 0.2)',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 20,
                }}
              >
                <Text className="text-danger text-6xl font-bold">💔</Text>
                <Text className="text-danger text-lg font-semibold mt-2">NOPE</Text>
              </Animated.View>

              {/* Right overlay (like) */}
              <Animated.View
                style={{
                  opacity: rightOverlayOpacity,
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(34, 197, 94, 0.2)',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 20,
                }}
              >
                <Text className="text-success text-6xl font-bold">❤️</Text>
                <Text className="text-success text-lg font-semibold mt-2">LIKE</Text>
              </Animated.View>
            </>
          )}
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
}
