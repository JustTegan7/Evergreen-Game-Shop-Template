"use client";

import { Burger, Drawer, NavLink, Stack } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Link from "next/link";
import { ButtonLink } from "../ui/Button";

/** Phone menu: Mantine Burger + slide-in Drawer. Closes when a link is tapped. */
export function MobileMenu({
  links,
  phone,
  phoneHref,
}: {
  links: { href: string; label: string }[];
  phone?: string;
  phoneHref?: string;
}) {
  const [opened, { toggle, close }] = useDisclosure(false);
  return (
    <>
      <Burger
        opened={opened}
        onClick={toggle}
        aria-label={opened ? "Close menu" : "Open menu"}
        className="lg:hidden"
        size="sm"
        style={{ width: 44, height: 44 }}
      />
      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="80%"
        title="Menu"
        hiddenFrom="lg"
        transitionProps={{ duration: 280, timingFunction: "var(--ease-drawer)" }}
      >
        <Stack gap={4}>
          {links.map((link) => (
            <NavLink key={link.href} component={Link} href={link.href} label={link.label} onClick={close} py="md" />
          ))}
          {phone && phoneHref && (
            <ButtonLink href={phoneHref} data-lead="menu_call" data-lead-type="call" fullWidth mt="md" onClick={close}>
              Call {phone}
            </ButtonLink>
          )}
        </Stack>
      </Drawer>
    </>
  );
}
