import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export default function ContactForm() {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');

        // Get form data
        const form = e.target as HTMLFormElement;
        const name = (form.elements.namedItem('name') as HTMLInputElement).value;
        const hotel = (form.elements.namedItem('hotel') as HTMLInputElement).value;
        const phone = (form.elements.namedItem('phone') as HTMLInputElement).value;

        // Construct mailto link
        const subject = encodeURIComponent(`Nexrova Demo Request: ${hotel}`);
        const body = encodeURIComponent(
            `Name: ${name}
Hotel Name: ${hotel}
WhatsApp Number: ${phone}

Requested via Nexrova Website.`
        );

        const mailtoLink = `mailto:nexrovatech@gmail.com?subject=${subject}&body=${body}`;

        // Open mailto link
        window.location.href = mailtoLink;

        setTimeout(() => {
            setStatus('success');
        }, 1000);
    };

    if (status === 'success') {
        return (
            <div className="bg-green-50 rounded-2xl p-8 text-center border border-green-100 h-full flex flex-col items-center justify-center min-h-[400px]">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                    <CheckCircle size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Started!</h3>
                <p className="text-gray-600">
                    Your email client should have opened. Please hit send to complete your request.
                </p>
                <button onClick={() => setStatus('idle')} className="mt-4 text-sm text-whatsapp-green font-bold underline">
                    Submit another request
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Request a Demo</h3>

            <div className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-whatsapp-green focus:ring-2 focus:ring-whatsapp-green/20 outline-none transition-all"
                        placeholder="John Owner"
                    />
                </div>

                <div>
                    <label htmlFor="hotel" className="block text-sm font-medium text-gray-700 mb-1">Hotel Name</label>
                    <input
                        type="text"
                        id="hotel"
                        name="hotel"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-whatsapp-green focus:ring-2 focus:ring-whatsapp-green/20 outline-none transition-all"
                        placeholder="Grand Palace Hotel"
                    />
                </div>

                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-whatsapp-green focus:ring-2 focus:ring-whatsapp-green/20 outline-none transition-all"
                        placeholder="+91 98765 43210"
                    />
                </div>

                <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full mt-6 bg-whatsapp-green hover:bg-whatsapp-dark text-white font-bold py-4 rounded-lg shadow-lg shadow-whatsapp-green/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {status === 'submitting' ? (
                        'Opening Mail...'
                    ) : (
                        <>Schedule Demo <Send size={18} /></>
                    )}
                </button>
            </div>
        </form>
    );
}
