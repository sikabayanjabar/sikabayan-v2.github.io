/**
 * E-Module Progress Helper
 * Script ini digunakan di halaman latihan (emodule-bab1.html, dll)
 * untuk save score ke database
 */

const EModuleProgress = {
  /**
   * Save quiz score to database
   * @param {number} chapterNumber - Chapter Number (1-6)
   * @param {number} score - Score (0-100)
   * @param {boolean} completed - Is quiz completed?
   * @returns {Promise<object>} Result from API
   */
  async saveScore(chapterNumber, score, completed = true) {
    try {
      const response = await fetch("../api/update-emodule-progress.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          chapter_id: chapterNumber, // API expects chapter_id (which is the chapter number)
          quiz_score: score,
          progress_percentage: completed ? 100 : 0,
          completed: completed,
        }),
      });

      const result = await response.json();

      if (result.success) {
        console.log("✅ Score saved:", result.data);

        // Show notification
        if (result.data.passed) {
          if (result.data.next_chapter_unlocked) {
            this.showNotification(
              "Selamat! 🎉",
              `Nilai Anda: ${score}/100<br/>BAB ${
                chapterNumber + 1
              } telah terbuka!`,
              "success"
            );
          } else {
            this.showNotification(
              "Selamat! ✅",
              `Nilai Anda: ${score}/100<br/>Anda lulus!`,
              "success"
            );
          }
        } else {
          this.showNotification(
            "Belum Lulus 📚",
            `Nilai Anda: ${score}/100<br/>Minimal 70 untuk melanjutkan ke BAB berikutnya.<br/>Silakan coba lagi!`,
            "warning"
          );
        }

        return result;
      } else {
        console.error("❌ Failed to save score:", result.message);
        this.showNotification("Error", result.message, "error");
        return result;
      }
    } catch (error) {
      console.error("❌ Error saving score:", error);
      this.showNotification(
        "Error",
        "Gagal menyimpan nilai. Periksa koneksi internet.",
        "error"
      );
      throw error;
    }
  },

  /**
   * Show notification modal
   */
  showNotification(title, message, type = "info") {
    // Create modal if not exists
    let modal = document.getElementById("emodule-notification-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "emodule-notification-modal";
      modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 99999;
      `;
      document.body.appendChild(modal);
    }

    const colors = {
      success: "#4CAF50",
      warning: "#FF9800",
      error: "#f44336",
      info: "#2196F3",
    };

    modal.innerHTML = `
      <div style="
        background: white;
        padding: 2rem;
        border-radius: 20px;
        max-width: 400px;
        width: 90%;
        text-align: center;
        box-shadow: 0 10px 40px rgba(0,0,0,0.3);
      ">
        <div style="
          width: 60px;
          height: 60px;
          background: ${colors[type]};
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          font-size: 2rem;
        ">
          ${
            type === "success"
              ? "✓"
              : type === "warning"
              ? "⚠"
              : type === "error"
              ? "✕"
              : "ℹ"
          }
        </div>
        <h2 style="color: #333; margin-bottom: 1rem; font-size: 1.5rem;">${title}</h2>
        <p style="color: #666; line-height: 1.6; margin-bottom: 2rem;">${message}</p>
        <button onclick="document.getElementById('emodule-notification-modal').remove()" style="
          background: ${colors[type]};
          color: white;
          border: none;
          padding: 0.8rem 2rem;
          border-radius: 25px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s;
        " onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
          OK
        </button>
      </div>
    `;

    modal.style.display = "flex";

    // Auto close after 10 seconds
    setTimeout(() => {
      if (modal && modal.parentNode) {
        modal.remove();
      }
    }, 10000);
  },

  /**
   * Get current progress
   */
  async getProgress() {
    try {
      const response = await fetch("../api/get-emodule-progress.php", {
        method: "GET",
        credentials: "include",
      });

      const result = await response.json();
      return result.success ? result.data : [];
    } catch (error) {
      console.error("❌ Error getting progress:", error);
      return [];
    }
  },
};

// Make available globally
window.EModuleProgress = EModuleProgress;

console.log("📚 E-Module Progress Helper loaded");
