import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TestComponent } from "./test/test.component";

@Component({
    selector: 'app-root',
    standalone: true,
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    imports: [CommonModule, RouterOutlet, FormsModule, RouterModule, CommonModule]
})
export class AppComponent {

  id: string|number = 10;
  constructor(private route : ActivatedRoute){

  }

  title = 'my-apps';
  items =['']
  Acceptvalue(evnt: string){
    this.items.push(evnt);
  }
}
