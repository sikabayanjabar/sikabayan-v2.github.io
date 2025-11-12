/**
 * Login Modal Manager
 * Handles login modal popup functionality across all pages
 */

// Login Modal Functions
function openLoginModal() {
  const modal = document.getElementById("loginModal");
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent background scrolling

    // Re-render feather icons in modal
    setTimeout(() => {
      if (typeof feather !== "undefined") {
        feather.replace();
      }
    }, 100);

    console.log("🔓 Login modal opened");
  }
}

function closeLoginModal() {
  const modal = document.getElementById("loginModal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = ""; // Restore scrolling
    console.log("🔒 Login modal closed");
  }
}

// Initialize modal functionality when DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  // Close modal when clicking outside
  const modalOverlay = document.getElementById("loginModal");
  if (modalOverlay) {
    modalOverlay.addEventListener("click", function (e) {
      if (e.target === modalOverlay) {
        closeLoginModal();
      }
    });
  }

  // Update all login buttons to open modal instead of redirecting
  const loginButtons = document.querySelectorAll(
    '.login-btn, a[href="login.html"]'
  );
  loginButtons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openLoginModal();
    });
  });

  // Close modal with Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeLoginModal();
    }
  });

  console.log("✅ Login modal system initialized");
});

// Login option handlers
function loginWithGoogle() {
  console.log("🔑 Login with Google");
  alert("Login dengan Google akan segera tersedia!");
  // TODO: Implement Google OAuth
  // window.location.href = '/auth/google';
}

function loginWithFacebook() {
  console.log("🔑 Login with Facebook");
  alert("Login dengan Facebook akan segera tersedia!");
  // TODO: Implement Facebook OAuth
  // window.location.href = '/auth/facebook';
}

function loginWithEmail() {
  console.log("📧 Login with Email");
  // Redirect to email login page
  closeLoginModal();
  window.location.href = "login.html";
}

function loginWithPhone() {
  console.log("📱 Login with Phone");
  alert("Login dengan Nomor HP akan segera tersedia!");
  // TODO: Implement phone authentication
  // closeLoginModal();
  // window.location.href = 'login.html?method=phone';
}
