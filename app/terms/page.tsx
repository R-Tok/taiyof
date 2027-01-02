import { companyName } from "@/lib/company-profile";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "利用規約",
  description: "太陽不動産株式会社のウェブサイトの利用条件をご案内します。",
  path: "/terms",
});

const prohibited = [
  "虚偽の内容でお問い合わせを送ること",
  "本ウェブサイトの運営を妨げる行為、サーバーへの不正なアクセス、過度な自動取得",
  "当社または第三者の権利、名誉、プライバシーを侵害する行為",
  "法令または公序良俗に反する行為",
  "上記のおそれがある行為",
];

export default function TermsPage() {
  return (
    <main className="flex flex-1 flex-col bg-white text-stone-900">
      <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
        <p className="text-sm font-medium tracking-wide text-sky-900">{companyName}</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">利用規約</h1>
        <p className="mt-3 text-sm text-stone-500">制定日：2026年12月14日</p>
        <div className="mt-8 space-y-10 text-base leading-8 text-stone-800">
          <p>
            この利用規約は、{companyName}
            （以下「当社」）が運営する本ウェブサイトの閲覧と、お問い合わせフォームの利用条件を定めるものです。会員登録や、ウェブサイト上での料金の支払いはありません。
          </p>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">1. 適用</h2>
            <p className="mt-3">
              本ウェブサイトを閲覧し、またはお問い合わせフォームを送信した方に、この規約が適用されます。賃貸借契約や売買契約の内容は、別途取り交わす契約が優先します。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">2. 掲載情報</h2>
            <p className="mt-3">
              物件の賃料、価格、図面、写真、設備、取引条件は、掲載時点の情報です。成約、条件の変更、誤記があり得ます。掲載は、契約の申し込みそのものではありません。契約の前に、当社へ最新の内容をご確認ください。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">3. 知的財産</h2>
            <p className="mt-3">
              本ウェブサイトの文章、写真、図面、ロゴの権利は、当社または正当な権利者に属します。私的使用の範囲を超えて複製、転載、販売することを禁じます。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">4. 禁止事項</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {prohibited.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">5. お問い合わせ</h2>
            <p className="mt-3">
              フォームの送信は、物件のご紹介やご連絡の依頼です。送信によって契約は成立しません。当社は内容を確認してご連絡します。すべてのご要望にお応えすることをお約束するものではありません。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">6. 免責</h2>
            <p className="mt-3">
              当社は、本ウェブサイトの中断、掲載情報の誤り、リンク先の内容によって生じた損害について、当社に故意または重過失がある場合を除き、責任を負いません。消費者契約法その他の法令により、この定めが無効となる場合は、その限度で法令が優先します。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">7. リンク</h2>
            <p className="mt-3">
              公序良俗に反するウェブサイトからのリンクを除き、本ウェブサイトへのリンクは原則として自由です。当社が不適切と判断した場合は、リンクの削除をお願いすることがあります。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">8. 規約の変更</h2>
            <p className="mt-3">
              当社は、必要に応じてこの規約を変更できます。変更後の規約は、本ウェブサイトに掲載したときから適用します。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">9. 準拠法と裁判管轄</h2>
            <p className="mt-3">
              この規約は日本法に従います。本ウェブサイトに関する紛争は、当社の本店所在地を管轄する地方裁判所を、第一審の専属的合意管轄裁判所とします。
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
