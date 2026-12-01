import { Outlet } from 'react-router-dom';
import { SkipLink } from '../components/common/SkipLink';
import { PublicHeader } from '../components/public/PublicHeader';
import { PublicFooter } from '../components/public/PublicFooter';

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SkipLink targetId="main-content" />
      <PublicHeader />
      <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 p-4">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}
