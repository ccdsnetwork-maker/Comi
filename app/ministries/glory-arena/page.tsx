import Navbar from "@/components/Navbar"

export default function GloryArenaPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#0B1635]">
      <Navbar />

      <section className="relative overflow-hidden bg-[#071B4D] pt-32">
        <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-[#3B82F6]/20 blur-3xl" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center lg:px-8 lg:py-36">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
            An Expression of God
          </p>

          <h1 className="mt-5 text-5xl font-bold text-white sm:text-7xl">
            The Glory Arena Global
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-9 text-blue-100/75">
            The Glory Arena Global is an expression of God where we grow Men
            to the full stature of Christ (Eph 4:11-13).
          </p>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-xl sm:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
              Weekly Service
            </p>

            <h2 className="mt-5 text-4xl font-bold text-[#071B4D] sm:text-5xl">
              Every Sunday at 3:00 PM
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-500">
              This is an expression of God that holds weekly services at
              3:00 PM every Sunday.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-[2.5rem] bg-[#071B4D] p-8 sm:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
              Ogun State Address
            </p>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-5xl">
              The Glory Arena
            </h2>

            <p className="mt-7 text-lg leading-9 text-blue-100/75">
              29, Moshood Ekun Street, Opp White Mosque, Foursquare Inside via
              Foursquare Bus-stop, Oke-aro, Ogun State, Nigeria
            </p>

            <div className="mt-7 inline-flex rounded-full bg-[#D4AF37] px-5 py-3 text-sm font-bold text-[#071B4D]">
              NAZARETH COLLEGE
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
