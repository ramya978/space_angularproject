import { Routes } from '@angular/router';
import { HomeComponent } from './features/pages/home/home';

export const routes: Routes = [{
    path: '', component: HomeComponent
},
{ path: 'home', component: HomeComponent },
{ path: 'about', loadComponent: () => import('./features/pages/about/about').then(m => m.AboutComponent) },
{ path: 'learning-academy', loadComponent: () => import('./features/pages/learning-academy/learing-academy').then(m => m.LearingAcademyComponent) },
{ path: 'innovation-research', loadComponent: () => import('./features/pages/innovation-research/innovation-research').then(m => m.InnovationResearchComponent) },
{ path: 'experience', loadComponent: () => import('./features/pages/experience/experience').then(m => m.ExperienceComponent) },
{ path: 'partnerships', loadComponent: () => import('./features/pages/partnership/partnership').then(m => m.PartnershipComponent) },
{ path: 'contact', loadComponent: () => import('./features/pages/contact/contact').then(m => m.ContactComponent) },
{ path: 'course-certification-policy', loadComponent: () => import('./features/pages/course-certification-policy/course-certification-policy').then(m => m.CourseCertificationPolicyComponent) },
{ path: 'events-community', loadComponent: () => import('./features/pages/events-community/events-community').then(m => m.EventsCommunityComponent) },
{ path: 'future-industries', loadComponent: () => import('./features/pages/future-industries/future-industries').then(m => m.FutureIndustriesComponent) },
{ path: 'join', loadComponent: () => import('./features/pages/join/join').then(m => m.JoinComponent) },
{ path: 'knowledge-hub', loadComponent: () => import('./features/pages/knowledge-hub/knowledge-hub').then(m => m.KnowledgeHubComponent) },
{ path: 'privacy-policy', loadComponent: () => import('./features/pages/privacy-policy/privacy-policy').then(m => m.PrivacyPolicyComponent) },
{ path: 'space-medicine', loadComponent: () => import('./features/pages/space-medicine/space-medicine').then(m => m.SpaceMedicineComponent) },
{ path: 'terms-of-use', loadComponent: () => import('./features/pages/terms-of-use/terms-of-use').then(m => m.TermsOfUseComponent) }

];
