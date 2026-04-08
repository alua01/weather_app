async function addWater(ml) {
    await fetch('/api/water', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ amount: ml })
    });
    loadWater();
}

async function loadWater() {
    const res = await fetch('/api/water');
    const data = await res.json();
    document.getElementById('water-val').innerText = `${data.total} / 2000 мл`;
}

async function askAI() {
    const input = document.getElementById('ai-q');
    const chat = document.getElementById('chat');
    const q = input.value;
    
    chat.innerHTML += `<p><b>Сен:</b> ${q}</p>`;
    input.value = '';

    const res = await fetch('/api/ask', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ prompt: q })
    });
    const data = await res.json();
    chat.innerHTML += `<p><b>AI:</b> ${data.text}</p>`;
    chat.scrollTop = chat.scrollHeight;
}

loadWater();