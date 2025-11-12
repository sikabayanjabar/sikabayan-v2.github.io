/**
 * Game Timer & Progress Tracker
 * SIKABAYAN - Track waktu pengerjaan dan skor setiap level
 */

class GameTimer {
  constructor(levelId) {
    this.levelId = levelId;
    this.startTime = null;
    this.endTime = null;
    this.elapsedSeconds = 0;
    this.timerInterval = null;
    this.isPaused = false;
  }

  /**
   * Start the timer
   */
  start() {
    if (this.startTime) {
      console.warn("⚠️ Timer already started");
      return;
    }

    this.startTime = Date.now();
    console.log(`⏱️ Timer started for Level ${this.levelId}`);

    // Update timer display every second
    this.timerInterval = setInterval(() => {
      if (!this.isPaused) {
        this.elapsedSeconds = Math.floor((Date.now() - this.startTime) / 1000);
        this.updateDisplay();
      }
    }, 1000);

    // Store start time in sessionStorage
    sessionStorage.setItem(
      `game_timer_${this.levelId}`,
      JSON.stringify({
        startTime: this.startTime,
        levelId: this.levelId,
      })
    );
  }

  /**
   * Stop the timer
   */
  stop() {
    if (!this.startTime) {
      console.warn("⚠️ Timer not started");
      return 0;
    }

    this.endTime = Date.now();
    const totalSeconds = Math.floor((this.endTime - this.startTime) / 1000);
    this.elapsedSeconds = totalSeconds;

    // Clear interval
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }

    // Clear from sessionStorage
    sessionStorage.removeItem(`game_timer_${this.levelId}`);

    console.log(
      `⏹️ Timer stopped. Total time: ${this.formatTime(totalSeconds)}`
    );
    return totalSeconds;
  }

  /**
   * Pause the timer
   */
  pause() {
    this.isPaused = true;
    console.log("⏸️ Timer paused");
  }

  /**
   * Resume the timer
   */
  resume() {
    this.isPaused = false;
    console.log("▶️ Timer resumed");
  }

  /**
   * Get elapsed time in seconds
   */
  getElapsedTime() {
    if (!this.startTime) return 0;
    return Math.floor((Date.now() - this.startTime) / 1000);
  }

  /**
   * Format time to HH:MM:SS or MM:SS
   */
  formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, "0")}:${String(
        secs
      ).padStart(2, "0")}`;
    } else {
      return `${minutes}:${String(secs).padStart(2, "0")}`;
    }
  }

  /**
   * Update timer display on page
   */
  updateDisplay() {
    const timerElement = document.getElementById("game-timer");
    if (timerElement) {
      timerElement.textContent = this.formatTime(this.elapsedSeconds);
    }
  }

  /**
   * Restore timer from sessionStorage (untuk handle refresh)
   */
  static restore(levelId) {
    const stored = sessionStorage.getItem(`game_timer_${levelId}`);
    if (!stored) return null;

    try {
      const data = JSON.parse(stored);
      const timer = new GameTimer(levelId);
      timer.startTime = data.startTime;
      timer.start();
      return timer;
    } catch (error) {
      console.error("Error restoring timer:", error);
      return null;
    }
  }
}

/**
 * Game Progress Manager
 * Handle saving score dan waktu ke database
 */
class GameProgressManager {
  constructor(levelId, passingGrade = 60) {
    this.levelId = levelId;
    this.timer = null;
    this.score = 0;
    this.maxScore = 100;
    this.passingGrade = passingGrade; // Minimum score to pass (default 60%)
    this.audioManager = window.audioManager || null;
  }

  /**
   * Start game session
   */
  startGame() {
    // Try to restore existing timer or create new
    this.timer = GameTimer.restore(this.levelId) || new GameTimer(this.levelId);

    if (!this.timer.startTime) {
      this.timer.start();
    }

    // Play game start sound
    if (this.audioManager) {
      this.audioManager.playGameStart();
    }

    console.log(`🎮 Game session started for Level ${this.levelId}`);
  }

  /**
   * Check if user passed the level
   */
  isPassed(score, maxScore) {
    const percentage = (score / maxScore) * 100;
    return percentage >= this.passingGrade;
  }

  /**
   * Complete game and save to database
   */
  async completeGame(score, maxScore = 100, autoRedirect = false) {
    this.score = score;
    this.maxScore = maxScore;

    // Stop timer
    const completionTime = this.timer ? this.timer.stop() : 0;

    // Check if passed
    const passed = this.isPassed(score, maxScore);
    const percentage = Math.round((score / maxScore) * 100);

    console.log(`🏁 Game completed!`);
    console.log(`   Score: ${score}/${maxScore} (${percentage}%)`);
    console.log(`   Time: ${this.timer?.formatTime(completionTime) || "0:00"}`);
    console.log(`   Status: ${passed ? "✅ PASSED" : "❌ NOT PASSED"}`);

    // Play complete sound
    if (this.audioManager) {
      this.audioManager.playComplete();
    }

    // Save to database (hanya save sebagai completed jika lulus)
    const result = await this.saveProgress(completionTime, passed);

    // Play success/fail sound
    if (this.audioManager) {
      if (passed) {
        setTimeout(() => this.audioManager.playSuccess(), 500);
        if (result.next_level_unlocked) {
          setTimeout(() => this.audioManager.playUnlock(), 1000);
        }
      } else {
        setTimeout(() => this.audioManager.playFail(), 500);
      }
    }

    const resultData = {
      success: result.success,
      score: score,
      maxScore: maxScore,
      percentage: percentage,
      passed: passed,
      passingGrade: this.passingGrade,
      completionTime: completionTime,
      formattedTime: this.timer?.formatTime(completionTime) || "0:00",
      nextLevelUnlocked: passed && result.next_level_unlocked,
      autoRedirect: false, // ALWAYS FALSE - no auto redirect
    };

    // Show modal
    this.showCompletionModal(resultData);

    return resultData;
  }

  /**
   * Save progress to database
   */
  async saveProgress(completionTime, completed = false) {
    try {
      // Detect if we're in exercises/ or games/ subdirectory
      const inSubdirectory =
        window.location.pathname.includes("/exercises/") ||
        window.location.pathname.includes("/games/");
      const apiPath = inSubdirectory
        ? "../../api/update-game-progress.php"
        : "../api/update-game-progress.php";

      console.log("💾 Saving progress...");
      console.log("   Path:", window.location.pathname);
      console.log("   API Path:", apiPath);
      console.log("   Data:", {
        level_id: this.levelId,
        score: this.score,
        time_spent: completionTime,
        completion_time: completionTime,
        completed: completed,
      });

      const response = await fetch(apiPath, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          level_id: this.levelId,
          score: this.score,
          time_spent: completionTime,
          completion_time: completionTime,
          completed: completed,
        }),
      });

      console.log("📡 Response status:", response.status);
      const result = await response.json();
      console.log("📥 Response data:", result);

      if (result.success) {
        console.log("✅ Progress saved to database");
        console.log(`   Level: ${this.levelId}`);
        console.log(`   Score: ${this.score}`);
        console.log(`   Time: ${completionTime}s`);
        console.log(`   Completed: ${completed ? "Yes" : "No"}`);
      } else {
        console.error("❌ Failed to save progress:", result.message);
      }

      // Also save to history
      await this.saveHistory(completionTime, completed);

      return result;
    } catch (error) {
      console.error("❌ Error saving progress:", error);
      return { success: false, message: error.message };
    }
  }

  /**
   * Save game history (every attempt)
   */
  async saveHistory(completionTime, passed = false) {
    try {
      // Detect if we're in exercises/ or games/ subdirectory
      const inSubdirectory =
        window.location.pathname.includes("/exercises/") ||
        window.location.pathname.includes("/games/");
      const apiPath = inSubdirectory
        ? "../../api/save-game-history.php"
        : "../api/save-game-history.php";

      const percentage = (this.score / this.maxScore) * 100;

      const requestData = {
        level_id: this.levelId,
        score: this.score,
        max_score: this.maxScore,
        completion_time: completionTime,
        passed: passed ? 1 : 0,
      };

      console.log("📝 Saving game history...");
      console.log("   API Path:", apiPath);
      console.log("   Data:", requestData);

      const response = await fetch(apiPath, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(requestData),
      });

      console.log("📡 History response status:", response.status);
      const result = await response.json();
      console.log("📥 History response data:", result);

      if (result.success) {
        console.log("✅ History saved successfully!");
        console.log(`   History ID: ${result.history_id}`);
        console.log(`   Total attempts: ${result.total_attempts}`);
      } else {
        console.error("❌ Failed to save history:", result.message);
      }

      return result;
    } catch (error) {
      console.error("❌ Error saving history:", error);
      return { success: false, message: error.message };
    }
  }

  /**
   * Show completion modal with stats
   */
  showCompletionModal(result) {
    const modal = document.createElement("div");
    modal.className = "completion-modal";

    // Determine status message and styling with animated icons
    const statusClass = result.passed ? "passed" : "failed";

    // Animated icons with emoji
    const statusIcon = result.passed
      ? '<div class="animated-icon success-icon">👏<br/>🎉<br/>🎊</div>'
      : '<div class="animated-icon sad-icon">�<br/>💔<br/>😞</div>';

    const statusTitle = result.passed ? "Selamat!" : "Belum Berhasil";
    const statusMessage = result.passed
      ? `Kamu lulus dengan skor ${result.percentage}%!`
      : `Kamu mendapat ${result.percentage}%. Minimal ${result.passingGrade}% untuk lulus.`;

    modal.innerHTML = `
      <div class="completion-modal-content ${statusClass}">
        <div class="completion-header">
          <div class="status-icon">${statusIcon}</div>
          <h2>${statusTitle}</h2>
          <p class="status-message">${statusMessage}</p>
        </div>
        
        <div class="completion-stats">
          <div class="stat-card">
            <div class="stat-icon">⭐</div>
            <div class="stat-label">Skor</div>
            <div class="stat-value">${result.score}/${result.maxScore}</div>
            <div class="stat-percentage">${result.percentage}%</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">⏱️</div>
            <div class="stat-label">Waktu</div>
            <div class="stat-value">${result.formattedTime}</div>
          </div>
          ${
            result.passed
              ? `
          <div class="stat-card">
            <div class="stat-icon">🏆</div>
            <div class="stat-label">Status</div>
            <div class="stat-value passed-text">LULUS</div>
          </div>
          `
              : `
          <div class="stat-card">
            <div class="stat-icon">📝</div>
            <div class="stat-label">Status</div>
            <div class="stat-value failed-text">COBA LAGI</div>
          </div>
          `
          }
        </div>
        
        ${
          result.nextLevelUnlocked
            ? '<p class="unlock-message">🔓 Level berikutnya sudah terbuka!</p>'
            : result.passed
            ? '<p class="unlock-message">✅ Progress tersimpan!</p>'
            : '<p class="retry-message">💪 Jangan menyerah! Coba lagi untuk mendapatkan skor lebih tinggi.</p>'
        }
        
        <div class="completion-actions">
          <button onclick="redirectToGames()" class="btn-primary">
            <i data-feather="check-circle"></i>
            OK - Kembali ke Games
          </button>
          <button onclick="location.reload()" class="btn-secondary">
            <i data-feather="rotate-cw"></i>
            Main Lagi
          </button>
        </div>
      </div>
      
      <style>
        /* Animated Icons */
        .animated-icon {
          font-size: 4rem;
          line-height: 1.2;
          margin-bottom: 1rem;
        }
        
        .success-icon {
          animation: celebrate 1.5s ease-in-out infinite;
        }
        
        .sad-icon {
          animation: sadShake 1.5s ease-in-out infinite;
        }
        
        @keyframes celebrate {
          0%, 100% { transform: scale(1) rotate(0deg); }
          25% { transform: scale(1.2) rotate(-10deg); }
          50% { transform: scale(1.1) rotate(10deg); }
          75% { transform: scale(1.2) rotate(-5deg); }
        }
        
        @keyframes sadShake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px) rotate(-2deg); }
          50% { transform: translateX(10px) rotate(2deg); }
          75% { transform: translateX(-5px) rotate(-1deg); }
        }
        
        .completion-modal-content.passed {
          animation: slideInBounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        
        .completion-modal-content.failed {
          animation: slideInShake 0.6s ease-out;
        }
        
        @keyframes slideInBounce {
          0% {
            transform: translateY(-100%) scale(0.5);
            opacity: 0;
          }
          60% {
            transform: translateY(10px) scale(1.05);
            opacity: 1;
          }
          80% {
            transform: translateY(-5px) scale(0.98);
          }
          100% {
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes slideInShake {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          50% {
            transform: translateX(10px);
          }
          65% {
            transform: translateX(-10px);
          }
          80% {
            transform: translateX(5px);
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
      </style>
    `;

    document.body.appendChild(modal);

    // Re-render feather icons for the new modal buttons
    feather.replace();

    // Add global functions for buttons
    window.redirectToGames = () => {
      // Set flag untuk force reload di games.html
      sessionStorage.setItem("game_completed_redirect", "true");

      // Redirect
      window.location.href = "../games.html";
    };

    // Add enhanced styles
    if (!document.getElementById("completion-modal-styles")) {
      const styles = document.createElement("style");
      styles.id = "completion-modal-styles";
      styles.textContent = `
        .completion-modal {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          animation: fadeIn 0.3s;
        }
        
        .completion-modal-content {
          background: white;
          padding: 2rem;
          border-radius: 20px;
          max-width: 600px;
          width: 90%;
          text-align: center;
          animation: slideUp 0.3s;
          position: relative;
          overflow: hidden;
        }
        
        .completion-modal-content.passed::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: linear-gradient(90deg, #10b981, #059669);
        }
        
        .completion-modal-content.failed::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: linear-gradient(90deg, #ef4444, #dc2626);
        }
        
        .completion-header {
          margin-bottom: 1.5rem;
        }
        
        .status-icon {
          font-size: 4rem;
          margin-bottom: 0.5rem;
          animation: bounceIn 0.5s;
        }
        
        .completion-header h2 {
          color: #2093a4;
          margin-bottom: 0.5rem;
          font-size: 1.8rem;
        }
        
        .status-message {
          color: #666;
          font-size: 1.1rem;
          margin: 0.5rem 0;
        }
        
        .completion-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
          margin: 1.5rem 0;
        }
        
        .stat-card {
          background: #f8f9fa;
          padding: 1.5rem 1rem;
          border-radius: 15px;
        }
        
        .stat-icon {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        
        .stat-label {
          color: #666;
          font-size: 0.9rem;
          margin-bottom: 0.3rem;
        }
        
        .stat-value {
          color: #2093a4;
          font-size: 1.5rem;
          font-weight: bold;
        }
        
        .stat-percentage {
          color: #10b981;
          font-size: 1.2rem;
          font-weight: bold;
          margin-top: 0.3rem;
        }
        
        .passed-text {
          color: #10b981 !important;
        }
        
        .failed-text {
          color: #ef4444 !important;
        }
        
        .unlock-message {
          background: #d4edda;
          color: #155724;
          padding: 1rem;
          border-radius: 10px;
          margin: 1rem 0;
          font-weight: 600;
        }
        
        .retry-message {
          background: #fff3cd;
          color: #856404;
          padding: 1rem;
          border-radius: 10px;
          margin: 1rem 0;
          font-weight: 600;
        }
        
        .completion-actions {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
        }
        
        .completion-actions button {
          flex: 1;
          padding: 0.8rem;
          border-radius: 10px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #2093a4, #16a085);
          color: white;
        }
        
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(32, 147, 164, 0.4);
        }
        
        .btn-secondary {
          background: #6c757d;
          color: white;
        }
        
        .btn-secondary:hover {
          background: #5a6268;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
          }
        }
      `;
      document.head.appendChild(styles);
    }
  }
}

// Export ke global scope
window.GameTimer = GameTimer;
window.GameProgressManager = GameProgressManager;

console.log("✅ Game Timer & Progress Manager loaded");
