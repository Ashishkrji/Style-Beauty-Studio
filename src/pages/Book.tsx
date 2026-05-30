import PageHero from '../components/ui/PageHero';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { useSearchParams } from 'react-router-dom';

type BookingFormData = {
  fullName: string;
  mobile: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

export default function Book() {
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get('service') || '';

  const { register, handleSubmit, formState: { errors } } = useForm<BookingFormData>({
    defaultValues: { service: defaultService }
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Booking Request:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="w-full bg-surface min-h-screen">
      <PageHero 
        title="Book an Appointment" 
        subtitle="Reserve Your Luxury Beauty Session"
        image="https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=2000"
      />
      
      <section className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 md:p-12 shadow-xl border-t-4 border-burgundy">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-playfair font-bold text-navy">Appointment Request</h2>
            <p className="font-poppins text-gray-500 mt-2">Fill in your details below and we will confirm your booking shortly.</p>
          </div>

          {isSuccess ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="font-playfair text-2xl font-bold text-navy mb-2">Request Submitted Successfully</h3>
              <p className="font-poppins text-gray-600 mb-8">Our team will contact you shortly on your provided mobile number to confirm the appointment.</p>
              <Button onClick={() => setIsSuccess(false)} variant="outline">Book Another</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 font-poppins">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-2">Full Name *</label>
                  <input 
                    {...register('fullName', { required: 'Name is required' })}
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                  />
                  {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-2">Mobile Number *</label>
                  <input 
                    {...register('mobile', { 
                      required: 'Mobile number is required',
                      pattern: { value: /^[0-9]{10}$/, message: 'Please enter a valid 10-digit number' }
                    })}
                    type="tel"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                  />
                  {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile.message}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-2">Email Address</label>
                  <input 
                    {...register('email', { 
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                    })}
                    type="email"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>

                {/* Service */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-2">Service Required *</label>
                  <select 
                    {...register('service', { required: 'Please select a service' })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors text-gray-700"
                  >
                    <option value="">Select a service</option>
                    <option value="Bridal Makeup">Bridal Makeup</option>
                    <option value="Pre-Bridal Package">Pre-Bridal Package</option>
                    <option value="Hair Styling & Color">Hair Styling & Color</option>
                    <option value="Skin Treatments">Skin Treatments</option>
                    <option value="Nail Services">Nail Services</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
                </div>

                {/* Preferred Date */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-2">Preferred Date *</label>
                  <input 
                    {...register('date', { required: 'Date is required' })}
                    type="date"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors text-gray-700"
                  />
                  {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
                </div>

                {/* Preferred Time */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-2">Preferred Time *</label>
                  <input 
                    {...register('time', { required: 'Time is required' })}
                    type="time"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors text-gray-700"
                  />
                  {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-navy mb-2">Additional Message</label>
                <textarea 
                  {...register('message')}
                  rows={4}
                  placeholder="Any specific requests or details..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
                ></textarea>
              </div>

              <div className="pt-4 text-center">
                <Button type="submit" size="lg" className="w-full md:w-auto px-12" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Book Appointment'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
