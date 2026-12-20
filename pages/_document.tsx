import Document, { Head, Html, Main, NextScript } from "next/document";
import type { DocumentContext, DocumentInitialProps } from "next/document";

interface PortfolioDocumentProps extends DocumentInitialProps {
  locale: string;
}

export default class PortfolioDocument extends Document<PortfolioDocumentProps> {
  static async getInitialProps(context: DocumentContext): Promise<PortfolioDocumentProps> {
    const initialProps = await Document.getInitialProps(context);

    return {
      ...initialProps,
      locale: context.locale === "en" ? "en" : "es",
    };
  }

  render() {
    return (
      <Html lang={this.props.locale}>
        <Head />
        <body>
          <script
            dangerouslySetInnerHTML={{
              __html: "document.documentElement.classList.add('js');",
            }}
          />
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
