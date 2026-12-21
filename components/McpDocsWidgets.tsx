import * as React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink, Plug, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { McpToolIcon, type McpToolName } from "@/components/icons/mcp-tools";
import { cn } from "@/lib/utils";

type McpTypeId = "lamatic-mcp" | "mcp-node" | "docs-mcp";

interface McpTypeCardData {
  id: McpTypeId;
  title: string;
  href: string;
  badge?: string;
  description: string;
  footer: string;
  icon: React.ComponentType<{ className?: string }>;
}

const MCP_TYPE_CARDS: McpTypeCardData[] = [
  {
    id: "lamatic-mcp",
    title: "Lamatic MCP",
    href: "/docs/mcp/lamatic-mcp",
    badge: "Start here",
    description:
      "Connect Claude, ChatGPT, Grok, Cursor, VS Code, or any AI tool to build, deploy, run, and debug flows—plus search docs and starter kits.",
    footer: "https://mcp.lamatic.ai/mcp · OAuth",
    icon: Server,
  },
  {
    id: "mcp-node",
    title: "MCP Node",
    href: "/docs/mcp/mcp-node",
    description:
      "Connect your Lamatic flow to external third-party MCP servers (APIs, databases, internal tools) so AI nodes inside your flow can call them.",
    footer: "Studio → MCP/Tools → MCP",
    icon: Plug,
  },
  {
    id: "docs-mcp",
    title: "Docs MCP",
    href: "/docs/mcp/docs-mcp",
    description:
      "Free, zero-account MCP server for asking questions about Lamatic docs and AgentKit, or running local AgentKit contributor tools.",
    footer: "https://docmcp.lamatic.ai/api/mcp · Free",
    icon: BookOpen,
  },
];

export function McpTypeCards({ exclude }: { exclude?: McpTypeId }) {
  const cards = exclude
    ? MCP_TYPE_CARDS.filter((card) => card.id !== exclude)
    : MCP_TYPE_CARDS;

  return (
    <div
      className={cn(
        "not-prose grid grid-cols-1 gap-4 my-6",
        exclude ? "sm:grid-cols-2" : "md:grid-cols-3"
      )}
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            key={card.id}
            href={card.href}
            className="group flex flex-col justify-between gap-4 rounded-xl border border-border bg-card text-card-foreground p-5 hover:border-primary/40 hover:shadow-md transition-all"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center text-foreground shrink-0">
                    <Icon className="h-4 w-4" />
                  </div>
                  {card.badge ? (
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground whitespace-nowrap">
                      {card.badge}
                    </span>
                  ) : null}
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base font-semibold text-foreground leading-snug">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
            <div className="text-xs font-mono text-muted-foreground border-t border-border pt-3 break-all">
              {card.footer}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

interface QuickConnectItem {
  label: string;
  icon: McpToolName;
  href: string;
  external?: boolean;
}

const LAMATIC_QUICK_CONNECT: QuickConnectItem[] = [
  {
    label: "Claude",
    icon: "claude",
    href: "https://claude.ai/directory/lamatic",
    external: true,
  },
  {
    label: "ChatGPT",
    icon: "chatgpt",
    href: "https://chatgpt.com/apps/lamatic",
    external: true,
  },
  {
    label: "Grok",
    icon: "grok",
    href: "https://grok-build.directory/plugins/lamatic",
    external: true,
  },
  {
    label: "Add to Cursor",
    icon: "cursor",
    href: "https://cursor.com/en/install-mcp?name=lamatic&config=eyJ1cmwiOiJodHRwczovL21jcC5sYW1hdGljLmFpL21jcCJ9",
    external: true,
  },
  {
    label: "Add to VS Code",
    icon: "vscode",
    href: "vscode:mcp/install?%7B%22name%22%3A%22lamatic%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//mcp.lamatic.ai/mcp%22%7D",
    external: false,
  },
];

const DOCS_QUICK_CONNECT: QuickConnectItem[] = [
  {
    label: "Add to Cursor",
    icon: "cursor",
    href: "https://cursor.com/en/install-mcp?name=lamatic-docs&config=eyJ1cmwiOiJodHRwczovL2RvY21jcC5sYW1hdGljLmFpL2FwaS9tY3AifQ%3D%3D",
    external: true,
  },
  {
    label: "Add to VS Code",
    icon: "vscode",
    href: "vscode:mcp/install?%7B%22name%22%3A%22lamatic-docs%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdocmcp.lamatic.ai%2Fapi%2Fmcp%22%7D",
    external: false,
  },
];

export function McpQuickConnectButtons({
  server = "lamatic",
}: {
  server?: "lamatic" | "docs";
}) {
  const items = server === "docs" ? DOCS_QUICK_CONNECT : LAMATIC_QUICK_CONNECT;

  return (
    <div className="not-prose flex flex-wrap gap-2.5 my-4">
      {items.map((item) => (
        <Button
          key={item.label}
          variant="outline"
          size="sm"
          asChild
          className="gap-2"
        >
          <a
            href={item.href}
            {...(item.external
              ? { target: "_blank", rel: "noreferrer" }
              : {})}
          >
            <McpToolIcon name={item.icon} className="mr-0" />
            <span>{item.label}</span>
          </a>
        </Button>
      ))}
    </div>
  );
}

interface ClientLogoItem {
  label: string;
  icon: McpToolName;
  href?: string;
  external?: boolean;
}

interface ClientLogoGroup {
  heading: string;
  items: ClientLogoItem[];
}

const CLIENT_LOGO_GROUPS: ClientLogoGroup[] = [
  {
    heading: "AI Agent CLI",
    items: [
      { label: "Claude Code", icon: "claude" },
      { label: "Codex", icon: "codex" },
      { label: "Gemini CLI", icon: "gemini" },
      { label: "GitHub Copilot CLI", icon: "github-copilot" },
      { label: "Goose", icon: "goose" },
    ],
  },
  {
    heading: "Web Clients",
    items: [
      {
        label: "Claude.ai",
        icon: "claude",
        href: "https://claude.ai/directory/lamatic",
        external: true,
      },
      {
        label: "ChatGPT",
        icon: "chatgpt",
        href: "https://chatgpt.com/apps/lamatic",
        external: true,
      },
      {
        label: "Grok",
        icon: "grok",
        href: "https://grok-build.directory/plugins/lamatic",
        external: true,
      },
    ],
  },
  {
    heading: "IDE",
    items: [
      {
        label: "Cursor",
        icon: "cursor",
        href: "https://cursor.com/en/install-mcp?name=lamatic&config=eyJ1cmwiOiJodHRwczovL21jcC5sYW1hdGljLmFpL21jcCJ9",
        external: true,
      },
      {
        label: "VS Code",
        icon: "vscode",
        href: "vscode:mcp/install?%7B%22name%22%3A%22lamatic%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A//mcp.lamatic.ai/mcp%22%7D",
        external: false,
      },
      { label: "Antigravity", icon: "antigravity" },
      { label: "Windsurf", icon: "windsurf" },
      { label: "Zed", icon: "zed" },
      { label: "Cline", icon: "cline" },
    ],
  },
];

export function McpClientLogosGrid() {
  return (
    <div className="not-prose flex flex-col gap-5 my-5 rounded-xl border border-border bg-card p-5">
      {CLIENT_LOGO_GROUPS.map((group) => (
        <div key={group.heading} className="flex flex-col gap-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground border-b border-border pb-1.5">
            {group.heading}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {group.items.map((item) => {
              const content = (
                <>
                  <div className="h-6 w-6 rounded-md bg-muted/60 flex items-center justify-center shrink-0">
                    <McpToolIcon name={item.icon} className="mr-0 h-4 w-4" />
                  </div>
                  <span className="truncate">{item.label}</span>
                  {item.href ? (
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground ml-auto shrink-0" />
                  ) : null}
                </>
              );

              if (item.href) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="flex items-center gap-2.5 rounded-lg border border-border bg-background px-3 py-2.5 text-sm font-medium text-card-foreground hover:border-primary/40 hover:shadow-sm transition-all min-w-0"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-lg border border-border bg-background px-3 py-2.5 text-sm font-medium text-card-foreground min-w-0"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
