"use client";

import { useEffect } from "react";

export default function Error({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-xl font-semibold">பக்கத்தை ஏற்ற முடியவில்லை</h1>
      <p className="mt-2 text-muted">
        தற்காலிகச் சிக்கல் ஏற்பட்டுள்ளது. சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள், இன்ஷா அல்லாஹ்.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg"
      >
        மீண்டும் முயல்
      </button>
    </div>
  );
}
