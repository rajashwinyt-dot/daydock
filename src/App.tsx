import {useEffect} from 'react';
import {BrowserRouter, Navigate, Route, Routes, useLocation} from 'react-router-dom';
import {HomePage} from './pages/HomePage';
import {NotFoundPage} from './pages/NotFoundPage';
import {PAGES, ROUTE_REDIRECTS} from './routes';

const DEFAULT_TITLE = 'Paper and Pixels';
const DEFAULT_DESCRIPTION = 'Paper and Pixels — simple digital downloads and templates.';

function RouteMetaSync() {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname.length > 1 && pathname.endsWith('/')
        ? pathname.slice(0, -1)
        : pathname;

    const matchedPage = PAGES.find((page) => page.path === normalizedPath);

    const nextTitle = matchedPage ? matchedPage.title : DEFAULT_TITLE;
    const nextDescription = matchedPage
      ? matchedPage.description
      : DEFAULT_DESCRIPTION;

    document.title = nextTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', nextDescription);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', nextTitle);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', nextDescription);
    }

    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const homePages = PAGES.filter((page) => page.showOnHome !== false).map(
    ({path, label, summary, priceLabel}) => ({
      path,
      label,
      summary,
      priceLabel,
    })
  );

  return (
    <BrowserRouter>
      <RouteMetaSync />
      <Routes>
        <Route path="/" element={<HomePage pages={homePages} />} />

        {PAGES.map((page) => {
          const PageComponent = page.component;
          return (
            <Route
              key={page.path}
              path={page.path}
              element={<PageComponent />}
            />
          );
        })}

        {ROUTE_REDIRECTS.map((redirect) => (
          <Route
            key={redirect.from}
            path={redirect.from}
            element={<Navigate to={redirect.to} replace />}
          />
        ))}

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
