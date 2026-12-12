import Link from 'next/link';
export const metadata = { title: 'আমাদের সম্পর্কে', description: 'BCT IT SOLUTIONS ও Bangladesh Cyber Tribe (Team BCT) কমিউনিটি সম্পর্কে জানুন।' };

export default function About() {
  return (
    <section className="section container narrow">
      <div className="head"><span className="kicker">পরিচিতি</span><h1>আমাদের সম্পর্কে</h1></div>
      <div className="card prose">
        <p>Bangladesh Cyber Tribe (Team BCT) একটি প্রযুক্তিভিত্তিক কমিউনিটি, যারা সাইবার সিকিউরিটি, ওয়েব ও অ্যাপ ডেভেলপমেন্ট এবং ডিজিটাল টুলস নিয়ে কাজ করে।</p>
        <p>BCT IT SOLUTIONS-এর মাধ্যমে আমরা ব্যবসা ও প্রতিষ্ঠানের জন্য প্রফেশনাল আইটি সার্ভিস দিই: ওয়েবসাইট, অ্যাপ, গ্রাফিক ডিজাইন, সোশ্যাল মিডিয়া ম্যানেজমেন্ট এবং সিকিউরিটি চেক।</p>
        <p>আমাদের লক্ষ্য সহজ: বাংলাদেশের উদ্যোক্তা ও প্রতিষ্ঠানকে মানসম্মত ও সাশ্রয়ী ডিজিটাল সেবা দেওয়া, এবং সবার জন্য ফ্রি ও কাজের টুলস সহজলভ্য রাখা।</p>
      </div>
      <div className="row center-row mt"><Link href="/services" className="btn">সার্ভিস দেখুন</Link><Link href="/contact" className="btn btn-ghost">যোগাযোগ করুন</Link></div>
    </section>
  );
}
