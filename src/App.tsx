import Hero from './components/Hero';
import ResumeUpload from './components/ResumeUpload';

function App() {
  return (
    <>
      <Hero />
      <section className="bg-slate-950 py-20 px-4">
        <ResumeUpload />
      </section>
    </>
  );
}

export default App;
