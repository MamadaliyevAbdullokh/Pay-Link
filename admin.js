
const amountInput = document.getElementById("summa");
const recipientInput = document.getElementById("recipient");
const linkInput = document.getElementById("generatedLink");
const statusText = document.getElementById("status");

const createButton = document.getElementById("createLink");
const copyButton = document.getElementById("copyLink");

createButton.addEventListener("click", () => {
  const amount = Number(amountInput.value);
  const recipient = recipientInput.value.trim();

  if (!Number.isSafeInteger(amount) || amount <= 0) {
    statusText.textContent = "Iltimos, to‘g‘ri summa kiriting.";
    return;
  }

  const paymentUrl = new URL("index.html", window.location.href);

  paymentUrl.searchParams.set("amount", String(amount));

  if (recipient) {
    paymentUrl.searchParams.set("to", recipient);
  }

  paymentUrl.searchParams.set(
    "id",
    "PL-" + Date.now().toString(36).toUpperCase()
  );

  linkInput.value = paymentUrl.href;

  statusText.textContent =
    "Havola yaratildi! Uni nusxalab yuborishingiz mumkin.";
});

copyButton.addEventListener("click", async () => {
  if (!linkInput.value) {
    statusText.textContent = "Avval havola yarating.";
    return;
  }

  try {
    await navigator.clipboard.writeText(linkInput.value);
    statusText.textContent = "Havola muvaffaqiyatli nusxalandi!";
  } catch (error) {
    linkInput.select();
    statusText.textContent =
      "Havolani tanladim. Ctrl+C orqali nusxalang.";
  }
});
