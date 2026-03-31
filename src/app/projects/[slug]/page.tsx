import Link from "next/link";

const projectData = {
  freelans: {
    title: "Freelans",
    description:
      "Turli formatdagi montaj ishlari jamlangan loyiha sahifasi.",
    videos: [
      "/videos/freelans/video-1.mp4",
      "/videos/freelans/video-2.mp4",
      "/videos/freelans/video-3.mp4",
      "/videos/freelans/video-4.mp4",
      "/videos/freelans/video-5.mp4",
    ],
  },
  "yol-agency": {
    title: "YOL AGENCY",
    description:
      "Kontent va reklama yo‘nalishidagi montaj ishlari jamlangan loyiha.",
    videos: [
      "/videos/yol-agency/video-1.mp4",
      "/videos/yol-agency/video-2.mp4",
      "/videos/yol-agency/video-3.mp4",
      "/videos/yol-agency/video-4.mp4",
      "/videos/yol-agency/video-5.mp4",
    ],
  },
  ibrohim: {
    title: "Ibrohim Gulyamov",
    description:
      "Shaxsiy brend uchun tayyorlangan montaj ishlari to‘plami.",
    videos: [
      "/videos/ibrohim/video-1.mp4",
      "/videos/ibrohim/video-2.mp4",
      "/videos/ibrohim/video-3.mp4",
    ],
  },
  dreamwood: {
    title: "Dreamwood",
    description:
      "Biznes va reklama kontenti uchun tayyorlangan montaj ishlari.",
    videos: [
      "/videos/dreamwood/video-1.mp4",
      "/videos/dreamwood/video-2.mp4",
      "/videos/dreamwood/video-3.mp4",
      "/videos/dreamwood/video-4.mp4",
    ],
  },
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projectData[slug as keyof typeof projectData];

  if (!project) {
    return (
      <main className="min-h-screen bg-[#050505] px-6 py-20 text-white md:px-12 lg:px-20">
        <p className="text-white/60">Loyiha topilmadi.</p>
        <Link href="/" className="mt-6 inline-block text-white underline">
          Orqaga qaytish
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <section className="relative overflow-hidden px-6 py-10 md:px-12 lg:px-20">
        <div className="absolute inset-0">
          <div className="absolute left-[-120px] top-[-80px] h-[320px] w-[320px] rounded-full bg-[#4ADE80]/[0.08] blur-3xl" />
          <div className="absolute right-[-80px] top-[120px] h-[260px] w-[260px] rounded-full bg-white/[0.04] blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1600px]">
          <Link
            href="/"
            className="inline-flex rounded-full border border-white/15 px-5 py-2 text-sm uppercase tracking-[0.18em] text-white/70 transition hover:border-[#4ADE80] hover:text-[#4ADE80]"
          >
            Orqaga
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[#4ADE80]/80">
                Portfolio loyihasi
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                {project.title}
              </h1>
            </div>

            <p className="max-w-xl text-base leading-7 text-white/60 md:text-lg">
              {project.description}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {project.videos.map((video, index) => (
              <div
                key={video}
                className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-4 transition duration-300 hover:border-[#4ADE80]/30 hover:bg-white/[0.05]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                    Video {index + 1}
                  </p>
                  <span className="rounded-full border border-[#4ADE80]/20 px-3 py-1 text-xs text-[#4ADE80]/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <video
                  src={video}
                  controls
                  playsInline
                  className="w-full rounded-[20px] bg-black"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}