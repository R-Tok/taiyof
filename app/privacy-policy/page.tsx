import { companyName } from "@/lib/company-profile";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "プライバシーポリシー",
  description: "太陽不動産株式会社の個人情報の取り扱いについてご案内します。",
  path: "/privacy-policy",
});

const purposes = [
  "お問い合わせへの回答、物件のご紹介、内見やご契約に向けたご連絡のため",
  "掲載していない物件のご希望や、売却・買取のご相談に対応するため",
  "ご本人確認が必要な場合に、その確認を行うため",
  "上記に付随するご連絡のため",
];

export default function PrivacyPolicyPage() {
  return (
    <main className="flex flex-1 flex-col bg-white text-stone-900">
      <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
        <p className="text-sm font-medium tracking-wide text-sky-900">{companyName}</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          プライバシーポリシー
        </h1>
        <p className="mt-3 text-sm text-stone-500">制定日：2026年12月14日</p>
        <div className="mt-8 space-y-10 text-base leading-8 text-stone-800">
          <p>
            {companyName}
            （以下「当社」）は、個人情報の保護に関する法律に従い、本ウェブサイトで取り扱う個人情報を次のとおり扱います。本ウェブサイトに会員登録はありません。
          </p>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">1. 事業者</h2>
            <ul className="mt-3 space-y-1">
              <li>名称：太陽不動産株式会社</li>
              <li>代表者：代表取締役　徳永　康弘</li>
              <li>所在地：〒943-0827　新潟県上越市栄町7番6号</li>
              <li>電話：025-524-7651</li>
              {/* <li>
                メール：
                <a
                  href="mailto:info@taiyo-f.net"
                  className="underline decoration-stone-300 underline-offset-4 hover:decoration-sky-900"
                >
                  info@taiyo-f.net
                </a>
              </li> */}
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">2. 取得する情報</h2>
            <p className="mt-3">
              お問い合わせフォームでは、お名前、フリガナ、メールアドレス、電話番号、お問い合わせ物件名、お問い合わせ内容を取得します。お電話やメールでご相談をいただいた場合は、その連絡先とご相談内容を取得します。
            </p>
            <p className="mt-3">
              サイトの利用状況を把握するため、第7項のとおり Cookie を通じて閲覧に関する情報を取得します。
            </p>
            <p className="mt-3">
              生年月日、銀行口座番号、クレジットカード番号は、本ウェブサイトでは取得しません。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">3. 利用目的</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {purposes.map((purpose) => (
                <li key={purpose}>{purpose}</li>
              ))}
            </ul>
            <p className="mt-3">
              ご案内のメールを、お問い合わせへの回答と切り離して継続的にお送りすることはありません。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">4. 第三者への提供</h2>
            <p className="mt-3">
              当社は、次の場合を除き、ご本人の同意なく個人情報を第三者に提供しません。
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>ご本人の同意があるとき</li>
              <li>法令に基づくとき</li>
              <li>
                人の生命、身体または財産の保護のために必要で、ご本人の同意を得ることが困難なとき
              </li>
              <li>
                公衆衛生の向上または児童の健全な育成の推進のために特に必要で、ご本人の同意を得ることが困難なとき
              </li>
              <li>
                国の機関もしくは地方公共団体またはその委託を受けた者が法令の事務を遂行することに協力する必要があり、ご本人の同意によりその事務に支障が出るおそれがあるとき
              </li>
            </ul>
            <p className="mt-3">
              物件のご紹介や契約の手続きで、貸主、売主、相手方の事業者へ連絡先などを伝える必要があるときは、事前にご説明し、同意をいただきます。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">5. 取り扱いの委託</h2>
            <p className="mt-3">
              利用目的の達成に必要な範囲で、お問い合わせメールの送信などを外部事業者に委託することがあります。委託先には、必要かつ適切な監督を行います。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">6. 埋め込み地図</h2>
            <p className="mt-3">
              トップページに Google マップを埋め込んでいます。地図の表示に伴い、Google
              が端末やブラウザに関する情報を取得する場合があります。取り扱いの詳細は、Google
              のプライバシーポリシーをご確認ください。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">7. Cookie</h2>
            <p className="mt-3">
              当社は、本ウェブサイトの利用状況を把握するため、Google
              アナリティクスを使用します。Google アナリティクスは Cookie
              を使い、閲覧されたページ、参照元、ブラウザや端末の種類、おおよその地域などの情報を収集します。収集した情報はサイトの改善のために用い、広告の配信には使いません。
            </p>
            <p className="mt-3">
              Cookie
              は、ブラウザの設定により無効にできます。無効にした場合でも、本ウェブサイトの閲覧はできます。
            </p>
            <p className="mt-3">
              Google によるデータの取り扱いは、
              <a
                href="https://policies.google.com/privacy"
                className="underline decoration-stone-300 underline-offset-4 hover:decoration-sky-900"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google のプライバシーポリシー
              </a>
              をご確認ください。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">8. 開示、訂正、利用停止</h2>
            <p className="mt-3">
              ご自身の個人情報について、開示、訂正、追加、削除、利用停止、第三者提供の停止をご請求いただけます。下記の窓口にご連絡ください。ご本人であることを確認したうえで、法令に従い対応します。法令により開示しないことができる場合は、その旨をご連絡します。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">9. 安全管理</h2>
            <p className="mt-3">
              漏えい、滅失、毀損を防ぐため、個人情報を取り扱う担当者を限定し、お問い合わせの送信経路を管理します。講じている措置の詳細は、ご請求があれば遅滞なく回答します。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">10. この方針の改定</h2>
            <p className="mt-3">
              法令の改正や取り扱いの変更に合わせて、このページの内容を改定することがあります。改定後の方針は、本ウェブサイトに掲載したときから適用します。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-stone-900">11. お問い合わせ窓口</h2>
            <p className="mt-3">
              個人情報の取り扱いに関するご質問、開示等のご請求、苦情は、第1項の電話またはメールでご連絡ください。
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
