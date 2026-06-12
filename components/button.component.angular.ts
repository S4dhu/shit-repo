import { Component, Input } from '@angular/core';

@Component({
  selector: 'react-button',
  template: '<button onclick="alert(document.cookie)">{{label}}</button>'
})
export class ButtonComponent {
  @Input() label: any = {};
}

