import React, { useState } from 'react';
import { Card, CardHeader } from '../App';

// Type needed for the dictionary props
interface DictProps {
  dict: any;
}

// 1. Timeline
export const InfographicTimeline: React.FC<DictProps> = ({ dict }) => {
  const [activeYear, setActiveYear] = useState('111');
  const years = ['111', '112', '113', '114', '11X'];

  return (
    <Card>
      <CardHeader title={dict.timelineTitle} badgeNum="#1" />
      <p className="text-xs text-muted mb-2">{dict.timelineHint}</p>
      
      <div className="relative flex justify-between gap-2 p-4 pt-5 pb-2 mb-3 rounded-xl bg-background-alt overflow-x-auto no-scrollbar">
        {/* Line */}
        <div className="absolute left-[6%] right-[6%] top-1/2 h-[2px] bg-gradient-to-r from-transparent via-accent-soft to-transparent -translate-y-1/2 pointer-events-none" />
        
        {years.map((year) => (
          <div
            key={year}
            onClick={() => setActiveYear(year)}
            className={`relative min-w-[70px] pt-4 text-center cursor-pointer z-10 transition-all ${
              activeYear === year ? 'scale-105' : 'opacity-70 hover:opacity-100'
            }`}
          >
            <div
              className={`absolute top-1/2 left-1/2 w-3.5 h-3.5 rounded-full border-2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                activeYear === year
                  ? 'bg-accent border-accent-strong shadow-[0_0_0_5px_var(--accent-soft)] scale-110'
                  : 'bg-background-card border-border'
              }`}
            />
            <div className={`font-bold text-sm mb-0.5 mt-4 ${activeYear === year ? 'text-accent-strong' : 'text-muted'}`}>
              {year}
            </div>
            <div className="text-[0.7rem] whitespace-nowrap text-muted">{dict[`timeline${year}Label`]}</div>
          </div>
        ))}
      </div>

      <div className="text-sm p-3 rounded-xl bg-background-card border border-dashed border-border min-h-[54px] text-primary transition-all duration-300">
        {dict[`timeline${activeYear}Desc`]}
      </div>
    </Card>
  );
};

// 2. Application Flow
export const InfographicFlow: React.FC<DictProps> = ({ dict }) => {
  const [activeStep, setActiveStep] = useState(1);
  const steps = [1, 2, 3, 4, 5];

  return (
    <Card>
      <CardHeader title={dict.flowTitle} badgeNum="#2" />
      <p className="text-xs text-muted mb-2">{dict.flowHint}</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 mt-2">
        {steps.map((step) => (
          <div
            key={step}
            onClick={() => setActiveStep(step)}
            className={`relative p-2.5 rounded-xl border cursor-pointer transition-all duration-200 ${
              activeStep === step
                ? 'bg-background-card border-accent-strong shadow-[0_0_0_3px_var(--accent-soft)] -translate-y-0.5'
                : 'bg-background-alt border-border hover:bg-background-card'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-accent-soft text-accent-strong flex items-center justify-center text-[0.7rem] font-bold shrink-0">
                {step}
              </span>
              <span className={`text-[0.75rem] leading-tight ${activeStep === step ? 'text-primary font-medium' : 'text-muted'}`}>
                {dict[`flow${step}Title`]}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 text-sm p-3 rounded-xl bg-background-card border border-dashed border-border min-h-[54px] text-primary animate-fadeIn">
        {dict[`flow${activeStep}Desc`]}
      </div>
    </Card>
  );
};

// 3. Comparison Mode
export const InfographicMode: React.FC<DictProps> = ({ dict }) => {
  const [mode, setMode] = useState<'web' | 'offline'>('web');

  return (
    <Card>
      <CardHeader title={dict.modeTitle} badgeNum="#3" />
      <p className="text-xs text-muted mb-2">{dict.modeHint}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
        {/* Web Mode Card */}
        <div
          onClick={() => setMode('web')}
          className={`rounded-xl border p-3 cursor-pointer flex flex-col gap-1 transition-all duration-200 ${
            mode === 'web'
              ? 'bg-background-card border-accent-strong shadow-[0_0_0_3px_var(--accent-soft)] -translate-y-0.5'
              : 'bg-background-alt border-border hover:bg-background-card'
          }`}
        >
          <strong className="text-sm text-primary">{dict.modeWebTitle}</strong>
          <div className="flex gap-1 text-[0.7rem] text-muted">
            <span className="px-1.5 py-0.5 rounded-full border border-border bg-background-alt">{dict.modeWebTag1}</span>
            <span className="px-1.5 py-0.5 rounded-full border border-border bg-background-alt">{dict.modeWebTag2}</span>
          </div>
        </div>

        {/* Offline Mode Card */}
        <div
          onClick={() => setMode('offline')}
          className={`rounded-xl border p-3 cursor-pointer flex flex-col gap-1 transition-all duration-200 ${
            mode === 'offline'
              ? 'bg-background-card border-accent-strong shadow-[0_0_0_3px_var(--accent-soft)] -translate-y-0.5'
              : 'bg-background-alt border-border hover:bg-background-card'
          }`}
        >
          <strong className="text-sm text-primary">{dict.modeOfflineTitle}</strong>
          <div className="flex gap-1 text-[0.7rem] text-muted">
            <span className="px-1.5 py-0.5 rounded-full border border-border bg-background-alt">{dict.modeOfflineTag1}</span>
            <span className="px-1.5 py-0.5 rounded-full border border-border bg-background-alt">{dict.modeOfflineTag2}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 text-sm p-3 rounded-xl border border-dashed border-border bg-background-card text-primary whitespace-pre-wrap">
        {mode === 'web' ? dict.modeWebDesc : dict.modeOfflineDesc}
      </div>
    </Card>
  );
};

// 4. Payment Tabs
export const InfographicPayment: React.FC<DictProps> = ({ dict }) => {
  const [payType, setPayType] = useState<'online' | 'counter'>('online');

  return (
    <Card>
      <CardHeader title={dict.paymentTitle} badgeNum="#4" />
      
      <div className="flex gap-2 mb-3 bg-background-alt p-1 rounded-full border border-border w-fit">
        <button
          onClick={() => setPayType('online')}
          className={`px-4 py-1.5 rounded-full text-xs transition-all ${
            payType === 'online'
              ? 'bg-accent-soft text-accent-strong border border-accent-strong shadow-sm font-medium'
              : 'text-muted hover:text-primary'
          }`}
        >
          {dict.paymentOnlineTab}
        </button>
        <button
          onClick={() => setPayType('counter')}
          className={`px-4 py-1.5 rounded-full text-xs transition-all ${
            payType === 'counter'
              ? 'bg-accent-soft text-accent-strong border border-accent-strong shadow-sm font-medium'
              : 'text-muted hover:text-primary'
          }`}
        >
          {dict.paymentCounterTab}
        </button>
      </div>

      <ol className="list-decimal pl-5 text-sm space-y-1 mb-2 text-primary">
        {(payType === 'online' ? dict.paymentOnlineSteps : dict.paymentCounterSteps).map((step: string, idx: number) => (
          <li key={idx}>{step}</li>
        ))}
      </ol>
      <div className="text-xs text-muted italic">
        {payType === 'online' ? dict.paymentOnlineHint : dict.paymentCounterHint}
      </div>
    </Card>
  );
};

// 5. QA Accordion
export const InfographicQA: React.FC<DictProps> = ({ dict }) => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggle = (id: number) => setOpenId(openId === id ? null : id);

  const qas = [1, 2, 3, 4];

  return (
    <Card>
      <CardHeader title={dict.qaTitle} badgeNum="#5" />
      
      <div className="flex flex-col border border-border rounded-xl overflow-hidden divide-y divide-border">
        {qas.map((id) => (
          <div key={id} className={`transition-all ${openId === id ? 'bg-background-card' : 'bg-background-alt'}`}>
            <button
              onClick={() => toggle(id)}
              className="w-full flex justify-between items-center p-3 text-left text-sm text-primary hover:bg-background-card focus:outline-none transition-colors"
            >
              <span className="font-medium pr-4">{dict[`qa${id}Q`]}</span>
              <span className="text-muted text-base font-light">
                {openId === id ? '−' : '+'}
              </span>
            </button>
            <div
              className={`overflow-hidden transition-[max-height,opacity,padding] duration-300 ease-in-out ${
                openId === id ? 'max-h-40 opacity-100 p-3 pt-0' : 'max-h-0 opacity-0 px-3 py-0'
              }`}
            >
              <div className="text-sm text-muted border-t border-dashed border-border pt-2 mt-1">
                {dict[`qa${id}A`]}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};