import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
//import { RouterOutlet } from "../../../../../node_modules/@angular/router/router_module.d-Bx9ArA6K";

@Component({
  selector: 'app-karnavigation',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './karnavigation.component.html',
  styleUrl: './karnavigation.component.scss'
})
export class KarnavigationComponent {

}
