"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  SITE_CONFIG,
  buildTourWhatsAppUrl,
  buildWhatsAppUrl,
} from "@/data/site";
import {
  useBookingPreference,
  type WorkspaceOption,
} from "@/components/BookingContext";
import { Reveal } from "@/components/MotionPrimitives";

const WORKSPACE_OPTIONS: WorkspaceOption[] = [
  "Hot Desks",
  "Dedicated Desks",
  "Private Offices",
  "Meeting Rooms",
  "Shared Spaces",
];

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function BookingSection() {
  const { preferredWorkspace, setPreferredWorkspace } = useBookingPreference();
  const workspace = preferredWorkspace;

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requirements, setRequirements] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedInquiry, setPreparedInquiry] = useState<{
    whatsappUrl: string;
    mailtoUrl: string;
    workspace: WorkspaceOption;
    fullName: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const digitsOnly = phone.replace(/[^\d+]/g, "");
    if (!digitsOnly || digitsOnly.length < 7) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    return nextErrors;
  };

  /**
   * Note on backend integration:
   * No server database or CRM webhook is configured in this project.
   * Validating the form prepares a structured inquiry payload and routes
   * directly to Glided Desk's official WhatsApp or Email channels.
   * To persist inquiries server-side, POST the validated payload to an
   * API route handler (e.g. `/api/inquiries`) here before resetting state.
   */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPreparedInquiry(null);
      return;
    }

    const cleanFullName = fullName.trim();
    const cleanCompany = companyName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanNotes = requirements.trim();

    const whatsappUrl = buildTourWhatsAppUrl({
      fullName: cleanFullName,
      company: cleanCompany || undefined,
      email: cleanEmail,
      phone: cleanPhone,
      workspace,
      notes: cleanNotes || undefined,
    });

    const emailBody = [
      `Tour & Workspace Inquiry — ${SITE_CONFIG.name}`,
      "",
      `Full Name: ${cleanFullName}`,
      `Company: ${cleanCompany || "N/A"}`,
      `Email: ${cleanEmail}`,
      `Phone: ${cleanPhone}`,
      `Workspace Preference: ${workspace}`,
      `Additional Requirements: ${cleanNotes || "None specified"}`,
    ].join("\n");

    const mailtoUrl = `mailto:${
      SITE_CONFIG.contact.email
    }?subject=${encodeURIComponent(
      `Tour Request: ${workspace} — ${cleanFullName}`
    )}&body=${encodeURIComponent(emailBody)}`;

    setPreparedInquiry({
      whatsappUrl,
      mailtoUrl,
      workspace,
      fullName: cleanFullName,
    });
  };

  return (
    <section
      id="book-tour"
      className="py-20 sm:py-28 bg-[#181816] text-white border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial CTA column */}
          <Reveal className="lg:col-span-5 space-y-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D96B27]">
              Book a Tour
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.08]">
              Experience the space{" "}
              <span className="font-serif italic font-normal text-[#F4C4A1]">
                in person.
              </span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-white/75">
              Tell us which workspace matches your needs and our team in DHA
              Raya will arrange a walkthrough and share a tailored quote.
            </p>

            <div className="bg-[#22211E] border border-white/10 p-6 space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F4C4A1]">
                Fastest Response
              </p>
              <p className="text-sm text-white/80 leading-relaxed">
                Prefer to message directly? Start a WhatsApp conversation with
                our desk team for immediate availability and quotation details.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl(
                    `Hi Glided Desk, I'd like to book a tour and get a quote for ${workspace}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#D96B27] hover:bg-[#BF581A] text-white px-5 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Book via WhatsApp
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white text-white px-5 py-3 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#D96B27]" />
                  Call Us
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Inquiry Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#F7F4EE] text-[#181816] p-6 sm:p-10 border border-[#E3DDD3] space-y-6"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#78746B]">
                  Step 01 · Select Workspace Preference
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {WORKSPACE_OPTIONS.map((option) => {
                    const selected = workspace === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setPreferredWorkspace(option)}
                        className={`px-3.5 py-2 rounded-sm text-xs font-semibold transition-all cursor-pointer ${
                          selected
                            ? "bg-[#181816] text-white"
                            : "bg-white text-[#4F4D47] border border-[#E3DDD3] hover:border-[#181816]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-fullname"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4F4D47]"
                  >
                    Full Name <span className="text-[#D96B27]">*</span>
                  </label>
                  <input
                    id="booking-fullname"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName)
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="e.g. Ayesha Khan"
                    className="mt-2 w-full bg-white border border-[#E3DDD3] focus:border-[#181816] focus:outline-none px-4 py-3 text-sm text-[#181816] placeholder:text-[#78746B]/60"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-company"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4F4D47]"
                  >
                    Company Name{" "}
                    <span className="font-normal text-[#78746B]">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="booking-company"
                    name="companyName"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Company or studio name"
                    className="mt-2 w-full bg-white border border-[#E3DDD3] focus:border-[#181816] focus:outline-none px-4 py-3 text-sm text-[#181816] placeholder:text-[#78746B]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4F4D47]"
                  >
                    Email Address <span className="text-[#D96B27]">*</span>
                  </label>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    className="mt-2 w-full bg-white border border-[#E3DDD3] focus:border-[#181816] focus:outline-none px-4 py-3 text-sm text-[#181816] placeholder:text-[#78746B]/60"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4F4D47]"
                  >
                    Phone Number <span className="text-[#D96B27]">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone)
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+92 300 0000000"
                    className="mt-2 w-full bg-white border border-[#E3DDD3] focus:border-[#181816] focus:outline-none px-4 py-3 text-sm text-[#181816] placeholder:text-[#78746B]/60"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-requirements"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#4F4D47]"
                >
                  Additional Requirements
                </label>
                <textarea
                  id="booking-requirements"
                  name="requirements"
                  rows={3}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Share preferred visit date, team size, or any specific setup needs..."
                  className="mt-2 w-full bg-white border border-[#E3DDD3] focus:border-[#181816] focus:outline-none px-4 py-3 text-sm text-[#181816] placeholder:text-[#78746B]/60 resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#181816] hover:bg-[#D96B27] text-white px-7 py-3.5 rounded-sm text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  Prepare Tour Inquiry
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="text-xs text-[#78746B]">
                  Generates a pre-filled WhatsApp or Email message—nothing is
                  stored on third-party servers.
                </p>
              </div>

              {preparedInquiry && (
                <div
                  role="status"
                  className="bg-white border border-[#D96B27]/50 p-5 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#181816]">
                        Inquiry ready for {preparedInquiry.fullName} (
                        {preparedInquiry.workspace})
                      </p>
                      <p className="mt-1 text-xs text-[#4F4D47] leading-relaxed">
                        Send your inquiry directly to the Glided Desk team using
                        WhatsApp or Email below:
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={preparedInquiry.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#D96B27] hover:bg-[#BF581A] text-white px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={preparedInquiry.mailtoUrl}
                      className="inline-flex items-center gap-2 border border-[#181816] text-[#181816] hover:bg-[#181816] hover:text-white px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email
                    </a>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
