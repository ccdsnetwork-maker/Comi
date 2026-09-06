import Navbar from "@/components/Navbar"

export default function YoungMinistersHavenPage() {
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
            Young Ministers Haven
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-lg leading-9 text-blue-100/75">
            Young Ministers Haven is an expression of God to raise spiritual
            giants through in-depth study of the Word, biblically based
            prayers, and Mentorship.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-xl sm:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
              Join Our Community
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <a
                href="https://t.me/+L2MajriCy2c5ODVk"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-3xl bg-[#071B4D] p-7 text-white transition hover:-translate-y-1 hover:bg-[#0B286B]"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                  Telegram
                </p>

                <h2 className="mt-3 text-2xl font-bold">
                  Join our Telegram community
                </h2>
              </a>

              <a
                href="https://chat.whatsapp.com/KFb99HPgwJh3tBBwVYYbE3?s=cl&p=a&mlu=4"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-3xl bg-[#071B4D] p-7 text-white transition hover:-translate-y-1 hover:bg-[#0B286B]"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37]">
                  WhatsApp
                </p>

                <h2 className="mt-3 text-2xl font-bold">
                  Join our WhatsApp community
                </h2>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37]">
            Follow YMH Global
          </p>

          <h2 className="mt-5 text-4xl font-bold text-[#071B4D] sm:text-5xl">
            Connect with Young Ministers Haven
          </h2>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href="https://facebook.com/ymhglobal"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#071B4D] px-6 py-3 font-semibold text-white transition hover:bg-[#0B286B]"
            >
              Facebook
            </a>

            <a
              href="https://instagram.com/ymhglobal"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#071B4D] px-6 py-3 font-semibold text-white transition hover:bg-[#0B286B]"
            >
              Instagram
            </a>

            <a
              href="https://youtube.com/@ymhglobal"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#071B4D] px-6 py-3 font-semibold text-white transition hover:bg-[#0B286B]"
            >
              YouTube
            </a>

            <a
              href="https://tiktok.com/@ymh.global"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#071B4D] px-6 py-3 font-semibold text-white transition hover:bg-[#0B286B]"
            >
              TikTok
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
