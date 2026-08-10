import React from 'react';

const STEPS = [
  { title: 'Booking Diterima', desc: 'Pesanan masuk ke sistem' },
  { title: 'Dikonfirmasi', desc: 'Admin menghubungi via WhatsApp' },
  { title: 'Teknisi Menuju Lokasi', desc: 'Estimasi tiba diinfokan' },
  { title: 'Servis Selesai', desc: 'Unit diuji sebelum teknisi pulang' }
];

export default function StatusTimeline({ currentStep = 0, variant = 'full' }) {
  return (
    <ol className={`status-timeline status-timeline--${variant}`}>
      {STEPS.map((step, index) => {
        const isDone = index < currentStep;
        const isActive = index === currentStep;
        
        let classNames = 'timeline-step';
        if (isDone) classNames += ' is-done';
        if (isActive) classNames += ' is-active';

        return (
          <li key={index} className={classNames}>
            <span className="timeline-dot"></span>
            <div>
              <strong>{step.title}</strong>
              {variant === 'full' && <span>{step.desc}</span>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
