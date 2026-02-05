
class PrayerInputForm extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                /* Linking the external stylesheet is not directly possible in shadow DOM in a simple way */
                /* We will copy necessary styles or use adoptedStyleSheets if available/needed */
                :host {
                    display: block;
                }
                .form-section {
                    margin-bottom: 2rem;
                }
                h2 {
                    font-size: 1.2rem; font-weight: 500; margin-top: 0; margin-bottom: 1rem; color: #2C3E50; display: flex; align-items: center;
                }
                h2 svg { margin-right: 0.5rem; fill: #1ABC9C; }
                textarea, select {
                    width: 100%; padding: 1rem; border: 1px solid #E0E0E0; border-radius: 8px; font-family: inherit; font-size: 1rem; resize: vertical; box-sizing: border-box; background-color: #F9F9F9; transition: border-color 0.2s, box-shadow 0.2s;
                }
                textarea { min-height: 120px; }
                textarea:focus, select:focus { outline: none; border-color: #1ABC9C; box-shadow: 0 0 0 3px rgba(26, 188, 156, 0.4); }
                .button-container { text-align: center; }
                button {
                    background-color: #1ABC9C; color: white; font-family: inherit; font-size: 1.1rem; font-weight: 500; border: none; border-radius: 8px; padding: 0.8rem 2rem; cursor: pointer; transition: transform 0.2s, box-shadow 0.3s; box-shadow: 0 4px 15px -5px rgba(26, 188, 156, 0.4);
                }
                button:hover { transform: translateY(-2px); box-shadow: 0 6px 20px 0px rgba(26, 188, 156, 0.4); }
            </style>
            <div class="form-section">
                <h2>
                    <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 96 960 960" width="24"><path d="M220 656h377v-60H220v60Zm0-130h520v-60H220v60Zm0-130h520v-60H220v60ZM120 976q-24 0-42-18t-18-42V236q0-24 18-42t42-18h720q24 0 42 18t18 42v700q0 24-18 42t-42 18H120Z"/></svg>
                    나의 상황과 정보
                </h2>
                <textarea id="user-context" placeholder="기도제목, 감사한 일, 회개할 내용 등을 자유롭게 적어주세요."></textarea>
            </div>

            <div class="form-section">
                <h2>
                    <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 96 960 960" width="24"><path d="M240 976q-33 0-56.5-23.5T160 896V336q0-33 23.5-56.5T240 256h80v-80h320v80h80q33 0 56.5 23.5T800 336v560q0 33-23.5 56.5T720 976H240Zm0-80h480V336h-80v80H320v-80h-80v560Zm160-400h160v-80H400v80Z"/></svg>
                    성경 내용
                </h2>
                <textarea id="bible-context" placeholder="기도에 포함하고 싶은 성경 구절이나 내용을 입력해주세요."></textarea>
            </div>

            <div class="form-section">
                <h2>
                    <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 96 960 960" width="24"><path d="M480 816q-142 0-241-99T140 476q0-142 99-241t241-99q142 0 241 99t99 241q0 142-99 241t-241 99Zm0-80q108 0 184-76t76-184q0-108-76-184t-184-76q-108 0-184 76t-76 184q0 108 76 184t184 76Zm20-220h-80v-40h120v200h-40v-160Z"/></svg>
                    기도 분량 선택
                </h2>
                <select id="prayer-length">
                    <option value="1">1분</option>
                    <option value="3">3분</option>
                    <option value="5" selected>5분</option>
                    <option value="10">10분</option>
                    <option value="15">15분</option>
                    <option value="20">20분</option>
                    <option value="30">30분</option>
                    <option value="40">40분</option>
                    <option value="50">50분</option>
                    <option value="60">1시간</option>
                </select>
            </div>

            <div class="button-container">
                <button id="generate-button">기도문 생성하기</button>
            </div>
        `;

        this.shadowRoot.getElementById('generate-button').addEventListener('click', () => {
            const userContext = this.shadowRoot.getElementById('user-context').value;
            const bibleContext = this.shadowRoot.getElementById('bible-context').value;
            const prayerLength = this.shadowRoot.getElementById('prayer-length').value;
            
            const event = new CustomEvent('generate-prayer', {
                detail: { userContext, bibleContext, prayerLength },
                bubbles: true,
                composed: true
            });
            this.dispatchEvent(event);
        });
    }
}

class PrayerOutputDisplay extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                :host { display: block; }
                h2 { font-size: 1.2rem; font-weight: 500; margin-top: 0; margin-bottom: 1rem; color: #2C3E50; display: flex; align-items: center; }
                h2 svg { margin-right: 0.5rem; fill: #1ABC9C; }
                #output-container { white-space: pre-wrap; line-height: 1.8; font-size: 1.1rem; color: #333333; background-color: #F9F9F9; padding: 1.5rem; border-radius: 8px; min-height: 150px; }
                #output-placeholder { color: #888888; font-style: italic; }
            </style>
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 96 960 960" width="24"><path d="m380 816-40-40 100-100-100-100 40-40 140 140-140 140Zm160 0-40-40 100-100-100-100 40-40 140 140-140 140ZM120 976q-24 0-42-18t-18-42V236q0-24 18-42t42-18h720q24 0 42 18t18 42v700q0 24-18 42t-42 18H120Z"/></svg>
                생성된 기도문
            </h2>
            <div id="output-container">
                <p id="output-placeholder">아직 생성된 기도문이 없습니다. 위의 양식을 채우고 생성 버튼을 눌러주세요.</p>
            </div>
        `;
    }

    updateContent(prayerText) {
        const outputContainer = this.shadowRoot.getElementById('output-container');
        outputContainer.innerHTML = prayerText ? `<p>${prayerText}</p>` : `<p id="output-placeholder">아직 생성된 기도문이 없습니다. 위의 양식을 채우고 생성 버튼을 눌러주세요.</p>`;
    }
}

customElements.define('prayer-input-form', PrayerInputForm);
customElements.define('prayer-output-display', PrayerOutputDisplay);

document.addEventListener('generate-prayer', (event) => {
    const { userContext, bibleContext, prayerLength } = event.detail;
    const outputDisplay = document.querySelector('prayer-output-display');

    // --- 고신 스타일 기도문 생성 (시뮬레이션) ---
    // 실제로는 이 부분에 GPT-4 또는 다른 언어 모델 API를 연동해야 합니다.
    // 여기서는 입력값을 바탕으로 간단한 형식의 기도문을 생성합니다.

    let prayer = "";

    prayer += "거룩하시고 자비로우신 하나님 아버지,\n";
    prayer += "오늘도 저희를 주님의 날개 아래 품어주시고, 거룩한 보좌 앞으로 나아와 기도할 수 있는 은혜를 주심에 무한한 감사를 드립니다.\n\n";

    if (userContext.trim()) {
        prayer += "주님, 저희의 마음과 상황을 주님 앞에 내려놓습니다.\n";
        prayer += `특별히 [${userContext}] 의 문제를 가지고 기도하오니, 주님의 선하신 뜻대로 인도하여 주시옵소서.\n\n`;
    }

    if (bibleContext.trim()) {
        prayer += "오늘 저희에게 주신 말씀 [ "+ bibleContext +" ]을 붙잡고 기도합니다.\n";
        prayer += "이 말씀이 우리의 삶에 능력이 되게 하시고, 말씀대로 살아내는 믿음을 더하여 주시옵소서.\n\n";
    }

    prayer += "저희의 모든 연약함을 아시는 주님, 저희를 긍휼히 여겨주시고, 주의 보혈로 정결하게 씻어주시옵소서.\n";
    prayer += "우리의 기도를 들으시고 가장 선한 길로 응답하실 줄 믿습니다.\n\n";
    prayer += `이 모든 말씀을 살아계신 우리 주 예수 그리스도의 이름으로 기도드립니다. 아멘.\n\n(기도 분량: ${prayerLength}분)`;
    
    // 단어 수 기반으로 길이 조절 (간단한 시뮬레이션)
    const wordsPerMinute = 150;
    const targetWords = prayerLength * wordsPerMinute;
    let generatedWords = prayer.split(/\s+/).length;
    
    let finalPrayer = prayer;
    // 만약 생성된 단어가 목표보다 훨씬 적으면, 내용을 반복하여 길이를 늘립니다. (임시 방편)
    if (generatedWords < targetWords / 2 && generatedWords > 10) { 
        const repeatCount = Math.floor(targetWords / generatedWords);
        let repeatedContent = "";
        for(let i=0; i < repeatCount -1; i++){
            repeatedContent += `(내용 반복) ${userContext}\n\n`;
        }
        finalPrayer = prayer.replace("주시옵소서.\n\n", `주시옵소서.\n\n${repeatedContent}`);
    }

    outputDisplay.updateContent(finalPrayer);
});
