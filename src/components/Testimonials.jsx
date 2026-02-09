import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Andi Kurnia",
    role: "Entrepreneur",
    text: "Program ini membantu saya melihat kegagalan sebagai data untuk perbaikan diri, bukan sebagai identitas yang mendefinisikan siapa saya.",
  },
  {
    name: "Siti Sarah",
    role: "Fresh Graduate",
    text: "Retret Selasar Diri di Ngawi adalah pengalaman magis. Udara Girikerto dan sesi deep talk-nya benar-benar menyembuhkan luka batin saya.",
  },
  {
    name: "Rizky Dwi",
    role: "Freelancer",
    text: "Sesi konseling profesional namun tetap hangat. Saya merasa didengarkan dan diberikan alat praktis untuk mengelola kecemasan.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimoni"
      className="py-24 bg-slate-50 overflow-hidden text-left"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-emerald-600 font-bold uppercase text-sm tracking-widest">
            Suara Mereka
          </h2>
          <h3 className="text-4xl font-bold text-slate-900 leading-tight">
            Berjalan Bersama Memberi Makna Baru
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-white p-10 rounded-[2.5rem] shadow-sm relative hover:shadow-xl transition-all border border-slate-100 text-left"
            >
              <Quote className="text-emerald-500 w-12 h-12 mb-6 opacity-20" />
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={14}
                    className="fill-emerald-500 text-emerald-500"
                  />
                ))}
              </div>
              <p className="text-slate-600 italic leading-relaxed mb-8">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center font-bold text-emerald-700">
                  {r.name[0]}
                </div>
                <div>
                  <h5 className="font-bold text-slate-900">{r.name}</h5>
                  <p className="text-xs text-slate-400 font-medium">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
