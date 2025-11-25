import {NgModule} from "@angular/core";
import {AppComponent} from "./app.component";
import {BrowserModule} from "@angular/platform-browser";
import {FormsModule} from "@angular/forms";
import {HttpClientModule} from "@angular/common/http";
import {BasicHighlightDirective} from "./basic-highlight/basic-highlight.directive";

@NgModule({
  declarations:[
    BasicHighlightDirective
  ],
  imports:[
    BrowserModule,
    FormsModule,
    HttpClientModule
  ],
  providers:[],
  bootstrap:[]
})

export  class  AppModule{}
