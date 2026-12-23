import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { StudioComponent } from './studio/studio.component';
import { ContactComponent } from './contact/contact.component';
import { DemosComponent } from './demos/demos.component';

const routes: Routes = [
  {
    path: "",
    component: HomeComponent
  },
  {
    path: "home",
    component: HomeComponent
  },
  {
    path: "contact",
    component: ContactComponent
  },
  {
    path: "studio",
    component: StudioComponent
  },
  {
    path: "demos",
    component: DemosComponent
  },
  // Old per-artist demo pages; redirect so existing links keep working.
  {
    path: "demo/mikematthews",
    redirectTo: "demos"
  },
  {
    path: "demo/bernieconway",
    redirectTo: "demos"
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
