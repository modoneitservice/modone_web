import { APP } from "@/shared/config/app";
import { env } from "@/shared/config/env";

export default function Footer() {
  return (
    <footer className="app-footer">
      <span>© {new Date().getFullYear()} {APP.name}</span>
      {!env.isProd && <span className="app-footer__env">{env.appEnv}</span>}
    </footer>
  );
}
