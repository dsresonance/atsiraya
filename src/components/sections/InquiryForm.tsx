import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Mail, RotateCcw, Send } from 'lucide-react';
import {
  BUSINESS_TYPES,
  COUNTRY_OPTIONS,
  INQUIRY_TYPES,
  InquiryType,
  SITE_CONFIG,
} from '../../data/siteConfig';
import { Button } from '../ui/Button';

export interface InquiryFormData {
  fullName: string;
  companyName: string;
  businessEmail: string;
  country: string;
  businessType: string;
  inquiryType: string;
  requiredQuantity: string;
  message: string;
}

type FormErrors = Partial<Record<keyof InquiryFormData, string>>;

interface SubmittedRecord {
  referenceId: string;
  submittedAt: string;
  payload: InquiryFormData;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function resolveInitialInquiryType(param: string | null): string {
  if (!param) return 'Request for Quotation (RFQ)';
  const exact = INQUIRY_TYPES.find(
    (item) => item.toLowerCase() === param.toLowerCase()
  );
  if (exact) return exact;
  if (param.toLowerCase().includes('sample')) return 'Request for Sample';
  if (param.toLowerCase().includes('quote') || param.toLowerCase().includes('rfq')) {
    return 'Request for Quotation (RFQ)';
  }
  return 'Request for Quotation (RFQ)';
}

function buildInitialMessage(docParam: string | null): string {
  if (!docParam) return '';
  return `I would like to request information regarding the ${docParam.toUpperCase()} document for Java Citronella Oil (Indonesia).`;
}

function validateForm(data: InquiryFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (data.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!data.companyName.trim()) {
    errors.companyName = 'Please enter your company or organization name.';
  }

  if (!data.businessEmail.trim()) {
    errors.businessEmail = 'Please enter a business email address.';
  } else if (!EMAIL_PATTERN.test(data.businessEmail.trim())) {
    errors.businessEmail = 'Please enter a valid email address (e.g., name@company.com).';
  }

  if (!data.country) {
    errors.country = 'Please select your country.';
  }

  if (!data.businessType) {
    errors.businessType = 'Please select your business type.';
  }

  if (!data.inquiryType) {
    errors.inquiryType = 'Please select an inquiry type.';
  }

  if (!data.message.trim()) {
    errors.message = 'Please share a brief description of your requirements.';
  } else if (data.message.trim().length < 10) {
    errors.message = 'Please provide at least 10 characters about your inquiry.';
  }

  return errors;
}

/**
 * Modular submission adapter — ready to connect to a real backend endpoint,
 * Formspree, Resend, or CRM webhook when live email integration is configured.
 */
async function submitInquiryPrototype(
  payload: InquiryFormData
): Promise<SubmittedRecord> {
  const referenceId = `ATS-PROTO-${String(Date.now()).slice(-6)}`;
  return {
    referenceId,
    submittedAt: new Date().toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
    payload,
  };
}

export function InquiryForm() {
  const [searchParams] = useSearchParams();
  const inquiryParam = searchParams.get('inquiry');
  const docParam = searchParams.get('doc');

  const [formData, setFormData] = useState<InquiryFormData>(() => ({
    fullName: '',
    companyName: '',
    businessEmail: '',
    country: 'India',
    businessType: '',
    inquiryType: resolveInitialInquiryType(inquiryParam),
    requiredQuantity: '',
    message: buildInitialMessage(docParam),
  }));

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof InquiryFormData, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedRecord | null>(null);

  useEffect(() => {
    if (inquiryParam || docParam) {
      setFormData((prev) => ({
        ...prev,
        inquiryType: inquiryParam
          ? resolveInitialInquiryType(inquiryParam)
          : prev.inquiryType,
        message:
          docParam && !prev.message.includes(docParam.toUpperCase())
            ? buildInitialMessage(docParam)
            : prev.message,
      }));
      setSubmittedRecord(null);
    }
  }, [inquiryParam, docParam]);

  const handleChange = (field: keyof InquiryFormData, value: string) => {
    const next = { ...formData, [field]: value };
    setFormData(next);
    if (touched[field]) {
      const nextErrors = validateForm(next);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof InquiryFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(formData);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      companyName: true,
      businessEmail: true,
      country: true,
      businessType: true,
      inquiryType: true,
      requiredQuantity: true,
      message: true,
    });

    const firstInvalidField = Object.keys(validationErrors)[0] as
      | keyof InquiryFormData
      | undefined;

    if (firstInvalidField) {
      const el = document.getElementById(`inquiry-${firstInvalidField}`);
      el?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const record = await submitInquiryPrototype(formData);
      setSubmittedRecord(record);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      companyName: '',
      businessEmail: '',
      country: 'India',
      businessType: '',
      inquiryType: 'Request for Quotation (RFQ)' as InquiryType,
      requiredQuantity: '',
      message: '',
    });
    setErrors({});
    setTouched({});
    setSubmittedRecord(null);
  };

  if (submittedRecord) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border-t border-muted-green/40 pt-8"
      >
        <div className="flex items-center gap-3 text-muted-green">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em]">
            Inquiry Preview Confirmed
          </span>
        </div>
        <h3 className="mt-4 font-serif text-[38px] leading-tight text-warm-charcoal">
          Thank you, {submittedRecord.payload.fullName}.
        </h3>
        <p className="mt-3 font-sans text-[15.5px] leading-[1.7] text-warm-charcoal/80">
          Your inquiry form passed validation and has been recorded locally for
          this website prototype.
        </p>

        <p className="mt-5 border-l-2 border-terracotta pl-4 font-sans text-[14px] leading-[1.65] text-warm-charcoal/80">
          <strong>Prototype notice:</strong> No automatic server transmission
          has occurred yet. To reach ATSIRAYA directly via email right now,
          please write to{' '}
          <a
            href={SITE_CONFIG.contact.mailtoHref}
            className="font-medium text-terracotta underline underline-offset-4 hover:text-deep-botanical"
          >
            {SITE_CONFIG.contact.emailDisplay}
          </a>
          .
        </p>

        <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 border-y border-warm-charcoal/15 py-6 text-[14px] sm:grid-cols-2">
          <div>
            <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-green">
              Prototype Ref.
            </dt>
            <dd className="mt-1 font-sans font-medium text-warm-charcoal">
              {submittedRecord.referenceId}
            </dd>
          </div>
          <div>
            <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-green">
              Inquiry Type
            </dt>
            <dd className="mt-1 font-sans font-medium text-warm-charcoal">
              {submittedRecord.payload.inquiryType}
            </dd>
          </div>
          <div>
            <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-green">
              Company
            </dt>
            <dd className="mt-1 font-sans text-warm-charcoal">
              {submittedRecord.payload.companyName}
            </dd>
          </div>
          <div>
            <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-green">
              Country
            </dt>
            <dd className="mt-1 font-sans text-warm-charcoal">
              {submittedRecord.payload.country}
            </dd>
          </div>
          <div>
            <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-green">
              Business Email
            </dt>
            <dd className="mt-1 break-all font-sans text-warm-charcoal">
              {submittedRecord.payload.businessEmail}
            </dd>
          </div>
          {submittedRecord.payload.requiredQuantity.trim() && (
            <div>
              <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-green">
                Estimated Volume
              </dt>
              <dd className="mt-1 font-sans text-warm-charcoal">
                {submittedRecord.payload.requiredQuantity}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-8 flex flex-wrap gap-3.5">
          <Button type="button" variant="primary" size="md" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Submit Another Inquiry</span>
          </Button>
          <a
            href={SITE_CONFIG.contact.mailtoHref}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-pill border border-muted-green/70 px-6 font-sans text-[14px] font-medium text-muted-green transition-colors hover:bg-muted-green hover:text-offwhite"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email Us Directly</span>
          </a>
        </div>
      </div>
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Business inquiry and Request a Quote form"
      className="border-t border-warm-charcoal/20 pt-8"
    >
      <div className="mb-8">
        <p className="ats-eyebrow text-terracotta">
          <span className="inline-block h-[1px] w-7 bg-terracotta/70" aria-hidden="true" />
          <span>Business Inquiry Form</span>
        </p>
        <h2 className="mt-3 font-serif text-[34px] leading-tight text-warm-charcoal sm:text-[38px]">
          Request a Quote or Product Information
        </h2>
        <p className="mt-2 font-sans text-[14.5px] leading-[1.65] text-warm-charcoal/65">
          Fields marked with <span className="text-terracotta">*</span> are required.
        </p>
      </div>

      {errorCount > 0 && (
        <div
          role="alert"
          className="mb-7 flex items-start gap-3 border-l-2 border-terracotta pl-4 py-1"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
          <p className="font-sans text-[13.5px] text-warm-charcoal">
            Please review the highlighted fields below ({errorCount}{' '}
            {errorCount === 1 ? 'item requires' : 'items require'} attention).
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="inquiry-fullName"
            className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-deep-botanical"
          >
            Full Name <span className="text-terracotta">*</span>
          </label>
          <input
            id="inquiry-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g., Rahul Sharma"
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            onBlur={() => handleBlur('fullName')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-fullName' : undefined}
            className={`ats-input ${errors.fullName ? 'border-terracotta' : ''}`}
          />
          {errors.fullName && (
            <p id="error-fullName" className="mt-1.5 font-sans text-[12.5px] text-terracotta">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label
            htmlFor="inquiry-companyName"
            className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-deep-botanical"
          >
            Company Name <span className="text-terracotta">*</span>
          </label>
          <input
            id="inquiry-companyName"
            name="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Your company or organization"
            value={formData.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            onBlur={() => handleBlur('companyName')}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? 'error-companyName' : undefined}
            className={`ats-input ${errors.companyName ? 'border-terracotta' : ''}`}
          />
          {errors.companyName && (
            <p id="error-companyName" className="mt-1.5 font-sans text-[12.5px] text-terracotta">
              {errors.companyName}
            </p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label
            htmlFor="inquiry-businessEmail"
            className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-deep-botanical"
          >
            Business Email <span className="text-terracotta">*</span>
          </label>
          <input
            id="inquiry-businessEmail"
            name="businessEmail"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={formData.businessEmail}
            onChange={(e) => handleChange('businessEmail', e.target.value)}
            onBlur={() => handleBlur('businessEmail')}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={errors.businessEmail ? 'error-businessEmail' : undefined}
            className={`ats-input ${errors.businessEmail ? 'border-terracotta' : ''}`}
          />
          {errors.businessEmail && (
            <p id="error-businessEmail" className="mt-1.5 font-sans text-[12.5px] text-terracotta">
              {errors.businessEmail}
            </p>
          )}
        </div>

        {/* Country */}
        <div>
          <label
            htmlFor="inquiry-country"
            className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-deep-botanical"
          >
            Country <span className="text-terracotta">*</span>
          </label>
          <select
            id="inquiry-country"
            name="country"
            value={formData.country}
            onChange={(e) => handleChange('country', e.target.value)}
            onBlur={() => handleBlur('country')}
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? 'error-country' : undefined}
            className={`ats-input ${errors.country ? 'border-terracotta' : ''}`}
          >
            <option value="">Select country...</option>
            {COUNTRY_OPTIONS.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {errors.country && (
            <p id="error-country" className="mt-1.5 font-sans text-[12.5px] text-terracotta">
              {errors.country}
            </p>
          )}
        </div>

        {/* Business Type */}
        <div>
          <label
            htmlFor="inquiry-businessType"
            className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-deep-botanical"
          >
            Business Type <span className="text-terracotta">*</span>
          </label>
          <select
            id="inquiry-businessType"
            name="businessType"
            value={formData.businessType}
            onChange={(e) => handleChange('businessType', e.target.value)}
            onBlur={() => handleBlur('businessType')}
            aria-invalid={Boolean(errors.businessType)}
            aria-describedby={errors.businessType ? 'error-businessType' : undefined}
            className={`ats-input ${errors.businessType ? 'border-terracotta' : ''}`}
          >
            <option value="">Select business type...</option>
            {BUSINESS_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.businessType && (
            <p id="error-businessType" className="mt-1.5 font-sans text-[12.5px] text-terracotta">
              {errors.businessType}
            </p>
          )}
        </div>

        {/* Inquiry Type */}
        <div>
          <label
            htmlFor="inquiry-inquiryType"
            className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-deep-botanical"
          >
            Inquiry Type <span className="text-terracotta">*</span>
          </label>
          <select
            id="inquiry-inquiryType"
            name="inquiryType"
            value={formData.inquiryType}
            onChange={(e) => handleChange('inquiryType', e.target.value)}
            onBlur={() => handleBlur('inquiryType')}
            aria-invalid={Boolean(errors.inquiryType)}
            aria-describedby={errors.inquiryType ? 'error-inquiryType' : undefined}
            className={`ats-input ${errors.inquiryType ? 'border-terracotta' : ''}`}
          >
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.inquiryType && (
            <p id="error-inquiryType" className="mt-1.5 font-sans text-[12.5px] text-terracotta">
              {errors.inquiryType}
            </p>
          )}
        </div>

        {/* Required Quantity */}
        <div className="sm:col-span-2">
          <label
            htmlFor="inquiry-requiredQuantity"
            className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-deep-botanical"
          >
            Required Quantity / Estimated Volume{' '}
            <span className="font-normal tracking-normal text-warm-charcoal/50">
              (Optional)
            </span>
          </label>
          <input
            id="inquiry-requiredQuantity"
            name="requiredQuantity"
            type="text"
            placeholder="Share estimated purchasing volume or sample evaluation need"
            value={formData.requiredQuantity}
            onChange={(e) => handleChange('requiredQuantity', e.target.value)}
            className="ats-input"
          />
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor="inquiry-message"
            className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-deep-botanical"
          >
            Message &amp; Requirements <span className="text-terracotta">*</span>
          </label>
          <textarea
            id="inquiry-message"
            name="message"
            rows={4}
            placeholder="Include your intended application, destination port, packaging preference, or requested documents (COA, SDS, TDS)..."
            value={formData.message}
            onChange={(e) => handleChange('message', e.target.value)}
            onBlur={() => handleBlur('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined}
            className={`ats-input resize-y ${errors.message ? 'border-terracotta' : ''}`}
          />
          {errors.message && (
            <p id="error-message" className="mt-1.5 font-sans text-[12.5px] text-terracotta">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm font-sans text-[12.5px] leading-[1.6] text-warm-charcoal/60">
          Prototype form — validates client-side without server delivery. For
          direct inquiries, email{' '}
          <a
            href={SITE_CONFIG.contact.mailtoHref}
            className="text-deep-botanical underline underline-offset-2 hover:text-terracotta"
          >
            {SITE_CONFIG.contact.emailDisplay}
          </a>
          .
        </p>
        <Button
          type="submit"
          variant="quote"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          <span>{isSubmitting ? 'Submitting...' : 'Submit Inquiry'}</span>
          <Send className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
