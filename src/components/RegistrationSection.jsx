import RegistrationForm from "./RegistrationForm";

export default function RegistrationSection() {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100 text-left">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-5 gap-16 items-center">
        {/* Left Info */}
        <div className="md:col-span-2 text-center md:text-left space-y-6">
          <h4 className="text-slate-900 font-bold text-4xl leading-tight text-left">
            Siap Berjalan Bersama?
          </h4>
          <p className="text-slate-600 text-lg text-left">
            Pilih layanan yang paling kamu butuhkan saat ini. Rahasia
            identitasmu adalah prioritas utama kami.
          </p>
          <div className="flex justify-center md:justify-start gap-8 pt-6 text-left">
            <div className="text-left">
              <p className="text-4xl font-bold text-slate-900">100%</p>
              <p className="text-xs uppercase font-bold text-slate-400 text-left">
                Aman & Terpercaya
              </p>
            </div>
            <div className="w-px h-12 bg-slate-200" />
            <div className="text-left">
              <p className="text-4xl font-bold text-slate-900">50+</p>
              <p className="text-xs uppercase font-bold text-slate-400 text-left">
                Jiwa Terbantu
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-3">
          <RegistrationForm />
        </div>
      </div>
    </section>
  );
}
