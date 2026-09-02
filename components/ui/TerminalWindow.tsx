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
      className={`w-full max-w-2xl rounded-xl border border-[#3a5a40]/30 bg-[#161a17] shadow-2xl overflow-hidden ${className}`}
    >
      {/* Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#111412] border-b border-[#242c26] select-none">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
        <span className="font-mono text-xs text-[#a3b18a]">ismail@portfolio: ~</span>
        <div className="w-12" /> {/* Spacer */}
      </div>

      {/* Terminal Screen */}
      <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed text-[#dad7cd] bg-[#0e110f] overflow-x-auto">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[#a3b18a] font-semibold">ismail@portfolio:~$</span>
          <span className="text-[#f5f4f0] font-medium">whoami</span>
        </div>
        <div className="text-[#dad7cd]/90 mb-4 pl-4 border-l-2 border-[#588157]/50">
          ismail-yahya
        </div>

        <div className="flex items-center gap-2 mb-2">
          <span className="text-[#a3b18a] font-semibold">ismail@portfolio:~$</span>
          <span className="text-[#f5f4f0] font-medium">cat developer_profile.json</span>
        </div>
        <div className="text-[#dad7cd]">
          <span className="text-[#a3b18a]">{'{'}</span>
          <div className="pl-4">
            <span className="text-[#a3b18a]">&quot;name&quot;</span>:{' '}
            <span className="text-[#dad7cd]">&quot;İsmail Yahya&quot;</span>,
          </div>
          <div className="pl-4">
            <span className="text-[#a3b18a]">&quot;role&quot;</span>:{' '}
            <span className="text-[#588157] font-semibold">
              &quot;Full Stack Developer &amp; AI Engineer&quot;
            </span>
            ,
          </div>
          <div className="pl-4">
            <span className="text-[#a3b18a]">&quot;location&quot;</span>:{' '}
            <span className="text-[#dad7cd]">&quot;Turkey&quot;</span>,
          </div>
          <div className="pl-4">
            <span className="text-[#a3b18a]">&quot;tech_stack&quot;</span>: [
            <div className="pl-4">
              <span className="text-[#588157] font-medium">
                &quot;Next.js / TypeScript / React&quot;
              </span>
              ,
            </div>
            <div className="pl-4">
              <span className="text-[#588157] font-medium">
                &quot;Node.js / NestJS / PostgreSQL&quot;
              </span>
              ,
            </div>
            <div className="pl-4">
              <span className="text-[#588157] font-medium">
                &quot;FastAPI / TensorFlow / RAG / OpenCV&quot;
              </span>
            </div>
            <span className="pl-0 text-[#a3b18a]">]</span>,
          </div>
          <div className="pl-4">
            <span className="text-[#a3b18a]">&quot;status&quot;</span>:{' '}
            <span className="text-[#27c93f] font-medium">
              &quot;Active and open to remote roles&quot;
            </span>
          </div>
          <span className="text-[#a3b18a]">{'}'}</span>
        </div>

        <div className="flex items-center gap-2 mt-4">
          <span className="text-[#a3b18a] font-semibold animate-pulse">ismail@portfolio:~$ █</span>
        </div>
      </div>
    </div>
  );
}
