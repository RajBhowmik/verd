import { Icon as Iconify } from "@iconify/react";

export default function Icon({ name, className = "", width = 20 }) {
  return <Iconify icon={name} className={className} width={width} height={width} />;
}