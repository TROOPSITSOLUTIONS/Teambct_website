import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="section container center">
      <div className="big">🔎</div>
      <h1>পেজটি পাওয়া যায়নি</h1>
      <p className="muted">আপনি যে লিংকে এসেছেন সেটি হয়তো সরানো হয়েছে।</p>
      <Link href="/" className="btn">হোমে ফিরে যান</Link>
    </section>
  );
}
