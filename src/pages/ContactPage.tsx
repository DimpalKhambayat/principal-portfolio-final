import { type FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Clock } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { PageHeader } from '../components/PageHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactPage() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDraft, setSubmittedDraft] = useState<FormValues | null>(null);

  const validate = (draft: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!draft.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    } else if (draft.name.trim().length < 2) {
      nextErrors.name = 'Name should be at least 2 characters.';
    }

    if (!draft.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!draft.subject.trim()) {
      nextErrors.subject = 'Please include a brief subject line.';
    }

    if (!draft.message.trim()) {
      nextErrors.message = 'Please write your message before submitting.';
    } else if (draft.message.trim().length < 15) {
      nextErrors.message = 'Please share a bit more detail (at least 15 characters).';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedDraft(null);
      return;
    }

    setErrors({});
    setSubmittedDraft({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <div>
      <PageHeader
        kicker="Correspondence"
        title="Contact the Office of the Principal"
        subtitle={`Connect regarding academic leadership inquiries, speaking invitations, or institutional collaboration themes represented in this fictional ${PROFILE.institution} portfolio.`}
        notice="Demonstration form only: no backend server or email delivery service is configured on this website. Messages submitted here are validated locally and are not actually transmitted or stored."
      />

      <section className="bg-[#F8F4FB]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-10">
          {/* Left Correspondence Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#563477]">
              Institutional Desk (Fictional)
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#563477]">
              {PROFILE.institution}
            </h2>
            <p className="mt-4 text-sm leading-[1.75] text-[#574868]">
              The details below are illustrative placeholders created for this fictional
              academic portfolio. No real institution address, phone number, or email inbox
              is represented.
            </p>

            <dl className="mt-8 divide-y divide-[#E3D9EE] rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#A98BCB] bg-[#FFFFFF] px-6 shadow-sm text-sm">
              <div className="flex items-start gap-3.5 py-5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#563477]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#563477]">Office</dt>
                  <dd className="mt-0.5 text-[#574868]">
                    Office of the Principal, Academic Block (Fictional Institutional Address Placeholder)
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3.5 py-5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#563477]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#563477]">Electronic Mail</dt>
                  <dd className="mt-0.5 text-[#574868]">
                    principal@veyra-excellence.example (Illustrative placeholder — not monitored)
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3.5 py-5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#563477]" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-[#563477]">Illustrative Consultation Hours</dt>
                  <dd className="font-numeric mt-0.5 text-[#574868]">
                    Monday – Friday, 10:00 AM – 4:00 PM (By prior appointment)
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#E3D9EE] border-t-2 border-t-[#C58B91] bg-[#FFFFFF] p-6 shadow-sm sm:p-10">
              <h2 className="font-serif text-3xl font-medium text-[#563477]">
                Professional Contact Form
              </h2>
              <p className="mt-2 text-sm text-[#574868]">
                Complete all fields below to validate your correspondence draft locally.
              </p>

              {submittedDraft && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-[#A98BCB]/60 bg-[#F1EAF8] p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#563477]"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl font-semibold text-[#563477]">
                        Form validated — message not sent
                      </h3>
                      <p className="text-sm leading-relaxed text-[#30263B]">
                        Thank you, <span className="font-semibold">{submittedDraft.name}</span>.
                        Your message draft passed validation, but because no backend server or
                        email service is configured for this fictional portfolio, it has{' '}
                        <span className="font-semibold">not actually been sent or saved</span>.
                      </p>
                      <div className="mt-3 border-t border-[#DFD3EB] pt-3 text-xs leading-relaxed text-[#574868]">
                        <p>
                          <span className="font-semibold text-[#563477]">Draft Subject:</span>{' '}
                          {submittedDraft.subject}
                        </p>
                        <p className="mt-1">
                          <span className="font-semibold text-[#563477]">Reply Address:</span>{' '}
                          {submittedDraft.email}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSubmittedDraft(null)}
                        className="mt-2 inline-block text-xs font-semibold text-[#563477] underline decoration-[#C58B91] decoration-2 underline-offset-4 hover:text-[#43275F]"
                      >
                        Dismiss notice
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#30263B]"
                    >
                      Full Name <span className="text-[#C58B91]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      placeholder="Enter your name"
                      className={`mt-2 min-h-[46px] w-full rounded-lg border bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#30263B] placeholder:text-[#8E7EA0] transition-colors focus:border-[#563477] focus:ring-2 focus:ring-[#A98BCB]/30 focus:outline-none ${
                        errors.name ? 'border-[#A63A43]' : 'border-[#563477]/40'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="error-name"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A63A43]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#30263B]"
                    >
                      Email Address <span className="text-[#C58B91]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      placeholder="you@example.com"
                      className={`mt-2 min-h-[46px] w-full rounded-lg border bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#30263B] placeholder:text-[#8E7EA0] transition-colors focus:border-[#563477] focus:ring-2 focus:ring-[#A98BCB]/30 focus:outline-none ${
                        errors.email ? 'border-[#A63A43]' : 'border-[#563477]/40'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A63A43]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#30263B]"
                  >
                    Subject <span className="text-[#C58B91]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    placeholder="Subject of your inquiry"
                    className={`mt-2 min-h-[46px] w-full rounded-lg border bg-[#FFFFFF] px-4 py-2.5 text-sm text-[#30263B] placeholder:text-[#8E7EA0] transition-colors focus:border-[#563477] focus:ring-2 focus:ring-[#A98BCB]/30 focus:outline-none ${
                      errors.subject ? 'border-[#A63A43]' : 'border-[#563477]/40'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="error-subject"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A63A43]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#30263B]"
                  >
                    Message <span className="text-[#C58B91]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    placeholder="Write your message here (minimum 15 characters)..."
                    className={`mt-2 w-full resize-y rounded-lg border bg-[#FFFFFF] px-4 py-3 text-sm leading-relaxed text-[#30263B] placeholder:text-[#8E7EA0] transition-colors focus:border-[#563477] focus:ring-2 focus:ring-[#A98BCB]/30 focus:outline-none ${
                      errors.message ? 'border-[#A63A43]' : 'border-[#563477]/40'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#A63A43]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-lg bg-[#C58B91] px-7 py-3 text-sm font-semibold text-[#30263B] shadow-sm transition-colors duration-200 hover:bg-[#D29AA0] hover:shadow-md"
                  >
                    Validate &amp; Submit Form
                  </button>
                  <p className="text-xs text-[#574868]">
                    Client-side demo only · No data leaves your browser
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
