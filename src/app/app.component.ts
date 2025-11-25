import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {NgClass, NgForOf, NgIf, NgStyle} from "@angular/common";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgForOf, NgIf, NgClass, NgStyle],
  templateUrl: './app.component.html',
  standalone: true,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  numbers=[1,2,3,4,5];
  oddNumbers=[1,3,5];
  evenNumbers=[2,4];
  onlyOdd=false;
}
