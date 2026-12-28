import Image from "next/image";
import type { ProductScreen } from "@/lib/content/products";
import { cn } from "@/lib/utils";

/**
 * Captured screens of a running product, used where a product has `screens` in place of
 * its coded interface: the home page's run and the floor on `/products/`. A desktop
 * capture fills the box; phone captures stand in a row. The box itself — its height, its
 * border, the fade at the cut — belongs to whichever panel holds it.
 *
 * NOT THROUGH `Media`. `Media` fills a fixed 16:9, 4:3 or 3:2 frame and crops to it, which
 * would cut a row of phone screens down both sides. These keep their own proportions and
 * are cut only at the bottom, by the panel.
 */
export function screenForm(screens: ProductScreen[]): "phone" | "desktop" {
  return screens.some((shot) => shot.height > shot.width) ? "phone" : "desktop";
}

export function ProductScreens({
  screens,
  className,
}: {
  screens: ProductScreen[];
  className?: string;
}) {
  return (
    <div className={cn(className, "pshots")} data-form={screenForm(screens)}>
      {screens.map((shot) => (
        <Image
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
        />
      ))}
    </div>
  );
}
