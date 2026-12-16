export default function WhatsAppButton({ number }) {
  if (!number) return null;
  return (
    <a className="wa" href={'https://wa.me/' + number} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp-এ মেসেজ দিন">
      <i className="fab fa-whatsapp" /> <span>WhatsApp</span>
    </a>
  );
}
