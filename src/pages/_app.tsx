import type { AppProps } from "next/app";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { appWithTranslation } from "next-i18next";
import ScreenFx from "@/shared/components/ScreenFx";
import "@/shared/styles/globals.css";
import "@/shared/lib/startAtTop";
import nextI18NextConfig from "../../next-i18next.config";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

function App({ Component, pageProps }: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <div
        className={`${sans.variable} ${serif.variable} font-sans`}
      >
        <Component {...pageProps} />
        <ScreenFx />
      </div>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default appWithTranslation(App, nextI18NextConfig);
