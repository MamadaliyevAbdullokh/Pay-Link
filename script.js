
const PAYLINK_CONFIG = {
  amount: 100000,
  recipient: "PayLink foydalanuvchisi"
};

const amountElement = document.getElementById("amount");
const recipientElement = document.getElementById("recipient");
const payButton = document.getElementById("payButton");
const notice = document.getElementById("notice");
const yearElement = document.getElementById("year");

const params = new URLSearchParams(window.location.search);

const linkAmount = Number(params.get("amount"));
const linkRecipient = params.get("to");
const paymentId = params.get("id");

const amount = Number.isSafeInteger(linkAmount) && linkAmount > 0
  ? linkAmount
  : PAYLINK_CONFIG.amount;

const recipient = linkRecipient
  ? linkRecipient
  : PAYLINK_CONFIG.recipient;

if (amountElement) {
  amountElement.textContent = new Intl.NumberFormat("uz-UZ").format(amount);
}

if (recipientElement) {
  recipientElement.textContent = recipient;
}

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const paymentIdRow = document.getElementById("paymentIdRow");
const paymentIdElement = document.getElementById("paymentId");

if (paymentId && paymentIdRow && paymentIdElement) {
  paymentIdElement.textContent = paymentId;
  paymentIdRow.hidden = false;
}

if (payButton && notice) {
  payButton.addEventListener("click", () => {
    notice.innerHTML = `
      <span class="notice-icon">i</span>
      <p>
        <strong>Demo rejim.</strong>
        To‘lov amalga oshirilmadi.
        Haqiqiy to‘lov uchun Click yoki Payme rasmiy API integratsiyasi kerak.
      </p>
    `;

    notice.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  });
}
