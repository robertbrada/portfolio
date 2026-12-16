import { createFileRoute, notFound, Link } from '@tanstack/react-router';
import { ProjectPage } from '../components/ProjectPage';
import { getProjectFromSlug } from '../routeMapping';

function NotFoundComponent() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-600 mb-6">
        Project Not Found
      </h2>
      <p className="text-gray-500 mb-8 max-w-md">
        The project you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-6 py-3 bg-robert text-white rounded-lg hover:bg-robert/90 transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}

export const Route = createFileRoute('/projects/$slug')({
  component: ProjectRoute,
  notFoundComponent: NotFoundComponent,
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
