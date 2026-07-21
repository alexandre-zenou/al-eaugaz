import type { ComponentType } from "react";
import {
  IconDroplet,
  IconDropletFilled,
  IconWash,
  IconAlertTriangle,
  IconFlame,
  IconTools,
  IconTool,
  IconBath,
  IconBolt,
  IconHome2,
  IconPhone,
  IconArrowRight,
  IconCheck,
  IconStarFilled,
  IconShieldCheck,
  IconClockHour4,
  IconMapPin,
  IconMail,
  IconQuote,
  IconCalendarEvent,
  IconCurrencyEuro,
  IconMenu2,
  IconX,
  IconChevronDown,
  type IconProps,
} from "@tabler/icons-react";
import type { IconKey } from "@/lib/site";

export type IconName = IconKey | "menu" | "close" | "chevron" | "mail";

const map: Record<IconName, ComponentType<IconProps>> = {
  droplet: IconDroplet,
  leak: IconDropletFilled,
  pipe: IconWash,
  alert: IconAlertTriangle,
  flame: IconFlame,
  tools: IconTools,
  wrench: IconTool,
  bath: IconBath,
  bolt: IconBolt,
  home: IconHome2,
  phone: IconPhone,
  arrow: IconArrowRight,
  check: IconCheck,
  star: IconStarFilled,
  shield: IconShieldCheck,
  clock: IconClockHour4,
  pin: IconMapPin,
  mail: IconMail,
  quote: IconQuote,
  calendar: IconCalendarEvent,
  euro: IconCurrencyEuro,
  menu: IconMenu2,
  close: IconX,
  chevron: IconChevronDown,
};

export function Icon({
  name,
  size = 20,
  stroke = 1.7,
  ...props
}: { name: IconName } & IconProps) {
  const Cmp = map[name];
  return <Cmp size={size} stroke={stroke} aria-hidden {...props} />;
}
