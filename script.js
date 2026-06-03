// Advanced Web Text Editor - JavaScript

$(document).ready(function () {
    const $textarea = $('#smart-textarea');
    const $highlights = $('#highlights');
    const $wordCount = $('#word-count');
    const $charCount = $('#char-count');
    const $readTime = $('#read-time');

    // Update stats
    function updateStats() {
        const text = $textarea.val();
        const charCount = text.length;
        const wordCount = text.trim().split(/\s+/).filter(w => w.length > 0).length;
        const readTime = Math.ceil(wordCount / 200); // Average reading speed

        $charCount.text(charCount);
        $wordCount.text(wordCount);
        $readTime.text((readTime || 0) + ' min');
    }

    // Uppercase
    $('#uppercase-btn').click(function () {
        $textarea.val($textarea.val().toUpperCase());
        updateStats();
    });

    // Lowercase
    $('#lowercase-btn').click(function () {
        $textarea.val($textarea.val().toLowerCase());
        updateStats();
    });

    // Sentence case
    $('#sentencecase-btn').click(function () {
        let text = $textarea.val();
        text = text.toLowerCase().replace(/(^\s*[a-z]|[\.\!\?]\s*[a-z])/g, (match) => match.toUpperCase());
        $textarea.val(text);
        updateStats();
    });

    // Read aloud
    $('#read-aloud-btn').click(function () {
        const text = $textarea.val();
        if (text.trim() === '') {
            alert('Please enter some text to read aloud.');
            return;
        }

        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 1;
            utterance.pitch = 1;
            speechSynthesis.cancel();
            speechSynthesis.speak(utterance);
        } else {
            alert('Speech synthesis not supported in your browser.');
        }
    });

    // Clear
    $('#clear-btn').click(function () {
        if (confirm('Are you sure you want to clear all text?')) {
            $textarea.val('');
            $highlights.html('');
            updateStats();
        }
    });

    // Find and replace
    $('#replace-btn').click(function () {
        const findText = $('#find-input').val();
        const replaceText = $('#replace-input').val();

        if (!findText) {
            alert('Please enter text to find.');
            return;
        }

        let text = $textarea.val();
        const regex = new RegExp(findText, 'g');
        text = text.replace(regex, replaceText);
        $textarea.val(text);
        updateStats();
    });

    // Replace all
    $('#replace-all-btn').click(function () {
        $('#replace-btn').click();
    });

    // Copy text
    $('#copy-btn').click(function () {
        const text = $textarea.val();
        if (text.trim() === '') {
            alert('No text to copy.');
            return;
        }

        navigator.clipboard.writeText(text).then(() => {
            alert('Text copied to clipboard!');
        }).catch(() => {
            alert('Failed to copy text.');
        });
    });

    // AI Suggestions (Placeholder)
    function generateSuggestions(text) {
        const suggestions = [];

        if (text.length > 100) {
            suggestions.push('✓ Your text is long enough for good readability.');
        }

        if (text.split(/\s+/).length > 50) {
            suggestions.push('💡 Consider breaking long paragraphs into smaller chunks.');
        }

        if (/\b[A-Z]{5,}\b/.test(text)) {
            suggestions.push('⚠️ Try to avoid using too many capital letters.');
        }

        if (text.split('.').length < 3) {
            suggestions.push('💭 Add more sentences for better clarity.');
        }

        return suggestions;
    }

    // Update suggestions
    function updateSuggestions() {
        const text = $textarea.val();
        const suggestions = generateSuggestions(text);

        if (suggestions.length === 0) {
            $('#suggestions-list').html('<div class="p-4 text-gray-600">Keep writing! More suggestions coming...</div>');
        } else {
            let html = '<div class="p-4 space-y-2">';
            suggestions.forEach(suggestion => {
                html += '<div class="text-sm text-gray-700 flex items-center"><span class="mr-2">→</span>' + suggestion + '</div>';
            });
            html += '</div>';
            $('#suggestions-list').html(html);
        }
    }

    // Event listeners
    $textarea.on('input', function () {
        updateStats();
        updateSuggestions();
    });

    // Initialize
    updateStats();
    updateSuggestions();
});
