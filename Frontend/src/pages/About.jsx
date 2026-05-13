import { useState, useEffect, useRef } from "react";

/* ── InView Hook ── */
const useInView = (threshold = 0.2) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setInView(true),
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return [ref, inView];
};

/* ── Fade Wrapper ── */
const Fade = ({ children }) => {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {children}
    </div>
  );
};

/* ── Icon ── */
const Icon = ({ d }) => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

/* ── Data ── */
const stats = [
  ["250+", "Hotels"],
  ["48", "Countries"],
  ["1.2M+", "Happy Guests"],
  ["15+", "Years Experience"],
];

const values = [
  { title: "Verified Quality", d: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  { title: "Best Price Guarantee", d: "M12 6v12m-3-2.818l.879.659c1.171.879..." },
  { title: "24/7 Support", d: "M18 18.72a9.094 9.094 0 003.741-.479..." },
];

const team = [
  { name: "Aditi Rao", role: "CEO" },
  { name: "Marcus Silva", role: "Head of Partnerships" },
  { name: "Layla Khan", role: "Guest Experience" },
];

/* ── PAGE ── */
export default function AboutPage() {
  return (
    <div className="bg-[#05101f] text-white font-sans">

      {/* HERO */}
      <section className="min-h-[75vh] pt-28 flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
          Luxury stays,<br /> trusted globally
        </h1>
        <p className="text-cyan-400 tracking-widest text-xs mt-4">
          Redefining hospitality worldwide
        </p>
      </section>

      {/* ABOUT TEXT */}
      <section className="max-w-4xl mx-auto px-6 pb-16 text-center">
        <Fade>
          <p className="text-gray-300 leading-relaxed">
            We connect travelers with premium hotels across the world, ensuring comfort,
            trust, and unforgettable experiences. Our mission is to redefine hospitality
            through technology and personalized service.
          </p>
        </Fade>
      </section>

      {/* STATS */}
      <section className="grid grid-cols-2 md:grid-cols-4 text-center py-16 gap-6 border-y border-white/10">
        {stats.map(([num, label], i) => (
          <Fade key={i}>
            <h2 className="text-2xl font-bold">{num}</h2>
            <p className="text-gray-400 text-sm">{label}</p>
          </Fade>
        ))}
      </section>

      {/* VALUES */}
      <section className="grid md:grid-cols-3 gap-6 px-6 py-16">
        {values.map((v, i) => (
          <Fade key={i}>
            <div className="p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition">
              <Icon d={v.d} />
              <h3 className="mt-3 font-semibold">{v.title}</h3>
              <p className="text-sm text-gray-400 mt-2">
                Premium hospitality standard across all properties.
              </p>
            </div>
          </Fade>
        ))}
      </section>

      {/* TEAM */}
      <section className="px-6 pb-20">
        <h2 className="text-center text-2xl font-semibold mb-10">Our Leadership</h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {team.map((t, i) => (
            <Fade key={i}>
              <div className="bg-white/5 border border-white/10 p-6 rounded-xl text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-cyan-500/20 flex items-center justify-center mb-3">
                  <span className="text-cyan-300 font-bold">
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-semibold">{t.name}</h3>
                <p className="text-sm text-gray-400">{t.role}</p>
              </div>
            </Fade>
          ))}
        </div>
      </section>

    </div>
  );
}