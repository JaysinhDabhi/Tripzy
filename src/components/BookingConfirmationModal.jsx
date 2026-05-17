import { useState } from 'react';
import { IconCheck } from './Icons';
import { bookingWorkflow } from '../agents/antiGravity/workflows/bookingWorkflow';
import { useTripStore } from '../store/useTripStore';

export default function BookingConfirmationModal({ isOpen, onClose, bookingContext }) {
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [step, setStep] = useState('input'); // input | success
  const [loading, setLoading] = useState(false);
  const store = useTripStore();

  const formatCurrency = (n) => 
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);

  const simulateCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Check if user is logged in (mock)
    if (!store.user) {
      // For demo purposes, we will bypass strict auth requirement here
      // and just use the provided phone number to trigger the SMS workflow
      store.addAgentLog(`[Agent] Proceeding with guest checkout for ${phone}`);
    }

    // Trigger Anti Gravity Agent Booking Workflow
    const success = await bookingWorkflow.confirmBooking(phone);
    
    setLoading(false);
    if (success) {
      setStep('success');
    } else {
      // In a real app, handle failure gracefully
      alert("Booking failed. Please check the Agent Console logs.");
    }
  };

  if (!isOpen || !bookingContext) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
      
      <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 animate-slide-down">
        {step === 'input' ? (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">Complete your booking</h2>
              <button onClick={onClose} className="p-2 rounded-lg text-slate-500 hover:bg-slate-100">&times;</button>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Enter your contact details. The Anti Gravity Agent will dispatch your formal confirmation and direct booking link via SMS.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6 text-sm text-slate-700">
               <p><strong>Destination:</strong> {store.selectedDestination?.name || 'Unknown'}</p>
               <p><strong>Hotel:</strong> {bookingContext.hotel}</p>
               <p><strong>Total Budget:</strong> {formatCurrency(bookingContext.total)}</p>
            </div>

            <form onSubmit={simulateCheckout} className="space-y-4">
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number (For SMS Agent)</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 text-slate-800"
                    placeholder="e.g. 9876543210"
                  />
               </div>
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 text-slate-800"
                    placeholder="name@example.com"
                  />
               </div>

               <div className="pt-2 flex gap-3">
                  <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 transition-colors">Cancel</button>
                  <button type="submit" disabled={loading} className="flex-1 bg-brand-dark text-white py-3 rounded-lg font-bold hover:bg-slate-800 disabled:opacity-50 shadow-md transition-colors">
                    {loading ? 'Agent Processing...' : 'Confirm Trip'}
                  </button>
               </div>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <IconCheck className="w-6 h-6 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Trip Confirmed!</h2>
            <p className="text-sm text-slate-600 mb-6">Agent has dispatched SMS & Email automatically.</p>
            
            <div className="bg-slate-100 border border-slate-200 rounded-lg p-5 text-left text-sm text-slate-800 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-slate-400"></div>
                <p className="text-xs font-bold text-slate-400 uppercase mb-2">Mockup: SMS Message Dispatched</p>
                <div className="space-y-2 font-mono text-xs">
                    <p><strong>Hi there!</strong> Your Tripzy summary is ready.</p>
                    <p><strong>Destination:</strong> {store.selectedDestination?.name || 'Unknown'}</p>
                    <p><strong>Dates:</strong> {bookingContext.dateFrom} to {bookingContext.dateTo} ({store.days} days)</p>
                    <p><strong>Guests:</strong> {store.guests}</p>
                    <hr className="border-slate-300 my-2" />
                    <p><strong>Hotel:</strong> {bookingContext.hotel}</p>
                    <p><strong>Est Budget:</strong> {formatCurrency(bookingContext.total)}</p>
                    <p className="mt-2 text-primary-600 font-bold">Apply Deal Link: https://booking.tripzy/c/{Math.random().toString(36).substr(2, 6)}</p>
                </div>
            </div>

            <button onClick={onClose} className="mt-6 w-full py-2.5 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors">Close</button>
          </div>
        )}
      </div>
    </div>
  );
}
