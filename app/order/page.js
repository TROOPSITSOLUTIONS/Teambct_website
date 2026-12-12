import OrderForm from '@/components/OrderForm';
import { getServices, getSettings } from '@/lib/data';

export const metadata = { title: 'অর্ডার করুন', description: 'আপনার পছন্দের সার্ভিস ও প্যাকেজ বেছে নিয়ে অর্ডার জমা দিন।' };

export default async function Order({ searchParams }) {
  const [services, s] = await Promise.all([getServices(), getSettings()]);
  return (
    <section className="section container narrow">
      <div className="head"><span className="kicker">অর্ডার</span><h1>সার্ভিস অর্ডার করুন</h1><p className="muted">ফর্মটি পূরণ করুন, আমরা আপনার সাথে যোগাযোগ করব।</p></div>
      <OrderForm services={services} slug={searchParams?.service} pkg={searchParams?.package} whatsapp={s.whatsapp} telegram={s.telegram} />
    </section>
  );
}
