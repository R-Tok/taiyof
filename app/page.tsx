import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { getInfoPosts, formatInfoPublishedAt } from "@/lib/info-posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "上越市のアパート・マンション・不動産情報 | 太陽不動産株式会社",
  description:
    "新潟県上越市の賃貸・売買物件。太陽不動産株式会社がアパート、マンション、戸建、土地をご案内します。",
  path: "/",
});

const greetingPoints = [
  "賃貸物件、売買物件をお探しの方",
  "不動産の有効活用、資産運用をお考えの方",
  "不動産の売却をお考えの方",
];

const entries = [
  {
    href: "/rent",
    eyebrow: "Rent",
    title: "賃貸物件",
    text: "アパート、マンション、戸建、店舗・倉庫。",
  },
  {
    href: "/deal",
    eyebrow: "Buy",
    title: "売買物件",
    text: "住宅用の土地と、戸建・マンション。",
  },
];

export default async function Home() {
  const posts = (await getInfoPosts()).slice(0, 3);

  return (
    <main className="flex flex-1 flex-col bg-white text-stone-900">
      <section className="bg-white sm:relative sm:isolate sm:min-h-[78vh] sm:overflow-hidden sm:bg-stone-200">
        <div
          className="aspect-[16/9] w-full bg-cover bg-center sm:absolute sm:inset-0 sm:aspect-auto"
          style={{ backgroundImage: "url(/hero/taiyof_HPtop.jpg)" }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-stone-950/75 via-stone-950/20 to-transparent sm:block" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col px-4 py-4 sm:min-h-[78vh] sm:justify-end sm:px-6 sm:pb-16 sm:pt-24">
          <div className="sm:absolute sm:top-0">
            <h1 className="mt-3 max-w-3xl md:text-4xl text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-6xl sm:text-white">
              住まいは、
              <br />
              地元の太陽不動産へ。
            </h1>
            <p className="mt-3 max-w-xl text-base leading-8 text-stone-700 sm:text-lg sm:text-white/90">
              上越エリアで不動産をお探しの方は、ぜひ一度ご覧下さい。アパートから土地まで、掲載物件をご案内します。
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/rent"
              className="inline-flex items-center justify-center rounded-lg bg-sky-900 px-5 py-3 text-sm font-medium text-white hover:bg-sky-950 sm:bg-white sm:text-stone-900 sm:hover:bg-stone-100"
            >
              賃貸物件を見る
            </Link>
            <Link
              href="/deal"
              className="inline-flex items-center justify-center rounded-lg border border-stone-300 px-5 py-3 text-sm font-medium text-stone-800 hover:bg-stone-50 sm:border-white/70 sm:text-white sm:hover:bg-white/10"
            >
              売買物件を見る
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-6">
        <div className="text-center">
          <p className="text-sm font-medium tracking-wide text-sky-900">GREETING</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight heading">ごあいさつ</h2>
        </div>
        <div className="mt-8 grid overflow-hidden rounded-2xl border border-stone-200 md:grid-cols-2">
          <div className="relative h-72 bg-stone-100 md:h-full md:min-h-72">
            <Image
              src="/greeting/office.jpg"
              alt="太陽不動産オフィスの外観"
              fill
              sizes="(min-width: 768px) 36rem, 100vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-4 bg-stone-50 px-6 py-8 text-sm leading-7 text-stone-700 sm:px-8 sm:py-10 sm:text-base">
            <p className="text-base font-medium leading-8 text-stone-900 sm:text-lg">
              上越市を中心に不動産の売買・賃貸情報等多数ご用意しております。
            </p>
            <p>
              不動産賃貸（アパート・マンション・戸建て・テナント・月極駐車場）、
              不動産売買（土地・建物・分譲地・事業用地）など
            </p>
            <p>不動産情報を豊富に取り揃えて皆様のご来店をお待ちしております。</p>
            <ul className="list-disc space-y-1 pl-5">
              {greetingPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p>
              お気軽にご相談ください。
              上越市の充実した物件情報の中からあなたのご要望にお応えします。
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-6">
      <div className="text-center">
          <p className="text-sm font-medium tracking-wide text-sky-900">PROPERTIES</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight heading">物件を探す</h2>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {entries.map((entry) => (
            <Link
              key={entry.href}
              href={entry.href}
              className="group rounded-2xl border border-stone-200 bg-stone-50 p-4 transition-colors hover:border-sky-300 hover:bg-sky-50/40"
            >
              <p className="text-sm font-medium tracking-wide text-sky-900">
                {entry.eyebrow}
              </p>
              <p className="mt-2 text-3xl font-semibold tracking-tight group-hover:text-sky-900">
                {entry.title}
              </p>
              <p className="mt-3 leading-7 text-stone-600">{entry.text}</p>
              <span className="mt-4 inline-block text-sm font-medium text-sky-900">
                一覧へ →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-stone-200 bg-stone-50">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          <div className="flex items-end justify-center gap-4">
            <div className="text-center">
              <p className="text-sm font-medium tracking-wide text-sky-900">INFOS</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight heading">店舗からのお知らせ</h2>
            </div>
          </div>
          <ul className="mt-6 mb-3 divide-y divide-stone-200 border-y border-stone-200 bg-white">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/infos/${post.slug}`} className="block px-4 py-5 hover:bg-stone-50">
                  <time dateTime={post.publishedAt} className="text-sm text-stone-500">
                    {formatInfoPublishedAt(post.publishedAt)}
                  </time>
                  <p className="mt-1 font-medium">{post.title}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link
              href="/infos"
              className="text-sm font-medium text-sky-900 underline decoration-sky-200 underline-offset-4 hover:decoration-sky-900 absolute left-4 sm:relative"
            >
              → すべて見る
            </Link>
        </div>
      </section>

      <section className="border-t border-stone-200">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="text-center">
          <p className="text-sm font-medium tracking-wide text-sky-900">ACCESS</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight heading">アクセス</h2>
        </div>

        <p className="mt-2">〒943-0827 新潟県上越市栄町7-6</p>
        <div className="text-sm">
          <p className="mt-2 flex items-center gap-2">
            <Icon
              icon="mdi:train"
              inline
              className="size-4 shrink-0"
              aria-hidden="true"
            />
            電車の場合・・・妙高はねうまライン高田駅から徒歩18分
          </p>
          <p className="mt-2 flex items-center gap-2">
            <Icon
              icon="mdi:bus"
              inline
              className="size-4 shrink-0"
              aria-hidden="true"
            />
            バスの場合・・・栄町入口停留所から徒歩1分
          </p>
          <p className="mt-2 flex items-center gap-2">
            <Icon
              icon="mdi:car"
              inline
              className="size-4 shrink-0"
              aria-hidden="true"
            />
            車の場合・・・北陸自動車道 上越ICから10分　上信越自動車道 上越高田ICから10分
          </p>
        </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-stone-200">
            <iframe
              title="太陽不動産株式会社の地図"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d795.2809331505982!2d138.24655410850994!3d37.12597120199383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5ff6771974411a0d%3A0x129325d4c0558309!2z44CSOTQzLTA4Mjcg5paw5r2f55yM5LiK6LaK5biC5qCE55S677yX4oiS77yWIOWkqumZveODk-ODqw!5e0!3m2!1sja!2sjp!4v1797169072230!5m2!1sja!2sjp"
              className="h-[420px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  );
}
