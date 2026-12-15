import TrackForm from '@/components/TrackForm';
export const metadata = { title: 'অর্ডার ট্র্যাকিং', description: 'অর্ডার কোড দিয়ে আপনার অর্ডারের অবস্থা দেখুন।' };
export default function Track() {
  return (
    <section className="section container narrow">
      <div className="head"><span className="kicker">ট্র্যাকিং</span><h1>অর্ডার ট্র্যাক করুন</h1><p className="muted">অর্ডার কোড ও ফোন/ইমেইল দিয়ে অবস্থা দেখুন।</p></div>
      <TrackForm />
    </section>
  );
}
