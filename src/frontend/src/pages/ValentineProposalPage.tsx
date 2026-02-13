import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Heart } from 'lucide-react';

export default function ValentineProposalPage() {
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [showWarningDialog, setShowWarningDialog] = useState(false);

  const handleYesClick = () => {
    setShowSuccessDialog(true);
  };

  const handleNoClick = () => {
    setShowWarningDialog(true);
  };

  const handleWarningClose = () => {
    setShowWarningDialog(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/generated/valentine-bg.dim_1200x800.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 via-pink-500/20 to-red-500/20 backdrop-blur-sm" />
      </div>

      {/* Floating hearts decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Heart className="absolute top-[10%] left-[15%] w-8 h-8 text-rose-300/40 animate-pulse" style={{ animationDelay: '0s', animationDuration: '3s' }} />
        <Heart className="absolute top-[20%] right-[20%] w-6 h-6 text-pink-300/40 animate-pulse" style={{ animationDelay: '1s', animationDuration: '4s' }} />
        <Heart className="absolute bottom-[25%] left-[10%] w-10 h-10 text-red-300/40 animate-pulse" style={{ animationDelay: '2s', animationDuration: '3.5s' }} />
        <Heart className="absolute bottom-[15%] right-[15%] w-7 h-7 text-rose-300/40 animate-pulse" style={{ animationDelay: '0.5s', animationDuration: '4.5s' }} />
      </div>

      {/* Main content */}
      <main className="relative z-10 w-full max-w-2xl">
        <Card className="backdrop-blur-md bg-white/95 dark:bg-card/95 shadow-2xl border-2 border-rose-200 dark:border-rose-900/50">
          <CardContent className="pt-12 pb-8 px-6 sm:px-12">
            <div className="text-center space-y-8">
              {/* Heart icon */}
              <div className="flex justify-center">
                <div className="relative">
                  <Heart className="w-20 h-20 text-rose-500 fill-rose-500 animate-pulse" />
                  <div className="absolute inset-0 w-20 h-20 text-rose-500 fill-rose-500 animate-ping opacity-20">
                    <Heart className="w-20 h-20" />
                  </div>
                </div>
              </div>

              {/* Main question */}
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-rose-600 dark:text-rose-400 leading-tight tracking-tight">
                  Dear Maatu,
                </h1>
                <p className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800 dark:text-gray-100">
                  will you be my valentine
                </p>
              </div>

              {/* Decorative divider */}
              <div className="flex items-center justify-center gap-2 py-4">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-rose-300" />
                <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-rose-300" />
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col sm:flex-row gap-4 justify-center pb-12 px-6 sm:px-12">
            <Button
              onClick={handleYesClick}
              size="lg"
              className="w-full sm:w-48 text-lg font-semibold bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Yes
            </Button>
            <Button
              onClick={handleNoClick}
              size="lg"
              variant="outline"
              className="w-full sm:w-48 text-lg font-semibold border-2 border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-700 dark:text-rose-400 dark:hover:bg-rose-950/30 shadow-md hover:shadow-lg transition-all duration-300"
            >
              No
            </Button>
          </CardFooter>
        </Card>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
        <p>
          Built with <Heart className="inline w-4 h-4 text-rose-500 fill-rose-500 mx-1" /> using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 underline"
          >
            caffeine.ai
          </a>
        </p>
        <p className="mt-1">© {new Date().getFullYear()}</p>
      </footer>

      {/* Success Dialog */}
      <AlertDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <AlertDialogContent className="max-w-md bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/50 dark:to-pink-950/50 border-2 border-rose-300 dark:border-rose-700">
          <AlertDialogHeader>
            <div className="flex justify-center mb-4">
              <Heart className="w-16 h-16 text-rose-500 fill-rose-500 animate-bounce" />
            </div>
            <AlertDialogTitle className="text-2xl text-center text-rose-600 dark:text-rose-400">
              Yay! 💕
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-lg text-gray-800 dark:text-gray-200 leading-relaxed">
              You have made Nipun the happiest Bug (singular) in the whole world
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white">
              Close
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Warning Dialog */}
      <AlertDialog open={showWarningDialog} onOpenChange={setShowWarningDialog}>
        <AlertDialogContent className="max-w-md bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/50 dark:to-red-950/50 border-2 border-orange-300 dark:border-orange-700">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-2xl text-center text-orange-600 dark:text-orange-400">
              Try Again 😠
            </AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter className="sm:justify-center">
            <AlertDialogAction
              onClick={handleWarningClose}
              className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
            >
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
