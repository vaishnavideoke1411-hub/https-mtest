import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PostDashComponent } from './sharred/component/post-dash/post-dash.component';
import { PostCardComponent } from './sharred/component/post-card/post-card.component';
import { PostFormComponent } from './sharred/component/post-form/post-form.component';
import { GetConfirmComponent } from './sharred/component/get-confirm/get-confirm.component';
import { MaterialModule } from './sharred/component/material/material.module';
import { MatSidenavModule } from "@angular/material/sidenav";
import { MatToolbarModule } from "@angular/material/toolbar";
import { AppRoutingModule } from './app-roting.module';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    PostDashComponent,
    PostCardComponent,
    PostFormComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule,
    MatSidenavModule,
    MatToolbarModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
