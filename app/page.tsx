import {
  ArrowRight,
  HeartHandshake,
  Mail,
  MapPin,
  Phone,
  Search,
  UserPlus,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button, buttonVariants } from "@/components/ui/button";

const steps = [
  {
    icon: UserPlus,
    title: "Create your donor profile",
    description:
      "Sign up and add your blood group, location and availability so others can find you.",
  },
  {
    icon: Search,
    title: "Search for donors",
    description:
      "Look up voluntary donors by blood group and location when you or someone else is in need.",
  },
  {
    icon: HeartHandshake,
    title: "Donate and save lives",
    description:
      "Respond to a request, donate safely and give someone a second chance at life.",
  },
];

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "contact@blooddonation.example",
    href: "mailto:contact@blooddonation.example",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 000-0000",
    href: "tel:+15550000000",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Your city, your country",
    href: undefined,
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section id="home" className="px-4 pt-16 pb-20 sm:px-6 md:pt-24 md:pb-28 lg:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              Save lives, one donation at a time
            </span>

            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
              Your donation can give someone a second chance
            </h1>

            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              Blood Donation is a simple platform that connects voluntary blood
              donors with the people and hospitals who need blood. Join as a
              donor, or find a donor near you.
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Button
                render={<a href="#join" />}
                variant="default"
                size="lg"
                className="h-11 px-6 text-sm"
              >
                Join as Donor
                <ArrowRight aria-hidden="true" />
              </Button>
              <Button
                render={<a href="#featured" />}
                variant="outline"
                size="lg"
                className="h-11 px-6 text-sm"
              >
                <Search aria-hidden="true" />
                Search Donors
              </Button>
            </div>
          </div>
        </section>

        {/* Introduction / how it works */}
        <section id="join" className="border-t border-border px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium uppercase tracking-wide text-primary">
                How it works
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Donating blood takes minutes, but it lasts a lifetime
              </h2>
              <p className="text-base leading-7 text-muted-foreground">
                Blood Donation keeps the process straightforward: register as a
                donor, make yourself searchable, and step forward when a request
                matches your blood group and location.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium text-muted-foreground">
                        0{index + 1}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-medium">{step.title}</h3>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured placeholder — intentionally without sample data */}
        <section
          id="featured"
          className="border-t border-border bg-muted/40 px-4 py-16 sm:px-6 md:py-24 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium uppercase tracking-wide text-primary">
                Featured
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Featured donors and blood banks
              </h2>
              <p className="text-base leading-7 text-muted-foreground">
                Verified donors, partner blood banks and donation statistics
                will be highlighted here.
              </p>
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-background px-6 py-14 text-center">
              <span className="flex size-11 items-center justify-center rounded-full bg-muted">
                <Users className="size-5 text-muted-foreground" aria-hidden="true" />
              </span>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                Featured donor listings, blood bank partners and live donation
                statistics will appear here once the backend is connected. No
                sample data is shown in the meantime.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-border px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium uppercase tracking-wide text-primary">
                Contact
              </p>
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Get in touch
              </h2>
              <p className="text-base leading-7 text-muted-foreground">
                Questions about donating, partnering with us or hosting a blood
                drive? Reach out and we will get back to you.
              </p>
              <a
                href="mailto:contact@blooddonation.example"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                Contact us
                <ArrowRight aria-hidden="true" />
              </a>
            </div>

            <div className="grid gap-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">
                        {item.label}
                      </span>
                      <span className="block break-words text-sm text-muted-foreground">
                        {item.value}
                      </span>
                    </span>
                  </>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted/60"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 rounded-xl border border-border bg-card p-5"
                  >
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
