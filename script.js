/* ══════════════════════════════════════════════════════════════
   HOW TO SET A USER
   Call setUser() with any of these fields to update the page.

   setUser({
     name:     "Alex Johnson",      // shown in sidebar + modal
     handle:   "@alexj",            // shown in sidebar + modal
     initials: "AJ",                // 2 letters for the avatar circle
     color:    "#5a7fc1",           // avatar background color
     email:    "alex@company.com"   // shown under Settings heading
   });
══════════════════════════════════════════════════════════════ */

function setUser({
  name     = "Your Name",
  handle   = "@handle",
  initials = "??",
  color    = "#8a7a6a",
  email    = "user@example.com"
} = {}) {
  document.querySelector(".user-avatar").textContent        = initials;
  document.querySelector(".user-avatar").style.background   = color;
  document.querySelector(".user-name").textContent          = name;
  document.querySelector(".user-handle").textContent        = handle;
  document.getElementById("user-email").textContent         = email;
  document.getElementById("user-handle").innerHTML          =
    handle + ' <i class="ti ti-external-link" style="font-size:13px;"></i>';
}

/* ── Tab switching ── */
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(panel => panel.classList.remove("active"));
    tab.classList.add("active");
    document.querySelector(`.tab-panel[data-tab="${target}"]`)?.classList.add("active");
  });
});

/* ── Close modal ── */
document.querySelector(".modal-close").addEventListener("click", () => {
  document.querySelector(".modal").style.opacity        = "0.3";
  document.querySelector(".modal").style.pointerEvents  = "none";
});


/* ══════════════════════════════════════════════════════════════
   SET YOUR USER HERE — uncomment and fill in the details below
══════════════════════════════════════════════════════════════ */

// setUser({
//   name:     "Sarah Ahmed",
//   handle:   "@sarah",
//   initials: "SA",
//   color:    "#6a8fc1",
//   email:    "sarah@company.com"
// });