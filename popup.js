document.getElementById("start").addEventListener("click", async () => {
  await chrome.storage.local.set({
    autoStarRunning: true,
  });
});

document.getElementById("stop").addEventListener("click", async () => {
  await chrome.storage.local.set({
    autoStarRunning: false,
  });
});
