import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./Button";
import { useEffect, useRef, useState } from "react";

type CategoryPillProps = {
  categories: string[];
  selectedCategory: string;
  onSelect: (category: string) => void;
};

export function CategoryPills({
  categories,
  selectedCategory,
  onSelect,
}: CategoryPillProps) {
  // Set initiall 'translate'
  const [translate, setTranslate] = useState(300);
  const [isLeftVisible, setIsLeftVisible] = useState(false);
  const [isRightVisible, setIsRightVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // This effect reacts to changes in scroll
  useEffect(() => {
    if (containerRef.current == null) return;

    // Watches DOM elements for size changes
    const observer = new ResizeObserver((entries) => {
      // Actual DOM element (container)
      const container = entries[0]?.target;

      if (container == null) return;

      setIsLeftVisible(translate > 0);
      setIsRightVisible(
        translate + container.clientWidth < container.scrollWidth
      );
    });

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect;
    };
  }, [categories, translate]);

  // Step size
  const TRANSLATE_AMOUNT = 200;

  return (
    <div className="overflow-x-hidden relative">
      <div
        ref={containerRef}
        className="flex whitespace-nowrap gap-3 transition-transform w-max]"
        style={{ transform: `translateX(-${translate}px)` }}
      >
        {categories.map((category) => (
          <Button
            key={category}
            onClick={() => onSelect(category)}
            option={selectedCategory === category ? "dark" : "default"}
            className="py-1 px-3 rounded-lg whitespace-nowrap"
          >
            {category}
          </Button>
        ))}
      </div>
      {/* Left arrow */}
      {isLeftVisible && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 bg-linear-to-r from-white from-50% to-transparent w-24 h-full">
          <Button
            option="ghost"
            size="icon"
            className="h-full aspect-square w-auto p-1.5"
            onClick={() =>
              setTranslate((translate) => {
                // New translate on left
                const newTranslate = translate - TRANSLATE_AMOUNT;
                if (newTranslate <= 0) return 0;
                return newTranslate;
              })
            }
          >
            <ChevronLeft />
          </Button>
        </div>
      )}

      {/* Right arrow */}
      {isRightVisible && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-linear-to-l from-white from-50% to-transparent w-24 h-full flex justify-end">
          <Button
            option="ghost"
            size="icon"
            className="h-full aspect-square w-auto p-1.5 "
            onClick={() => {
              setTranslate((translate) => {
                if (containerRef.current == null) {
                  return translate;
                }

                // New Translate on right
                const newTranslate = translate + TRANSLATE_AMOUNT;
                const edge = containerRef.current.scrollWidth;
                const width = containerRef.current.clientWidth;

                if (newTranslate >= edge - width) {
                  return edge - width;
                }

                return newTranslate;
              });
            }}
          >
            <ChevronRight />
          </Button>
        </div>
      )}
    </div>
  );
}
