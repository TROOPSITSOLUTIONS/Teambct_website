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
          <div>
            {s.telegram && <a className="ctact" href={s.telegram} target="_blank" rel="noopener noreferrer"><i className="fab fa-telegram" />Telegram চ্যানেল</a>}
            {s.facebook && <a className="ctact" href={s.facebook} target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook-f" />Facebook পেজ</a>}
            {s.whatsapp && <a className="ctact" href={'https://wa.me/' + s.whatsapp} target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp" />WhatsApp</a>}
            {s.phone && <span className="ctact"><i className="fas fa-phone" />{s.phone}</span>}
            {s.email && <span className="ctact"><i className="fas fa-envelope" />{s.email}</span>}
            {s.address && <span className="ctact"><i className="fas fa-location-dot" />{s.address}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}
