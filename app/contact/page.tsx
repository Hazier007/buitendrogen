import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Buitendrogen.be',
};

export default function Page() {
  return (
    <main className="info"><h1>Contact</h1><article><p className="mt-2 text-sm text-gray-500">Laatst bijgewerkt: 2026-02-02</p>

      <div className="prose prose-gray mt-6 max-w-none">
        <p>Vragen, feedback of een foutje gevonden? Mail ons op <a href="mailto:info@hazier.be">info@hazier.be</a>.</p>
      </div></article></main>
  );
}
