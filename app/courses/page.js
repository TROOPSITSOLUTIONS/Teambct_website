import CatalogCard from '@/components/CatalogCard';
import { getCourses } from '@/lib/data';

export const metadata = { title: 'একাডেমি — স্কিল কোর্স', description: 'BCT IT SOLUTIONS-এর স্কিল ডেভেলপমেন্ট কোর্স। দাম দেখে সরাসরি এনরোল করুন।' };

export default async function Courses() {
  const list = await getCourses();
  return (
    <section className="section container">
      <div className="head"><span className="kicker">একাডেমি</span><h1>স্কিল ডেভেলপমেন্ট কোর্স</h1><p className="muted">হাতেকলমে শিখুন, নিজের স্কিল বাড়ান।</p></div>
      {list.length ? <div className="grid g3">{list.map((c) => <CatalogCard key={c.id} item={c} base="courses" />)}</div> : <p className="center muted">শীঘ্রই কোর্স আসছে।</p>}
    </section>
  );
}
