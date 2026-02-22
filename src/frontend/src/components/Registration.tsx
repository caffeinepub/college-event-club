import { useState } from 'react';
import { useRegistration } from '../hooks/useRegistration';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, CheckCircle2, QrCode, CreditCard } from 'lucide-react';
import { toast } from 'sonner';
import PaymentScanner from './PaymentScanner';
import { PaymentMethod } from '../backend';

export default function Registration() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
  });
  const [showPayment, setShowPayment] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  const [paymentVerified, setPaymentVerified] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const { mutate: register, isPending } = useRegistration();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.department) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    // Show payment step
    setShowPayment(true);
  };

  const handlePaymentSubmit = () => {
    if (!transactionId.trim()) {
      toast.error('Please enter or scan a transaction ID');
      return;
    }

    register(
      {
        ...formData,
        paymentMethod: PaymentMethod.QRCode,
        transactionId,
      },
      {
        onSuccess: () => {
          toast.success('Registration successful! Payment verification pending.');
          setFormData({ name: '', email: '', phone: '', department: '' });
          setTransactionId('');
          setPaymentVerified(false);
          setShowPayment(false);
          setShowScanner(false);
        },
        onError: () => {
          toast.error('Registration failed. Please try again.');
        },
      }
    );
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleScanComplete = (scannedId: string) => {
    setTransactionId(scannedId);
    setPaymentVerified(true);
    setShowScanner(false);
    toast.success('Transaction ID scanned successfully!');
  };

  if (showPayment) {
    return (
      <section id="registration" className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
              Payment Verification
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-chart-1 to-chart-2 mx-auto rounded-full"></div>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              Complete payment of ₹20 registration fee
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-2xl p-8 border border-border shadow-lg space-y-6">
              {/* Payment QR Code */}
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  Scan to Pay ₹20
                </h3>
                <div className="flex justify-center mb-4">
                  <div className="bg-white p-4 rounded-xl shadow-lg">
                    <img
                      src="/assets/generated/payment-qr.dim_300x300.png"
                      alt="Payment QR Code"
                      className="w-64 h-64"
                    />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Scan this QR code with any UPI app to complete payment
                </p>
              </div>

              {/* Transaction ID Input */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="transactionId" className="text-foreground">
                    Transaction ID / UPI Reference Number *
                  </Label>
                  <Input
                    id="transactionId"
                    name="transactionId"
                    type="text"
                    value={transactionId}
                    onChange={(e) => setTransactionId(e.target.value)}
                    placeholder="Enter transaction ID from payment confirmation"
                    className="mt-2 bg-background border-border focus:border-chart-1"
                    required
                  />
                </div>

                {/* Scanner Toggle */}
                {!showScanner && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowScanner(true)}
                    className="w-full border-chart-1 text-chart-1 hover:bg-chart-1/10"
                  >
                    <QrCode className="w-5 h-5 mr-2" />
                    Scan Transaction ID from Receipt
                  </Button>
                )}

                {/* Payment Scanner */}
                {showScanner && (
                  <div className="border border-border rounded-xl p-4 bg-background">
                    <PaymentScanner
                      onScanComplete={handleScanComplete}
                      onCancel={() => setShowScanner(false)}
                    />
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowPayment(false);
                    setTransactionId('');
                    setPaymentVerified(false);
                    setShowScanner(false);
                  }}
                  className="flex-1"
                  disabled={isPending}
                >
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={handlePaymentSubmit}
                  disabled={isPending || !transactionId.trim()}
                  className="flex-1 bg-gradient-to-r from-chart-1 to-chart-2 hover:from-chart-1/90 hover:to-chart-2/90 text-white font-semibold"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5 mr-2" />
                      Complete Registration
                    </>
                  )}
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center">
                Your registration will be confirmed once payment is verified by our team
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="registration" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Register for Competition
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-chart-1 to-chart-2 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Registration Fee: ₹20 per participant
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 border border-border shadow-lg">
            <div className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-foreground">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="mt-2 bg-background border-border focus:border-chart-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-foreground">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@iit.ac.in"
                  className="mt-2 bg-background border-border focus:border-chart-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-foreground">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="mt-2 bg-background border-border focus:border-chart-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="department" className="text-foreground">
                  Department *
                </Label>
                <Input
                  id="department"
                  name="department"
                  type="text"
                  value={formData.department}
                  onChange={handleChange}
                  placeholder="e.g., Computer Science, Mechanical, etc."
                  className="mt-2 bg-background border-border focus:border-chart-1"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-chart-1 to-chart-2 hover:from-chart-1/90 hover:to-chart-2/90 text-white font-semibold py-6 text-lg"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Proceed to Payment
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
