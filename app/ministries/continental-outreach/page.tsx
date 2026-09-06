import Navbar from "@/components/Navbar"

export default function ContinentalOutreachPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#0B1635]">
      <Navbar />

      <section className="relative overflow-hidden bg-[#071B4D] pt-32">
        <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-[#3B82F6]/20 blur-3xl" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
            Continental Outreach Ministries International
          </p>

          <h1 className="mt-5 max-w-5xl text-5xl font-bold leading-tight text-white sm:text-7xl">
            Who We Are
          </h1>

          <p className="mt-7 max-w-4xl text-lg leading-8 text-blue-100/75">
            Continental Outreach Ministries International runs with a
            Prophetic and Apostolic Mandate as received from our Lord and
            Saviour Jesus Christ.
          </p>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-blue-100/75">
            It is mantled with the responsibility to ignite the world through
            the word and set the hearts of Men on fire for God to transform
            their world.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-[#071B4D] p-8 text-white sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
                Our Vision
              </p>

              <div className="mt-8 space-y-7">
                {[
                  "To make the ways that lead to hell desolate and restore the path that leads to heaven (Matt 7:13-14, Luke 13:24)",
                  "To set the hearts of Men and the world on fire for God, and harvest souls for Jesus Christ",
                  "To birth new dimensions of God in all spheres of life.",
                ].map((item, index) => (
                  <div key={item} className="flex gap-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D4AF37] font-bold text-[#071B4D]">
                      {index + 1}
                    </span>

                    <p className="leading-8 text-blue-100/75">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-slate-50 p-8 sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
                Our Mission
              </p>

              <div className="mt-8 space-y-7">
                {[
                  "To crest into the hearts of Men sound biblical doctrine/teachings to help them grow into the full stature of Christ.",
                  "Prevailing Biblical-based prayers, founded on the bedrock of the Apostles and Prophets, with Jesus Christ being the Chief Cornerstone (Eph 2:19-22, Luke 18:1, 1 Thes 5:17)",
                  "Reaching out to Souls via Fellowship, Evangelism, Outreaches, Crusades, Seminars, Summits, Revival, and Conferences",
                ].map((item, index) => (
                  <div key={item} className="flex gap-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#071B4D] font-bold text-[#D4AF37]">
                      {index + 1}
                    </span>

                    <p className="leading-8 text-slate-600">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
            Our Expressions
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#071B4D] sm:text-5xl">
            Continental Outreach Ministries International
          </h2>

          <p className="mt-7 text-lg leading-9 text-slate-600">
            Continental Outreach Ministries International is our Mission
            ministry through which we reach out to the world through
            Outreaches, Crusades, Revival, Conferences, and Seminars. And also
            make disciples for Jesus Christ (Matt 28:18-20, Mark 16:15-18).
          </p>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[2.5rem] bg-[#071B4D] p-8 text-center sm:p-14">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
            Join Our Community
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://t.me/COMICONECTs"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full bg-[#D4AF37] px-7 py-4 font-bold text-[#071B4D] transition hover:bg-[#F0D477] sm:w-auto"
            >
              Join us on Telegram
            </a>

            <a
              href="https://chat.whatsapp.com/LT7X6DI4v228czI7DNDJDN?s=cl&p=a&mlu=4"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full border border-white/20 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Join us on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
