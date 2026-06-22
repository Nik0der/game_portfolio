import { useState } from "react";
import { Mail, MessageCircle, Send, Github, ExternalLink } from "lucide-react";
import { sendContactRequest } from "../api/client";

const TELEGRAM_URL = "https://t.me/Nikitakmenskii";
const EMAIL = "nikiblok29@gmail.com";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      setIsSending(true);
      setStatusType("loading");
      setStatus("Отправляю сообщение в Telegram...");

      const result = await sendContactRequest(data);
      form.reset();

      if (result.mode === "telegram") {
        setStatusType("success");
        setStatus(result.message || "Сообщение отправлено в Telegram.");
      } else {
        setStatusType("warning");
        setStatus(result.message || "Сообщение сохранено. Лучше продублировать в Telegram.");
      }
    } catch (error) {
      setStatusType("error");
      setStatus(error.message || "Не удалось отправить форму. Напишите в Telegram или на почту.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="section contactSectionPolished finalContactSection" id="contact">
      <div className="contactBox contactBoxPolished finalContactBox">
        <div className="contactVisual finalContactVisual" aria-hidden="true">
          <div className="contactOrb contactOrbOne" />
          <div className="contactOrb contactOrbTwo" />
        </div>

        <div className="contactTextBlock">
          <p className="eyebrow">Contact</p>
          <h2>Связаться</h2>
          <p>Форма отправляет сообщение прямо мне в Telegram через бота-ассистента. Быстрее всего отвечаю там.</p>

          <div className="contactLinks contactLinksFinal">
            <a className="contactLinkPrimary" href={TELEGRAM_URL} target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
              Telegram
              <ExternalLink size={15} />
            </a>

            <a href={`mailto:${EMAIL}`}>
              <Mail size={18} />
              Email
            </a>

            <a href="https://github.com/nikiblok29" target="_blank" rel="noreferrer">
              <Github size={18} />
              GitHub
              <ExternalLink size={15} />
            </a>
          </div>

          <div className="contactDirectInfo">
            <span>Telegram: <b>@Nikitakmenskii</b></span>
            <span>Email: <b>{EMAIL}</b></span>
            <span>Bot commands: <b>/help /contacts /todo /note</b></span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contactForm finalContactForm">
          <label>
            <span>Имя</span>
            <input name="name" placeholder="Как к вам обращаться" required maxLength={80} disabled={isSending} />
          </label>

          <label>
            <span>Email</span>
            <input name="email" type="email" placeholder="example@mail.com" required maxLength={120} disabled={isSending} />
          </label>

          <label>
            <span>Сообщение</span>
            <textarea name="message" placeholder="Напишите задачу, вакансию или предложение..." required maxLength={2000} disabled={isSending} />
          </label>

          <button className="btn primary contactSubmitButton" type="submit" disabled={isSending}>
            <Send size={18} />
            {isSending ? "Отправляю..." : "Отправить в Telegram"}
          </button>

          {status && <p className={`formStatus ${statusType}`}>{status}</p>}
        </form>
      </div>
    </section>
  );
}
