import { useCallback, useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Lock, LogOut, RefreshCw, ShieldCheck, Trash2 } from 'lucide-react';
import {
  deleteEnquiryApi,
  fetchAdminStatus,
  fetchEnquiries,
  loginAdmin,
  logoutAdmin,
  setupAdminPasscode,
  updateEnquiryStatusApi,
} from '../lib/api';
import type { BackendEnquiry, EnquiryStats, EnquiryStatus } from '../lib/api';

const STATUS_OPTIONS: { value: EnquiryStatus; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'quoted', label: 'Quoted' },
  { value: 'closed', label: 'Closed' },
];

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  new: 'bg-accent-soft text-navy border-gold',
  contacted: 'bg-light-blue text-royal border-electric',
  quoted: 'bg-mist text-navy border-royal',
  closed: 'bg-white text-on-surface-variant border-outline-variant',
};

const CATEGORY_LABELS: Record<string, string> = {
  packaging: 'Packaging Products',
  machinery: 'Thermoforming Machinery',
  'raw-materials': 'Legacy Enquiry',
  'custom-dies': 'Cutting & Sealing Dies',
  general: 'General Enquiry',
};

export function EnquiriesAdminPanel() {
  const [expanded, setExpanded] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [enquiries, setEnquiries] = useState<BackendEnquiry[]>([]);
  const [stats, setStats] = useState<EnquiryStats | null>(null);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState('');

  const loadStatus = useCallback(async () => {
    const status = await fetchAdminStatus(authToken);
    if (status) {
      setConfigured(status.configured);
      if (!status.authenticated && authToken) {
        setAuthToken(null);
      }
    }
  }, [authToken]);

  const loadEnquiriesList = useCallback(async (token: string) => {
    setLoadingList(true);
    setListError('');
    const result = await fetchEnquiries(token);
    setLoadingList(false);
    if (!result.ok) {
      if (result.unauthorized) {
        setAuthToken(null);
        setEnquiries([]);
        setStats(null);
      }
      setListError(result.error);
      return;
    }
    setEnquiries(result.items);
    setStats(result.stats);
  }, []);

  useEffect(() => {
    if (expanded) {
      void loadStatus();
    }
  }, [expanded, loadStatus]);

  useEffect(() => {
    if (expanded && authToken) {
      void loadEnquiriesList(authToken);
    }
  }, [expanded, authToken, loadEnquiriesList]);

  const handleSetup = async (event: FormEvent) => {
    event.preventDefault();
    setAuthError('');
    if (passcode.trim().length < 6) {
      setAuthError('Please choose a passcode of at least 6 characters.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthBusy(true);
    const res = await setupAdminPasscode(passcode.trim());
    setAuthBusy(false);
    if (!res.ok) {
      setAuthError(res.error);
      return;
    }
    setConfigured(true);
    setAuthToken(res.token);
    setPasscode('');
    setConfirmPasscode('');
  };

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setAuthError('');
    if (!passcode.trim()) {
      setAuthError('Please enter your admin passcode.');
      return;
    }
    setAuthBusy(true);
    const res = await loginAdmin(passcode.trim());
    setAuthBusy(false);
    if (!res.ok) {
      setAuthError(res.error);
      return;
    }
    setAuthToken(res.token);
    setPasscode('');
  };

  const handleLogout = async () => {
    const token = authToken;
    setAuthToken(null);
    setEnquiries([]);
    setStats(null);
    await logoutAdmin(token);
  };

  const handleStatusChange = async (id: string, nextStatus: EnquiryStatus) => {
    if (!authToken) return;
    const ok = await updateEnquiryStatusApi(authToken, id, nextStatus);
    if (ok) {
      void loadEnquiriesList(authToken);
    }
  };

  const handleDelete = async (id: string) => {
    if (!authToken) return;
    const ok = await deleteEnquiryApi(authToken, id);
    if (ok) {
      void loadEnquiriesList(authToken);
    }
  };

  return (
    <section className="py-10 bg-grad-white-blue border-t border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="bg-white border border-outline-variant rounded-sm overflow-hidden shadow-sm">
          <div className="px-6 py-4 bg-grad-navy-royal text-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-gold-light shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-headline text-base font-bold text-white leading-tight">
                  Saved Enquiries Dashboard
                </h2>
                <p className="text-[12px] text-on-primary-container">
                  Protected owner panel to review enquiries saved on the backend server
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="px-4 py-2 rounded-sm bg-grad-gold text-navy font-label text-xs font-bold uppercase tracking-wider btn-shimmer"
            >
              {expanded ? 'Hide Panel' : 'Owner Sign In'}
            </button>
          </div>

          {expanded && (
            <div className="p-6 bg-white">
              {!authToken ? (
                <div className="max-w-md mx-auto py-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Lock className="w-4 h-4 text-royal" aria-hidden="true" />
                    <h3 className="font-headline text-lg font-bold text-navy">
                      {configured === false
                        ? 'First-Run Owner Passcode Setup'
                        : 'Owner Passcode Sign In'}
                    </h3>
                  </div>

                  {configured === null ? (
                    <p className="text-[14px] text-on-surface-variant">Checking server access...</p>
                  ) : configured === false ? (
                    <form onSubmit={handleSetup} className="flex flex-col gap-3">
                      <p className="text-[13px] text-on-surface-variant leading-relaxed">
                        No admin passcode is configured yet. Create a passcode now to unlock and
                        protect customer enquiries saved on the backend.
                      </p>
                      <input
                        type="password"
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        placeholder="Create passcode (min 6 characters)"
                        className="w-full rounded-sm border border-outline-variant bg-white px-4 py-2.5 text-[14px] text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal"
                      />
                      <input
                        type="password"
                        value={confirmPasscode}
                        onChange={(e) => setConfirmPasscode(e.target.value)}
                        placeholder="Confirm passcode"
                        className="w-full rounded-sm border border-outline-variant bg-white px-4 py-2.5 text-[14px] text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal"
                      />
                      {authError && (
                        <p className="text-xs font-medium text-error">{authError}</p>
                      )}
                      <button
                        type="submit"
                        disabled={authBusy}
                        className="self-start px-5 py-2.5 rounded-sm bg-grad-navy-royal text-white font-label text-xs font-bold uppercase tracking-wider disabled:bg-outline"
                      >
                        {authBusy ? 'Saving...' : 'Save Passcode & Unlock'}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleLogin} className="flex flex-col gap-3">
                      <p className="text-[13px] text-on-surface-variant">
                        Enter your owner passcode to view and manage customer enquiries.
                      </p>
                      <input
                        type="password"
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        placeholder="Enter admin passcode"
                        className="w-full rounded-sm border border-outline-variant bg-white px-4 py-2.5 text-[14px] text-navy focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal"
                      />
                      {authError && (
                        <p className="text-xs font-medium text-error">{authError}</p>
                      )}
                      <button
                        type="submit"
                        disabled={authBusy}
                        className="self-start px-5 py-2.5 rounded-sm bg-grad-navy-royal text-white font-label text-xs font-bold uppercase tracking-wider disabled:bg-outline"
                      >
                        {authBusy ? 'Signing In...' : 'Sign In'}
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-2">
                      {stats && (
                        <>
                          <span className="px-3 py-1.5 rounded-sm bg-light-blue border border-outline-variant font-mono text-xs font-medium text-navy">
                            Total: {stats.total}
                          </span>
                          <span className="px-3 py-1.5 rounded-sm bg-accent-soft border border-gold font-mono text-xs font-medium text-navy">
                            New: {stats.newCount}
                          </span>
                          <span className="px-3 py-1.5 rounded-sm bg-mist border border-outline-variant font-mono text-xs font-medium text-royal">
                            Contacted: {stats.contactedCount}
                          </span>
                          <span className="px-3 py-1.5 rounded-sm bg-mist border border-outline-variant font-mono text-xs font-medium text-navy">
                            Quoted: {stats.quotedCount}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void loadEnquiriesList(authToken)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:border-royal"
                      >
                        <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Refresh</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleLogout()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-outline-variant bg-white text-navy font-label text-xs font-semibold uppercase tracking-wider hover:border-error hover:text-error"
                      >
                        <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>

                  {listError && (
                    <p className="text-sm text-error bg-mist border border-error rounded-sm px-4 py-2.5">
                      {listError}
                    </p>
                  )}

                  {loadingList ? (
                    <p className="text-sm text-on-surface-variant py-6 text-center">
                      Loading saved enquiries...
                    </p>
                  ) : enquiries.length === 0 ? (
                    <div className="border border-outline-variant rounded-sm bg-mist p-8 text-center text-sm text-on-surface-variant">
                      No customer enquiries have been submitted yet.
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {enquiries.map((item) => (
                        <article
                          key={item.id}
                          className="border border-outline-variant rounded-sm bg-mist p-4 flex flex-col gap-3"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-xs font-bold text-royal">
                                  {item.id}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded-sm border font-mono text-[11px] uppercase ${STATUS_STYLES[item.status]}`}
                                >
                                  {item.status}
                                </span>
                                <span className="font-mono text-[11px] text-on-surface-variant">
                                  {item.submittedAt}
                                </span>
                              </div>
                              <h4 className="font-headline text-base font-bold text-navy mt-1">
                                {item.fullName}
                                {item.companyName ? ` — ${item.companyName}` : ''}
                              </h4>
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                aria-label={`Status for ${item.id}`}
                                value={item.status}
                                onChange={(e) =>
                                  void handleStatusChange(item.id, e.target.value as EnquiryStatus)
                                }
                                className="rounded-sm border border-outline-variant bg-white px-2.5 py-1.5 text-xs font-medium text-navy focus:border-royal focus:outline-none"
                              >
                                {STATUS_OPTIONS.map((opt) => (
                                  <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                              <button
                                type="button"
                                aria-label={`Delete enquiry ${item.id}`}
                                onClick={() => void handleDelete(item.id)}
                                className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-outline-variant bg-white text-navy hover:border-error hover:text-error"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[13px] text-on-surface-variant">
                            <span>
                              <strong className="text-navy">Phone:</strong> {item.mobile}
                            </span>
                            <span className="break-all">
                              <strong className="text-navy">Email:</strong> {item.email}
                            </span>
                            <span>
                              <strong className="text-navy">Enquiry Type:</strong>{' '}
                              {item.enquiryType || CATEGORY_LABELS[item.category] || item.category}
                            </span>
                            <span>
                              <strong className="text-navy">Qty:</strong>{' '}
                              {item.quantity || 'Not specified'}
                            </span>
                          </div>

                          {(item.selectedProduct || item.selectedMachinery || item.product || item.message) && (
                            <div className="bg-white border border-outline-variant rounded-sm px-3.5 py-2.5 text-[13px] text-navy">
                              {item.selectedProduct && (
                                <p className="font-semibold mb-1">
                                  Selected Product: {item.selectedProduct}
                                </p>
                              )}
                              {item.selectedMachinery && (
                                <p className="font-semibold mb-1">
                                  Selected Machinery: {item.selectedMachinery}
                                </p>
                              )}
                              {!item.selectedProduct && !item.selectedMachinery && item.product && (
                                <p className="font-semibold mb-1">
                                  Product / Machine: {item.product}
                                </p>
                              )}
                              {item.message && (
                                <p className="text-on-surface-variant whitespace-pre-wrap">
                                  {item.message}
                                </p>
                              )}
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
