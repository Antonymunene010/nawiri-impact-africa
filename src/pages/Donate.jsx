import { useState, useEffect } from 'react';
import { Heart, CreditCard, ShieldCheck, CheckCircle, RefreshCw } from 'lucide-react';

export default function Donate() {
  const [frequency, setFrequency] = useState('one-time');
  const [currency, setCurrency] = useState('KES');
  const [amount, setAmount] = useState('1000');
  const [customAmount, setCustomAmount] = useState('');
  const [method, setMethod] = useState('mpesa');

  // Form states
  const [phone, setPhone] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Payment states
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, processing, success, error
  const [timer, setTimer] = useState(10);
  const [reference, setReference] = useState('');

  const kesPresets = ['500', '1000', '2500', '5000'];
  const usdPresets = ['10', '25', '50', '100'];
  const presets = currency === 'KES' ? kesPresets : usdPresets;

  useEffect(() => {
    let interval;
    if (status === 'processing' && method === 'mpesa' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0 && status === 'processing') {
      // Complete M-Pesa STK push simulation
      setStatus('success');
      setProcessing(false);
      setReference('MPX-' + Math.floor(100000 + Math.random() * 900000));
    }
    return () => clearInterval(interval);
  }, [status, timer, method]);

  const handlePresetClick = (val) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomChange = (e) => {
    setCustomAmount(e.target.value);
    setAmount('');
  };

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    const finalAmount = amount || customAmount;
    if (!finalAmount) return;

    if (method === 'mpesa' && !phone) return;
    if (method === 'card' && (!cardName || !cardNumber || !cardExpiry || !cardCvv)) return;

    setProcessing(true);
    setStatus('processing');

    if (method === 'mpesa') {
      setTimer(6);
    } else {
      // Simulate Card Processing spinner
      setTimeout(() => {
        setStatus('success');
        setProcessing(false);
        setReference('CRD-' + Math.floor(100000 + Math.random() * 900000));
      }, 3000);
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setProcessing(false);
    setTimer(10);
    setReference('');
    setPhone('');
    setCardName('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
  };

  const displayAmount = amount || customAmount;

  return (
    <div className="donate-page animate-fade-in">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Support Nawiri Impact Africa</h1>
          <p className="page-header-desc">
            Directly fund climate resilience, clean water access, and local leadership in Kenya.
          </p>
        </div>
      </section>

      {/* Main Donation Container */}
      <section className="section bg-white">
        <div className="container max-w-700">
          <div className="card donation-main-card">
            {status !== 'success' ? (
              <form onSubmit={handleDonateSubmit} className="donation-form">
                {/* Frequency Select */}
                <div className="frequency-toggle-container mb-lg">
                  <div className="toggle-list flex-center">
                    <button
                      type="button"
                      className={`toggle-btn ${frequency === 'one-time' ? 'active' : ''}`}
                      onClick={() => setFrequency('one-time')}
                    >
                      Give One-Time
                    </button>
                    <button
                      type="button"
                      className={`toggle-btn ${frequency === 'monthly' ? 'active' : ''}`}
                      onClick={() => setFrequency('monthly')}
                    >
                      Give Monthly
                    </button>
                  </div>
                </div>

                {/* Currency select */}
                <div className="form-group">
                  <label className="form-label">Currency</label>
                  <select
                    className="form-control"
                    value={currency}
                    onChange={(e) => {
                      setCurrency(e.target.value);
                      setAmount(e.target.value === 'KES' ? '1000' : '25');
                      setCustomAmount('');
                    }}
                  >
                    <option value="KES">Kenyan Shilling (KES)</option>
                    <option value="USD">US Dollar (USD)</option>
                  </select>
                </div>

                {/* Amount presets & Custom input */}
                <div className="form-group">
                  <label className="form-label">Select Amount</label>
                  <div className="amount-presets-grid grid mb-md" style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--spacing-sm)' }}>
                    {presets.map((val) => (
                      <button
                        key={val}
                        type="button"
                        className={`preset-amount-btn ${amount === val ? 'active' : ''}`}
                        onClick={() => handlePresetClick(val)}
                      >
                        {currency === 'KES' ? 'Ksh ' : '$'}{val}
                      </button>
                    ))}
                  </div>

                  <div className="custom-amount-input-box">
                    <span className="currency-prefix">{currency === 'KES' ? 'Ksh' : '$'}</span>
                    <input
                      type="number"
                      className="form-control custom-input-field"
                      placeholder="Enter custom amount"
                      value={customAmount}
                      onChange={handleCustomChange}
                      min="1"
                    />
                  </div>
                </div>

                {/* Payment Method Selector */}
                <div className="form-group mb-xl">
                  <label className="form-label">Payment Method</label>
                  <div className="payment-methods-grid grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
                    <button
                      type="button"
                      className={`payment-method-btn mpesa-btn ${method === 'mpesa' ? 'active' : ''}`}
                      onClick={() => setMethod('mpesa')}
                      aria-label="Pay with M-Pesa"
                    >
                      <img src="/mpesa_logo.png" alt="M-Pesa" className="mpesa-btn-logo" />
                    </button>
                    <button
                      type="button"
                      className={`payment-method-btn flex-center ${method === 'card' ? 'active' : ''}`}
                      onClick={() => setMethod('card')}
                    >
                      <CreditCard size={20} className="mr-sm" />
                      <span>Credit Card</span>
                    </button>
                  </div>
                </div>

                {/* Form fields based on Payment method */}
                {status === 'idle' ? (
                  <div className="payment-fields-container mb-xl animate-fade-in">
                    {method === 'mpesa' ? (
                      <div className="mpesa-fields">
                        <div className="form-group">
                          <label className="form-label" htmlFor="mpesaPhone">M-Pesa Mobile Number</label>
                          <input
                            id="mpesaPhone"
                            type="tel"
                            className="form-control"
                            placeholder="e.g., 0712345678"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                          />
                          <p className="paragraph-sm text-muted mt-sm">
                            Enter a registered Safaricom number. You will receive an STK push PIN prompt on your phone.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="card-fields">
                        <div className="form-group">
                          <label className="form-label" htmlFor="cardholderName">Cardholder Name</label>
                          <input
                            id="cardholderName"
                            type="text"
                            className="form-control"
                            placeholder="Full Name"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            required
                          />
                        </div>

                        <div className="form-group">
                          <label className="form-label" htmlFor="cardNumber">Card Number</label>
                          <input
                            id="cardNumber"
                            type="text"
                            className="form-control"
                            placeholder="4000 1234 5678 9010"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            required
                          />
                        </div>

                        <div className="grid grid-2">
                          <div className="form-group">
                            <label className="form-label" htmlFor="cardExpiry">Expiration Date</label>
                            <input
                              id="cardExpiry"
                              type="text"
                              className="form-control"
                              placeholder="MM/YY"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              required
                            />
                          </div>
                          <div className="form-group">
                            <label className="form-label" htmlFor="cardCvv">CVV / CVC</label>
                            <input
                              id="cardCvv"
                              type="text"
                              className="form-control"
                              placeholder="123"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              required
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  // Processing status loader
                  <div className="payment-processing-status text-center p-xl mb-xl card animate-fade-in" style={{ backgroundColor: 'var(--color-bg-sand)' }}>
                    {method === 'mpesa' ? (
                      <div>
                        <img src="/mpesa_logo.png" alt="M-Pesa" className="stk-mpesa-logo" />
                        <RefreshCw className="spinner mb-md" size={36} style={{ color: '#4CAF50', margin: '12px auto 0' }} />
                        <h4 className="font-bold mt-sm">Sending M-Pesa STK Prompt</h4>
                        <p className="paragraph-sm text-muted mt-sm">
                          Check <strong>{phone}</strong> for the PIN prompt and enter your M-Pesa PIN to complete.
                        </p>
                        <div className="stk-countdown-box mt-md">
                          <span className="stk-timer-label">Time remaining</span>
                          <span className="stk-timer-number">{timer}s</span>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <RefreshCw className="spinner text-primary mb-md" size={48} style={{ margin: '0 auto 1rem' }} />
                        <h4 className="font-bold">Processing Card Payment</h4>
                        <p className="paragraph-sm text-muted mt-sm">
                          Connecting to banking gateway... Do not refresh the page.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  className="btn btn-secondary w-full btn-lg flex-center"
                  disabled={processing}
                >
                  <Heart size={18} fill="currentColor" />
                  <span>Donate {currency === 'KES' ? 'Ksh ' : '$'}{displayAmount}</span>
                </button>

                <div className="security-badges flex-center mt-lg text-muted text-xs">
                  <ShieldCheck className="mr-xs text-primary" size={16} />
                  <span>Secure 256-Bit SSL Encrypted Donation</span>
                </div>
              </form>
            ) : (
              // Success Screen
              <div className="donation-success-view text-center p-lg">
                <CheckCircle className="text-success mb-md animate-fade-in" size={72} />
                <h2 className="font-bold mb-md text-primary-dark">Thank You for Your Donation!</h2>
                <p className="paragraph mb-xl">
                  Your donation of <strong>{currency === 'KES' ? 'Ksh ' : '$'}{displayAmount}</strong> has been received successfully. 
                  Your contribution will help Nawiri Impact Africa scale community programs.
                </p>

                <div className="receipt-summary-box card text-left mb-xl">
                  <h4 className="font-bold text-primary mb-sm">Receipt Summary</h4>
                  <ul className="receipt-list text-sm">
                    <li className="flex justify-between py-xs border-bottom">
                      <span className="text-muted">Transaction Reference:</span>
                      <strong>{reference}</strong>
                    </li>
                    <li className="flex justify-between py-xs border-bottom">
                      <span className="text-muted">Payment Method:</span>
                      <strong className="text-capitalize">{method}</strong>
                    </li>
                    <li className="flex justify-between py-xs border-bottom">
                      <span className="text-muted">Frequency:</span>
                      <strong className="text-capitalize">{frequency}</strong>
                    </li>
                    <li className="flex justify-between py-xs pt-sm">
                      <span className="text-muted">Amount Contributed:</span>
                      <strong className="text-primary">{currency === 'KES' ? 'Ksh ' : '$'}{displayAmount}</strong>
                    </li>
                  </ul>
                </div>

                <div className="flex gap-md">
                  <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => window.print()}>
                    Print Receipt
                  </button>
                  <button className="btn btn-primary" style={{ flex: 1 }} onClick={resetForm}>
                    Make Another Donation
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
