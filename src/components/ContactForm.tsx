"use client";

import { CheckCircle2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { site } from "../data/site";

const consultationFields = [
  "建設業許可・産廃許可",
  "会社設立・法人手続",
  "契約書・規約作成",
  "在留資格・外国人雇用",
  "相続・遺言",
  "その他",
];

const consultationMethods = ["来所", "オンライン", "電話", "訪問"];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <p className="form-demo-note">{site.formNotice}</p>

      {submitted ? (
        <div className="form-success" role="status" tabIndex={-1}>
          <CheckCircle2 size={26} aria-hidden="true" />
          <p>
            お問い合わせ内容を受け付けました。
            <br />
            ※本サイトはデモサイトのため、実際の送信は行われません。
          </p>
        </div>
      ) : null}

      <div className="form-grid">
        <label>
          <span>お名前</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>会社名・屋号</span>
          <input name="company" type="text" autoComplete="organization" />
        </label>
        <label>
          <span>メールアドレス</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>電話番号</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          <span>ご相談分野</span>
          <select name="field" defaultValue="" required>
            <option value="" disabled>
              選択してください
            </option>
            {consultationFields.map((field) => (
              <option key={field}>{field}</option>
            ))}
          </select>
        </label>
        <label>
          <span>ご希望の相談方法</span>
          <select name="method" defaultValue="" required>
            <option value="" disabled>
              選択してください
            </option>
            {consultationMethods.map((method) => (
              <option key={method}>{method}</option>
            ))}
          </select>
        </label>
        <label className="form-wide">
          <span>ご相談内容</span>
          <textarea name="message" rows={7} required />
        </label>
        <label className="privacy-check form-wide">
          <input name="privacy" type="checkbox" required />
          <span>個人情報の取り扱いに同意します</span>
        </label>
      </div>

      <button className="button button-primary form-submit" type="submit">
        <span>相談内容を送信する</span>
      </button>
    </form>
  );
}
