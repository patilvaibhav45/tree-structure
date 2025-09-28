import { Component, Input, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-tree-structure',
  imports: [],
  templateUrl: './tree-structure.html',
  styleUrl: './tree-structure.css'
})
export class TreeStructure implements OnInit {
  @Input() tree: any;
  @Input() key: any;

ngOnInit(): void {
  // console.log("tree",this.tree)
}

  public getTreeChildren(key:string){
   return this.tree[key];
  }
}
