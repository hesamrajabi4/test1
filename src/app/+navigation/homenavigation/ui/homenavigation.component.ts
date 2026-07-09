import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
//import { RouterLink, RouterOutlet } from "../../../../../node_modules/@angular/router/router_module.d-Bx9ArA6K";
import { RouterLinkWithHref } from "@angular/router";

@Component({
  selector: 'app-homenavigation',
  imports: [RouterOutlet, RouterLinkWithHref],
  templateUrl: './homenavigation.component.html',
  styleUrl: './homenavigation.component.scss'
})
export class HomenavigationComponent {

}
