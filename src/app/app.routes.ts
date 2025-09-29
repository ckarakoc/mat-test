import { Routes } from '@angular/router';
import { DashboardTestComponent } from './components/dashboard-test/dashboard-test.component';
import { DragDropTestComponent } from './components/drag-drop-test/drag-drop-test.component';
import { NavigationTestComponent } from './components/navigation-test/navigation-test.component';
import { TableTestComponent } from './components/table-test/table-test.component';
import { TreeTestComponent } from './components/tree-test/tree-test.component';
import { AddressFormTestComponent } from './components/address-form-test/address-form-test.component';
import { MatTest } from './components/mat-test/mat-test';
import { FormFieldCustomControlExample } from './components/custom-form-field/custom-form-field';

export const routes: Routes = [
  { path: '', component: MatTest, pathMatch: 'full' },
  { path: 'address-form', component: AddressFormTestComponent },
  { path: 'dashboard', component: DashboardTestComponent },
  { path: 'drag-drop', component: DragDropTestComponent },
  { path: 'navigation', component: NavigationTestComponent },
  { path: 'table', component: TableTestComponent },
  { path: 'tree', component: TreeTestComponent },
  { path: 'custom-form-field', component: FormFieldCustomControlExample },
];
