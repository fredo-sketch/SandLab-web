import { waUrl } from '../content.js'

// Tombol WhatsApp melayang: hanya logo, nomor tidak ditampilkan sebagai teks.
export default function FloatingWhatsApp() {
  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex size-[60px] items-center justify-center rounded-full bg-[#1FA855] shadow-[0_8px_22px_rgba(15,45,87,.32)] transition hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" />
        <path
          d="M9.2 7.8c.3-.5.9-.6 1.2-.2l.7 1c.3.4.2.8-.1 1.1l-.4.4c.6 1.1 1.5 2 2.6 2.6l.4-.4c.3-.3.8-.4 1.1-.1l1 .7c.4.3.3.9-.2 1.2-.9.6-2.1.6-3.5-.1a8.1 8.1 0 0 1-3.5-3.4c-.7-1.4-.5-2.4.1-2.8z"
          fill="#fff"
          stroke="none"
        />
      </svg>
    </a>
  )
}
