import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useCart } from '@/contexts/cart-context';
import { CheckCircle, Smartphone } from 'lucide-react';

export const Checkout = () => {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [showPaymentInstructions, setShowPaymentInstructions] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsProcessing(false);
    setShowPaymentInstructions(true);
  };

  if (items.length === 0 && !orderComplete && !showPaymentInstructions) {
    navigate('/cart');
    return null;
  }

  if (orderComplete) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">Payment Confirmation Received!</h1>
          <p className="text-muted-foreground mb-6">
            Thank you for your order. We will confirm your payment and process your order within 24 hours.
            You will receive a confirmation email shortly.
          </p>
          <p className="text-sm text-muted-foreground">
            Redirecting to homepage...
          </p>
        </div>
      </div>
    );
  }

  const shippingCost = 25.00;
  const tax = total * 0.08;
  const finalTotal = total + shippingCost + tax;

  if (showPaymentInstructions && !orderComplete) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6 flex justify-center">
            <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center">
              <Smartphone className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4 text-center">Mobile Money Payment</h1>
          <p className="text-muted-foreground mb-8 text-center">
            Complete your order by sending payment via Mobile Money to the number below
          </p>

          <div className="bg-secondary/20 border border-border rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">Order Summary</h2>
            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.product.name} x {item.quantity}
                  </span>
                  <span className="font-medium text-foreground">
                    GH₵{(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium text-foreground">GH₵{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium text-foreground">GH₵{shippingCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax</span>
                <span className="font-medium text-foreground">GH₵{tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-border pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="text-lg font-bold text-foreground">Total Amount</span>
                  <span className="text-2xl font-bold text-primary">
                    GH₵{finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background border border-border rounded-lg p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-foreground mb-3">Payment Instructions</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Please send payment to any of the following Mobile Money numbers:
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-secondary/20 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-foreground">MTN Mobile Money</span>
                  <span className="text-xs bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 px-2 py-1 rounded">MTN</span>
                </div>
                <p className="text-2xl font-bold text-foreground">0XX XXX XXXX</p>
                <p className="text-sm text-muted-foreground mt-1">Name: Calista Beauty Store</p>
              </div>

              <div className="bg-secondary/20 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-foreground">Vodafone Cash</span>
                  <span className="text-xs bg-red-500/20 text-red-700 dark:text-red-400 px-2 py-1 rounded">Vodafone</span>
                </div>
                <p className="text-2xl font-bold text-foreground">0XX XXX XXXX</p>
                <p className="text-sm text-muted-foreground mt-1">Name: Calista Beauty Store</p>
              </div>

              <div className="bg-secondary/20 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-foreground">AirtelTigo Money</span>
                  <span className="text-xs bg-blue-500/20 text-blue-700 dark:text-blue-400 px-2 py-1 rounded">AirtelTigo</span>
                </div>
                <p className="text-2xl font-bold text-foreground">0XX XXX XXXX</p>
                <p className="text-sm text-muted-foreground mt-1">Name: Calista Beauty Store</p>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <h4 className="font-semibold text-foreground mb-2">Important:</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Send exactly <span className="font-bold text-foreground">GH₵{finalTotal.toFixed(2)}</span></li>
                <li>• Use reference: <span className="font-mono font-bold text-foreground">ORDER-{Date.now().toString().slice(-6)}</span></li>
                <li>• After payment, we will confirm your order via email/SMS</li>
                <li>• Your order will be processed within 24 hours of payment confirmation</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => {
                  setOrderComplete(true);
                  clearCart();
                  setTimeout(() => navigate('/'), 3000);
                }}
                size="lg"
                className="flex-1"
              >
                I've Sent Payment
              </Button>
              <Button
                onClick={() => setShowPaymentInstructions(false)}
                variant="outline"
                size="lg"
                className="flex-1"
              >
                Go Back
              </Button>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Need help? Contact us at support@calistabeauty.com or call +233 XX XXX XXXX
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-background border border-border rounded-lg p-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  Delivery Information
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : 'Proceed to Payment'}
              </Button>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-secondary/20 border border-border rounded-lg p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-foreground mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.product.name} x {item.quantity}
                    </span>
                    <span className="font-medium text-foreground">
                      GH₵{(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">GH₵{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium text-foreground">GH₵{shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="font-medium text-foreground">GH₵{tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between">
                    <span className="text-base font-semibold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-foreground">
                      GH₵{finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
