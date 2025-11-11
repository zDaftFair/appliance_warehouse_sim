
import React, { useState, useEffect, useRef } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'support';
}

const ContactSupportScreen: React.FC = () => {
    useEffect(() => {
        document.title = "Contact IT Support";
    }, []);

    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: "Hello! How can I help you with the SIM system today?", sender: 'support' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim() === '') return;

        const newUserMessage: Message = {
            id: Date.now(),
            text: inputValue,
            sender: 'user'
        };
        setMessages(prev => [...prev, newUserMessage]);
        setInputValue('');
        setIsTyping(true);

        setTimeout(() => {
            const supportResponse: Message = {
                id: Date.now() + 1,
                text: "Thank you for your message. An IT support specialist has been notified and will join the chat shortly. Please provide any relevant details or error messages.",
                sender: 'support'
            };
            setIsTyping(false);
            setMessages(prev => [...prev, supportResponse]);
        }, 1500);
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header type="page" />
            <main className="flex-grow p-8">
                <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-lg">
                    <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-4">Contact IT Support</h1>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        
                        {/* Left Side: Contact Info */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-2xl font-semibold text-blue-700 mb-3">IT Department</h2>
                                <div className="space-y-2 text-gray-600">
                                    <p><span className="font-medium">Carlie Davis</span> (Manager)</p>
                                    <p>Tony Barlett</p>
                                    <p>Meredith Parks</p>
                                </div>
                            </div>
                            <div>
                                <h2 className="text-2xl font-semibold text-red-700 mb-3">For System Emergencies</h2>
                                <p className="text-lg text-gray-800 font-bold">Call x555-1234</p>
                                <p className="text-sm text-gray-500 mt-1">Live chat is for non-critical issues only.</p>
                            </div>
                        </div>

                        {/* Right Side: Chat Window */}
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Live Chat</h2>
                            <div className="flex flex-col h-[500px] bg-slate-50 p-4 rounded-md border">
                                <div className="flex-grow space-y-4 overflow-y-auto pr-2">
                                    {messages.map((msg) => (
                                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-xl ${msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
                                                {msg.text}
                                            </div>
                                        </div>
                                    ))}
                                    {isTyping && (
                                        <div className="flex justify-start">
                                            <div className="bg-gray-200 text-gray-800 rounded-xl px-4 py-2">
                                                <span className="animate-pulse">...</span>
                                            </div>
                                        </div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>
                                <form onSubmit={handleSendMessage} className="mt-4 flex items-center">
                                    <input
                                        type="text"
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                        className="flex-grow px-3 py-2 bg-white border border-gray-300 rounded-l-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Type your message..."
                                        aria-label="Chat message input"
                                    />
                                    <button 
                                        type="submit" 
                                        className="px-4 py-2 text-white bg-blue-600 rounded-r-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 disabled:bg-blue-400"
                                        disabled={!inputValue.trim()}
                                        aria-label="Send chat message"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                                        </svg>
                                    </button>
                                </form>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ContactSupportScreen;
