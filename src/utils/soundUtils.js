/**
 * Generate and play a success sound notification
 */
export const playSuccessSound = () => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Create a pleasant success chime sound
    const now = audioContext.currentTime;
    
    // First note (higher frequency)
    const osc1 = audioContext.createOscillator();
    const gain1 = audioContext.createGain();
    osc1.connect(gain1);
    gain1.connect(audioContext.destination);
    osc1.frequency.value = 800; // Hz
    osc1.type = 'sine';
    
    // Second note (even higher frequency)
    const osc2 = audioContext.createOscillator();
    const gain2 = audioContext.createGain();
    osc2.connect(gain2);
    gain2.connect(audioContext.destination);
    osc2.frequency.value = 1200; // Hz
    osc2.type = 'sine';
    
    // Envelope
    gain1.gain.setValueAtTime(0.3, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
    
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.setValueAtTime(0.3, now + 0.1);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    
    // Play notes
    osc1.start(now);
    osc1.stop(now + 0.2);
    
    osc2.start(now + 0.1);
    osc2.stop(now + 0.3);
  } catch (err) {
    console.log("Sound notification not available:", err.message);
  }
};

export default playSuccessSound;
