import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { PrefsProvider } from "@/lib/prefs";
import { Shell } from "@/components/shell";
import appCss from "../styles.css?url";

const APP_NAME = "Emergências";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "theme-color", content: "#0c1016" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <PrefsProvider>
            <script
              dangerouslySetInnerHTML={{
                __html:
                  "try{var p=JSON.parse(localStorage.getItem('plantao-prefs')||'{}');document.documentElement.dataset.tema=p.tema==='claro'?'claro':'escuro';document.documentElement.dataset.fonte=p.fonte==='sm'||p.fonte==='lg'?p.fonte:'md';}catch(e){document.documentElement.dataset.tema='escuro';document.documentElement.dataset.fonte='md';}",
              }}
            />
            <Shell>
              <Outlet />
            </Shell>
          </PrefsProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
