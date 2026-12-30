import { useUser } from "skybridge/web";
import logo from "../assets/logo.webp";
import { texts } from "../texts.js";
import type { FrameProps } from "../types.js";
import "./project.css";

/** Branded frame shared by every view. */
export function Frame({ lang = "fr", children }: FrameProps) {
  const { theme } = useUser();

  return (
    <main className="app" lang={lang} data-theme={theme}>
      <header className="brand">
        <img src={logo} alt="Leroy Merlin" />
        <strong>{texts[lang].planner}</strong>
        <span className="badge">{texts[lang].demo}</span>
      </header>
      {children}
    </main>
  );
}
