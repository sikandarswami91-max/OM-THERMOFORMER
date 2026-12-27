import { useCallback, useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2, MessageCircle, Phone, Send } from 'lucide-react';
import { CATALOGUE_ITEMS, COMPANY_INFO } from '../data/siteData';
import { submitEnquiryToBackend } from '../lib/api';
import type { EnquiryCategory, EnquiryPrefill, EnquiryType } from '../types';
import {
  FormStatusNotice,
  type FormErrorState,
  type FormSuccessState,
} from './FormStatusNotice';

export const PRODUCT_OPTIONS = CATALOGUE_ITEMS.filter((item) => item.category === 'packaging').map(
  (item) => ({ id: item.id, name: item.name })
);

export const MACHINERY_OPTIONS = CATALOGUE_ITEMS.filter(
  (item) => item.category === 'machinery' || item.category === 'dies'
).map((item) => ({ id: item.id, name: item.name }));

const ENQUIRY_TYPES: EnquiryType[] = [
  'Product Enquiry',
  'Machinery Enquiry',
  'General Enquiry',
];

function resolveProductOption(value?: string): string {
  if (!value) return '';
  const lower = value.trim().toLowerCase();
  const byExact = PRODUCT_OPTIONS.find(
    (p) => p.name.toLowerCase() === lower || p.id.toLowerCase() === lower
  );
  if (byExact) return byExact.name;
  const byPartial = PRODUCT_OPTIONS.find(
    (p) => p.name.toLowerCase().includes(lower) || lower.includes(p.name.toLowerCase())
  );
  return byPartial ? byPartial.name : '';
}

function resolveMachineryOption(value?: string): string {
  if (!value) return '';
  const lower = value.trim().toLowerCase();
  const byExact = MACHINERY_OPTIONS.find(
    (m) => m.name.toLowerCase() === lower || m.id.toLowerCase() === lower
  );
  if (byExact) return byExact.name;
  const byPartial = MACHINERY_OPTIONS.find(
    (m) => m.name.toLowerCase().includes(lower) || lower.includes(m.name.toLowerCase())
  );
  return byPartial ? byPartial.name : '';
}

function resolveInitialType(prefill?: EnquiryPrefill | null): EnquiryType {
  if (prefill?.enquiryType) return prefill.enquiryType;
  if (prefill?.category === 'packaging') return 'Product Enquiry';
  if (prefill?.category === 'machinery' || prefill?.category === 'custom-dies') {
    return 'Machinery Enquiry';
  }
  return 'General Enquiry';
}

interface EnquiryFormProps {
  prefill?: EnquiryPrefill | null;
  onClearPrefill?: () => void;
  compact?: boolean;
  onSubmitted?: (referenceId: string) => void;
}

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export function EnquiryForm({
  prefill,
  onClearPrefill,
  compact = false,
  onSubmitted,
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(() => resolveInitialType(prefill));
  const [selectedProduct, setSelectedProduct] = useState(() =>
    resolveProductOption(prefill?.selectedProduct ?? (prefill?.category === 'packaging' ? prefill.product : ''))
  );
  const [selectedMachinery, setSelectedMachinery] = useState(() =>
    resolveMachineryOption(
      prefill?.selectedMachinery ??
        (prefill?.category === 'machinery' || prefill?.category === 'custom-dies'
          ? prefill.product
          : '')
    )
  );
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [successNotice, setSuccessNotice] = useState<FormSuccessState | null>(null);
  const [errorNotice, setErrorNotice] = useState<FormErrorState | null>(null);
  const inFlightRef = useRef(false);
  const idempotencyKeyRef = useRef<string>('');
  const statusAnchorRef = useRef<HTMLDivElement | null>(null);

  const getOrCreateIdempotencyKey = useCallback(() => {
    if (!idempotencyKeyRef.current) {
      if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        idempotencyKeyRef.current = crypto.randomUUID();
      } else {
        idempotencyKeyRef.current = `enq-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      }
    }
    return idempotencyKeyRef.current;
  }, []);

  const submitting = formStatus === 'sending';

  const dismissSuccess = useCallback(() => {
    setSuccessNotice(null);
    setFormStatus((prev) => (prev === 'success' ? 'idle' : prev));
  }, []);

  const dismissError = useCallback(() => {
    setErrorNotice(null);
    setFormStatus((prev) => (prev === 'error' ? 'idle' : prev));
  }, []);

  const scrollToNotice = useCallback(() => {
    window.requestAnimationFrame(() => {
      statusAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }, []);

  useEffect(() => {
    if (!prefill) return;
    const nextType = resolveInitialType(prefill);
    setEnquiryType(nextType);

    if (nextType === 'Product Enquiry') {
      const matched = resolveProductOption(prefill.selectedProduct ?? prefill.product);
      setSelectedProduct(matched);
      setSelectedMachinery('');
    } else if (nextType === 'Machinery Enquiry') {
      const matched = resolveMachineryOption(prefill.selectedMachinery ?? prefill.product);
      setSelectedMachinery(matched);
      setSelectedProduct('');
    } else {
      setSelectedProduct('');
      setSelectedMachinery('');
      if (prefill.product) {
        setMessage((prev) => prev || `Enquiry regarding: ${prefill.product}`);
      }
    }

    setErrors({});
    setSuccessNotice(null);
    setErrorNotice(null);
    setFormStatus('idle');
    onClearPrefill?.();
  }, [prefill, onClearPrefill]);

  const handleEnquiryTypeChange = (nextType: EnquiryType) => {
    setEnquiryType(nextType);
    if (nextType === 'Product Enquiry') {
      setSelectedMachinery('');
    } else if (nextType === 'Machinery Enquiry') {
      setSelectedProduct('');
    } else {
      setSelectedProduct('');
      setSelectedMachinery('');
    }
    setErrors((prev) => ({
      ...prev,
      enquiryType: '',
      selectedProduct: '',
      selectedMachinery: '',
    }));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = mobile.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!ENQUIRY_TYPES.includes(enquiryType)) {
      nextErrors.enquiryType = 'Please select an enquiry type.';
    }
    if (enquiryType === 'Product Enquiry' && !selectedProduct) {
      nextErrors.selectedProduct = 'Please select a product.';
    }
    if (enquiryType === 'Machinery Enquiry' && !selectedMachinery) {
      nextErrors.selectedMachinery = 'Please select a machinery item.';
    }
    if (message.trim().length < 3) {
      nextErrors.message = 'Please enter your enquiry message.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildWhatsAppMessage = (override?: {
    fullName?: string;
    companyName?: string;
    mobile?: string;
    email?: string;
    enquiryType?: EnquiryType;
    selectedProduct?: string;
    selectedMachinery?: string;
    message?: string;
  }) => {
    const data = {
      fullName: override?.fullName ?? fullName,
      companyName: override?.companyName ?? companyName,
      mobile: override?.mobile ?? mobile,
      email: override?.email ?? email,
      enquiryType: override?.enquiryType ?? enquiryType,
      selectedProduct: override?.selectedProduct ?? selectedProduct,
      selectedMachinery: override?.selectedMachinery ?? selectedMachinery,
      message: override?.message ?? message,
    };
    const lines = [
      'Hello OM THERMOFORMER,',
      data.fullName ? `Name: ${data.fullName}` : '',
      data.companyName ? `Company: ${data.companyName}` : '',
      data.enquiryType ? `Enquiry Type: ${data.enquiryType}` : '',
      data.enquiryType === 'Product Enquiry' && data.selectedProduct
        ? `Product: ${data.selectedProduct}`
        : '',
      data.enquiryType === 'Machinery Enquiry' && data.selectedMachinery
        ? `Machinery: ${data.selectedMachinery}`
        : '',
      data.mobile ? `Phone: ${data.mobile}` : '',
      data.email ? `Email: ${data.email}` : '',
      data.message ? `Message: ${data.message}` : '',
    ].filter(Boolean);
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const performSubmission = async () => {
    if (inFlightRef.current) return;

    setErrorNotice(null);
    setSuccessNotice(null);

    if (!validate()) {
      setFormStatus('error');
      setErrorNotice({
        headline: 'Please fill all required fields correctly.',
        errorType: 'validation',
      });
      scrollToNotice();
      return;
    }

    inFlightRef.current = true;
    setFormStatus('sending');

    const derivedCategory: EnquiryCategory =
      enquiryType === 'Product Enquiry'
        ? 'packaging'
        : enquiryType === 'Machinery Enquiry'
        ? selectedMachinery.toLowerCase().includes('cutting and sealing dies')
          ? 'custom-dies'
          : 'machinery'
        : 'general';

    try {
      const result = await submitEnquiryToBackend({
        fullName: fullName.trim(),
        companyName: companyName.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        category: derivedCategory,
        enquiryType,
        selectedProduct: enquiryType === 'Product Enquiry' ? selectedProduct : '',
        selectedMachinery: enquiryType === 'Machinery Enquiry' ? selectedMachinery : '',
        product:
          enquiryType === 'Product Enquiry'
            ? selectedProduct
            : enquiryType === 'Machinery Enquiry'
            ? selectedMachinery
            : '',
        message: message.trim(),
        idempotencyKey: getOrCreateIdempotencyKey(),
      });

      if (!result.ok) {
        if (result.errors) {
          setErrors(result.errors);
        }
        setFormStatus('error');
        setErrorNotice({
          headline: result.error || 'Failed to send enquiry. Please try again.',
          errorType: result.errorType,
        });
        scrollToNotice();
        return;
      }

      const whatsappHref = buildWhatsAppMessage({
        fullName: result.enquiry.fullName,
        companyName: result.enquiry.companyName,
        mobile: result.enquiry.mobile,
        email: result.enquiry.email,
        enquiryType: result.enquiry.enquiryType ?? enquiryType,
        selectedProduct: result.enquiry.selectedProduct ?? selectedProduct,
        selectedMachinery: result.enquiry.selectedMachinery ?? selectedMachinery,
        message: result.enquiry.message,
      });

      setFormStatus('success');
      setSuccessNotice({
        referenceId: result.enquiry.id,
        headline: 'Enquiry successfully sent!',
        emailNotificationSent: result.emailStatus
          ? result.emailStatus.notificationSent
          : result.enquiry.emailNotificationSent,
        emailStatus: result.emailStatus?.status,
        whatsappHref,
      });

      // Reset fields and idempotency key strictly after confirmed backend save
      idempotencyKeyRef.current = '';
      setFullName('');
      setCompanyName('');
      setMobile('');
      setEmail('');
      setEnquiryType('General Enquiry');
      setSelectedProduct('');
      setSelectedMachinery('');
      setMessage('');
      setErrors({});
      scrollToNotice();
      onSubmitted?.(result.enquiry.id);
    } finally {
      inFlightRef.current = false;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await performSubmission();
  };

  const inputClass = (fieldError?: string) =>
    `w-full rounded-sm border bg-white px-3.5 py-2.5 text-[14px] sm:text-[15px] text-navy placeholder:text-outline focus:outline-none focus:ring-2 transition-colors disabled:bg-mist disabled:text-on-surface-variant disabled:cursor-not-allowed ${
      fieldError
        ? 'border-error focus:border-error focus:ring-error'
        : 'border-outline-variant focus:border-royal focus:ring-royal'
    }`;

  return (
    <div>
      <div ref={statusAnchorRef} className="scroll-mt-24">
        <FormStatusNotice
          success={successNotice}
          error={errorNotice}
          onDismissSuccess={dismissSuccess}
          onDismissError={dismissError}
          onRetry={
            errorNotice && errorNotice.errorType !== 'validation'
              ? () => {
                  void performSubmission();
                }
              : undefined
          }
          autoHideMs={compact ? 9000 : 7500}
        />
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-busy={submitting}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {/* 1. Full Name */}
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-navy">
            Full Name *
          </span>
          <input
            type="text"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
            }}
            placeholder="Enter your full name"
            disabled={submitting}
            className={inputClass(errors.fullName)}
          />
          {errors.fullName && <span className="text-xs text-error">{errors.fullName}</span>}
        </label>

        {/* 2. Mobile Number */}
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-navy">
            Mobile Number *
          </span>
          <input
            type="tel"
            inputMode="numeric"
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value);
              if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: '' }));
            }}
            placeholder="10-digit mobile number"
            disabled={submitting}
            className={inputClass(errors.mobile)}
          />
          {errors.mobile && <span className="text-xs text-error">{errors.mobile}</span>}
        </label>

        {/* 3. Email Address */}
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-navy">
            Email Address *
          </span>
          <input
            type="email"
            inputMode="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
            }}
            placeholder="you@company.com"
            disabled={submitting}
            className={inputClass(errors.email)}
          />
          {errors.email && <span className="text-xs text-error">{errors.email}</span>}
        </label>

        {/* 4. Company Name (Optional) */}
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-navy">
            Company Name <span className="text-outline font-normal normal-case">(Optional)</span>
          </span>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Your company or organization"
            disabled={submitting}
            className={inputClass()}
          />
        </label>

        {/* 5. Enquiry Type Dropdown */}
        <label className="sm:col-span-2 flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-navy">
            Enquiry Type *
          </span>
          <select
            value={enquiryType}
            onChange={(e) => handleEnquiryTypeChange(e.target.value as EnquiryType)}
            disabled={submitting}
            className={inputClass(errors.enquiryType)}
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.enquiryType && <span className="text-xs text-error">{errors.enquiryType}</span>}
        </label>

        {/* 6 & 7. Conditional Product / Machinery Dropdown */}
        <AnimatePresence mode="wait" initial={false}>
          {enquiryType === 'Product Enquiry' && (
            <motion.label
              key="product-select"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="sm:col-span-2 flex flex-col gap-1.5"
            >
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-navy">
                Select Product *
              </span>
              <select
                value={selectedProduct}
                onChange={(e) => {
                  setSelectedProduct(e.target.value);
                  if (errors.selectedProduct) {
                    setErrors((prev) => ({ ...prev, selectedProduct: '' }));
                  }
                }}
                disabled={submitting}
                className={inputClass(errors.selectedProduct)}
              >
                <option value="">Choose a packaging product</option>
                {PRODUCT_OPTIONS.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
              {errors.selectedProduct && (
                <span className="text-xs text-error">{errors.selectedProduct}</span>
              )}
            </motion.label>
          )}

          {enquiryType === 'Machinery Enquiry' && (
            <motion.label
              key="machinery-select"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="sm:col-span-2 flex flex-col gap-1.5"
            >
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-navy">
                Select Machinery *
              </span>
              <select
                value={selectedMachinery}
                onChange={(e) => {
                  setSelectedMachinery(e.target.value);
                  if (errors.selectedMachinery) {
                    setErrors((prev) => ({ ...prev, selectedMachinery: '' }));
                  }
                }}
                disabled={submitting}
                className={inputClass(errors.selectedMachinery)}
              >
                <option value="">Choose a machinery item</option>
                {MACHINERY_OPTIONS.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
              {errors.selectedMachinery && (
                <span className="text-xs text-error">{errors.selectedMachinery}</span>
              )}
            </motion.label>
          )}
        </AnimatePresence>

        {/* 8. Enquiry Message (Required) */}
        <label className="sm:col-span-2 flex flex-col gap-1.5">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-navy">
            Enquiry Message *
          </span>
          <textarea
            rows={compact ? 3 : 4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
            }}
            placeholder="Share your quantity, dimensions, material requirements, or questions..."
            disabled={submitting}
            className={inputClass(errors.message)}
          />
          {errors.message && <span className="text-xs text-error">{errors.message}</span>}
        </label>

        {/* Actions */}
        <div className="sm:col-span-2 flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            disabled={submitting}
            aria-disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider shadow-md btn-shimmer hover:-translate-y-0.5 transition-all disabled:opacity-100 disabled:bg-mist disabled:bg-none disabled:border disabled:border-outline-variant disabled:text-on-surface-variant disabled:shadow-none disabled:hover:translate-y-0 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Submit Enquiry</span>
                <Send className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
          <a
            href={COMPANY_INFO.directCallHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-grad-navy-royal text-gold-light border border-royal font-label text-xs font-bold uppercase tracking-wider hover:brightness-110 hover:-translate-y-0.5 transition-all"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={buildWhatsAppMessage()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-success text-white font-label text-xs font-bold uppercase tracking-wider hover:bg-success-hover hover:-translate-y-0.5 transition-all"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </form>
    </div>
  );
}
