import Head from "next/head";
import { Toaster } from "react-hot-toast";
import "../styles/globals.css";
import "../styles/fonts.css";

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontSize: "35px",
            padding: "10px 14px",
            minWidth: "300px",
            maxWidth: "440px",
            lineHeight: 1.3,
          },
        }}
      />
      <Component {...pageProps} />
    </>
  );
}
