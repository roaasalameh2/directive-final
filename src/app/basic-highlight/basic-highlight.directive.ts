import {Directive, ElementRef, OnInit} from "@angular/core";

@Directive({
  standalone: true,
  selector: '[appBasicHighlight]'
})
export  class  BasicHighlightDirective implements OnInit{
constructor(private elementRef:ElementRef) {
}

  ngOnInit(): void {
    this.elementRef.nativeElement.style.backgroundColor = 'green';
}

}
