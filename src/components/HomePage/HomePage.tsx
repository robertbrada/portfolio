import { homePageMeta } from '../../pageMeta';
import { usePageTitle } from '../../usePageTitle';
import { AppsSection } from '../AppsSection';
import { Hero } from '../Hero';
import { Layout } from '../Layout';
import { WorkSection } from '../WorkSection';

export function HomePage() {
  usePageTitle(homePageMeta.title);

  return (
    <Layout>
      <Hero />
      <AppsSection />
      <WorkSection />
    </Layout>
  );
}
