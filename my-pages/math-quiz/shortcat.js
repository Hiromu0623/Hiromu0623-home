// 右クリック禁止
document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
});

// ショートカットキー禁止
document.addEventListener("keydown", (e) => {
  // F12
  if (e.key === "F12") {
    e.preventDefault();
  }
  // Ctrl+Shift+I / Ctrl+Shift+J / Ctrl+Shift+C (Windows)
  if (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(e.key.toUpperCase())) {
    e.preventDefault();
  }
  // Cmd+Option+I / Cmd+Option+J / Cmd+Option+C (Mac)
  if (e.metaKey && e.altKey && ["I", "J", "C"].includes(e.key.toUpperCase())) {
    e.preventDefault();
  }
  // Ctrl+U / Cmd+U (ソースコード表示)
  if ((e.ctrlKey || e.metaKey) && e.key.toUpperCase() === "U") {
    e.preventDefault();
  }
   if ((e.ctrlKey || e.metaKey) && e.key.toUpperCase() === "S") {
    e.preventDefault();
  }
});
