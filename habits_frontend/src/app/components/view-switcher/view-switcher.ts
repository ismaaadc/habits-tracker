import { Component, model } from '@angular/core';

export type ViewMode = 'cards' | 'list' | 'compact';

@Component({
  selector: 'app-view-switcher',
  imports: [],
  templateUrl: './view-switcher.html',
  styleUrl: './view-switcher.css',
})
export class ViewSwitcher {
   readonly value = model.required<ViewMode>();

  protected readonly options: { id: ViewMode; label: string; path: string; width: number }[] = [
    {
      id: 'cards',
      label: 'Tarjetas',
      width: 3,
      path: 'M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01',
    },
    {
      id: 'list',
      label: 'Lista',
      width: 1.8,
      path: 'M4 6l1.5 1.5L8 5M11 6.5h9M4 13l1.5 1.5L8 12M11 13.5h9M4 20l1.5 1.5L8 19M11 20.5h9',
    },
    {
      id: 'compact',
      label: 'Compacta',
      width: 2,
      path: 'M4 6h3M10 6h10M4 10h3M10 10h10M4 14h3M10 14h10M4 18h3M10 18h10',
    },
  ];
}
