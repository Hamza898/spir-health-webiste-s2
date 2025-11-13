import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useUserStore } from '@/stores/userStore'
import api from '@/services/service.api'
import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Loader2, Zap, Trophy, Target, Lock, Package, Flame, TrendingUp, Gift, Crown, Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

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

  // Calculate total achievements from tallyAchievements (direct arrays)
  const getTallyAchievementCount = () => {
    if (!user?.tallyAchievements) return 0;
    return Object.values(user.tallyAchievements).reduce((sum, arr) => {
      return sum + (Array.isArray(arr) ? arr.length : 0);
    }, 0);
  };

  // Calculate streak achievements count from streakAchievements
  const getStreakAchievementCount = () => {
    if (!user?.streakAchievements) return 0;
    let count = 0;
    Object.values(user.streakAchievements).forEach((category) => {
      if (category && typeof category === 'object' && !Array.isArray(category)) {
        Object.values(category).forEach((achievement: any) => {
          if (achievement && achievement.data && Array.isArray(achievement.data)) {
            // Count all completed achievements (isClaimed !== false means claimed or not yet checked)
            count += achievement.data.length;
          }
        });
      }
    });
    return count;
  };

  // Calculate achievements from achievements object (sleepStreak, hydrationStreak, morningStreak)
  const getAchievementStreakCount = () => {
    if (!user?.achievements) return 0;
    let count = 0;
    Object.values(user.achievements).forEach((category: any) => {
      if (category && category.streaks && typeof category.streaks === 'object') {
        Object.values(category.streaks).forEach((streak: any) => {
          if (streak && streak.data && Array.isArray(streak.data)) {
            // Count all achievements in the streak
            count += streak.data.length;
          }
        });
      }
    });
    return count;
  };

  const totalAchievements = getTallyAchievementCount() + getStreakAchievementCount() + getAchievementStreakCount();

  return (
    <div className="relative min-h-screen lg:mx-auto flex flex-col gap-40 max-w-[1400px]">
      <Navigation />
      
      <div className="flex flex-col gap-6 px-4 sm:px-6 lg:px-8 pt-20">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Your performance stats and achievements</p>
        </div>

        {/* XP Card - Prominent */}
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex flex-col gap-2">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Zap className="w-6 h-6 text-primary" />
                Experience Points
              </CardTitle>
              <CardDescription>Your current XP balance</CardDescription>
            </div>
            <Button variant='default' onClick={() => setIsDialogOpen(true)}>
              Buy XP
            </Button>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold text-primary">{user?.xp || 0}</span>
              <span className="text-lg text-muted-foreground">XP</span>
            </div>
            {/* {user?.playmodeXp && user.playmodeXp > 0 && (
              <div className="mt-2 text-sm text-muted-foreground">
                Play Mode XP: {user.playmodeXp}
              </div>
            )} */}
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Streaks Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500" />
                Streaks
              </CardTitle>
              <CardDescription>Your activity streaks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Current Streak</span>
                <span className="text-2xl font-bold">{user?.currStreak || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Longest Streak</span>
                <span className="text-2xl font-bold text-primary">{user?.longestStreak || 0}</span>
              </div>
            </CardContent>
          </Card>

          {/* Lock-In Stats Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-500" />
                Lock-In Stats
              </CardTitle>
              <CardDescription>Your lock-in performance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total Lock-Ins</span>
                <span className="text-2xl font-bold">{user?.lockedInCount || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Current Streak</span>
                <span className="text-2xl font-bold">{user?.lockedInStreak || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Longest Streak</span>
                <span className="text-2xl font-bold text-primary">
                  {user?.longestLockinStreak || user?.lockinStreakData?.longestLockinStreak || 0}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Loadout Stats Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-purple-500" />
                Loadout Stats
              </CardTitle>
              <CardDescription>Your loadout builds</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total Builds</span>
                <span className="text-2xl font-bold">{user?.loadoutBuildCount || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Build Streak</span>
                <span className="text-2xl font-bold">{user?.loadoutBuildStreak || 0}</span>
              </div>
              {user?.loadoutTemplateStreak && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Template Completed</span>
                  <span className="text-lg font-semibold">{user.loadoutTemplateStreak.completed || 0}</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Achievements Card - Expanded */}
          <Card className="md:col-span-2 lg:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Achievements
              </CardTitle>
              <CardDescription>Your unlocked achievements and progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-6 pb-4 border-b">
                <span className="text-lg font-semibold text-muted-foreground">Total Achievements</span>
                <span className="text-4xl font-bold text-primary">{totalAchievements}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Tally Achievements */}
                {user?.tallyAchievements && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Tally Achievements
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Hydration</span>
                        <span className="font-semibold">{user.tallyAchievements.hydration?.length || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Morning</span>
                        <span className="font-semibold">{user.tallyAchievements.morning?.length || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Midday</span>
                        <span className="font-semibold">{user.tallyAchievements.midday?.length || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Unwind</span>
                        <span className="font-semibold">{user.tallyAchievements.unwind?.length || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sleep</span>
                        <span className="font-semibold">{user.tallyAchievements.sleep?.length || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Lock-ins</span>
                        <span className="font-semibold">{user.tallyAchievements.lockins?.length || 0}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Loadout</span>
                        <span className="font-semibold">{user.tallyAchievements.loadout?.length || 0}</span>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Streak Achievements */}
                {user?.streakAchievements && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Streak Achievements
                    </div>
                    <div className="space-y-2 text-sm">
                      {user.streakAchievements.loadout && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Loadout</span>
                          <span className="font-semibold">
                            {Object.values(user.streakAchievements.loadout).reduce((sum: number, ach: any) => 
                              sum + (ach?.data?.length || 0), 0)}
                          </span>
                        </div>
                      )}
                      {user.streakAchievements.hydration && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Hydration</span>
                          <span className="font-semibold">
                            {Object.values(user.streakAchievements.hydration).reduce((sum: number, ach: any) => 
                              sum + (ach?.data?.length || 0), 0)}
                          </span>
                        </div>
                      )}
                      {user.streakAchievements.sleep && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Sleep</span>
                          <span className="font-semibold">
                            {Object.values(user.streakAchievements.sleep).reduce((sum: number, ach: any) => 
                              sum + (ach?.data?.length || 0), 0)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Achievement Streaks */}
                {user?.achievements && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Achievement Streaks
                    </div>
                    <div className="space-y-2 text-sm">
                      {user.achievements.sleepStreak && user.achievements.sleepStreak.streaks && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Sleep</span>
                          <span className="font-semibold">
                            {Object.values(user.achievements.sleepStreak.streaks).reduce((sum: number, streak: any) => 
                              sum + (streak?.data?.length || 0), 0)}
                          </span>
                        </div>
                      )}
                      {user.achievements.hydrationStreak && user.achievements.hydrationStreak.streaks && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Hydration</span>
                          <span className="font-semibold">
                            {Object.values(user.achievements.hydrationStreak.streaks).reduce((sum: number, streak: any) => 
                              sum + (streak?.data?.length || 0), 0)}
                          </span>
                        </div>
                      )}
                      {user.achievements.morningStreak && user.achievements.morningStreak.streaks && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Morning</span>
                          <span className="font-semibold">
                            {Object.values(user.achievements.morningStreak.streaks).reduce((sum: number, streak: any) => 
                              sum + (streak?.data?.length || 0), 0)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Peak Mode Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-green-500" />
                Peak Mode
              </CardTitle>
              <CardDescription>Your current peak mode</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-lg px-4 py-2">
                  {user?.peakMode || "Not set"}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* App Usage Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-500" />
                App Usage
              </CardTitle>
              <CardDescription>Your app engagement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">App Opened</span>
                <span className="text-3xl font-bold">{user?.appOpened || 0}</span>
              </div>
            </CardContent>
          </Card>

          {/* Subscription Status Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-500" />
                Subscription
              </CardTitle>
              <CardDescription>Your subscription status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Status</span>
                <Badge variant={user?.isSubscribed ? "default" : "outline"}>
                  {user?.isSubscribed ? "Subscribed" : "Free"}
                </Badge>
              </div>
              {user?.isSubscribedPro && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Pro</span>
                  <Badge variant="default">Active</Badge>
                </div>
              )}
              {user?.isSubscribedMax && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Max</span>
                  <Badge variant="default">Active</Badge>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Rewards Card */}
          {/* <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-pink-500" />
                Rewards
              </CardTitle>
              <CardDescription>Your reward status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Reward Claimed</span>
                <Badge variant={user?.rewardClaimed ? "default" : "outline"}>
                  {user?.rewardClaimed ? "Yes" : "No"}
                </Badge>
              </div>
            </CardContent>
          </Card> */}

          {/* Habit Stats Card */}
          {user?.habitCompletionStats && user.habitCompletionStats.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-cyan-500" />
                  Top Habits
                </CardTitle>
                <CardDescription>Your most completed habits</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {user.habitCompletionStats
                    .sort((a: any, b: any) => (b.completionCount || 0) - (a.completionCount || 0))
                    .slice(0, 5)
                    .map((habit: any, index: number) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground truncate flex-1 mr-2">{habit.habitName || 'Unknown'}</span>
                        <span className="font-medium whitespace-nowrap">{habit.completionCount || 0}</span>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Loadout Templates Card */}
          {user?.savedLoadoutTemplates && user.savedLoadoutTemplates.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-violet-500" />
                  Saved Templates
                </CardTitle>
                <CardDescription>Your saved loadout templates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Total Templates</span>
                  <span className="text-2xl font-bold">{user.savedLoadoutTemplates.length}</span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Sleep Settings Card */}
          {user?.idealSleepTime && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-indigo-500" />
                  Sleep Settings
                </CardTitle>
                <CardDescription>Your sleep preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Ideal Sleep Time</span>
                  <span className="text-lg font-semibold">
                    {Math.floor(user.idealSleepTime / 60)}h {user.idealSleepTime % 60}m
                  </span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Success/Error Messages */}
        {successMessage && (
          <div className="text-sm text-green-600 bg-green-50 dark:bg-green-900/20 p-4 rounded-md border border-green-200 dark:border-green-800">
            {successMessage}
          </div>
        )}
        {error && (
          <div className="text-sm text-destructive bg-destructive/10 p-4 rounded-md border border-destructive/20">
            {error}
          </div>
        )}
      </div>

      {/* Buy XP Dialog */}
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
                `Purchase $${calculatePrice()}`
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}

export default Dashboard
