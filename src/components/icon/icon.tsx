import { createElement } from "react";

import type { IconProps } from "@/types";

import { Icons } from "./icons";

/**
 * Icon component that renders SVG icons from the Icons collection.
 * Returns null if the icon type is invalid or not found.
 *
 * @param type - The icon type/name from the Icons collection
 * @param className - Optional CSS classes (defaults to "size-6")
 * @param props - Additional props passed to the icon component
 */

export function Icon({ type, className = "", ...props }: IconProps) {
  // Guard: Check if type is valid
  if (!type || typeof type !== "string") return null;

  // Guard: Check if icon exists in Icons collection
  const IconComponent = Icons[type];

  if (!IconComponent) {
    if (import.meta.env.DEV) {
      console.warn(`Icon "${type}" not found in Icons collection`);
    }
    return null;
  }

  return createElement(IconComponent, { className, ...props });
}
