const whatsappNumbers = [
  { label: "77 121 59 59", href: "https://wa.me/221771215959" },
  { label: "77 449 97 56", href: "https://wa.me/221774499756" },
];

export function ContactInfo() {
  return (
    <div id="contact" className="mt-6 scroll-mt-28 text-sm">
      <p>Fondée par @soda_mbaye6</p>
      <p className="mt-3 font-semibold">WhatsApp</p>
      <ul>
        {whatsappNumbers.map((number) => (
          <li key={number.href}>
            <a
              href={number.href}
              target="_blank"
              rel="noreferrer"
              className="inline-block py-1 underline underline-offset-4"
            >
              +221 {number.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
