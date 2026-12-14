import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Every heading and paragraph style on the site lives here. Margins don't:
// spacing belongs to the layout around the text.

const headingVariants = cva("font-semibold", {
  variants: {
    size: {
      /** The title of a page. */
      page: "text-5xl sm:text-6xl lg:text-7xl tracking-tight text-foreground/85",
      /** The title of a section. */
      section: "text-4xl sm:text-5xl lg:text-6xl tracking-tight",
      /** A large heading inside a section. */
      block: "text-3xl md:text-4xl tracking-tight text-foreground/85",
      /** The title of a card or an item in a list. */
      card: "font-sans text-2xl sm:text-3xl tracking-tight text-foreground/85",
      /** The title of a full-width item, such as a feature. */
      feature:
        "font-sans text-2xl md:text-3xl lg:text-4xl tracking-tight text-foreground/85",
      small: "text-xl",
      /** The line under the logo on the homepage. */
      tagline:
        "text-xl sm:text-2xl font-medium tracking-tighter text-primary",
    },
  },
});

type HeadingProps = ComponentProps<"h1"> &
  Required<VariantProps<typeof headingVariants>> & {
    /** The outline level: one h1 per page, then h2, then h3. */
    as: "h1" | "h2" | "h3";
  };

export function Heading({ as: Tag, size, className, ...props }: HeadingProps) {
  return (
    <Tag
      className={cn(headingVariants({ size }), "leading-tight", className)}
      {...props}
    />
  );
}

const textVariants = cva("text-muted-foreground", {
  variants: {
    size: {
      default: "text-lg",
      large: "text-lg md:text-xl",
      small: "text-sm",
      /** Single-line notes, such as the footer's. */
      caption: "text-sm font-medium leading-none",
    },
  },
  defaultVariants: { size: "default" },
});

type TextProps = ComponentProps<"p"> & VariantProps<typeof textVariants>;

export function Text({ size, className, ...props }: TextProps) {
  return <p className={cn(textVariants({ size }), className)} {...props} />;
}

/** The QBLOX name in brand colors, used as the homepage's h1. */
export function Wordmark() {
  return (
    <h1 className="font-semibold text-4xl sm:text-6xl">
      <span className="text-7xl sm:text-8xl text-sky-800">
        <span className="text-red-700">Q</span>BL
        <span className="text-red-700">O</span>X
      </span>
    </h1>
  );
}
