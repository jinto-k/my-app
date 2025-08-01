import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { TestComponent } from './test/test.component';

export const routes: Routes = [{path:"home/:id", component: TestComponent}];
