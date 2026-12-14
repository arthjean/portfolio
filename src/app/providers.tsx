"use client";

import { WebMcpProvider } from "@/components/web-mcp-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WebMcpProvider />
      {children}
    </>
  );
}
