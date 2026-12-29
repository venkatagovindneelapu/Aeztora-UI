"use client";

import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const variants = ["sidebar", "floating", "inset"] as const;

export default function SidebarVariants() {
  const [variant, setVariant] = React.useState<(typeof variants)[number]>("inset");

  return (
    <SidebarProvider contained className="h-80 rounded-3xl ring-1 ring-foreground/10 [--sidebar-width:12rem]">
      <Sidebar variant={variant}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Library</SidebarGroupLabel>
            <SidebarMenu>
              {["Listen now", "Albums", "Artists", "Radio"].map((page, index) => (
                <SidebarMenuItem key={page}>
                  <SidebarMenuButton isActive={index === 1} render={<a href="#" />}>
                    {page}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center gap-2 border-b px-3">
          <SidebarTrigger />
          <h2 className="text-sm font-medium">Albums</h2>
        </header>
        <div className="flex flex-1 flex-col gap-3 p-3">
          <ToggleGroup
            variant="outline"
            size="sm"
            aria-label="Variant"
            value={[variant]}
            onValueChange={([next]) => next && setVariant(next as typeof variant)}
          >
            {variants.map((name) => (
              <ToggleGroupItem key={name} value={name} className="capitalize">
                {name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <div className="flex-1 rounded-lg bg-muted/60" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
