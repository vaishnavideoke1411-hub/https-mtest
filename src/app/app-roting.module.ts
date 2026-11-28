import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostDashComponent } from './sharred/component/post-dash/post-dash.component';

const routes: Routes = [
  {
    path : 'posts',
    component : PostDashComponent
  },
  
  {
    path : '',
    redirectTo : 'posts',
    pathMatch : 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
