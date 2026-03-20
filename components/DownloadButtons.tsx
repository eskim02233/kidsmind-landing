"use client";

interface DownloadButtonsProps {
  size?: "sm" | "lg";
  showApple?: boolean;
}

export default function DownloadButtons({
  size = "lg",
  showApple = true,
}: DownloadButtonsProps) {
  const playUrl =
    process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ||
    "https://play.google.com/store/apps/details?id=com.kidsmind";

  const isLg = size === "lg";

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3">
      {/* Google Play Button */}
      <a
        href={playUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`
          inline-flex items-center gap-2 bg-deep-navy text-white rounded-xl
          hover:bg-deep-navy-light transition-colors shadow-lg hover:shadow-xl
          ${isLg ? "px-6 py-3.5 text-base font-medium" : "px-4 py-2.5 text-sm font-medium"}
        `}
      >
        <svg viewBox="0 0 24 24" className={isLg ? "w-6 h-6" : "w-5 h-5"} fill="currentColor">
          <path d="M3.609 1.814L13.792 12 3.61 22.186a2.37 2.37 0 01-.497-1.481V3.295c0-.554.19-1.063.496-1.48zM14.855 13.063l2.469 2.469-8.924 5.065 6.455-7.534zM18.298 8.99l2.514 1.426a1.186 1.186 0 010 2.066l-2.514 1.427-2.762-2.46 2.762-2.46zM8.4 3.403l8.924 5.065-2.469 2.469L8.4 3.403z" />
        </svg>
        <div className="text-left">
          <div className={`${isLg ? "text-[10px]" : "text-[9px]"} opacity-80 leading-tight`}>
            GET IT ON
          </div>
          <div className={`${isLg ? "text-base" : "text-sm"} font-semibold leading-tight`}>
            Google Play
          </div>
        </div>
      </a>

      {/* Apple Store Button (준비중) */}
      {showApple && (
        <div className="relative">
          <button
            disabled
            className={`
              inline-flex items-center gap-2 bg-gray-300 text-gray-500 rounded-xl
              cursor-not-allowed
              ${isLg ? "px-6 py-3.5 text-base" : "px-4 py-2.5 text-sm"}
            `}
          >
            <svg viewBox="0 0 24 24" className={isLg ? "w-6 h-6" : "w-5 h-5"} fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-left">
              <div className={`${isLg ? "text-[10px]" : "text-[9px]"} opacity-60 leading-tight`}>
                Download on the
              </div>
              <div className={`${isLg ? "text-base" : "text-sm"} font-semibold leading-tight`}>
                App Store
              </div>
            </div>
          </button>
          <span className="absolute -top-2 -right-2 bg-pastel-pink text-deep-navy text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
            준비중
          </span>
        </div>
      )}
    </div>
  );
}
