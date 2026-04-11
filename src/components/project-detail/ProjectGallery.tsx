import { useEffect, useMemo, useState } from "react";

type ProjectGalleryProps = {
  screenshots: string[];
  title: string;
};

const ProjectGallery = ({ screenshots, title }: ProjectGalleryProps) => {
  const [activeImage, setActiveImage] = useState(screenshots[0]);
  const activeIndex = useMemo(
    () => Math.max(0, screenshots.findIndex((screenshot) => screenshot === activeImage)),
    [activeImage, screenshots],
  );

  useEffect(() => {
    setActiveImage(screenshots[0]);
  }, [screenshots]);

  useEffect(() => {
    if (screenshots.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveImage((currentImage) => {
        const currentIndex = screenshots.findIndex((screenshot) => screenshot === currentImage);
        const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % screenshots.length;
        return screenshots[nextIndex];
      });
    }, 5000);

    return () => window.clearInterval(interval);
  }, [screenshots]);

  return (
    <section className="rounded-[28px] border bg-white p-5 shadow-sm ring-1 ring-gray-200 md:p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#19499a]">Preview</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#f8fbff]">
        <img
          src={activeImage}
          alt={`${title} main preview`}
          className="h-full w-full object-cover transition duration-500"
        />
      </div>

      <div className="mt-5 overflow-x-auto pb-2">
        <div className="flex min-w-max gap-3">
        {screenshots.map((screenshot, index) => {
          const isActive = screenshot === activeImage;

          return (
            <button
              key={`${title}-${index}`}
              type="button"
              onClick={() => setActiveImage(screenshot)}
              className={`h-24 w-32 flex-none overflow-hidden rounded-2xl border bg-[#f8fbff] text-left transition-all duration-300 sm:h-28 sm:w-40 ${
                isActive
                  ? "border-[#19499a] shadow-sm ring-2 ring-[#86beff]"
                  : "border-slate-200 ring-1 ring-gray-200 hover:-translate-y-0.5 hover:border-[#86beff]"
              }`}
              aria-label={`Show screenshot ${index + 1} of ${screenshots.length}`}
              aria-pressed={isActive}
            >
              <img src={screenshot} alt={`${title} thumbnail ${index + 1}`} className="h-full w-full object-cover" />
            </button>
          );
        })}
        </div>
      </div>

      {screenshots.length > 1 ? (
        <div className="mt-4 flex items-center justify-between gap-4 text-sm text-slate-500">
          <p className="whitespace-nowrap font-medium text-[#19499a]">
            {activeIndex + 1} / {screenshots.length}
          </p>
        </div>
      ) : null}
    </section>
  );
};

export default ProjectGallery;
