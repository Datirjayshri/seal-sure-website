export const SALES_EMAIL = "contactus@sealsure.in";

export function openMailClient(mailtoLink: string) {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  const mailAnchor = document.createElement("a");
  mailAnchor.href = mailtoLink;
  mailAnchor.style.display = "none";
  document.body.appendChild(mailAnchor);
  mailAnchor.click();
  document.body.removeChild(mailAnchor);

  window.location.assign(mailtoLink);
}

export function buildSimpleMailto(email: string) {
  return `mailto:${email}`;
}
