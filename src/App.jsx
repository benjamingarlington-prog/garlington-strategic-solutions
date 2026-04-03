import {
  Mail,
  Phone,
  ShieldCheck,
  Briefcase,
  ArrowRight,
  CheckCircle2,
  Target,
  Cpu,
  Users,
  LineChart,
  Workflow,
  Building2,
  ChevronRight,
} from "lucide-react";
import { useMemo, useState } from "react";

function LogoMark({ dark = false, compact = false }) {
  return (
    <div className={`flex items-center ${compact ? "gap-3" : "gap-5"}`}>
      <div
        className={`relative flex items-center justify-center rounded-2xl shadow-lg ${
          compact ? "h-12 w-12" : "h-24 w-24"
        } ${dark ? "bg-white/10 border border-white/15" : "bg-white border border-slate-200"}`}
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-950 via-slate-800 to-slate-500 opacity-95" />
        <div className="relative flex items-end gap-1">
          <div className={`${compact ? "h-4 w-1.5" : "h-8 w-2.5"} rounded-full bg-white/85`} />
          <div className={`${compact ? "h-6 w-1.5" : "h-12 w-2.5"} rounded-full bg-white/90`} />
          <div className={`${compact ? "h-8 w-1.5" : "h-16 w-2.5"} rounded-full bg-white`} />
        </div>
        <div
          className={`absolute font-semibold tracking-[0.18em] text-white/95 ${
            compact ? "bottom-2 text-[10px]" : "bottom-3 text-xs"
          }`}
        >
          GS
        </div>
      </div>

      <div>
        <div
          className={`font-semibold tracking-[0.22em] ${
            compact ? "text-sm" : "text-2xl sm:text-3xl"
          } ${dark ? "text-white" : "text-blue-950"}`}
        >
          GARLINGTON
        </div>
        <div
          className={`uppercase tracking-[0.35em] ${compact ? "text-[10px]" : "text-xs sm:text-sm"} ${
            dark ? "text-slate-300" : "text-slate-500"
          }`}
        >
          Strategic Solutions
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    organization: "",
    details: "",
  });

  const handleChange = (field) => (event) => {
    setFormData((current) => ({ ...current, [field]: event.target.value }));
  };

  const isFormComplete =
    formData.fullName.trim() && formData.email.trim() && formData.details.trim();

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Consultation Request${formData.organization ? ` - ${formData.organization}` : ""}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.fullName || ""}\nEmail: ${formData.email || ""}\nOrganization: ${formData.organization || ""}\n\nProject Details:\n${formData.details || ""}`
    );
    return `mailto:benjamin.garlington@garlingtonstrategic.com?subject=${subject}&body=${body}`;
  }, [formData]);

  const services = [
    {
      title: "Technology Consulting",
      description:
        "Practical consulting for organizations that need stronger systems, better technology decisions, and a clearer path forward.",
      icon: Cpu,
    },
    {
      title: "Strategic Advisory",
      description:
        "Executive-level support for planning, prioritization, growth strategy, and aligning operations with business goals.",
      icon: Target,
    },
    {
      title: "Digital Solutions",
      description:
        "Thoughtful digital modernization focused on efficiency, execution, and long-term organizational readiness.",
      icon: Workflow,
    },
  ];

  const strengths = [
    "Built for consulting, partnerships, and future contracts",
    "Flexible enough to grow into broader advisory work",
    "Professional positioning for technology and strategy engagements",
    "Clear, modern brand presence with executive-level credibility",
  ];

  const focusAreas = [
    {
      title: "Operational Efficiency",
      description: "Improve workflows, reduce friction, and support better day-to-day execution.",
      icon: Briefcase,
    },
    {
      title: "Data & Decision Support",
      description: "Use data more effectively to improve visibility, planning, and business confidence.",
      icon: LineChart,
    },
    {
      title: "Risk & Readiness",
      description: "Strengthen awareness, planning, and organizational preparedness for the road ahead.",
      icon: ShieldCheck,
    },
    {
      title: "Leadership Support",
      description: "Provide strategic perspective for leaders navigating growth, change, and new opportunities.",
      icon: Users,
    },
  ];

  const industries = [
    "Small Business",
    "Education",
    "Nonprofit",
    "Professional Services",
    "Growth-Focused Organizations",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#top" className="group">
            <LogoMark compact />
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#about" className="transition hover:text-blue-950">About</a>
            <a href="#services" className="transition hover:text-blue-950">Services</a>
            <a href="#focus" className="transition hover:text-blue-950">Focus Areas</a>
            <a href="#contact" className="transition hover:text-blue-950">Contact</a>
          </nav>

          <a
            href="#contact"
            className="hidden rounded-2xl bg-blue-950 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02] md:inline-flex"
          >
            Book a Consultation
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-blue-500 blur-3xl" />
            <div className="absolute top-24 right-0 h-72 w-72 rounded-full bg-slate-400 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="mb-6 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm tracking-wide text-slate-200">
                  Garlington Strategic Solutions LLC
                </div>
                <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                  Strategy, technology, and solutions built for growth.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                  Garlington Strategic Solutions helps organizations move with more clarity, stronger systems,
                  and better strategic direction across technology, operations, and digital transformation.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a
                    href="#contact"
                    className="rounded-2xl bg-white px-6 py-3 text-center text-sm font-semibold text-slate-950 shadow-lg transition hover:scale-[1.02]"
                  >
                    Schedule a Consultation
                  </a>
                  <a
                    href="#services"
                    className="rounded-2xl border border-white/20 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Explore Services
                  </a>
                </div>
                <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-300">
                  {industries.map((item) => (
                    <span key={item} className="rounded-full border border-white/15 bg-white/5 px-4 py-2">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mx-auto w-full max-w-xl rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
                <div className="rounded-[1.5rem] bg-white p-8 text-slate-900 shadow-xl">
                  <LogoMark />
                  <div className="mx-auto mt-8 h-px w-full max-w-xs bg-slate-200" />
                  <p className="mt-6 text-center text-sm font-medium uppercase tracking-[0.35em] text-slate-600">
                    Technology | Strategy | Growth
                  </p>
                  <div className="mt-8 grid grid-cols-3 gap-3 text-center">
                    <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                      <div className="text-lg font-semibold text-blue-950">Tech</div>
                      <div className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-500">Systems</div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                      <div className="text-lg font-semibold text-blue-950">Strategy</div>
                      <div className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-500">Planning</div>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                      <div className="text-lg font-semibold text-blue-950">Growth</div>
                      <div className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-500">Readiness</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-900">
                About the Firm
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                A modern consulting firm with a strong professional foundation
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                Garlington Strategic Solutions is positioned to support organizations that need clear thinking,
                practical guidance, and dependable strategic support. The firm is built to serve clients across
                technology consulting, operational improvement, digital modernization, and broader advisory work.
              </p>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
                Whether the need is immediate problem-solving or long-term strategic direction, the goal is the same:
                deliver thoughtful solutions that help organizations operate more effectively and grow with confidence.
              </p>
            </div>

            <div className="rounded-[2rem] bg-slate-50 p-8 shadow-sm ring-1 ring-slate-200">
              <h3 className="text-lg font-semibold text-slate-900">Why this firm stands out</h3>
              <div className="mt-6 space-y-4">
                {strengths.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-blue-950" />
                    <p className="text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-900">
                Services
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Clear services with room to grow
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                The firm is intentionally positioned to support organizations today while remaining broad enough to expand into deeper consulting engagements over time.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-950/10 text-blue-950">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                    <p className="mt-4 leading-7 text-slate-600">{service.description}</p>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-950">
                      Learn more
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="focus" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-900">
              Focus Areas
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Practical business outcomes, not just ideas
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Garlington Strategic Solutions is designed to help organizations improve execution, visibility, readiness, and strategic momentum.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {focusAreas.map((area) => {
              const Icon = area.icon;
              return (
                <div key={area.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-blue-950">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">{area.title}</h3>
                      <p className="mt-3 leading-7 text-slate-600">{area.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm lg:p-12">
              <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-900">
                    Positioning
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                    Built for credibility today and opportunity tomorrow
                  </h2>
                  <p className="mt-6 text-lg leading-8 text-slate-600">
                    This brand and platform create a strong foundation for consulting work, strategic partnerships,
                    future contracts, and broader business growth. It is designed to look established, flexible, and ready.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
                    <Building2 className="h-8 w-8 text-blue-950" />
                    <h3 className="mt-4 text-lg font-semibold">Professional Presence</h3>
                    <p className="mt-2 text-slate-600">A clean, executive-level identity that builds trust quickly.</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
                    <ShieldCheck className="h-8 w-8 text-blue-950" />
                    <h3 className="mt-4 text-lg font-semibold">Ready for Growth</h3>
                    <p className="mt-2 text-slate-600">Structured to expand into more specialized or larger engagements.</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
                    <Cpu className="h-8 w-8 text-blue-950" />
                    <h3 className="mt-4 text-lg font-semibold">Technology Aligned</h3>
                    <p className="mt-2 text-slate-600">Strong fit for technology, systems, data, and digital strategy work.</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
                    <Target className="h-8 w-8 text-blue-950" />
                    <h3 className="mt-4 text-lg font-semibold">Strategically Broad</h3>
                    <p className="mt-2 text-slate-600">Broad enough to support new opportunities without boxing the firm in.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="grid gap-8 rounded-[2rem] bg-gradient-to-r from-blue-950 to-slate-900 px-8 py-10 text-white shadow-2xl lg:grid-cols-[1fr_0.95fr] lg:px-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                Start the conversation
              </h2>
              <p className="mt-4 max-w-2xl text-slate-300">
                Reach out to discuss consulting needs, strategic opportunities, digital initiatives, or future partnerships.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="mailto:benjamin.garlington@garlingtonstrategic.com"
                  className="flex items-center gap-3 text-slate-100 transition hover:text-white"
                >
                  <Mail className="h-5 w-5" />
                  <span>benjamin.garlington@garlingtonstrategic.com</span>
                </a>
                <a
                  href="tel:8704893644"
                  className="flex items-center gap-3 text-slate-100 transition hover:text-white"
                >
                  <Phone className="h-5 w-5" />
                  <span>(870) 489-3644</span>
                </a>
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-white p-6 text-slate-900 shadow-xl">
              <h3 className="text-xl font-semibold">Request a Consultation</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Complete the form below and your email client will open a ready-to-send inquiry.
              </p>
              <div className="mt-6 space-y-4">
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange("fullName")}
                  placeholder="Full Name"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-950"
                />
                <input
                  type="email"
                  value={formData.email}
                  onChange={handleChange("email")}
                  placeholder="Email Address"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-950"
                />
                <input
                  type="text"
                  value={formData.organization}
                  onChange={handleChange("organization")}
                  placeholder="Organization"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-950"
                />
                <textarea
                  value={formData.details}
                  onChange={handleChange("details")}
                  placeholder="Tell us about your needs"
                  rows={5}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-950"
                />
                <a
                  href={isFormComplete ? mailtoHref : "#contact"}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 font-semibold text-white transition ${
                    isFormComplete ? "bg-blue-950 hover:opacity-95" : "cursor-not-allowed bg-slate-400"
                  }`}
                  aria-disabled={!isFormComplete}
                  onClick={(event) => {
                    if (!isFormComplete) event.preventDefault();
                  }}
                >
                  Submit Inquiry
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="text-xs leading-5 text-slate-500">
                  Required: name, email, and project details.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between lg:px-10">
          <div>
            <p>© 2026 Garlington Strategic Solutions LLC</p>
            <p className="mt-1">Technology • Strategy • Growth</p>
          </div>
          <div className="text-left md:text-right">
            <p>Dr. Benjamin Garlington, PhD</p>
            <p>Founder & Principal Consultant</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
