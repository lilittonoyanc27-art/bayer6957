/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function playSound(type: 'correct' | 'wrong' | 'victory' | 'click' | 'tick' | 'unlock' | 'lock-reset') {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    
    if (type === 'correct') {
      // Upbeat arpeggio chime
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc1.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc1.type = 'sine';
      osc2.type = 'triangle';
      
      osc1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc1.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1); // E5
      
      osc2.frequency.setValueAtTime(783.99, ctx.currentTime + 0.15); // G5
      osc2.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.25); // C6
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      
      osc1.start(ctx.currentTime);
      osc1.stop(ctx.currentTime + 0.45);
      osc2.start(ctx.currentTime);
      osc2.stop(ctx.currentTime + 0.45);
      
    } else if (type === 'wrong') {
      // Classic failure/buzzer sound
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(110, ctx.currentTime + 0.3);
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.35);
      
    } else if (type === 'click') {
      // Light tick tap
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.03, ctx.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.06);
      
    } else if (type === 'tick') {
      // High-pitched clock warning
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.02, ctx.currentTime + 0.005);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.04);
      
    } else if (type === 'unlock') {
      // Mechanical padlock light click
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.05);
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.2);
      
    } else if (type === 'lock-reset') {
      // Heavy clang for padlock reset
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.25);
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.26);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.26);
      
    } else if (type === 'victory') {
      // Triumphal melody loop
      const notes = [
        { f: 523.25, d: 0.12 }, // C5
        { f: 523.25, d: 0.12 }, // C5
        { f: 523.25, d: 0.12 }, // C5
        { f: 523.25, d: 0.25 }, // C5
        { f: 415.30, d: 0.25 }, // G#4
        { f: 466.16, d: 0.25 }, // A#4
        { f: 523.25, d: 0.15 }, // C5
        { f: 466.16, d: 0.15 }, // A#4
        { f: 523.25, d: 0.60 }  // C5
      ];
      
      let curTime = ctx.currentTime;
      notes.forEach((note) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g);
        g.connect(ctx.destination);
        
        o.type = 'triangle';
        o.frequency.setValueAtTime(note.f, curTime);
        
        g.gain.setValueAtTime(0, curTime);
        g.gain.linearRampToValueAtTime(0.07, curTime + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, curTime + note.d - 0.02);
        
        o.start(curTime);
        o.stop(curTime + note.d);
        
        curTime += note.d + 0.02;
      });
    }
  } catch (error) {
    console.warn('Your browser is blocking Audio Context until user interaction:', error);
  }
}
