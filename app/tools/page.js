import ToolsExplorer from '@/components/ToolsExplorer';
import { getTools } from '@/lib/data';

export const metadata = { title: 'ফ্রি অনলাইন টুলস', description: 'কনভার্টার, ডেভেলপার টুলস, টেক্সট ও ইমেজ টুলস, ক্যালকুলেটর — সবকিছু ফ্রি।' };

export default async function Tools() {
  const tools = await getTools();
  return (
    <section className="section container">
      <div className="head"><span className="kicker">টুলস</span><h1>ফ্রি অনলাইন টুলস</h1><p className="muted">{tools.length}টি টুল, কোনো লগইন ছাড়াই ব্যবহার করুন।</p></div>
      <ToolsExplorer tools={tools} />
    </section>
  );
}
