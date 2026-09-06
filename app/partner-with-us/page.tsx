import Navbar from "@/components/Navbar"

export default function PartnerWithUsPage() {
  return (
    <main className="min-h-screen bg-white text-[#0B1635]">
      <Navbar />

      <section className="relative overflow-hidden bg-[#071B4D] pt-32">
        <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-[#3B82F6]/20 blur-3xl" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center lg:px-8 lg:py-32">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
            Continental Outreach Ministries International
          </p>

          <h1 className="mt-4 text-5xl font-bold text-white sm:text-7xl">
            Partner With Us
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-blue-100/70">
            Join hands with us to build, equip and transform lives beyond
            borders.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="space-y-6 text-lg leading-9 text-slate-600">
            <p className="text-2xl font-bold text-[#071B4D]">Luke 8</p>

            <p>
              And also some women who had been cured of evil spirits and
              diseases: Mary, called Magdalene, from whom seven demons had been
              expelled;
            </p>

            <p>
              And Joanna, the wife of Chuza, Herod's household manager; and
              Susanna; and many others, who ministered to and provided for Him
              and them out of their property and personal belongings.
            </p>

            <p>
              Jesus, during his earthly ministry, received the help and
              partnership of men because the Kingdom of God needs money to
              advance beyond borders.
            </p>

            <p>
              We call on kingdom partners to join hands with us to build a
              place to worship the Lord, fellowship with the brethren and also
              propagate the gospel of Grace beyond borders.
            </p>

            <p>
              The 21st Century Church requires money to advance beyond borders,
              and we implore you to honour the Lord with your substance by
              partnering with us.
            </p>

            <p>
              You could partner with us weekly, monthly and/or as the Holy
              Spirit inspires you to do so.
            </p>
          </div>

          <div className="mt-16 rounded-[2rem] bg-slate-50 p-8 sm:p-10">
            <h2 className="text-3xl font-bold text-[#071B4D]">
              Our Needs
            </h2>

            <ol className="mt-7 space-y-4 text-lg leading-8 text-slate-600">
              <li>1. A place of worship around the Ojodu/Berger axis</li>
              <li>2. Musical Instruments</li>
              <li>3. Sound Equipments</li>
              <li>4. Media Gadgets</li>
              <li>5. Evangelism Buses</li>
              <li>6. Technical Equipments</li>
              <li>7. Lighting</li>
            </ol>
          </div>

          <div className="mt-12 space-y-6 text-lg leading-9 text-slate-600">
            <p>
              Kindly partner with Timothy Kolawole Babalola and the various
              expressions of God through him. When you do so, you play a
              pivotal role in helping lives get transformed, destinies shaped,
              and people fulfil purpose. You can partner with us financially
              and materially.
            </p>

            <div className="rounded-[2rem] bg-[#071B4D] p-8 text-center sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
                Our Budget
              </p>

              <p className="mt-3 text-4xl font-black text-white sm:text-5xl">
                ₦5bn to ₦10bn
              </p>
            </div>
          </div>

          <div className="mt-16 rounded-[2rem] border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-8 text-center sm:p-12">
            <h2 className="text-3xl font-bold text-[#071B4D]">
              Call For Action
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Kindly use the link below to partner with us.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <a
                href="https://flutterwave.com/donate/outfovh47mcm"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-[#071B4D] px-6 py-5 font-bold text-white transition hover:bg-[#0B286B]"
              >
                <span className="block text-xs uppercase tracking-widest text-[#D4AF37]">
                  For Naira
                </span>
                <span className="mt-2 block text-lg">
                  Partner With Us
                </span>
              </a>

              <a
                href="https://pay.squadco.com/comiconnectsgivings"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border-2 border-[#071B4D] bg-white px-6 py-5 font-bold text-[#071B4D] transition hover:bg-slate-50"
              >
                <span className="block text-xs uppercase tracking-widest text-[#071B4D]/60">
                  Naira — Squadco
                </span>
                <span className="mt-2 block text-lg">
                  Give via Squadco
                </span>
              </a>

              <a
                href="https://flutterwave.com/donate/pphbztntkwin"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-[#071B4D] px-6 py-5 font-bold text-white transition hover:bg-[#0B286B]"
              >
                <span className="block text-xs uppercase tracking-widest text-[#D4AF37]">
                  For Foreign Currencies
                </span>
                <span className="mt-2 block text-lg">
                  Partner With Us
                </span>
              </a>
            </div>

            <p className="mt-10 text-lg leading-8 text-slate-600">
              Thank you in anticipation as you contribute to build, equip, and
              transform men beyond borders.
            </p>

            <p className="mt-6 font-bold text-[#071B4D]">
              Love from Timothy Kolawole Babalola.
            </p>

            <p className="mt-3 text-xl font-black text-[#D4AF37]">
              You are Favoured!!!
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
