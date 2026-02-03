import { useState } from "react";

export default function DownloadCv() {
  const [open, setOpen] = useState(false);

  const cvUrl = "/Diksha-Resume-BSCIT.docx"; // rename file OR encode it

  return (
    <>
      {/* Download CV Button */}
      <button
        onClick={() => setOpen(true)}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Download CV
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white w-[360px] max-w-[90%] rounded-xl p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            {/* Title */}
            <h2 className="text-xl font-semibold text-center text-gray-800 mb-5">
              Download My CV
            </h2>

            {/* QR */}
            <div className="flex justify-center mb-6">
              <img
                src={
                  "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https%3A%2F%2Fdocs.google.com%2Fdocument%2Fd%2F1nt0ykFLS2vap7hTRYJZrT"
                }
                alt="QR Code"
                className="border p-2"
              />
            </div>

            {/* Download */}
            <a
              href={cvUrl}
              download
              className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              ⬇️ Download
            </a>
          </div>
        </div>
      )}
    </>
  );
}
