import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const knowledgeBase = {
  services: {
    keywords: ['service', 'services', 'care', 'help', 'offer', 'provide', 'what do you'],
    response: "We offer comprehensive home healthcare services including:\n\n• Personal Care - assistance with daily activities\n• Home Nursing - professional medical care\n• Companionship - social interaction and support\n• Respite Support - temporary relief for family caregivers\n\nWould you like to know more about any specific service?"
  },
  locations: {
    keywords: ['location', 'where', 'area', 'serve', 'city', 'cities', 'richmond', 'markham', 'hamilton'],
    response: "We proudly serve three communities in Ontario:\n\n• Richmond Hill\n• Markham\n• Hamilton\n\nWe provide in-home care services throughout these areas."
  },
  contact: {
    keywords: ['contact', 'reach', 'call', 'email', 'phone', 'talk', 'speak'],
    response: "You can reach us at:\n\n📧 Email: info@winihealthcare.com\n📞 Phone: (416) 555-1234\n\nOffice Hours:\nMonday-Friday: 8:00 AM - 6:00 PM\nSaturday: 9:00 AM - 4:00 PM\n\nFor emergencies, call 911."
  },
  careers: {
    keywords: ['job', 'career', 'work', 'hiring', 'employment', 'position', 'apply'],
    response: "We're always looking for compassionate healthcare professionals! We have openings for:\n\n• Registered Nurses (RN)\n• Personal Support Workers (PSW)\n• Home Care Coordinators\n• Physiotherapists\n• And more!\n\nVisit our Careers page or email careers@winihealthcare.com to apply."
  },
  hours: {
    keywords: ['hours', 'open', 'time', 'schedule', 'when'],
    response: "Our office hours are:\n\nMonday - Friday: 8:00 AM - 6:00 PM\nSaturday: 9:00 AM - 4:00 PM\nSunday: Closed\n\nFor emergencies, call 911."
  },
  pricing: {
    keywords: ['cost', 'price', 'pricing', 'fee', 'charge', 'payment', 'insurance'],
    response: "Pricing varies based on the type and frequency of care needed. We work with most insurance providers and offer flexible payment options.\n\nFor a personalized quote, please contact us or request a free assessment."
  },
  assessment: {
    keywords: ['assessment', 'consultation', 'evaluate', 'meeting', 'visit'],
    response: "We offer free in-home assessments to understand your care needs and create a personalized care plan.\n\nTo schedule an assessment, please contact us through our website or call (416) 555-1234."
  }
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm the Wini Health Care assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    for (const [, category] of Object.entries(knowledgeBase)) {
      if (category.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return category.response;
      }
    }
    
    return "I'm not sure about that specific question. For detailed information, I'd recommend:\n\n• Visiting our Contact page to send us a message\n• Calling us at (416) 555-1234\n• Emailing info@winihealthcare.com\n\nOur team will be happy to help with your specific inquiry!";
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: findResponse(inputValue),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-secondary text-secondary-foreground shadow-lg hover:bg-secondary/90 hover:scale-110 transition-all duration-300"
          aria-label="Open chat"
        >
          <MessageCircle size={28} strokeWidth={1.5} />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 z-50 w-[380px] h-[600px] flex flex-col bg-background border-border shadow-2xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary p-4 flex items-center justify-between rounded-t-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <MessageCircle size={24} strokeWidth={1.5} className="text-secondary" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-ui">Wini Assistant</h3>
                <p className="text-white text-xs opacity-90">Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
              aria-label="Close chat"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.sender === 'user'
                      ? 'bg-secondary text-secondary-foreground'
                      : 'bg-background text-foreground border border-border'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-4 py-2 border-t border-border bg-background">
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => {
                  setInputValue('What services do you offer?');
                  setTimeout(handleSend, 100);
                }}
                className="text-xs bg-muted text-foreground px-3 py-1 rounded-full hover:bg-muted/80 transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => {
                  setInputValue('Where are you located?');
                  setTimeout(handleSend, 100);
                }}
                className="text-xs bg-muted text-foreground px-3 py-1 rounded-full hover:bg-muted/80 transition-colors"
              >
                Locations
              </button>
              <button
                onClick={() => {
                  setInputValue('How can I contact you?');
                  setTimeout(handleSend, 100);
                }}
                className="text-xs bg-muted text-foreground px-3 py-1 rounded-full hover:bg-muted/80 transition-colors"
              >
                Contact
              </button>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border bg-background rounded-b-lg">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 bg-muted border border-border rounded-full text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <Button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="bg-secondary text-secondary-foreground rounded-full w-10 h-10 p-0 hover:bg-secondary/90 disabled:opacity-50"
                aria-label="Send message"
              >
                <Send size={18} strokeWidth={1.5} />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}
