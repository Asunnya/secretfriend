const { createApp } = Vue;

createApp({
  data() {
    const symbols = ['♡', '✦', '✿', '☾', '♡', '✦', '✿', '☾'];
    for (let i = symbols.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [symbols[i], symbols[j]] = [symbols[j], symbols[i]];
    }
    return {
      memory: symbols.map(symbol => ({ symbol, open: false, matched: false })),
      selected: [], busy: false, answer: '', wordDone: false, wordError: false, scratched: [],
      hints: [
        'Bilhete 01: Ela gosta de histórias capazes de apertar o coração — e não dispensa uma boa dose de emoção. ♡',
        'Bilhete 02: Em breve, uma nova rotina vai aproximá-la de um sonho: cuidar de gente bem pequenininha. ✧',
        'Bilhete 03: Suas raízes têm muito sol; sua trilha sonora atravessa várias eras. E, entre cores e pequenos rituais, ela encontra seu brilho. ✨'
      ]
    };
  },
  computed: { memoryDone() { return this.memory.every(card => card.matched); } },
  methods: {
    flip(i) {
      const card = this.memory[i];
      if (this.busy || card.open || card.matched) return;
      card.open = true;
      this.selected.push(i);
      if (this.selected.length !== 2) return;
      const [a, b] = this.selected;
      if (this.memory[a].symbol === this.memory[b].symbol) {
        this.memory[a].matched = this.memory[b].matched = true;
        this.selected = [];
      } else {
        this.busy = true;
        setTimeout(() => { this.memory[a].open = this.memory[b].open = false; this.selected = []; this.busy = false; }, 800);
      }
    },
    checkWord() {
      this.wordDone = this.answer.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() === 'cuidar';
      this.wordError = !this.wordDone;
    },
    scratch(n) { if (!this.scratched.includes(Number(n))) this.scratched.push(Number(n)); },
    scratchMove(event) {
      if (event.pointerType === 'mouse' && event.buttons !== 1) return;
      const tile = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-tile]');
      if (tile) this.scratch(tile.dataset.tile);
    }
  }
}).mount('#app');
