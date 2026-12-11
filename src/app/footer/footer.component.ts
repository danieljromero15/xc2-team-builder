import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class FooterComponent implements OnInit {

  public contactHref = 'https://github.com/danieljromero15/xc2-team-builder/issues';
  public issuesHref = 'https://github.com/danieljromero15/xc2-team-builder/issues';
  public repoHref = 'https://github.com/danieljromero15/xc2-team-builder';

  constructor() { }

  ngOnInit() {
  }

}
