import OrderForm from '@/components/OrderForm';
import { getServices, getCourses, getProducts, getSettings } from '@/lib/data';

export const metadata = { title: 'অর্ডার করুন', description: 'সার্ভিস, কোর্স বা প্রোডাক্ট বেছে নিয়ে অর্ডার জমা দিন।' };

export default async function Order({ searchParams }) {
  const [service, course, product, s] = await Promise.all([getServices(), getCourses(), getProducts(), getSettings()]);
  const slug = searchParams?.item || searchParams?.service;
  const type = searchParams?.type || (searchParams?.service ? 'service' : undefined);
  return (
    <section className="section container narrow">
      <div className="head"><span className="kicker">অর্ডার</span><h1>অর্ডার করুন</h1><p className="muted">ফর্মটি পূরণ করুন, আমরা আপনার সাথে যোগাযোগ করব।</p></div>
      <OrderForm catalog={{ service, course, product }} type={type} slug={slug} pkg={searchParams?.package} s={s} />
    </section>
  );
}
