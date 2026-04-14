import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html', // Verifica se o nome do seu arquivo é header.html ou header.component.html
  styleUrls: ['./header.css']    // Verifica se o nome do seu arquivo é header.css ou header.component.css
})
export class HeaderComponent {
  
  // Lista de ícones da área de trabalho com URLs estáveis e ícone atualizado
  public desktopIcons = [
    { 
      id: 'meu_pc', 
      label: 'Meu Computador', 
      iconUrl: 'https://win98icons.alexmeub.com/icons/png/computer_explorer-4.png' 
    },
    { 
      id: 'meus_docs', 
      label: 'Meus Documentos', 
      iconUrl: 'https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-4.png' 
    },
    { 
      id: 'lixeira', 
      label: 'Lixeira', 
      iconUrl: 'https://win98icons.alexmeub.com/icons/png/recycle_bin_empty-4.png' 
    },
    { 
      id: 'jogo_fire', 
      label: 'Tower', 
      // Ícone Utopia Smiley solicitado para o executável
      iconUrl: 'https://win98icons.alexmeub.com/icons/png/utopia_smiley.png',
      isActive: true 
    }
  ];

  /**
   * Lógica para lidar com o clique duplo nos ícones da área de trabalho.
   * @param folderId Identificador único do ícone/pasta
   */
  public openFolder(folderId: string): void {
    console.log(`[Sistema Operacional] Iniciando execução de: ${folderId}`);
    
    switch (folderId) {
      case 'jogo_fire':
        this.launchGameProtocol();
        break;
      default:
        this.showErrorModal('O diretório está vazio ou o sistema está ocupado.');
        break;
    }
  }

  private launchGameProtocol(): void {
    console.info('Executando ASCII Protocol Engine v0.2...');
    // Aqui tu pode emitir um evento para o wins-98 abrir a janela
  }

  private showErrorModal(message: string): void {
    console.warn(`Erro de Sistema: ${message}`);
  }
}