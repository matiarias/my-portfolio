import "@/styles/globals.css";
import "@fontsource-variable/sora/index.css";
import "@fontsource/lato/latin-400.css";
import "@fontsource/lato/latin-700.css";
import type { AppProps } from "next/app";

import AudioProvider from "@/components/AudioProvider";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <AudioProvider>
      <Component {...pageProps} />
    </AudioProvider>
  );
}
