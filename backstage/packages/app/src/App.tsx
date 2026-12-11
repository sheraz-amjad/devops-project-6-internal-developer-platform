import React from 'react';
import { Navigate, Route } from 'react-router-dom';
import {
  alertApiRef,
  createApp,
  FlatRoutes,
  githubAuthApiRef,
} from '@backstage/core-app-api';
import {
  CatalogEntityPage,
  CatalogIndexPage,
  catalogPlugin,
} from '@backstage/plugin-catalog';
import {
  ScaffolderPage,
  scaffolderPlugin,
} from '@backstage/plugin-scaffolder';
import { TechDocsIndexPage } from '@backstage/plugin-techdocs';
import { SearchPage } from '@backstage/plugin-search';
import { TechRadarPage } from '@backstage/plugin-tech-radar';
import {
  DefaultTechDocsHome,
  TechDocsReaderPage,
} from '@backstage/plugin-techdocs';
import { apiDocsPlugin, ApiExplorerPage } from '@backstage/plugin-api-docs';
import { KubernetesPage } from '@backstage/plugin-kubernetes';
import { UserSettingsPage } from '@backstage/plugin-user-settings';
import { Root } from './components/Root';

const app = createApp({
  bindRoutes({ bind }) {
    bind(catalogPlugin.externalRoutes, {
      createComponent: scaffolderPlugin.routes.root,
    });
    bind(apiDocsPlugin.externalRoutes, {
      registerApi: catalogPlugin.routes.registerComponent,
    });
    bind(scaffolderPlugin.externalRoutes, {
      registerComponent: catalogPlugin.routes.registerComponent,
    });
  },
});

const routes = (
  <FlatRoutes>
    <Route path="/" element={<Navigate to="catalog" />} />
    <Route path="/catalog" element={<CatalogIndexPage />} />
    <Route path="/catalog/:namespace/:kind/:name" element={<CatalogEntityPage />} />
    <Route path="/create" element={<ScaffolderPage />} />
    <Route path="/api-docs" element={<ApiExplorerPage />} />
    <Route path="/techdocs" element={<TechDocsIndexPage />}>
      <DefaultTechDocsHome />
    </Route>
    <Route path="/techdocs/:namespace/:kind/:name/*" element={<TechDocsReaderPage />} />
    <Route path="/search" element={<SearchPage />} />
    <Route path="/tech-radar" element={<TechRadarPage width={1500} height={800} />} />
    <Route path="/kubernetes" element={<KubernetesPage />} />
    <Route path="/settings" element={<UserSettingsPage />} />
  </FlatRoutes>
);

export default app.createRoot(
  <Root>{routes}</Root>,
);
