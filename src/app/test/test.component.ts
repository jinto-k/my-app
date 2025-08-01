import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-test',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './test.component.html',
  styleUrl: './test.component.css'
})
export class TestComponent implements OnInit {
onSubmit() {
alert("Form submitted successfully");
}

  selectedFile: File | null=null
OnSelectingFile(event: Event) {
const input = event.target as HTMLInputElement;
if(input.files && input.files.length>0){
  this.selectedFile = input.files[0]
  console.log("selected file isssss", this.selectedFile)
}
}

  id: string|number= 0;
  myForm: FormGroup;
  constructor(private route : ActivatedRoute,private fb: FormBuilder){
    this.myForm = this.fb.group({
      name : ['', Validators.required],
      email: ['', Validators.required]
    })

  }
  ngOnInit() {
    this.route.params.subscribe(params =>{
    this.id = params['id'];
     })
     }
  // propertyName:string = '';
  // @Output() sendInputValueEmitter = new EventEmitter<string>();

  // SendInputValue(value: string){
  //   this.sendInputValueEmitter.emit(this.propertyName);
  // }
}
