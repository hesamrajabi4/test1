import { CommonModule } from '@angular/common';
import { Component, input, } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';


@Component({
  selector: 'app-omor',
  imports: [CommonModule, FormsModule,],
  templateUrl: './omor.component.html',
  styleUrl: './omor.component.scss'
})
export class OmorComponent {
  inputText: string = '';
  karsList: string[] = [];
  shode: number = 0;
  nashode: number = 0;
  faaliat: number = 0;

  ghalat(haz: number) {
    if (this.faaliat !== 0) {
      this.faaliat--;
      this.nashode++;
      this.karsList.splice(haz, 2);
    }

  }
  dorost(haz: number) {
    if (this.faaliat !== 0) {
      this.faaliat--;
      this.shode++;
      this.karsList.splice(haz, 1);
    }

  }
  anjam() {

    if (this.inputText.trim() !== '') {

      this.karsList.push(this.inputText);
      this.inputText = '';
      this.faaliat++;
    }
  }

}



