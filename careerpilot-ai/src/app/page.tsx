import Hero from '@/components/Hero';
import ResumeUpload from '@/components/ResumeUpload';

export default function Home() {
  return (
    <main>
      <Hero />
      <section className="bg-slate-950 py-16 px-4 border-t border-slate-900">
        <ResumeUpload />
      </section>
    </main>
  );
}
