import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WindowManagerService {
  // Signal para controlar a visibilidade da janela do jogo (inicia fechada)
  private isGameWindowVisible = signal<boolean>(false);

  // Expondo o sinal como read-only para que os componentes apenas leiam, não alterem direto
  public gameWindowVisible = this.isGameWindowVisible.asReadonly();

  constructor() { }

  /**
   * Altera o estado para mostrar a janela do jogo
   */
  public openGameWindow(): void {
    console.log('[OS] Solicitando abertura da janela do jogo...');
    this.isGameWindowVisible.set(true);
  }

  /**
   * Altera o estado para esconder a janela (usado no botão X)
   */
  public closeGameWindow(): void {
    console.log('[OS] Fechando janela do jogo.');
    this.isGameWindowVisible.set(false);
  }

  /**
   * Alterna o estado (Toggle) - Útil para ícones que abrem/fecham
   */
  public toggleGameWindow(): void {
    this.isGameWindowVisible.update(state => !state);
  }
}
