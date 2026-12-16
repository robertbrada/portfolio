import { AppsSection } from '../AppsSection';
import { Hero } from '../Hero';
import { Layout } from '../Layout';
import { WorkSection } from '../WorkSection';

export function HomePage() {
  return (
    <Layout>
      <Hero />
      <AppsSection />
      <WorkSection />
    </Layout>
  );
}
