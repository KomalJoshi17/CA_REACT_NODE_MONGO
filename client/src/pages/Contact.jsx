export const Contact = () => {
  return (
    <div className="min-h-screen section-py">
      <div className="container-xl grid gap-10 md:grid-cols-[1.2fr,1fr]">
        <div className="space-y-4">
          <p className="section-title">Contact & partnerships</p>
          <h1 className="section-heading">Work with us on safer e-waste flows.</h1>
          <p className="section-subtitle">
            Get in touch to onboard your city, organisation or recycling facility. We
            can help configure regional dashboards, data pipelines and partner
            workspaces.
          </p>
        </div>

        <div className="card-glass p-6 md:p-8">
          <form className="space-y-4 text-sm">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Name
              </label>
              <input className="input mt-1" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Email
              </label>
              <input type="email" className="input mt-1" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Organisation (optional)
              </label>
              <input className="input mt-1" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Message
              </label>
              <textarea rows={4} className="textarea mt-1" />
            </div>
            <button
              type="button"
              className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-sky-400 px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-950 shadow-md shadow-emerald-500/40 hover:brightness-110"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
