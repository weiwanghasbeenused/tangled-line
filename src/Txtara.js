class Txtara {
    constructor(container, target){
        this.initialized = false;
        this.container = container;
        this.target = target;
        this.textarea = null;
        this.timer = null;
        this.word_count = 0;
        this.init();
    }
    init(){
        if(this.initialized) return
        this.renderElements()
        this.addListeners();
        this.initialized = false;
    }
    renderElements(){
        this.textarea = document.createElement('textarea');
        this.textarea.rows = '6',
        this.textarea.cols = '20';
        this.textarea.className = 'line-controller';
        this.container.appendChild(this.textarea);
    }
    addListeners(){
        this.textarea.addEventListener('input', (e) => {
            if(this.timer) {
                clearTimeout(this.timer);
                this.timer = null;
            }
            
            this.word_count = this.getWordCount(e.target.value);
            this.target.onThinking(this.word_count);
            this.timer = setTimeout(()=>{
                this.target.onPause();
            }, 1000);
        });
    }
    getWordCount(val){
        return parseInt(val.split('').length / w) + 2;
    }
}