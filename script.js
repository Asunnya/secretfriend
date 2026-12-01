const { createApp } = Vue;

createApp({
  data() {
    return {
      visited: [],
      activeClue: {},
      clues: [
        { color: 'c1', icon: '🩺', heading: 'the caring', era: 'era', title: 'Um coração que cuida 🩺', text: 'O próximo capítulo promete uma rotina de jaleco e muitos aprendizados. No futuro, seu coração aponta para cuidar de gente bem pequenininha. ♡' },
        { color: 'c2', icon: '📚', heading: 'the reader', era: 'era', title: 'Entre páginas e emoções 📚', text: 'Para ela, uma boa história é daquelas que apertam o coração. Se houver lágrimas e reviravoltas, melhor ainda. ✧' },
        { color: 'c3', icon: '💄', heading: 'the sparkling', era: 'era', title: 'Um toque de brilho 💄', text: 'Seu mundo tem cor, um toque de rosa e uma nécessaire cheia de pequenos tesouros. O autocuidado também faz parte do ritual. ✨' },
        { color: 'c4', icon: '☀️', heading: 'the sunshine', era: 'era', title: 'Sol e histórias ☀️', text: 'Tem raízes em terras de muito sol e uma história quase épica envolvendo um certo exército. Sobreviveu para contar! ♡' },
        { color: 'c5', icon: '🪩', heading: 'the fearless', era: 'era', title: 'Uma trilha sonora especial 🪩', text: 'Desde pequena, uma certa compositora acompanha suas fases. Ela conhece bem o poder de transformar sentimentos em canções. ♡' }
      ]
    };
  },
  methods: {
    openClue(index) {
      if (!this.visited.includes(index)) this.visited.push(index);
      this.activeClue = this.clues[index];
      document.querySelector('#modal').showModal();
    },
    closeClue() { document.querySelector('#modal').close(); },
    closeOnBackdrop(event) { if (event.target === event.currentTarget) this.closeClue(); }
  }
}).mount('#app');
