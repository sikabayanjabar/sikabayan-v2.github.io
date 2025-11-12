/**
 * Login Modal Manager - Step-based Navigation
 * SIKABAYAN - 2 Column Layout with Blackboard
 */

// Global state
let currentStep = "loginOptions";
let currentMode = "login";
let otpSent = false;
let phoneNumber = "";

/**
 * Open Login Modal
 */
function openLoginModal() {
  const modal = document.getElementById("loginModal");
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";

    // Reset to default step (login options)
    showLoginOptions();

    // Check for remembered user and auto-fill
    const rememberedUser = localStorage.getItem("rememberedUser");
    if (rememberedUser) {
      // Auto-fill the login email field
      setTimeout(() => {
        const loginEmailInput = document.getElementById("loginEmail");
        const rememberMeCheckbox = document.getElementById("rememberMe");

        if (loginEmailInput) {
          loginEmailInput.value = rememberedUser;
          console.log("✅ Auto-filled email:", rememberedUser);
        }

        if (rememberMeCheckbox) {
          rememberMeCheckbox.checked = true;
          console.log("✅ 'Remember Me' checked automatically");
        }
      }, 200);
    }

    // Re-render feather icons
    setTimeout(() => {
      if (typeof feather !== "undefined") {
        feather.replace();
      }
    }, 100);

    console.log("🔓 Login modal opened");
  }
}

/**
 * Close Login Modal
 */
function closeLoginModal() {
  const modal = document.getElementById("loginModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";

    // Reset forms
    resetAllForms();

    console.log("🔒 Login modal closed");
  }
}

/**
 * Show Login Options (Main Menu)
 */
function showLoginOptions() {
  hideAllSteps();
  const optionsStep = document.getElementById("loginOptions");
  if (optionsStep) {
    optionsStep.classList.add("active");
    currentStep = "loginOptions";
  }

  // Re-render feather icons
  if (typeof feather !== "undefined") {
    setTimeout(() => feather.replace(), 50);
  }

  console.log("📋 Showing login options");
}

/**
 * Show Email Form
 */
function showEmailForm() {
  hideAllSteps();
  const emailStep = document.getElementById("emailForm");
  if (emailStep) {
    emailStep.classList.add("active");
    currentStep = "emailForm";

    // Set default mode to login
    toggleFormMode("login");
  }

  // Re-render feather icons
  if (typeof feather !== "undefined") {
    setTimeout(() => feather.replace(), 50);
  }

  console.log("📧 Showing email form");
}

/**
 * Show Phone Form
 */
function showPhoneForm() {
  hideAllSteps();
  const phoneStep = document.getElementById("phoneForm");
  if (phoneStep) {
    phoneStep.classList.add("active");
    currentStep = "phoneForm";

    // Reset phone steps
    document.getElementById("phoneNumberStep").style.display = "block";
    document.getElementById("otpVerifyStep").style.display = "none";
    otpSent = false;
  }

  // Re-render feather icons
  if (typeof feather !== "undefined") {
    setTimeout(() => feather.replace(), 50);
  }

  console.log("📱 Showing phone form");
}

/**
 * Hide All Steps
 */
function hideAllSteps() {
  document.querySelectorAll(".login-step").forEach((step) => {
    step.classList.remove("active");
  });
}

/**
 * Toggle Form Mode (Login/Register)
 */
function toggleFormMode(mode) {
  currentMode = mode;

  const loginFields = document.getElementById("loginFields");
  const registerFields = document.getElementById("registerFields");
  const loginBtn = document.querySelector('.mode-btn[data-mode="login"]');
  const registerBtn = document.querySelector('.mode-btn[data-mode="register"]');

  if (mode === "login") {
    if (loginFields) loginFields.style.display = "block";
    if (registerFields) registerFields.style.display = "none";
    if (loginBtn) loginBtn.classList.add("active");
    if (registerBtn) registerBtn.classList.remove("active");

    // Disable validation for register fields
    if (registerFields) {
      const registerInputs = registerFields.querySelectorAll("input[required]");
      registerInputs.forEach((input) => {
        input.removeAttribute("required");
        input.setAttribute("data-was-required", "true");
      });
    }

    // Enable validation for login fields
    if (loginFields) {
      const loginInputs = loginFields.querySelectorAll(
        "input[data-was-required]"
      );
      loginInputs.forEach((input) => {
        input.setAttribute("required", "");
      });
    }
  } else {
    if (loginFields) loginFields.style.display = "none";
    if (registerFields) registerFields.style.display = "block";
    if (loginBtn) loginBtn.classList.remove("active");
    if (registerBtn) registerBtn.classList.add("active");

    // Disable validation for login fields
    if (loginFields) {
      const loginInputs = loginFields.querySelectorAll("input[required]");
      loginInputs.forEach((input) => {
        input.removeAttribute("required");
        input.setAttribute("data-was-required", "true");
      });
    }

    // Enable validation for register fields
    if (registerFields) {
      const registerInputs = registerFields.querySelectorAll(
        "input[data-was-required]"
      );
      registerInputs.forEach((input) => {
        input.setAttribute("required", "");
      });
    }
  }

  // Re-render feather icons
  if (typeof feather !== "undefined") {
    setTimeout(() => feather.replace(), 50);
  }

  console.log("🔄 Form mode:", mode);
}

/**
 * Show Register Form (from footer link)
 */
function showRegisterForm() {
  showEmailForm();
  setTimeout(() => toggleFormMode("register"), 100);
}

/**
 * Toggle Password Visibility
 */
function togglePasswordVisibility(inputId) {
  console.log("🔄 togglePasswordVisibility called for:", inputId);

  const input = document.getElementById(inputId);
  if (!input) {
    console.error("❌ Input not found:", inputId);
    return;
  }

  console.log("✅ Input found - Current type:", input.type);

  // Simply toggle the input type
  if (input.type === "password") {
    input.type = "text";
    console.log("👁️ Password is now VISIBLE");
  } else {
    input.type = "password";
    console.log("🙈 Password is now HIDDEN");
  }

  // Update the icon if exists
  try {
    const wrapper = input.closest(".input-wrapper");
    const toggleBtn = wrapper?.querySelector(".password-toggle");
    const icon = toggleBtn?.querySelector("i");

    if (icon) {
      if (input.type === "text") {
        icon.setAttribute("data-feather", "eye-off");
      } else {
        icon.setAttribute("data-feather", "eye");
      }

      // Re-render feather icons
      if (typeof feather !== "undefined") {
        feather.replace();
      }
    }
  } catch (error) {
    console.warn("⚠️ Could not update icon:", error.message);
  }

  console.log("✅ Toggle complete - Final type:", input.type);
}

/**
 * Show Modal Alert
 */
function showModalAlert(message, type = "info") {
  const alert = document.getElementById("modalAlert");
  if (alert) {
    alert.textContent = message;
    alert.className = `modal-alert ${type}`;
    alert.style.display = "block";

    // Auto hide after 5 seconds
    setTimeout(() => {
      alert.style.display = "none";
    }, 5000);
  }

  console.log(`🔔 Alert (${type}):`, message);
}

// ==================== AUTHENTICATION METHODS ====================

/**
 * Google Login
 */
async function loginWithGoogle() {
  console.log("🔑 Initiating Google login...");

  // Store current page URL for return after login
  sessionStorage.setItem("redirectAfterLogin", window.location.pathname);

  // Redirect to Google OAuth endpoint
  window.location.href = "../api/oauth/google/login.php";
}

/**
 * Facebook Login
 */
async function loginWithFacebook() {
  console.log("🔑 Initiating Facebook login...");

  // Store current page URL for return after login
  sessionStorage.setItem("redirectAfterLogin", window.location.pathname);

  // Redirect to Facebook OAuth endpoint
  window.location.href = "../api/oauth/facebook/login.php";
}

/**
 * Email Login Handler
 */
async function handleEmailLogin(e) {
  e.preventDefault();
  console.log("🔐 handleEmailLogin called");

  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");
  const rememberMeCheckbox = document.getElementById("rememberMe");

  console.log("Email input found:", !!emailInput);
  console.log("Password input found:", !!passwordInput);

  const email = emailInput?.value.trim();
  const password = passwordInput?.value;
  const rememberMe = rememberMeCheckbox?.checked || false;

  console.log("Email value:", email);
  console.log("Password length:", password?.length);
  console.log("Remember me:", rememberMe);

  if (!email || !password) {
    showModalAlert("Silakan isi email dan password", "warning");
    return;
  }

  console.log("🔐 Attempting email login for:", email);
  showModalAlert("Memproses login...", "info");

  try {
    // Check if AuthSystem is available
    console.log("window.AuthSystem available:", typeof window.AuthSystem);
    console.log("window.AuthSystem object:", window.AuthSystem);

    if (window.AuthSystem && typeof window.AuthSystem.login === "function") {
      console.log("Calling window.AuthSystem.login...");
      const result = await window.AuthSystem.login(email, password);

      console.log("📥 Login result:", result);

      if (result.success) {
        console.log("✅ Login successful! User:", result.user);

        // Handle "Remember Me" functionality
        if (rememberMe) {
          // Store username/email in localStorage for auto-fill next time
          localStorage.setItem("rememberedUser", email);
          console.log("💾 User credentials saved for auto-fill");
        } else {
          // Remove saved credentials if "Remember Me" is not checked
          localStorage.removeItem("rememberedUser");
          console.log("🗑️ Removed saved credentials");
        }

        // Show success message
        showModalAlert("Login berhasil! Mengalihkan... 🎉", "success");

        // ✅ IMPORTANT: Wait longer for session to be fully saved
        console.log("⏰ Waiting for session to be fully saved...");

        // Wait 1 second for session to be written to server
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Verify session multiple times with server before redirect
        if (window.SessionManager) {
          let verified = false;
          let attempts = 0;
          const maxAttempts = 3;

          while (!verified && attempts < maxAttempts) {
            attempts++;
            console.log(
              `🔍 Verifying session attempt ${attempts}/${maxAttempts}...`
            );

            await window.SessionManager.checkAndUpdateSession();
            verified = window.SessionManager.isLoggedIn();

            if (!verified && attempts < maxAttempts) {
              console.warn(`⚠️ Session not verified yet, retrying...`);
              await new Promise((resolve) => setTimeout(resolve, 500));
            }
          }

          if (verified) {
            console.log(
              "✅ Session verified with server after",
              attempts,
              "attempts"
            );
          } else {
            console.error(
              "❌ Failed to verify session after",
              maxAttempts,
              "attempts"
            );
            showModalAlert(
              "Session tidak tersimpan dengan benar. Silakan coba login lagi.",
              "error"
            );
            return;
          }
        }

        // Check if there's a redirect URL saved
        const redirectUrl =
          sessionStorage.getItem("redirectAfterLogin") || "dashboard.html";
        console.log("🚀 Preparing redirect to:", redirectUrl);

        // Clear the redirect URL from session
        sessionStorage.removeItem("redirectAfterLogin");

        // Close modal and redirect
        console.log("⏰ Starting redirect...");
        setTimeout(() => {
          console.log("🔒 Closing modal...");
          closeLoginModal();

          console.log("🌐 Redirecting to:", redirectUrl);
          console.log("Current location:", window.location.href);

          // Force redirect to dashboard or intended page
          window.location.href = redirectUrl;

          console.log("✅ Redirect command executed");
        }, 200);
      } else {
        const errorMsg = result.message || "Username atau Password salah";
        console.error("❌ Login failed:", errorMsg);
        showModalAlert(errorMsg, "error");
      }
    } else {
      showModalAlert("Sistem autentikasi belum tersedia", "error");
      console.error("❌ AuthSystem not loaded or login method not found");
      console.log("Available window properties:", Object.keys(window));
    }
  } catch (error) {
    console.error("❌ Login exception:", error);
    showModalAlert("Terjadi kesalahan: " + error.message, "error");
  }
}

/**
 * Email Register Handler
 */
async function handleEmailRegister(e) {
  e.preventDefault();

  console.log("=== 📝 REGISTER HANDLER STARTED ===");

  // Get input elements
  const fullNameInput = document.getElementById("regFullName");
  const usernameInput = document.getElementById("regUsername");
  const emailInput = document.getElementById("regEmail");
  const passwordInput = document.getElementById("regPassword");

  console.log("Input elements found:");
  console.log("  - Full Name:", !!fullNameInput);
  console.log("  - Username:", !!usernameInput);
  console.log("  - Email:", !!emailInput);
  console.log("  - Password:", !!passwordInput);

  // Get values
  const fullName = fullNameInput?.value.trim();
  const username = usernameInput?.value.trim();
  const email = emailInput?.value.trim();
  const password = passwordInput?.value;

  console.log("Input values:");
  console.log("  - Full Name:", fullName);
  console.log("  - Username:", username);
  console.log("  - Email:", email);
  console.log("  - Password length:", password?.length);

  // Validation
  if (!fullName || !username || !email || !password) {
    console.warn("⚠️ Validation failed: Missing required fields");
    showModalAlert("Semua field harus diisi", "warning");
    return;
  }

  if (username.length < 3) {
    console.warn("⚠️ Validation failed: Username too short");
    showModalAlert("Username minimal 3 karakter", "warning");
    return;
  }

  if (!email.includes("@")) {
    console.warn("⚠️ Validation failed: Invalid email format");
    showModalAlert("Format email tidak valid", "warning");
    return;
  }

  if (password.length < 8) {
    console.warn("⚠️ Validation failed: Password too short");
    showModalAlert("Password minimal 8 karakter", "warning");
    return;
  }

  // Password strength validation
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  console.log("Password strength check:");
  console.log("  - Has uppercase:", hasUpperCase);
  console.log("  - Has lowercase:", hasLowerCase);
  console.log("  - Has number:", hasNumber);
  console.log("  - Has special char:", hasSpecial);

  if (!hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecial) {
    console.warn("⚠️ Validation failed: Password tidak memenuhi syarat");
    showModalAlert(
      "Password harus mengandung huruf besar, huruf kecil, angka, dan simbol",
      "warning"
    );
    return;
  }

  console.log("✅ All validations passed");
  console.log("📝 Attempting registration for:", email);
  showModalAlert("Memproses pendaftaran...", "info");

  try {
    // Check if AuthSystem is available
    console.log("Checking AuthSystem availability...");
    console.log("  - window.AuthSystem exists:", typeof window.AuthSystem);
    console.log(
      "  - register method exists:",
      typeof window.AuthSystem?.register
    );

    if (window.AuthSystem && typeof window.AuthSystem.register === "function") {
      const userData = {
        full_name: fullName, // Changed to match API expectation
        username: username,
        email: email,
        password: password,
      };

      console.log("📤 Sending registration data:");
      console.log(JSON.stringify(userData, null, 2));

      const result = await window.AuthSystem.register(userData);

      console.log("📥 Registration result received:");
      console.log(JSON.stringify(result, null, 2));

      if (result.success) {
        console.log("✅ Registration successful!");
        console.log("  - User ID:", result.user_id);
        console.log("  - Username:", result.username);

        showModalAlert(
          "Registrasi berhasil! Silakan login dengan akun Anda. 🎉",
          "success"
        );

        // Clear form
        if (fullNameInput) fullNameInput.value = "";
        if (usernameInput) usernameInput.value = "";
        if (emailInput) emailInput.value = "";
        if (passwordInput) passwordInput.value = "";

        // Switch to login mode after 2 seconds
        setTimeout(() => {
          console.log("🔄 Switching to login mode...");
          toggleFormMode("login");
          // Pre-fill email/username
          const loginEmailInput = document.getElementById("loginEmail");
          if (loginEmailInput) {
            loginEmailInput.value = username; // Use username instead of email
            console.log("✅ Pre-filled login field with:", username);
          }
        }, 2000);
      } else {
        const errorMsg = result.message || "Registrasi gagal";
        console.error("❌ Registration failed:", errorMsg);
        console.error("   Error details:", result.error);
        showModalAlert(errorMsg, "error");
      }
    } else {
      console.error("❌ AuthSystem not available!");
      console.log(
        "Available window properties:",
        Object.keys(window).filter((k) => k.includes("Auth"))
      );
      showModalAlert("Sistem autentikasi belum tersedia", "error");
    }
  } catch (error) {
    console.error("❌ Registration exception:", error);
    console.error("   Error name:", error.name);
    console.error("   Error message:", error.message);
    console.error("   Error stack:", error.stack);
    showModalAlert("Terjadi kesalahan: " + error.message, "error");
  }

  console.log("=== 📝 REGISTER HANDLER COMPLETED ===");
}

/**
 * Send OTP to Phone
 */
async function sendOTP() {
  const phoneInput = document.getElementById("phoneNumber");
  phoneNumber = phoneInput.value.trim();

  if (!phoneNumber) {
    showModalAlert("Silakan masukkan nomor handphone", "warning");
    return;
  }

  // Validate phone number (10-13 digits)
  if (phoneNumber.length < 10 || phoneNumber.length > 13) {
    showModalAlert("Nomor handphone harus 10-13 digit", "warning");
    return;
  }

  console.log("📱 Sending OTP to:", phoneNumber);
  showModalAlert("Mengirim kode OTP...", "info");

  try {
    // TODO: Implement OTP sending API
    // For now, simulate OTP sent
    setTimeout(() => {
      otpSent = true;

      // Show OTP verification step
      document.getElementById("phoneNumberStep").style.display = "none";
      document.getElementById("otpVerifyStep").style.display = "block";
      document.getElementById("sentPhoneNumber").textContent = phoneNumber;

      // Focus first OTP input
      const firstOtpInput = document.querySelector(".otp-input");
      if (firstOtpInput) firstOtpInput.focus();

      showModalAlert(
        "Kode OTP telah dikirim ke nomor Anda (Demo mode)",
        "success"
      );

      // Re-render feather icons
      if (typeof feather !== "undefined") {
        feather.replace();
      }
    }, 1500);
  } catch (error) {
    console.error("OTP send error:", error);
    showModalAlert("Gagal mengirim OTP", "error");
  }
}

/**
 * Verify OTP
 */
async function verifyOTP() {
  // Collect OTP from inputs
  const otpInputs = document.querySelectorAll(".otp-input");
  let otp = "";

  otpInputs.forEach((input) => {
    otp += input.value;
  });

  if (otp.length !== 6) {
    showModalAlert("Silakan masukkan kode OTP 6 digit", "warning");
    return;
  }

  console.log("🔐 Verifying OTP:", otp);
  showModalAlert("Memverifikasi OTP...", "info");

  try {
    // TODO: Implement OTP verification API
    // For now, simulate verification
    setTimeout(() => {
      // Simulate successful verification
      showModalAlert("Verifikasi berhasil! 🎉", "success");

      setTimeout(() => {
        closeLoginModal();
        // TODO: Create session for phone login
        window.location.reload();
      }, 1500);
    }, 1500);
  } catch (error) {
    console.error("OTP verification error:", error);
    showModalAlert("Kode OTP tidak valid", "error");
  }
}

/**
 * Change Phone Number
 */
function changePhone() {
  document.getElementById("phoneNumberStep").style.display = "block";
  document.getElementById("otpVerifyStep").style.display = "none";
  otpSent = false;

  // Clear phone input
  document.getElementById("phoneNumber").value = "";

  // Re-render feather icons
  if (typeof feather !== "undefined") {
    feather.replace();
  }
}

/**
 * Resend OTP
 */
function resendOTP() {
  showModalAlert("Mengirim ulang kode OTP...", "info");

  // Clear OTP inputs
  document.querySelectorAll(".otp-input").forEach((input) => {
    input.value = "";
  });

  // Simulate resending
  setTimeout(() => {
    showModalAlert("Kode OTP telah dikirim ulang", "success");
  }, 1500);
}

/**
 * Reset All Forms
 */
function resetAllForms() {
  // Reset email form
  const emailForm = document.getElementById("emailLoginForm");
  if (emailForm) emailForm.reset();

  // Reset phone form
  const phoneForm = document.getElementById("phoneLoginForm");
  if (phoneForm) phoneForm.reset();

  // Clear OTP inputs
  document.querySelectorAll(".otp-input").forEach((input) => {
    input.value = "";
  });

  // Reset states
  otpSent = false;
  phoneNumber = "";
  currentMode = "login";
  currentStep = "loginOptions";

  // Reset to login mode
  toggleFormMode("login");

  // Show login options
  showLoginOptions();
}

/**
 * Show Forgot Password Dialog
 */
function showForgotPassword() {
  const email = prompt(
    "🔑 Lupa Password?\n\nMasukkan alamat email Anda untuk menerima link reset password:"
  );

  if (!email) {
    console.log("❌ Forgot password cancelled");
    return;
  }

  if (!email.includes("@")) {
    showModalAlert("Format email tidak valid", "warning");
    return;
  }

  console.log("📧 Forgot password request for:", email);
  showModalAlert("Mengirim link reset password...", "info");

  // TODO: Implement forgot password API
  // For now, simulate sending email
  setTimeout(() => {
    showModalAlert(
      "Link reset password telah dikirim ke email Anda. Silakan cek inbox/spam folder.",
      "success"
    );
    console.log("✅ Password reset email sent (demo)");
  }, 1500);
}

// ==================== EVENT LISTENERS ====================

document.addEventListener("DOMContentLoaded", function () {
  console.log("🚀 Login Modal Manager initialized");

  // Email form submit
  const emailForm = document.getElementById("emailLoginForm");
  if (emailForm) {
    console.log("✅ Email form found, attaching submit listener");
    emailForm.addEventListener("submit", function (e) {
      console.log("📨 Form submitted, current mode:", currentMode);
      if (currentMode === "login") {
        handleEmailLogin(e);
      } else {
        handleEmailRegister(e);
      }
    });
  } else {
    console.error("❌ Email form not found!");
  }

  // Phone form submit
  const phoneForm = document.getElementById("phoneLoginForm");
  if (phoneForm) {
    phoneForm.addEventListener("submit", function (e) {
      e.preventDefault();
    });
  }

  // OTP inputs auto-focus
  const otpInputs = document.querySelectorAll(".otp-input");
  otpInputs.forEach((input, index) => {
    input.addEventListener("input", function () {
      if (this.value.length === 1 && index < otpInputs.length - 1) {
        otpInputs[index + 1].focus();
      }
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && !this.value && index > 0) {
        otpInputs[index - 1].focus();
      }
    });

    // Only allow numbers
    input.addEventListener("input", function () {
      this.value = this.value.replace(/[^0-9]/g, "");
    });
  });

  // Close modal when clicking outside
  const modalOverlay = document.getElementById("loginModal");
  if (modalOverlay) {
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) {
        closeLoginModal();
      }
    });
  }

  // Close modal with Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      const modal = document.getElementById("loginModal");
      if (modal && modal.classList.contains("active")) {
        closeLoginModal();
      }
    }
  });

  // Update login button to open modal instead of redirecting
  const loginBtn = document.getElementById("loginBtn");
  if (loginBtn) {
    loginBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openLoginModal();
    });
  }
});

// ==================== CONSOLE INFO ====================
console.log("✅ Login Modal Manager Loaded");
console.log("📋 Available methods:");
console.log("   • Google OAuth (Coming soon)");
console.log("   • Facebook OAuth (Coming soon)");
console.log("   • Email & Password (Active - Database integrated)");
console.log("   • Phone OTP (Coming soon)");
console.log("🎯 Usage: Click Masuk button, choose method, login/register");
