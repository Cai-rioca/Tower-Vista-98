import { Component, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html', // Verifica se o nome no teu VS Code é footer.html ou footer.component.html
  styleUrls: ['./footer.css']    // Verifica se o nome no teu VS Code é footer.css ou footer.component.css
})
export class FooterComponent implements OnDestroy {
  
  // Relógio atualizado via Signal
  public clock = signal<string>(this.getCurrentTime());
  
  // Intervalo para o relógio
  private timerId = setInterval(() => {
    this.clock.set(this.getCurrentTime());
  }, 1000);

  // Links pros ícones do sistema pra não quebrar
  public systemIcons = {
    start: '"https://alexmeub.com/old-windows-icons/',
    volume: 'https://win98icons.alexmeub.com/icons/png/loudspeaker_rays-0.png'
  };
  // Janelas abertas: 'Tower' agora com o Smiley maroto
  public activeTasks = [
    { 
      id: 'tower_game', 
      label: 'Tower', 
      isActive: true, 
      icon: 'https://win98icons.alexmeub.com/icons/png/utopia_smiley-0.png' 
    }
  ];

  private getCurrentTime(): string {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  public onStartClick() {
    console.log('[OS] Menu Iniciar acionado.');
  }

  ngOnDestroy() {
    if (this.timerId) clearInterval(this.timerId);
  }
}