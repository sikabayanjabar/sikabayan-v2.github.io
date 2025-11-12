/**
 * Audio Manager for Game Sound Effects
 * SIKABAYAN - Handle all game sounds
 */

class AudioManager {
  constructor() {
    this.sounds = {};
    this.enabled = true;
    this.volume = 0.5;

    // Load sound effects
    this.loadSounds();

    // Check if audio enabled in localStorage
    const savedPreference = localStorage.getItem("game_audio_enabled");
    if (savedPreference !== null) {
      this.enabled = savedPreference === "true";
    }
  }

  /**
   * Load all sound effects
   */
  loadSounds() {
    // Detect if we're in exercises/ or games/ subdirectory or root
    const inSubdirectory =
      window.location.pathname.includes("/exercises/") ||
      window.location.pathname.includes("/games/");
    const audioPath = inSubdirectory ? "../audio/" : "./audio/";

    const soundFiles = {
      // Game sounds - using available audio files
      gameStart: `${audioPath}mixkit-game-level-completed-2059.wav`, // Game start
      click: `${audioPath}mixkit-winning-a-coin-video-game-2069.wav`, // Click sound
      correct: `${audioPath}mixkit-video-game-treasure-2066.wav`, // Correct answer
      wrong: `${audioPath}mixkit-arcade-space-shooter-dead-notification-272.wav`, // Wrong answer
      complete: `${audioPath}mixkit-completion-of-a-level-2063.wav`, // Game complete
      success: `${audioPath}mixkit-casino-bling-achievement-2067.wav`, // Passed test
      fail: `${audioPath}mixkit-player-losing-or-failing-2042.wav`, // Failed test
      unlock: `${audioPath}mixkit-unlock-game-notification-253.wav`, // Level unlock
      bonus: `${audioPath}mixkit-extra-bonus-in-a-video-game-2045.wav`, // Bonus/extra
      levelUp: `${audioPath}mixkit-game-experience-level-increased-2062.wav`, // Level up
    };

    // Create Audio objects
    for (const [name, src] of Object.entries(soundFiles)) {
      const audio = new Audio();
      audio.src = src;
      audio.volume = this.volume;
      audio.preload = "auto";

      // Handle loading errors gracefully
      audio.addEventListener("error", () => {
        console.warn(`⚠️ Failed to load sound: ${name} (${src})`);
      });

      this.sounds[name] = audio;
    }

    console.log("🔊 Audio Manager initialized");
  }

  /**
   * Play a sound effect
   */
  play(soundName) {
    if (!this.enabled) {
      return;
    }

    const sound = this.sounds[soundName];
    if (!sound) {
      console.warn(`⚠️ Sound not found: ${soundName}`);
      return;
    }

    try {
      // Reset to start if already playing
      sound.currentTime = 0;

      // Play sound
      const playPromise = sound.play();

      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.warn(`⚠️ Error playing sound ${soundName}:`, error.message);
        });
      }
    } catch (error) {
      console.warn(`⚠️ Error playing sound ${soundName}:`, error);
    }
  }

  /**
   * Play game start sound
   */
  playGameStart() {
    this.play("gameStart");
  }

  /**
   * Play click sound
   */
  playClick() {
    this.play("click");
  }

  /**
   * Play correct answer sound
   */
  playCorrect() {
    this.play("correct");
  }

  /**
   * Play wrong answer sound
   */
  playWrong() {
    this.play("wrong");
  }

  /**
   * Play game complete sound
   */
  playComplete() {
    this.play("complete");
  }

  /**
   * Play success sound (passed)
   */
  playSuccess() {
    this.play("success");
  }

  /**
   * Play fail sound (not passed)
   */
  playFail() {
    this.play("fail");
  }

  /**
   * Play unlock sound
   */
  playUnlock() {
    this.play("unlock");
  }

  /**
   * Set volume (0.0 to 1.0)
   */
  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));

    // Update all sounds
    for (const sound of Object.values(this.sounds)) {
      sound.volume = this.volume;
    }

    console.log(`🔊 Volume set to ${Math.round(this.volume * 100)}%`);
  }

  /**
   * Enable audio
   */
  enable() {
    this.enabled = true;
    localStorage.setItem("game_audio_enabled", "true");
    console.log("🔊 Audio enabled");
  }

  /**
   * Disable audio
   */
  disable() {
    this.enabled = false;
    localStorage.setItem("game_audio_enabled", "false");
    console.log("🔇 Audio disabled");
  }

  /**
   * Toggle audio on/off
   */
  toggle() {
    if (this.enabled) {
      this.disable();
    } else {
      this.enable();
    }
    return this.enabled;
  }

  /**
   * Check if audio is enabled
   */
  isEnabled() {
    return this.enabled;
  }

  /**
   * Stop all sounds
   */
  stopAll() {
    for (const sound of Object.values(this.sounds)) {
      sound.pause();
      sound.currentTime = 0;
    }
  }
}

// Create global instance
if (typeof window !== "undefined") {
  window.AudioManager = AudioManager;
  window.audioManager = new AudioManager();
}

console.log("✅ Audio Manager loaded");
