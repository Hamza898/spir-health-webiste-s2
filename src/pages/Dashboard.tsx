import { Navigation } from '@/components/Navigation'
import { Button } from '@/components/ui/button'
import { Card, CardHeader } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useUserStore } from '@/stores/userStore'
import api from '@/services/service.api'
import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Loader2 } from 'lucide-react'

function Dashboard() {
  const {user, refreshUser} = useUserStore()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [xpAmount, setXpAmount] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  // Check for Stripe redirect token and verify payment
  React.useEffect(() => {
    const token = searchParams.get('token')

    if (token) {
      console.log('💰 Payment token detected in URL, verifying payment...', { token: token.substring(0, 20) + '...' })
      
      setIsVerifying(true)
      setError(null)
      setSuccessMessage(null)

      // Store token in variable before async operations to ensure we have it
      const paymentToken = token.trim()

      // Verify payment with token via endpoint: GET /api/web/web-survey/verify-payment?token=...
      api.verifyPayment(paymentToken)
        .then((result) => {
          console.log('✅ Payment verification successful:', result)
          
          if (result.isSuccess && result.xp > 0) {
            // Successfully verified and XP credited
            setSuccessMessage(`✅ Successfully purchased ${result.xp} XP! Your XP balance has been updated.`)
            // Refresh user data to get updated XP
            refreshUser().catch((err) => {
              console.error('Error refreshing user:', err)
              // Still show success message even if refresh fails
            })
            // Clean up URL after a short delay to show success message (removes token from URL)
            setTimeout(() => {
              console.log('🧹 Cleaning up token from URL...')
              navigate('/dashboard', { replace: true })
            }, 2000)
          } else if (result.isSuccess && result.xp === 0) {
            // Survey payment (no XP, just status update)
            setSuccessMessage('✅ Payment verified successfully!')
            refreshUser()
            setTimeout(() => {
              navigate('/dashboard', { replace: true })
            }, 2000)
          } else {
            // Verification returned false
            setError(result.message || 'Payment verification failed. Please contact support.')
            // Clean up URL
            setTimeout(() => {
              navigate('/dashboard', { replace: true })
            }, 3000)
          }
        })
        .catch((err) => {
          console.error('Payment verification error:', err)
          const errorMessage = err instanceof Error ? err.message : 'Failed to verify payment'
          
          // Handle specific error cases with user-friendly messages
          if (errorMessage.includes('already credited') || errorMessage.includes('already used')) {
            setError('This payment has already been processed. XP was already added to your account.')
            // Still refresh to show current XP
            refreshUser()
          } else if (errorMessage.includes('Invalid') || errorMessage.includes('expired')) {
            setError('Invalid or expired payment token. Please contact support if you completed the payment.')
          } else {
            setError(errorMessage)
          }
          
          // Clean up URL after showing error
          setTimeout(() => {
            navigate('/dashboard', { replace: true })
          }, 5000)
        })
        .finally(() => {
          setIsVerifying(false)
        })
    }
  }, [searchParams, navigate, refreshUser])

  // Calculate price: 100 XP = $1, so 1 XP = $0.01
  const calculatePrice = () => {
    const xp = parseInt(xpAmount) || 0
    return (xp / 100).toFixed(2)
  }

  const handlePurchase = async () => {
    const xp = parseInt(xpAmount)
    if (xp > 0 && xp >= 100) {
      // Validate xpAmount is multiple of 100
      if (xp % 100 !== 0) {
        setError('XP amount must be in multiples of 100')
        return
      }

      setIsLoading(true)
      setError(null)
      setSuccessMessage(null)

      try {
        // Create Stripe checkout session
        const url = await api.createXPCheckout(xp)
        
        // Redirect to Stripe Checkout
        if (url) {
          window.location.href = url
        } else {
          throw new Error('No checkout URL received')
        }
      } catch (err) {
        console.error('Error creating checkout session:', err)
        setError(err instanceof Error ? err.message : 'Failed to initiate payment. Please try again.')
        setIsLoading(false)
      }
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Allow empty or positive whole numbers only
    if (value === '' || (/^\d+$/.test(value) && parseFloat(value) >= 0)) {
      setXpAmount(value)
    }
  }

  return (
    <div className="relative min-h-screen lg:mx-auto flex flex-col gap-40 max-w-[1400px]">
      <Navigation />
      <Card>
        <CardHeader className='flex flex-row items-center justify-between'>
          <div className='flex flex-col gap-2 w-full'>
            {user?.name && <div className='text-lg font-semibold'>{user.name}</div>}
            {user?.email && <div className='text-sm text-muted-foreground'>{user.email}</div>}
          </div>
          <div className='flex items-center gap-4'>
            <div className='flex items-center gap-2'>
              {/* <span className='text-muted-foreground'>XP:</span> */}
              <span className='text-2xl'>{user?.xp || 0}</span></div>
          <Button variant='default' onClick={() => setIsDialogOpen(true)}>Buy XP</Button>
          </div>
        </CardHeader>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Buy XP</DialogTitle>
            <DialogDescription>
              Enter the amount of XP you want to purchase. Price: 100 XP = $1.00
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="xp-amount">XP Amount</Label>
              <Input
                id="xp-amount"
                type="number"
                placeholder="Enter XP amount"
                value={xpAmount}
                onChange={handleInputChange}
                min="100"
                step="100"
              />
              {xpAmount && parseInt(xpAmount) > 0 && (
                <div className="text-sm mt-2 p-3 bg-muted rounded-md">
                  <div className="text-muted-foreground mb-1">Total Price:</div>
                  <div className="text-2xl font-bold text-primary">${calculatePrice()}</div>
                  {parseInt(xpAmount) < 100 && (
                    <div className="text-xs text-destructive mt-2">Minimum purchase: 100 XP</div>
                  )}
                </div>
              )}
            </div>
          </div>
          {error && (
            <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
              {error}
            </div>
          )}
          {successMessage && (
            <div className="text-sm text-green-600 bg-green-50 dark:bg-green-900/20 p-3 rounded-md">
              {successMessage}
            </div>
          )}
          {isVerifying && (
            <div className="text-sm text-muted-foreground bg-muted p-3 rounded-md flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              Verifying payment...
            </div>
          )}
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setIsDialogOpen(false)
                setError(null)
                setXpAmount('')
              }}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button 
              onClick={handlePurchase}
              disabled={!xpAmount || parseInt(xpAmount) < 100 || isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                `Purchase ${calculatePrice()}`
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Dashboard