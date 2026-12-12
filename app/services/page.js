import ServiceCard from '@/components/ServiceCard';
import { getServices } from '@/lib/data';

export const metadata = { title: 'আমাদের সার্ভিস', description: 'ওয়েবসাইট, অ্যাপ, ডিজাইন, সোশ্যাল মিডিয়া ও সিকিউরিটি সার্ভিস — প্যাকেজ ও দামসহ।' };

export default async function Services() {
  const services = await getServices();
  return (
    <section className="section container">
      <div className="head"><span className="kicker">সার্ভিস</span><h1>আমাদের সার্ভিসসমূহ</h1><p className="muted">প্রতিটি সার্ভিসে প্যাকেজ ও দাম দেখে সরাসরি অর্ডার করতে পারবেন।</p></div>
      <div className="grid g3">{services.map((s) => <ServiceCard key={s.id} s={s} />)}</div>
    </section>
  );
}
