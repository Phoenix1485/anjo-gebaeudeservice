import { site } from "@/content/site";
import { ButtonContent, buttonStyle } from "./button";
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
          <RouteLink {...buttonStyle({ appearance: "secondary", variant: "icon" })} href="/" loadingLabel={site.labels.routeLoading}>
            <ButtonContent variant="icon" icon="arrow-up-right" iconPosition="end">{site.labels.back}</ButtonContent>
          </RouteLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
