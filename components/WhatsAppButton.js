export default function WhatsAppButton({ number }) {
  if (!number) return null;
  return (
    <a className="wa" href={'https://wa.me/' + number} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp-এ মেসেজ দিন">
      💬 <span>WhatsApp</span>
    </a>
  );
}
