// Email / Profil kirish oynasi o'chirildi (ochiq kirish rejimi)
(() => {
try {
localStorage.setItem("aragid_user_age", "22");
localStorage.setItem("aragid_user_gender", "other");
localStorage.setItem("aragid_logged_in", "true");
localStorage.setItem("aragid_auth", "true");
localStorage.setItem("aragid_profile_done", "true");
} catch (e) {}
window.openAuthGate = function () {};
window.showAuthModal = function () {};
window.requireAuth = function () { return true; };
})();
