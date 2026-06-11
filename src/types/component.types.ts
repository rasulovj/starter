import type { Icons } from "@/components/icon";

export type IconProps = {
  type: keyof typeof Icons;
  className?: string;
};
