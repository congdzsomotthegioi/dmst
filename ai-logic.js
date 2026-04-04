// ⚠️  CẤU HÌNH API KEY GEMINI
// 1. Truy cập: https://makersuite.google.com/app/apikey
// 2. Tạo API key mới
// 3. Thay thế "YOUR_GEMINI_API_KEY" bằng API key thật của bạn
// ⚠️  QUAN TRỌNG: KHÔNG commit API key lên GitHub!
const API_KEY = "AIzaSyCMLDBlG3eqDm9OmF_atsVFtKz33YTPCw4"; // ⚠️  THAY THẾ BẰNG API KEY THỰC TẾ CỦA BẠN

// 1. Tự động tạo giao diện nút và khung chat khi load trang
const chatContainer = document.getElementById('ai-chat-container');
if (!chatContainer) {
    console.error('Chat container element not found');
} else {
    chatContainer.innerHTML = `
    <button onclick="toggleChat()" class="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all z-50 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
    </button>

    <div id="chat-window" class="fixed bottom-24 right-6 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col overflow-hidden transition-all duration-300 transform scale-0 origin-bottom-right" style="display:none; height: 500px;">
        <div class="bg-blue-600 p-4 text-white flex justify-between items-center font-bold">
            <span>Trợ lý AI tư vấn</span>
            <button onclick="toggleChat()" class="hover:text-blue-200">✕</button>
        </div>
        <div id="chat-messages" class="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 flex flex-col">
            <div class="bg-white p-3 rounded-lg shadow-sm border text-sm self-start max-w-[85%]">
                Chào bạn! Tôi có thể giúp gì cho bạn tại trang web này?
            </div>
        </div>
        <div class="p-4 border-t flex gap-2 bg-white">
            <input type="text" id="user-input" placeholder="Hỏi AI..." class="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500">
            <button onclick="sendMessage()" id="send-btn" class="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition">Gửi</button>
        </div>
        <div id="ai-chat-container"></div>
    </div>
`;
}

// 2. Các hàm xử lý
function toggleChat() {
    const chat = document.getElementById('chat-window');
    if (chat.style.display === 'none') {
        chat.style.display = 'flex';
        setTimeout(() => chat.style.transform = 'scale(1)', 10);
    } else {
        chat.style.transform = 'scale(0)';
        setTimeout(() => chat.style.display = 'none', 300);
    }
}

async function sendMessage() {
    const input = document.getElementById('user-input');
    const messagesContainer = document.getElementById('chat-messages');
    const sendBtn = document.getElementById('send-btn');

    if (!input || !messagesContainer || !sendBtn) {
        console.error('Required DOM elements not found');
        return;
    }

    const text = input.value.trim();

    // Sanitize input - remove potentially harmful characters
    const sanitizedText = text.replace(/[<>]/g, '').substring(0, 500); // Limit to 500 chars

    if (!sanitizedText) return;

    if (sendBtn.disabled) return; // Prevent multiple simultaneous requests

    if (API_KEY === "AIzaSyCMLDBlG3eqDm9OmF_atsVFtKz33YTPCw4" || !API_KEY || API_KEY.length < 20) {
        const tempId = Date.now();
        messagesContainer.innerHTML += `<div class="bg-blue-100 text-blue-800 p-3 rounded-lg text-sm self-end max-w-[85%]">${sanitizedText}</div>`;
        input.value = '';
        messagesContainer.innerHTML += `<div class="bg-red-100 text-red-800 p-3 rounded-lg text-sm self-start max-w-[85%]">⚠️ Vui lòng cấu hình API Key Gemini hợp lệ trong file ai-logic.js trước khi sử dụng chat.</div>`;
        setTimeout(() => {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }, 10);
        return;
    }

    messagesContainer.innerHTML += `<div class="bg-blue-100 text-blue-800 p-3 rounded-lg text-sm self-end max-w-[85%]">${sanitizedText}</div>`;
    input.value = '';
    // Scroll to bottom after adding user message
    setTimeout(() => {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 10);

    sendBtn.disabled = true;
    const tempId = Date.now();
    messagesContainer.innerHTML += `<div id="${tempId}" class="bg-white p-3 rounded-lg border text-xs italic text-gray-400 self-start">AI đang suy nghĩ...</div>`;

    try {
        // Add timeout to prevent hanging requests
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `Bạn là trợ lý ảo của trang web "Sản Phẩm Tuyệt Vời" - một giải pháp công nghệ hoàn hảo cho cuộc sống.
                        Hãy tư vấn khách hàng một cách lịch sự, chuyên nghiệp và ngắn gọn dựa trên thông tin sau:
                        - Sản phẩm: Giải pháp công nghệ với tốc độ vượt trội, an toàn tuyệt đối, thiết kế tinh tế
                        - Ưu điểm: Tiết kiệm thời gian, bảo mật cao, dễ sử dụng cho mọi lứa tuổi
                        - Khuyến mãi: Giảm giá đặc biệt cho khách hàng mới

                        Câu hỏi của khách: ${sanitizedText}`
                    }]
                }]
            }),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();
        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content || !data.candidates[0].content.parts || !data.candidates[0].content.parts[0]) {
            throw new Error('Invalid API response structure');
        }
        const aiResponse = data.candidates[0].content.parts[0].text;
        const tempElement = document.getElementById(tempId);
        if (tempElement) {
            tempElement.remove();
        }
        messagesContainer.innerHTML += `<div class="bg-white p-3 rounded-lg shadow-sm border text-sm self-start max-w-[85%]"><b>AI:</b> ${aiResponse}</div>`;
    } catch (error) {
        console.error('Chat error:', error);
        const tempElement = document.getElementById(tempId);
        let errorMessage = "Lỗi kết nối AI. Vui lòng thử lại.";

        if (error.message.includes('API request failed with status 400')) {
            errorMessage = "Lỗi yêu cầu API. Vui lòng kiểm tra API key.";
        } else if (error.message.includes('API request failed with status 403')) {
            errorMessage = "API key không hợp lệ hoặc bị từ chối truy cập.";
        } else if (error.message.includes('API request failed with status 429')) {
            errorMessage = "Quá nhiều yêu cầu. Vui lòng chờ một chút rồi thử lại.";
        } else if (error.message.includes('API request failed with status 500')) {
            errorMessage = "Lỗi máy chủ AI. Vui lòng thử lại sau.";
        } else if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
            errorMessage = "Lỗi kết nối mạng. Vui lòng kiểm tra internet.";
        } else if (error.message.includes('Invalid API response')) {
            errorMessage = "Phản hồi từ AI không hợp lệ. Vui lòng thử lại.";
        } else if (error.name === 'AbortError') {
            errorMessage = "Yêu cầu bị timeout. Vui lòng thử lại.";
        }

        if (tempElement) {
            tempElement.innerText = errorMessage;
        } else {
            messagesContainer.innerHTML += `<div class="bg-red-100 text-red-800 p-3 rounded-lg text-sm self-start max-w-[85%]">${errorMessage}</div>`;
        }
    } finally {
        sendBtn.disabled = false;
        // Scroll to bottom after response
        setTimeout(() => {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }, 10);
    }
}

// Lắng nghe phím Enter
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'user-input') {
        sendMessage();
    }
});

// Ensure DOM is loaded before initializing
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeChat);
} else {
    initializeChat();
}

function initializeChat() {
    const chatContainer = document.getElementById('ai-chat-container');
    if (!chatContainer) {
        console.error('Chat container not found');
        return;
    }
    // Chat UI is already created in the HTML above
}