import * as React from 'react';

interface TerminalWindowProps {
  className?: string;
}

/**
 * TerminalWindow renders a mock OS terminal with traffic light buttons
 * displaying structural developer details in a styled format.
 */
export default function TerminalWindow({ className = '' }: TerminalWindowProps): React.JSX.Element {
  return (
    <div
      className={`w-full max-w-2xl rounded-xl border border-border bg-bg-secondary shadow-xl overflow-hidden ${className}`}
    >
      {/* Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#181816] border-b border-border select-none">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
        <span className="font-mono text-xs text-text-secondary">ismail@portfolio: ~</span>
        <div className="w-12" /> {/* Spacer */}
      </div>

      {/* Terminal Screen */}
      <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed text-text-primary bg-[#0c0c0b] overflow-x-auto">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-accent font-semibold">ismail@portfolio:~$</span>
          <span className="text-text-primary">whoami</span>
        </div>
        <div className="text-text-secondary mb-4">ismail-yahya</div>

        <div className="flex items-center gap-2 mb-2">
          <span className="text-accent font-semibold">ismail@portfolio:~$</span>
          <span className="text-text-primary">cat developer_profile.json</span>
        </div>
        <div className="text-text-secondary">
          <span>{'{'}</span>
          <div className="pl-4">
            <span className="text-[#a39f95]">&quot;name&quot;</span>:{' '}
            <span className="text-[#f97316]">&quot;İsmail Yahya&quot;</span>,
          </div>
          <div className="pl-4">
            <span className="text-[#a39f95]">&quot;role&quot;</span>:{' '}
            <span className="text-[#f97316]">
              &quot;Full Stack Developer &amp; AI Engineer&quot;
            </span>
            ,
          </div>
          <div className="pl-4">
            <span className="text-[#a39f95]">&quot;location&quot;</span>:{' '}
            <span className="text-[#f97316]">&quot;Turkey&quot;</span>,
          </div>
          <div className="pl-4">
            <span className="text-[#a39f95]">&quot;tech_stack&quot;</span>: [
            <div className="pl-4">
              <span className="text-[#f97316]">&quot;Next.js / TypeScript / React&quot;</span>,
            </div>
            <div className="pl-4">
              <span className="text-[#f97316]">&quot;Node.js / NestJS / PostgreSQL&quot;</span>,
            </div>
            <div className="pl-4">
              <span className="text-[#f97316]">
                &quot;FastAPI / TensorFlow / RAG / OpenCV&quot;
              </span>
            </div>
            <span className="pl-0">]</span>,
          </div>
          <div className="pl-4">
            <span className="text-[#a39f95]">&quot;status&quot;</span>:{' '}
            <span className="text-[#27c93f]">&quot;Active and open to remote roles&quot;</span>
          </div>
          <span>{'}'}</span>
        </div>

        <div className="flex items-center gap-2 mt-4">
          <span className="text-accent font-semibold animate-pulse">ismail@portfolio:~$ █</span>
        </div>
      </div>
    </div>
  );
}
