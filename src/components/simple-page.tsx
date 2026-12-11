import { site } from "@/content/site";
import { Footer } from "./footer";
import { Header } from "./header";
import { RouteLink } from "./route-link";

export function SimplePage({ title, text }: { title: string; text: string }) {
  return (
    <>
      <Header />
      <main className="section simple-page" id="inhalt" tabIndex={-1}>
        <div className="wrap section-heading" data-enter>
          <h1>{title}</h1>
          <p>{text}</p>
          <RouteLink className="button button-secondary" href="/" loadingLabel={site.labels.routeLoading} data-underline>
            <span className="underline-label">{site.labels.back}</span>
          </RouteLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
