import { createFileRoute, notFound } from '@tanstack/react-router';
import { NotFoundPage } from '../components/NotFoundPage';
import { ProjectPage } from '../components/ProjectPage';
import { getProjectFromSlug } from '../routeMapping';

export const Route = createFileRoute('/projects/$slug')({
  component: ProjectRoute,
  notFoundComponent: NotFoundPage,
  beforeLoad: ({ params }) => {
    const project = getProjectFromSlug(params.slug);
    if (!project) {
      throw notFound();
    }
    return { project };
  },
});

function ProjectRoute() {
  const { project } = Route.useRouteContext();
  return <ProjectPage project={project} />;
}
