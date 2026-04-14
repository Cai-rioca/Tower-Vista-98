import { Component, inject, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WindowManagerService } from '../window-manager'; // Ajuste o caminho se necessário

@Component({
  selector: 'app-wins-98',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wins-98.html', 
  styleUrls: ['./wins-98.css']
})
export class Wins98Component implements AfterViewInit {
  @ViewChild('gameCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  // Injeta o serviço e lê o sinal gameWindowVisible
  public windowManager = inject(WindowManagerService);
  public isVisible = this.windowManager.gameWindowVisible;

  private ctx!: CanvasRenderingContext2D;

  ngAfterViewInit() {
    // Como a janela começa escondida (@if), o Canvas não existe no ngAfterViewInit.
    // A inicialização do Canvas deve ocorrer quando a janela abrir.
    // Usaremos um 'effect' ou uma detecção de mudança para isso futuramente.
  }

  private initCanvas() {
    if (this.canvasRef) {
      const canvas = this.canvasRef.nativeElement;
      canvas.width = 750;
      canvas.height = 450;
      this.ctx = canvas.getContext('2d')!;
      // Pinta o fundo de preto
      this.ctx.fillStyle = '#000000';
      this.ctx.fillRect(0, 0, canvas.width, canvas.height);
      console.log('[Canvas] Motor ASCII Inicializado.');
    }
  }

  // Método para fechar a janela (chamado pelo botão [X])
  public onCloseWindow() {
    this.windowManager.closeGameWindow();
  }
}