const translateButton = document.getElementById('translate');
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('text');
const targetLanguageSelect = document.getElementById('targetLanguage');

translateButton.addEventListener('click', async () => {
    const text = inputText.value;
    const targetLanguage = targetLanguageSelect.value;

    if (!text) {
        alert('Please enter text to translate');
        return;
    }

    try {
        const response = await fetch('https://deep-translate1.p.rapidapi.com/language/translate/v2', {
            method: 'POST',
            headers: {
                'x-rapidapi-key': '44c5751805msh8c1f9f01c69b109p1cf615jsnb5d8843195db',
                'x-rapidapi-host': 'deep-translate1.p.rapidapi.com',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                q: inputText.value,
                source: 'en',
                target: targetLanguage
            })
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        outputText.textContent = data.data.translations.translatedText;
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to translate text. Please try again later.');
    }
});
