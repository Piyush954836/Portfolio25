import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    // ---------------------------------------------------------
    // REPLACE THESE WITH YOUR ACTUAL EMAILJS KEYS
    // Sign up at https://www.emailjs.com/ (It's free)
    // ---------------------------------------------------------
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, {
        publicKey: PUBLIC_KEY,
      })
      .then(
        () => {
          setLoading(false);
          setStatus("success");
          form.current.reset(); // Clear form on success
          setTimeout(() => setStatus(null), 5000); // Hide message after 5 sec
        },
        (error) => {
          setLoading(false);
          setStatus("error");
          console.error("FAILED...", error.text);
        }
      );
  };

  return (
    <section id="contact" className="py-20 bg-surface/30">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Let's Work Together</h2>
        <p className="text-secondary mb-8">
          Have a project in mind? Looking to hire? Send me a message and I'll get back to you shortly.
        </p>
        
        <form ref={form} onSubmit={sendEmail} className="space-y-4 text-left">
          {/* Name Input */}
          <div>
             <input 
                type="text" 
                name="user_name" // Required for EmailJS
                required
                placeholder="Your Name" 
                className="w-full bg-background border border-white/10 p-4 rounded-lg focus:outline-none focus:border-primary transition-colors text-white" 
             />
          </div>

          {/* Email Input */}
          <div>
            <input 
                type="email" 
                name="user_email" // Required for EmailJS
                required
                placeholder="Your Email" 
                className="w-full bg-background border border-white/10 p-4 rounded-lg focus:outline-none focus:border-primary transition-colors text-white" 
            />
          </div>

          {/* Message Input */}
          <div>
            <textarea 
                name="message" // Required for EmailJS
                required
                placeholder="Message" 
                rows="5" 
                className="w-full bg-background border border-white/10 p-4 rounded-lg focus:outline-none focus:border-primary transition-colors text-white resize-none"
            ></textarea>
          </div>

          {/* Submit Button with Loading State */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-primary text-background font-bold py-4 rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
                <>
                    <Loader2 size={20} className="animate-spin" />
                    Sending...
                </>
            ) : (
                <>
                    Send Message
                    <Send size={18} />
                </>
            )}
          </button>

          {/* Success/Error Messages */}
          {status === "success" && (
            <div className="flex items-center gap-2 text-green-400 bg-green-400/10 p-3 rounded-lg text-sm">
                <CheckCircle size={18} />
                <span>Message sent successfully! I'll get back to you soon.</span>
            </div>
          )}
          
          {status === "error" && (
            <div className="flex items-center gap-2 text-red-400 bg-red-400/10 p-3 rounded-lg text-sm">
                <AlertCircle size={18} />
                <span>Something went wrong. Please try again later.</span>
            </div>
          )}

        </form>
      </div>
    </section>
  );
};

export default Contact;