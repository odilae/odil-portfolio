import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const projects = [
    {
      title: "Freelans",
      image: "/images/logo_1_odil_ae.png",
      type: "Video montaj",
      note: "Turli montaj ishlari",
      slug: "freelans",
    },
    {
      title: "YOL AGENCY",
      image: "/images/logo_2_yol_agency.png",
      type: "Video montaj",
      note: "Kontent uchun montaj",
      slug: "yol-agency",
    },
    {
      title: "Ibrohim Gulyamov",
      image: "/images/logo_3_ibrohim.png",
      type: "Video montaj",
      note: "Shaxsiy brend montaji",
      slug: "ibrohim",
    },
    {
      title: "Dreamwood",
      image: "/images/logo_4_dreamwood.png",
      type: "Video montaj",
      note: "Biznes kontenti montaji",
      slug: "dreamwood",
    },
  ];

  const services = [
    {
      title: "Video montaj",
      text: "Reklama, kontent va turli formatdagi videolar uchun montaj ishlari.",
    },
    {
      title: "Motion dizayn",
      text: "Kadrni kuchaytiradigan animatsiya, harakat va vizual detal ishlari.",
    },
    {
      title: "Reklama roliklari",
      text: "Brend va mahsulot uchun zamonaviy va e’tibor tortadigan roliklar.",
    },
    {
      title: "Ijtimoiy tarmoq kontenti",
      text: "Instagram, reels va boshqa platformalar uchun mos video kontent.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-4 md:px-12 lg:px-20">
          <a
            href="#top"
            className="text-sm font-medium uppercase tracking-[0.2em] text-white"
          >
            ODIL AE
          </a>

          <nav className="hidden items-center gap-6 text-sm uppercase tracking-[0.18em] text-white/65 md:flex">
            <a href="#works" className="transition hover:text-white">
              Ishlarim
            </a>
            <a href="#about" className="transition hover:text-white">
              Man haqimda
            </a>
            <a href="#services" className="transition hover:text-white">
              Xizmatlar
            </a>
            <a href="#contact" className="transition hover:text-white">
              Aloqa
            </a>
          </nav>
        </div>
      </header>

      <section
        id="top"
        className="relative overflow-hidden px-6 pb-10 pt-10 md:px-12 lg:px-20"
      >
        <div className="absolute inset-0 opacity-100">
          <div className="absolute left-[-120px] top-[-80px] h-[420px] w-[420px] rounded-full bg-white/[0.04] blur-3xl" />
          <div className="absolute right-[-100px] top-[120px] h-[320px] w-[320px] rounded-full bg-[#4ADE80]/[0.07] blur-3xl" />
          <div className="absolute bottom-[-120px] left-[35%] h-[320px] w-[320px] rounded-full bg-white/[0.03] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1600px]">
          <div className="flex items-center justify-between text-sm uppercase tracking-[0.2em] text-white/65">
            <p>ODIL AE</p>
            <p>Video montaj / Motion</p>
          </div>

          <div className="mt-16 grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="mb-6 text-sm uppercase tracking-[0.25em] text-[#4ADE80]/80">
                Portfolio 2026
              </p>

              <h1 className="max-w-5xl text-5xl font-semibold leading-[0.9] tracking-tight md:text-7xl lg:text-[96px]">
                Sizga yoqadigan va maqsadingizga mos montajni qilib bera olaman.
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-7 text-white/60 md:text-lg">
                Reklama roliklari, ijtimoiy tarmoq videolari, brend kontenti va
                turli uslubdagi montajlar ustida ishlayman. Har bir ishda toza,
                premium va esda qoladigan vizual natija berishga harakat qilaman.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#works"
                  className="rounded-full border border-[#4ADE80]/40 bg-[#4ADE80] px-6 py-3 text-sm uppercase tracking-[0.18em] text-black transition hover:bg-[#86EFAC]"
                >
                  Ishlarimni ko‘rish
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-white/20 px-6 py-3 text-sm uppercase tracking-[0.18em] text-white/70 transition hover:border-[#4ADE80] hover:text-[#4ADE80]"
                >
                  Bog‘lanish
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[32px] border border-[#4ADE80]/15 bg-[#4ADE80]/5 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#4ADE80]/70">
                  Yo‘nalish
                </p>
                <p className="mt-4 text-2xl font-medium md:text-3xl">
                  Reklama va kreativ montaj
                </p>
              </div>

              <div className="rounded-[32px] border border-[#4ADE80]/15 bg-[#4ADE80]/5 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#4ADE80]/70">
                  Uslub
                </p>
                <p className="mt-4 text-2xl font-medium md:text-3xl">
                  Minimal / Premium / Tez ritm
                </p>
              </div>

              <div className="rounded-[32px] border border-[#4ADE80]/15 bg-[#4ADE80]/5 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#4ADE80]/70">
                  Joylashuv
                </p>
                <p className="mt-4 text-2xl font-medium md:text-3xl">
                  Toshkent viloyati, Chirchiq
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="works"
        className="border-t border-white/10 px-6 py-24 md:px-12 lg:px-20"
      >
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#4ADE80]/80">
              Ishlarim
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">
              Tanlangan loyihalar
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-white/45">
            Har bir loyiha uslub, mijoz talabi va maqsadga qarab yondashilgan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <Link
              key={project.title}
              href={`/projects/${project.slug}`}
              className="group overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#4ADE80]/40 hover:bg-[#4ADE80]/[0.04]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[26px] bg-neutral-900">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              </div>

              <div className="mt-6 flex items-start justify-between gap-4">
                <div className="max-w-[80%]">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#4ADE80]/70">
                    {project.type}
                  </p>
                  <h3 className="mt-3 text-2xl font-medium md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/50 md:text-base">
                    {project.note}
                  </p>
                </div>

                <span className="rounded-full border border-[#4ADE80]/20 px-3 py-1 text-xs text-[#4ADE80]/70 transition group-hover:border-[#4ADE80]/50 group-hover:text-[#4ADE80]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="about"
        className="border-t border-white/10 px-6 py-20 md:px-12 lg:px-20"
      >
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#4ADE80]/80">
              Man haqimda
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-tight md:text-5xl">
              Video montaj va motion yo‘nalishida tajribaga ega ijodiy montajorman.
            </h2>
          </div>

          <div>
            <p className="max-w-xl text-base leading-7 text-white/65 md:text-lg">
              Ismim Odil. After Effects, Premiere Pro va DaVinci Resolve
              dasturlarida 2 yillik tajribaga ega montajorman. Turli yo‘nalishdagi
              videolar ustida ishlayman: reklama roliklari, ijtimoiy tarmoq
              kontenti, brend videolari va zamonaviy vizual uslubdagi montajlar.
              Har bir ishda mijozning maqsadi va uslubiga mos, toza va esda
              qoladigan natija berishga harakat qilaman.
            </p>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="border-t border-white/10 px-6 py-20 md:px-12 lg:px-20"
      >
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#4ADE80]/80">
              Xizmatlar
            </p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">
              Nimalar qilaman
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-white/45">
            Turli format va maqsadga mos montaj xizmatlari.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="rounded-[30px] border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#4ADE80]/40 hover:bg-[#4ADE80]/[0.04]"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#4ADE80]/80">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 text-2xl font-medium">{service.title}</h3>
              <p className="mt-4 text-sm leading-6 text-white/50">
                {service.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-white/10 px-6 py-20 md:px-12 lg:px-20"
      >
        <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#4ADE80]/80">
              Aloqa
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
              Birga ishlash uchun bog‘laning.
            </h2>
          </div>

          <div className="space-y-2">
            <a
              href="https://instagram.com/isakov_mladshiy"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between border-b border-white/10 py-6 transition hover:border-[#4ADE80]/40"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#4ADE80]/80">
                  Instagram
                </p>
                <p className="mt-2 text-2xl font-medium text-white md:text-4xl">
                  @isakov_mladshiy
                </p>
              </div>
              <span className="text-2xl text-[#4ADE80]/60 transition group-hover:translate-x-1 group-hover:text-[#4ADE80] md:text-4xl">
                →
              </span>
            </a>

            <a
              href="mailto:odil_sherdorovich@mail.ru"
              className="group flex items-center justify-between border-b border-white/10 py-6 transition hover:border-[#4ADE80]/40"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#4ADE80]/80">
                  Email
                </p>
                <p className="mt-2 break-all text-2xl font-medium text-white md:text-4xl">
                  odil_sherdorovich@mail.ru
                </p>
              </div>
              <span className="text-2xl text-[#4ADE80]/60 transition group-hover:translate-x-1 group-hover:text-[#4ADE80] md:text-4xl">
                →
              </span>
            </a>

            <a
              href="tel:+998975454432"
              className="group flex items-center justify-between border-b border-white/10 py-6 transition hover:border-[#4ADE80]/40"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#4ADE80]/80">
                  Telefon
                </p>
                <p className="mt-2 text-2xl font-medium text-white md:text-4xl">
                  +998 97 545 44 32
                </p>
              </div>
              <span className="text-2xl text-[#4ADE80]/60 transition group-hover:translate-x-1 group-hover:text-[#4ADE80] md:text-4xl">
                →
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 md:px-12 lg:px-20">
        <div className="flex flex-col gap-3 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 ODIL AE</p>
          <p>Portfolio / Video montaj / Motion</p>
        </div>
      </footer>
    </main>
  );
}git add .
git commit -m "remove videos from repo"
git push -u origin main
