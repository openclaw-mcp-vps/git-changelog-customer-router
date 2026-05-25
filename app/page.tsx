export default function Home() {
  const faqs = [
    {
      q: 'How does it know which customers to notify?',
      a: 'You connect your usage analytics or CRM. The AI maps changed code paths to feature flags or usage events, then filters your customer list to only those who actually use the affected features.'
    },
    {
      q: 'What git providers are supported?',
      a: 'GitHub, GitLab, and Bitbucket via webhooks or polling. Any provider that exposes a commit API works.'
    },
    {
      q: 'Can I customize the notification content?',
      a: 'Yes. You control the tone, template, and channel — email or webhook. The AI drafts the message; you approve or auto-send based on rules you define.'
    }
  ]

  return (
    <main className="min-h-screen px-4 py-16 max-w-3xl mx-auto">

      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold bg-[#161b22] border border-[#30363d] text-[#58a6ff] uppercase tracking-widest">
          Changelog Automation
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Route changelog updates to<br />
          <span className="text-[#58a6ff]">affected customers automatically</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your git repo. AI reads every commit, identifies which features changed,
          and sends personalized release notes only to the customers who care.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $69 / mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">No credit card required for 14-day trial. Cancel anytime.</p>
      </section>

      {/* How it works */}
      <section className="mb-20 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { step: '01', title: 'Connect repo', body: 'Add a webhook or install our GitHub App in 60 seconds.' },
          { step: '02', title: 'AI maps changes', body: 'Each commit is analyzed and matched to features your customers use.' },
          { step: '03', title: 'Notify the right people', body: 'Personalized emails or webhooks go out — no noise for unaffected customers.' }
        ].map(({ step, title, body }) => (
          <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-[#58a6ff] text-xs font-bold mb-2 tracking-widest">{step}</div>
            <div className="text-white font-semibold mb-1">{title}</div>
            <div className="text-[#8b949e] text-sm">{body}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm mb-1 uppercase tracking-widest">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$69<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to keep customers informed.</p>
          <ul className="space-y-3 mb-8">
            {[
              'Unlimited git repositories',
              'Up to 5,000 customers',
              'AI commit analysis',
              'Email + webhook delivery',
              'Approval workflow',
              'Analytics dashboard',
              'Priority support'
            ].map(f => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} GitChangelog Router. All rights reserved.
      </footer>
    </main>
  )
}
