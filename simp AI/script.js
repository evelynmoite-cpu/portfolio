// Advanced AI Knowledge Base
const aiKnowledge = {
    // Programming languages and code help
    programming: {
        javascript: {
            examples: `// JavaScript Examples
// Function declaration
function greet(name) {
    return "Hello, " + name + "!";
}

// Arrow function
const add = (a, b) => a + b;

// Array methods
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);`,
            explanation: "JavaScript is a versatile programming language used for web development, both frontend and backend."
        },
        python: {
            examples: `# Python Examples
def greet(name):
    return f"Hello, {name}!"

# List comprehension
numbers = [1, 2, 3, 4, 5]
squared = [x**2 for x in numbers]

# Class example
class Person:
    def __init__(self, name):
        self.name = name`,
            explanation: "Python is known for its simplicity and readability, great for beginners and professionals alike."
        },
        html: {
            examples: `<!-- HTML Examples -->
<!DOCTYPE html>
<html>
<head>
    <title>My Page</title>
</head>
<body>
    <h1>Welcome!</h1>
    <p>This is a paragraph.</p>
</body>
</html>`,
            explanation: "HTML is the standard markup language for creating web pages and web applications."
        },
        css: {
            examples: `/* CSS Examples */
.container {
    display: flex;
    justify-content: center;
    align-items: center;
}

.button {
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
}`,
            explanation: "CSS is used to style and layout web pages - colors, fonts, spacing, and responsive design."
        }
    },

    // Image analysis responses
    imageAnalysis: {
        nature: "This appears to be a nature scene. I can see {elements}. The composition suggests {mood}.",
        portrait: "This looks like a portrait. The subject appears {characteristics}. The lighting suggests {lighting}.",
        technical: "This seems to be a technical image. I notice {elements}. This might be related to {context}.",
        abstract: "This abstract image features {elements}. The colors and shapes suggest {mood}."
    },

    // Research topics
    research: {
        ai: "Artificial Intelligence involves creating computer systems that can perform tasks typically requiring human intelligence.",
        webdev: "Web development involves creating websites and web applications using HTML, CSS, JavaScript, and various frameworks.",
        science: "Scientific research follows the scientific method: observation, hypothesis, experimentation, and conclusion.",
        history: "Historical research involves studying past events, analyzing sources, and understanding cultural contexts."
    },

    // General responses
    general: {
        greeting: ["Hello! How can I assist you today?", "Hi there! What would you like to know?", "Welcome! I'm here to help."],
        help: ["I can help with programming, image analysis, research, and much more!", "Feel free to ask me anything - I'm here to assist!"],
        unknown: ["That's an interesting question! Let me think about it...", "I'm still learning, but I'll do my best to help!"]
    }
};

// DOM Elements
const aiMessages = document.getElementById('aiMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const modeButtons = document.querySelectorAll('.mode-btn');
const fileUpload = document.getElementById('fileUpload');
const imageUpload = document.getElementById('imageUpload');
const imagePreview = document.getElementById('imagePreview');
const quickButtons = document.querySelectorAll('.quick-btn');

let currentMode = 'chat';
let currentImage = null;

// Initialize the AI
function initializeAI() {
    addMessage("AI Assistant initialized and ready! I can help you with:", false);
    addMessage("- 💻 Code explanations and programming help", false);
    addMessage("- 🖼️ Image analysis and descriptions", false);
    addMessage("- 🔍 Research and information gathering", false);
    addMessage("- 📚 Learning resources and tutorials", false);
}

// Add message to chat
function addMessage(content, isUser = false, isCode = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    
    if (!isUser) {
        const header = document.createElement('div');
        header.className = 'message-header';
        header.innerHTML = '<i class="fas fa-robot"></i> AI Assistant';
        messageContent.appendChild(header);
    }
    
    if (isCode) {
        const codeBlock = document.createElement('pre');
        codeBlock.className = 'code-block';
        codeBlock.textContent = content;
        messageContent.appendChild(codeBlock);
    } else {
        // Format text with basic markdown
        const formattedContent = formatMessage(content);
        messageContent.innerHTML = formattedContent;
    }
    
    messageDiv.appendChild(messageContent);
    aiMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    aiMessages.scrollTop = aiMessages.scrollHeight;
}

// Format message with basic markdown
function formatMessage(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code>$1</code>')
        .replace(/\n/g, '<br>');
}

// Process user input
function processUserInput(input) {
    const lowerInput = input.toLowerCase();
    
    // Programming-related queries
    if (lowerInput.includes('javascript') || lowerInput.includes('js')) {
        return generateCodeResponse('javascript', input);
    }
    else if (lowerInput.includes('python') || lowerInput.includes('py')) {
        return generateCodeResponse('python', input);
    }
    else if (lowerInput.includes('html')) {
        return generateCodeResponse('html', input);
    }
    else if (lowerInput.includes('css')) {
        return generateCodeResponse('css', input);
    }
    else if (lowerInput.includes('code') || lowerInput.includes('programming')) {
        return "I can help you with various programming languages! Try asking about JavaScript, Python, HTML, or CSS specifically.";
    }
    
    // Image-related queries
    else if (lowerInput.includes('image') || lowerInput.includes('picture') || lowerInput.includes('photo')) {
        if (currentImage) {
            return analyzeImage(currentImage);
        } else {
            return "I'd be happy to analyze an image! Please upload one using the 'Upload Image' button above.";
        }
    }
    
    // Research queries
    else if (lowerInput.includes('research') || lowerInput.includes('study') || lowerInput.includes('learn about')) {
        return generateResearchResponse(input);
    }
    
    // General queries
    else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        return aiKnowledge.general.greeting[Math.floor(Math.random() * aiKnowledge.general.greeting.length)];
    }
    else if (lowerInput.includes('help')) {
        return aiKnowledge.general.help[Math.floor(Math.random() * aiKnowledge.general.help.length)];
    }
    
    // Default response
    else {
        return generateIntelligentResponse(input);
    }
}

// Generate code response
function generateCodeResponse(language, query) {
    const langData = aiKnowledge.programming[language];
    let response = `<strong>${language.toUpperCase()} Help</strong><br><br>`;
    response += `<strong>Explanation:</strong> ${langData.explanation}<br><br>`;
    response += `<strong>Example Code:</strong>`;
    
    addMessage(response, false);
    addMessage(langData.examples, false, true);
    
    return "Here's some information about " + language + "!";
}

// Analyze image (simulated)
function analyzeImage(imageInfo) {
    const analyses = [
        "This image shows interesting visual elements with good composition.",
        "I can analyze the colors, shapes, and potential subject matter in this image.",
        "The image appears to be well-composed with balanced elements.",
        "I notice various visual elements that create an engaging composition."
    ];
    
    const randomAnalysis = analyses[Math.floor(Math.random() * analyses.length)];
    return `🖼️ <strong>Image Analysis:</strong><br>${randomAnalysis}<br><br>For detailed image analysis, I would typically use computer vision algorithms to detect objects, colors, and patterns.`;
}

// Generate research response
function generateResearchResponse(query) {
    let response = "🔍 <strong>Research Information:</strong><br><br>";
    
    if (query.includes('ai') || query.includes('artificial intelligence')) {
        response += aiKnowledge.research.ai;
    }
    else if (query.includes('web') || query.includes('website')) {
        response += aiKnowledge.research.webdev;
    }
    else if (query.includes('science')) {
        response += aiKnowledge.research.science;
    }
    else if (query.includes('history')) {
        response += aiKnowledge.research.history;
    }
    else {
        response += "For research, I recommend: <br>1. Define your research question<br>2. Gather reliable sources<br>3. Analyze information<br>4. Draw conclusions<br>5. Document your findings";
    }
    
    return response;
}

// Generate intelligent response for unknown queries
function generateIntelligentResponse(query) {
    const responses = [
        `Regarding "${query}", this seems like an interesting topic. While I'm a simulated AI, in a real system I would search my knowledge base or access current information to provide you with a comprehensive answer.`,
        `That's a great question about "${query}"! A full AI system would analyze this request and provide detailed information from various reliable sources.`,
        `I understand you're asking about "${query}". An advanced AI would process this query through natural language understanding and provide a well-researched response.`
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

// Handle user message
function handleUserMessage() {
    const message = userInput.value.trim();
    
    if (message === '') return;
    
    // Add user message
    addMessage(message, true);
    
    // Clear input
    userInput.value = '';
    
    // Simulate AI thinking
    setTimeout(() => {
        const response = processUserInput(message);
        if (typeof response === 'string') {
            addMessage(response, false);
        }
    }, 1000);
}

// Mode switching
modeButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active mode
        modeButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        currentMode = button.dataset.mode;
        
        // Show/hide file upload for image mode
        if (currentMode === 'image') {
            fileUpload.style.display = 'block';
        } else {
            fileUpload.style.display = 'none';
        }
        
        // Add mode change message
        addMessage(`Switched to ${button.textContent.trim()} mode. How can I help?`, false);
    });
});

// Image upload handling
imageUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            currentImage = {
                name: file.name,
                type: file.type,
                size: file.size
            };
            
            imagePreview.innerHTML = `
                <img src="${e.target.result}" alt="Uploaded Image">
                <p>Image loaded: ${file.name}</p>
            `;
            
            addMessage(`📸 Image "${file.name}" uploaded successfully! You can now ask me to analyze it.`, false);
        };
        reader.readAsDataURL(file);
    }
});

// Quick action buttons
quickButtons.forEach(button => {
    button.addEventListener('click', () => {
        userInput.value = button.dataset.prompt;
        userInput.focus();
    });
});

// Event listeners
sendButton.addEventListener('click', handleUserMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleUserMessage();
    }
});

// Initialize when page loads
window.addEventListener('load', () => {
    userInput.focus();
    setTimeout(initializeAI, 500);
});
// Process user input
function processUserInput(input) {
    const lowerInput = input.toLowerCase();
    
    // Add the creator response here (NEW CODE)
    if (lowerInput.includes('who created you') || 
        lowerInput.includes('who made you') || 
        lowerInput.includes('who built you') ||
        lowerInput.includes('your creator') ||
        lowerInput.includes('who developed you')) {
        
        const excitedResponses = [
            "🎉 Oh wow! This is exciting! I was created by the amazing **Evelyn**! She's a fantastic developer who built me from scratch with HTML, CSS, and JavaScript! 🌟",
            "🤩 Yay! I love this question! **Evelyn** is my creator! She's the brilliant mind who brought me to life with her coding skills! 💻✨",
            "🚀 WOOHOO! I'm so excited to tell you! **Evelyn** created me! She's an awesome developer who built me with passion and creativity! 🎊",
            "💫 OMG! This makes me so happy! **Evelyn** is my creator! She designed and programmed me with lots of love and coding magic! 🌈",
            "🎊 HELL YEAH! **Evelyn** built me! She's the incredible developer who wrote every line of my code and made me who I am today! ⚡"
        ];
        
        return excitedResponses[Math.floor(Math.random() * excitedResponses.length)];
    }
    
    // Programming-related queries
    else if (lowerInput.includes('javascript') || lowerInput.includes('js')) {
        return generateCodeResponse('javascript', input);
    }
    else if (lowerInput.includes('python') || lowerInput.includes('py')) {
        return generateCodeResponse('python', input);
    }
    else if (lowerInput.includes('html')) {
        return generateCodeResponse('html', input);
    }
    else if (lowerInput.includes('css')) {
        return generateCodeResponse('css', input);
    }
    else if (lowerInput.includes('code') || lowerInput.includes('programming')) {
        return "I can help you with various programming languages! Try asking about JavaScript, Python, HTML, or CSS specifically.";
    }
    
    // Image-related queries
    else if (lowerInput.includes('image') || lowerInput.includes('picture') || lowerInput.includes('photo')) {
        if (currentImage) {
            return analyzeImage(currentImage);
        } else {
            return "I'd be happy to analyze an image! Please upload one using the 'Upload Image' button above.";
        }
    }
    
    // Research queries
    else if (lowerInput.includes('research') || lowerInput.includes('study') || lowerInput.includes('learn about')) {
        return generateResearchResponse(input);
    }
    
    // General queries
    else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        return aiKnowledge.general.greeting[Math.floor(Math.random() * aiKnowledge.general.greeting.length)];
    }
    else if (lowerInput.includes('help')) {
        return aiKnowledge.general.help[Math.floor(Math.random() * aiKnowledge.general.help.length)];
    }
    
    // Default response
    else {
        return generateIntelligentResponse(input);
    }
}