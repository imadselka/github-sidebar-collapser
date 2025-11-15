function getSidebar() {
  return document.querySelector(
    'aside.feed-left-sidebar, aside[class*="Layout-sidebar"], aside[class*="feed"], aside[class*="sidebar"], aside[style*="height"]',
  );
}

function toggleSidebar(sidebar) {
  const collapsed = sidebar.classList.toggle("github-sidebar-collapsed");
  localStorage.setItem("github-sidebar-collapsed", collapsed);
}

function init() {
  const sidebar = getSidebar();
  if (sidebar) {
    // Restore collapsed state from localStorage
    const isCollapsed =
      localStorage.getItem("github-sidebar-collapsed") === "true";
    if (isCollapsed) {
      sidebar.classList.add("github-sidebar-collapsed");
    }

    // Keyboard shortcut: Ctrl + B (or Cmd + B on Mac)
    document.addEventListener("keydown", (e) => {
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key === "b" &&
        !e.shiftKey &&
        !e.altKey
      ) {
        e.preventDefault();
        toggleSidebar(sidebar);
      }
    });
  }
}

const observer = new MutationObserver(() => {
  const sidebar = getSidebar();
  if (sidebar) {
    observer.disconnect();
    init();
  }
});

observer.observe(document.body, { childList: true, subtree: true });
