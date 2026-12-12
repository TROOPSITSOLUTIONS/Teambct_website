import ContactForm from '@/components/ContactForm';
import { getSettings } from '@/lib/data';
export const metadata = { title: 'যোগাযোগ', description: 'আমাদের সাথে যোগাযোগ করুন — প্রশ্ন, পরামর্শ বা প্রজেক্ট নিয়ে কথা বলুন।' };

export default async function Contact() {
  const s = await getSettings();
  return (
    <section className="section container">
      <div className="head"><span className="kicker">যোগাযোগ</span><h1>আমাদের সাথে কথা বলুন</h1></div>
      <div className="grid g2 top">
        <ContactForm />
        <div className="card">
          <h3>সরাসরি যোগাযোগ</h3>
          <div className="contact-list">
            {s.telegram && <a href={s.telegram} target="_blank" rel="noopener noreferrer">✈️ Telegram চ্যানেল</a>}
            {s.facebook && <a href={s.facebook} target="_blank" rel="noopener noreferrer">📘 Facebook পেজ</a>}
            {s.whatsapp && <a href={'https://wa.me/' + s.whatsapp} target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>}
            {s.phone && <span>📞 {s.phone}</span>}
            {s.email && <span>✉️ {s.email}</span>}
            {s.address && <span>📍 {s.address}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}
