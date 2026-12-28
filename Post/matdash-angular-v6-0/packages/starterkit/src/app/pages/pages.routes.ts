import { Routes } from '@angular/router';
import { StarterComponent } from './starter/starter.component';
import { AppBlogCardsComponent } from '../components/blog-card/blog-card.component';
import { ClientComponent } from '../components/client/client.component';

export const PagesRoutes: Routes = [
  {
    path: '',
    component: StarterComponent,
    data: {
      title: 'Starter Page',
      breadcrumb: true,
      urls: [
        { title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Starter Page' },

      ],
    },
  },
  {
    path: 'post',
    component: AppBlogCardsComponent,
    data: {
      title: 'Post Page',
      breadcrumb: true,
      urls: [
        { title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Post Page' },
      ],
    },
  },
  {
    path: 'cliente',
    component: ClientComponent,
    data: {
      title: 'Cliente Page',
      breadcrumb: true,
      urls: [
        //{ title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Cliente Page' },
      ],
    },
  }

];
