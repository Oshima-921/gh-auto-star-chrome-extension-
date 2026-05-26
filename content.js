let working = false;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function isRunning() {
  const data = await chrome.storage.local.get("autoStarRunning");
  return data.autoStarRunning === true;
}

async function findStarButton() {
  const buttons = [...document.querySelectorAll("button")];

  for (const btn of buttons) {
    const text = btn.innerText.trim();

    if (text === "Star" && !btn.disabled && btn.offsetParent !== null) {
      return btn;
    }
  }

  return null;
}

async function clickNextPage() {
  const links = [...document.querySelectorAll("a")];

  for (const link of links) {
    const text = link.innerText.trim();

    if (text === "Next" || text.includes("Next")) {
      link.click();

      return true;
    }
  }

  return false;
}

async function worker() {
  if (working) return;

  working = true;

  while (true) {
    const running = await isRunning();

    if (!running) {
      working = false;
      return;
    }

    try {
      const starBtn = await findStarButton();

      if (starBtn) {
        starBtn.click();

        console.log("Star clicked");

        await sleep(3000);

        continue;
      }

      console.log("No Star button found. Going next page.");

      const moved = await clickNextPage();

      if (moved) {
        await sleep(5000);

        continue;
      }

      console.log("No next page. Waiting.");

      await sleep(5000);
    } catch (err) {
      console.error(err);

      await sleep(5000);
    }
  }
}

chrome.storage.onChanged.addListener(async (changes) => {
  if (changes.autoStarRunning && changes.autoStarRunning.newValue === true) {
    worker();
  }
});

(async () => {
  const running = await isRunning();

  if (running) {
    worker();
  }
})();
