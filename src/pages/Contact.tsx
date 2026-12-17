import { useState } from "react";
import { Title, Social } from "../components/Common";
import { email } from "../data/profile";
import { Copy } from "lucide-react";
export default function Contact() {
  const [status, set] = useState(""),
    [busy, wait] = useState(false),
    [copy, msg] = useState("");
  return (
    <div className="split">
      <aside>
        <Title
          tag="Contact"
          title="Let’s talk"
          desc="Have a software development opportunity or a question about Prajin M’s portfolio and projects? Connect via email, GitHub (Prajin2k) or LinkedIn."
        />
        <div className="buttons">
          <a href={"mailto:" + email}>{email}</a>
          <button
            aria-label="Copy email"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(email);
                msg("Email copied");
              } catch {
                msg("Select and copy the address above.");
              }
            }}
          >
            <Copy size={18} />
          </button>
        </div>
        <p key={copy} role="status">
          {copy}
        </p>
        <Social />
      </aside>
      <form
        className="card contact"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget),
            v = (n: string) => String(f.get(n)).trim();
          if (["Name", "Email", "Subject", "Message"].some((k) => !v(k)))
            return set("Please complete each field.");
          const url =
            "mailto:" +
            email +
            "?subject=" +
            encodeURIComponent(v("Subject")) +
            "&body=" +
            encodeURIComponent(
              v("Message") + "\n\n" + v("Name") + "\n" + v("Email"),
            );
          wait(true);
          set("Preparing your email…");
          try {
            location.href = url;
            setTimeout(() => {
              wait(false);
              set(
                "Send the draft in your email app. If it didn’t open, copy my address and email me directly.",
              );
            }, 500);
          } catch {
            wait(false);
            set("Could not open your email app. Please copy my address.");
          }
        }}
      >
        <h2>Write an email</h2>
        {["Name", "Email", "Subject", "Message"].map((n) => (
          <label key={n}>
            {n}
            {n === "Message" ? (
              <textarea name={n} required rows={5} maxLength={1200} />
            ) : (
              <input
                required
                name={n}
                type={n === "Email" ? "email" : "text"}
                maxLength={120}
              />
            )}
          </label>
        ))}
        <button disabled={busy} className="btn primary">
          {busy ? "Preparing…" : "Open email draft ↗"}
        </button>
        <p key={status} role="status">
          {status || "You’ll review and send this in your email app."}
        </p>
      </form>
    </div>
  );
}
