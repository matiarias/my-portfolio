import { usePortfolioContent } from "@/hooks/usePortfolioContent";

const Footer = () => {
  const date = new Date();
  const year = date.getFullYear();
  const content = usePortfolioContent();

  return (
    <footer className="border-t border-lake-mist/20">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-lake-muted md:px-10 md:flex-row md:items-center md:justify-between">
        <span className="font-medium text-lake-mist">Matias Carlos Arias / {content.role}</span>
        <a className="action" href="#home">
          {content.navigation.links[0].label} <span aria-hidden="true">↑</span>
        </a>
        <span>© {year}</span>
      </div>
    </footer>
  );
};

export default Footer;
