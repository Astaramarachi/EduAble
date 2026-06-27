/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VoiceRecognitionOptions {
  onResult: (text: string) => void;
  onEnd?: () => void;
  onError?: (friendlyError: string, originalErrorEvent?: any) => void;
  onStart?: () => void;
}

export const isVoiceRecognitionSupported = (): boolean => {
  try {
    if (typeof window === 'undefined') return false;
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    return !!SpeechRecognition;
  } catch (e) {
    return false;
  }
};

export const speakContent = (text: string) => {
  try {
    if (typeof window === 'undefined' || !window.speechSynthesis || !('SpeechSynthesisUtterance' in window)) return;
    
    // Cancel any existing speech
    window.speechSynthesis.cancel();
    
    const cleanText = text.replace(/<[^>]*>/g, '').trim();
    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('Speech synthesis failed:', err);
  }
};

export const stopSpeech = () => {
  try {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  } catch (err) {
    console.warn('Stop speech failed:', err);
  }
};

export const startVoiceRecognition = (
  onResult: (text: string) => void, 
  onEnd?: () => void,
  optionsOrOnError?: ((err: string) => void) | VoiceRecognitionOptions
) => {
  let SpeechRecognition: any = null;
  try {
    if (typeof window !== 'undefined') {
      // @ts-ignore - SpeechRecognition is still prefixed in some browsers
      SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    }
  } catch (e) {
    console.warn('Failed to access SpeechRecognition API:', e);
  }
  
  if (!SpeechRecognition) {
    const errorMsg = 'Speech Recognition is not supported in this browser. Please use Google Chrome, Microsoft Edge, or Safari.';
    if (typeof optionsOrOnError === 'object' && optionsOrOnError.onError) {
      optionsOrOnError.onError(errorMsg);
    } else if (typeof optionsOrOnError === 'function') {
      optionsOrOnError(errorMsg);
    }
    return null;
  }

  let recognition: any;
  try {
    recognition = new SpeechRecognition();
  } catch (err) {
    console.error('Failed to instantiate SpeechRecognition:', err);
    const errorMsg = 'Failed to initialize speech recognition.';
    if (typeof optionsOrOnError === 'object' && optionsOrOnError.onError) {
      optionsOrOnError.onError(errorMsg);
    } else if (typeof optionsOrOnError === 'function') {
      optionsOrOnError(errorMsg);
    }
    return null;
  }
  // Set parameters
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.lang = 'en-US';

  // Extract handlers
  let handleResult = onResult;
  let handleEnd = onEnd;
  let handleStart: (() => void) | undefined;
  let handleError: ((friendlyError: string, errEvent?: any) => void) | undefined;

  if (typeof optionsOrOnError === 'object') {
    if (optionsOrOnError.onResult) handleResult = optionsOrOnError.onResult;
    if (optionsOrOnError.onEnd) handleEnd = optionsOrOnError.onEnd;
    handleStart = optionsOrOnError.onStart;
    handleError = optionsOrOnError.onError;
  } else if (typeof optionsOrOnError === 'function') {
    handleError = (msg) => {
      optionsOrOnError(msg);
    };
  }

  recognition.onstart = () => {
    if (handleStart) handleStart();
  };

  recognition.onresult = (event: any) => {
    if (event.results && event.results[0] && event.results[0][0]) {
      const transcript = event.results[0][0].transcript;
      handleResult(transcript);
    }
  };

  recognition.onerror = (event: any) => {
    console.error('Speech Recognition Error Event:', event);
    let friendlyError = 'An error occurred during speech recognition.';
    
    if (event.error === 'not-allowed') {
      friendlyError = 'Microphone access is blocked or denied. Please grant microphone permissions in your browser address bar/settings to use this feature.';
    } else if (event.error === 'no-speech') {
      friendlyError = 'No speech was detected. Please try speaking again closer to your microphone.';
    } else if (event.error === 'network') {
      friendlyError = 'Network connection issue occurred during speech recognition.';
    } else if (event.error === 'aborted') {
      friendlyError = 'Recording was stopped.';
    }

    if (handleError) {
      handleError(friendlyError, event);
    }
  };

  if (handleEnd) {
    recognition.onend = handleEnd;
  }

  try {
    recognition.start();
  } catch (err: any) {
    console.error('Error starting recognition:', err);
    if (handleError) {
      handleError('Failed to initialize microphone.', err);
    }
  }

  return recognition;
};
