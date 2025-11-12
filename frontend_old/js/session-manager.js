/**
 * Session Manager - Universal Session Check untuk semua halaman
 * SIKABAYAN - Literasi Kebudayaan Aksara Sunda
 */

class SessionManager {
  constructor() {
    this.currentUser = null;
    this.csrfToken = null;
    this.isInitialized = false;
    this.sessionCheckInterval = null;
  }

  /**
   * Initialize session check pada page load
   */
  async init() {
    if (this.isInitialized) return;

    try {
      await this.checkAndUpdateSession();
      this.setupEventListeners();
      this.isInitialized = true;

      // Periodic session check every 5 minutes
      this.sessionCheckInterval = setInterval(() => {
        this.checkAndUpdateSession();
      }, 5 * 60 * 1000);
    } catch (error) {
      console.error("SessionManager init error:", error);
    }
  }

  /**
   * Check session dan update UI
   */
  async checkAndUpdateSession() {
    console.log("🔍 Checking session from database...");

    try {
      const response = await fetch("../api/check-session.php", {
        method: "GET",
        credentials: "include",
        headers: {
          "Cache-Control": "no-cache",
        },
      });

      const result = await response.json();

      console.log("📡 Session API response:", result);

      if (result.success && result.logged_in) {
        this.currentUser = result.data;
        this.csrfToken = result.data.csrf_token;

        // Store in sessionStorage for quick access
        sessionStorage.setItem("user_logged_in", "true");
        sessionStorage.setItem("currentUser", JSON.stringify(result.data));

        console.log("✅ User is logged in:", result.data.username);
        this.updateNavbarUI(true);
        return true;
      } else {
        this.currentUser = null;
        this.csrfToken = null;

        // Clear sessionStorage
        sessionStorage.removeItem("user_logged_in");
        sessionStorage.removeItem("currentUser");

        console.log("❌ User is NOT logged in");
        this.updateNavbarUI(false);
        return false;
      }
    } catch (error) {
      console.error("❌ Session check error:", error);
      // On error, assume logged out
      this.currentUser = null;
      this.csrfToken = null;
      this.updateNavbarUI(false);
      return false;
    }
  }

  /**
   * Update Navbar UI berdasarkan status login
   */
  updateNavbarUI(isLoggedIn) {
    console.log("🎨 Updating Navbar UI - isLoggedIn:", isLoggedIn);

    // Multiple selectors for different navbar layouts
    const userMenu = document.getElementById("userMenu");
    const loginBtn = document.getElementById("loginBtn");
    const userName = document.getElementById("userName");
    const userAvatar = document.getElementById("userAvatar");

    const loginButton = document.querySelector(".login-button, .btn-login");
    const userDropdown = document.querySelector(".user-menu, .user-dropdown");

    console.log("🔍 UI Elements found:", {
      userMenu: !!userMenu,
      loginBtn: !!loginBtn,
      userName: !!userName,
      userAvatar: !!userAvatar,
    });

    if (isLoggedIn && this.currentUser) {
      console.log("👤 Showing user menu for:", this.currentUser.username);

      // Show user menu/dropdown
      if (userMenu) {
        userMenu.classList.remove("hidden");
        userMenu.style.display = "flex";
      }
      if (userDropdown) {
        userDropdown.classList.remove("hidden");
        userDropdown.style.display = "flex";
      }

      // Hide login button
      if (loginBtn) {
        loginBtn.classList.add("hidden");
        loginBtn.style.display = "none";
      }
      if (loginButton) {
        loginButton.classList.add("hidden");
        loginButton.style.display = "none";
      }

      // Update user name
      if (userName) {
        userName.textContent =
          this.currentUser.full_name || this.currentUser.username;
      }

      // Update avatar
      if (userAvatar) {
        if (this.currentUser.avatar) {
          userAvatar.innerHTML = `<img src="${this.currentUser.avatar}" alt="${this.currentUser.username}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover;">`;
        } else {
          const initial = this.currentUser.full_name
            ? this.currentUser.full_name.charAt(0).toUpperCase()
            : this.currentUser.username.charAt(0).toUpperCase();
          userAvatar.innerHTML = `<div style="width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; font-size: 18px;">${initial}</div>`;
        }
      }

      console.log("✅ User menu displayed");
    } else {
      console.log("🚪 Showing login button (logged out state)");

      // Hide user menu/dropdown
      if (userMenu) {
        userMenu.classList.add("hidden");
        userMenu.style.display = "none";
      }
      if (userDropdown) {
        userDropdown.classList.add("hidden");
        userDropdown.style.display = "none";
      }

      // Show login button
      if (loginBtn) {
        loginBtn.classList.remove("hidden");
        loginBtn.style.display = "flex";
      }
      if (loginButton) {
        loginButton.classList.remove("hidden");
        loginButton.style.display = "flex";
      }

      // Clear user info
      if (userAvatar) {
        userAvatar.innerHTML = "";
      }
      if (userName) {
        userName.textContent = "";
      }

      console.log("✅ Login button displayed");
    }
  }

  /**
   * Setup event listeners untuk logout
   */
  setupEventListeners() {
    // Find all logout buttons
    const logoutButtons = document.querySelectorAll(
      '[data-action="logout"], .logout-btn, #logoutBtn, [onclick*="logout"]'
    );

    logoutButtons.forEach((btn) => {
      // Remove existing onclick if present
      btn.removeAttribute("onclick");

      // Add new event listener
      btn.addEventListener("click", async (e) => {
        e.preventDefault();
        await this.handleLogout();
      });
    });

    // Listen for login/logout events
    window.addEventListener("userLoggedIn", () => {
      this.checkAndUpdateSession();
    });

    window.addEventListener("userLoggedOut", () => {
      this.currentUser = null;
      this.csrfToken = null;
      sessionStorage.clear();
      this.updateNavbarUI(false);
    });
  }

  /**
   * Handle logout
   */
  async handleLogout() {
    try {
      const response = await fetch("../api/logout.php", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          csrf_token: this.csrfToken,
        }),
      });

      const result = await response.json();

      // Clear client-side data
      this.currentUser = null;
      this.csrfToken = null;

      // Clear all storage
      const keysToRemove = [
        "user_logged_in",
        "user_name",
        "userEmail",
        "isLoggedIn",
        "currentUser",
        "user_id",
        "username",
        "email",
        "full_name",
        "avatar",
        "role",
      ];

      keysToRemove.forEach((key) => {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
      });

      // ✅ CRITICAL: Force delete session cookie
      // This ensures fresh session on next login
      document.cookie =
        "SIKABAYAN_SESSION=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      console.log("🍪 Session cookie deleted");

      // Update UI
      this.updateNavbarUI(false);

      // Dispatch event
      window.dispatchEvent(new Event("userLoggedOut"));

      // Check if we're on index.html - reload instead of redirect
      const currentPage = window.location.pathname.split("/").pop();
      if (currentPage === "index.html" || currentPage === "") {
        // On index.html - just reload the page
        console.log("🔄 Reloading current page...");
        setTimeout(() => {
          window.location.reload(true); // Force reload from server
        }, 300);
      } else {
        // On other pages - redirect to home page
        console.log("🔄 Redirecting to home page...");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 300);
      }

      return {
        success: true,
        message: result.message || "Logout berhasil",
      };
    } catch (error) {
      console.error("Logout error:", error);

      // Force logout on client side even if server request fails
      this.currentUser = null;
      this.csrfToken = null;

      // Clear all storage
      localStorage.clear();
      sessionStorage.clear();

      // Update UI
      this.updateNavbarUI(false);

      // Dispatch event
      window.dispatchEvent(new Event("userLoggedOut"));

      // Check if we're on index.html - reload instead of redirect
      const currentPage = window.location.pathname.split("/").pop();
      if (currentPage === "index.html" || currentPage === "") {
        // On index.html - just reload the page
        console.log("🔄 Reloading current page (after error)...");
        setTimeout(() => {
          window.location.reload(true); // Force reload from server
        }, 300);
      } else {
        // On other pages - redirect to home page
        console.log("🔄 Redirecting to home page (after error)...");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 300);
      }

      return {
        success: true,
        message: "Logout berhasil",
      };
    }
  }

  /**
   * Get current user
   */
  getCurrentUser() {
    return this.currentUser;
  }

  /**
   * Check if user is logged in
   */
  isLoggedIn() {
    return this.currentUser !== null;
  }

  /**
   * Require login (redirect jika belum login)
   */
  requireLogin(redirectUrl = "index.html") {
    if (!this.isLoggedIn()) {
      sessionStorage.setItem("redirectAfterLogin", window.location.href);
      window.location.href = redirectUrl;
      return false;
    }
    return true;
  }

  /**
   * Cleanup on page unload
   */
  cleanup() {
    if (this.sessionCheckInterval) {
      clearInterval(this.sessionCheckInterval);
    }
  }
}

// Create global instance
const sessionManager = new SessionManager();

// Auto-initialize on DOM ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    console.log("🚀 SessionManager initializing on DOM ready...");
    sessionManager.init();
  });
} else {
  // DOM already loaded, init immediately
  console.log("🚀 SessionManager initializing immediately...");
  sessionManager.init();
}

// Cleanup on page unload
window.addEventListener("beforeunload", () => {
  sessionManager.cleanup();
});

// Export ke window
window.SessionManager = sessionManager;
