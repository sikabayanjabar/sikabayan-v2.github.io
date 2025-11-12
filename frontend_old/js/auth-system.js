/**
 * Authentication System with Database
 * SIKABAYAN - Literasi Kebudayaan Aksara Sunda
 */

const API_BASE_URL = "../api";

class AuthSystem {
  constructor() {
    this.currentUser = null;
    this.sessionCheckInterval = null;
    this.csrfToken = null;
    this.init();
  }

  init() {
    this.loadCSRFToken();
    this.fetchCSRFToken(); // ✅ Fetch fresh CSRF token from server
    this.checkSession();
    // Check session every 5 minutes to ensure consistency
    this.sessionCheckInterval = setInterval(() => {
      this.checkSession();
    }, 5 * 60 * 1000);
  }

  /**
   * Fetch CSRF token from server
   */
  async fetchCSRFToken() {
    try {
      // Only fetch if we don't have a token
      if (this.csrfToken) {
        console.log("🔐 CSRF Token already exists, skipping fetch");
        return;
      }

      const response = await fetch(`${API_BASE_URL}/get-csrf-token.php`, {
        method: "GET",
        credentials: "include",
      });

      const result = await response.json();

      if (result.success && result.csrf_token) {
        this.saveCSRFToken(result.csrf_token);
        console.log("✅ CSRF Token fetched from server");
      }
    } catch (error) {
      console.error("Error fetching CSRF token:", error);
    }
  }

  /**
   * Load CSRF token from sessionStorage or generate new
   */
  loadCSRFToken() {
    this.csrfToken = sessionStorage.getItem("csrf_token");
    console.log("🔐 CSRF Token loaded:", this.csrfToken ? "Yes" : "No");
  }

  /**
   * Save CSRF token to sessionStorage
   */
  saveCSRFToken(token) {
    if (token) {
      this.csrfToken = token;
      sessionStorage.setItem("csrf_token", token);
      console.log("✅ CSRF Token saved");
    }
  }

  /**
   * Get headers with CSRF token
   */
  getHeaders(includeContentType = true) {
    const headers = {
      "Cache-Control": "no-cache",
    };

    if (includeContentType) {
      headers["Content-Type"] = "application/json";
    }

    if (this.csrfToken) {
      headers["X-CSRF-Token"] = this.csrfToken;
    }

    return headers;
  }

  /**
   * Check if user is logged in
   */
  async checkSession() {
    try {
      const response = await fetch(`${API_BASE_URL}/check-session.php`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Cache-Control": "no-cache",
        },
      });

      const result = await response.json();

      if (result.success && result.logged_in) {
        this.currentUser = result.data;
        this.updateUI(true);

        // Store in sessionStorage for quick access (but always validate with server)
        sessionStorage.setItem("user_logged_in", "true");
        sessionStorage.setItem("currentUser", JSON.stringify(result.data));

        return true;
      } else {
        this.currentUser = null;
        this.updateUI(false);

        // Clear sessionStorage
        sessionStorage.removeItem("user_logged_in");
        sessionStorage.removeItem("currentUser");

        return false;
      }
    } catch (error) {
      console.error("Session check error:", error);
      // Don't clear UI on network error - might be temporary
      return false;
    }
  }

  /**
   * Login user
   */
  async login(login, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/login.php`, {
        method: "POST",
        headers: this.getHeaders(),
        credentials: "include",
        body: JSON.stringify({
          login: login,
          password: password,
        }),
      });

      const result = await response.json();

      if (result.success) {
        this.currentUser = result.data;

        // ✅ Save CSRF token from login response
        if (result.data.csrf_token) {
          this.saveCSRFToken(result.data.csrf_token);
        }

        // Store in sessionStorage
        sessionStorage.setItem("user_logged_in", "true");
        sessionStorage.setItem("currentUser", JSON.stringify(result.data));

        // Update UI immediately
        this.updateUI(true);

        // Dispatch event for other components
        window.dispatchEvent(
          new CustomEvent("userLoggedIn", {
            detail: this.currentUser,
          })
        );

        return {
          success: true,
          message: result.message,
          user: this.currentUser,
        };
      } else {
        return {
          success: false,
          message: result.message,
        };
      }
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        message: "Terjadi kesalahan jaringan. Periksa koneksi Anda.",
        error: error.message,
      };
    }
  }

  /**
   * Register new user
   */
  async register(userData) {
    try {
      const apiUrl = `${API_BASE_URL}/register.php`;

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: this.getHeaders(),
        credentials: "include",
        body: JSON.stringify(userData),
      });

      const result = await response.json();

      if (result.success) {
        return {
          success: true,
          message: result.message,
          user_id: result.data?.user_id || result.user_id,
          username: result.data?.username || result.username,
          data: result.data,
        };
      } else {
        return {
          success: false,
          message: result.message,
          error: result.error,
          errors: result.errors || [],
        };
      }
    } catch (error) {
      console.error("Register error:", error);
      return {
        success: false,
        message: "Terjadi kesalahan saat registrasi. Silakan coba lagi.",
        error: error.message,
      };
    }
  }

  /**
   * Logout user
   */
  async logout() {
    try {
      const response = await fetch(`${API_BASE_URL}/logout.php`, {
        method: "POST",
        credentials: "include",
        headers: this.getHeaders(),
      });

      const result = await response.json();

      // Clear client-side data regardless of server response
      this.currentUser = null;
      this.csrfToken = null; // ✅ Clear CSRF token on logout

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
        "csrf_token", // ✅ Clear CSRF token
      ];

      keysToRemove.forEach((key) => {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
      });

      // Update UI
      this.updateUI(false);

      // Dispatch event
      window.dispatchEvent(new Event("userLoggedOut"));

      return {
        success: true,
        message: result.message || "Logout berhasil",
      };
    } catch (error) {
      console.error("Logout error:", error);

      // Force logout on client side even if server request fails
      this.currentUser = null;

      // Clear all storage
      localStorage.clear();
      sessionStorage.clear();

      // Update UI
      this.updateUI(false);

      // Dispatch event
      window.dispatchEvent(new Event("userLoggedOut"));

      return {
        success: true,
        message: "Logout berhasil",
      };
    }
  }

  /**
   * Update UI based on login status
   */
  updateUI(isLoggedIn) {
    const userMenu = document.getElementById("userMenu");
    const loginBtn = document.getElementById("loginBtn");
    const userName = document.getElementById("userName");
    const userAvatar = document.getElementById("userAvatar");

    if (isLoggedIn && this.currentUser) {
      // Show user menu
      if (userMenu) {
        userMenu.style.display = "flex";
        userMenu.classList.remove("hidden");
      }
      // Hide login button
      if (loginBtn) {
        loginBtn.style.display = "none";
        loginBtn.classList.add("hidden");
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
    } else {
      // Hide user menu
      if (userMenu) {
        userMenu.style.display = "none";
        userMenu.classList.add("hidden");
      }
      // Show login button
      if (loginBtn) {
        loginBtn.style.display = "flex";
        loginBtn.classList.remove("hidden");
      }
      // Clear avatar
      if (userAvatar) {
        userAvatar.innerHTML = "";
      }
      // Clear user name
      if (userName) {
        userName.textContent = "";
      }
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
   * Require login (redirect if not logged in)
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
const authSystem = new AuthSystem();

// Cleanup on page unload
window.addEventListener("beforeunload", () => {
  authSystem.cleanup();
});

// Export for use in other scripts
window.AuthSystem = authSystem;
