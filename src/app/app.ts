import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IgxInputDirective,
  IgxInputGroupComponent,
  IgxLabelDirective,
} from 'igniteui-angular/input-group';
import { IgxButtonDirective } from 'igniteui-angular';

@Component({
  selector: 'app-root',
  imports: [FormsModule,
    IgxInputGroupComponent,
    IgxInputDirective,
    IgxLabelDirective,
    IgxButtonDirective,],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  public value = 'このテキストは選択可能です。';
  public isDisabled = true;
}
