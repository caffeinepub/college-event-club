import { useQRScanner } from '../qr-code/useQRScanner';
import { Button } from '@/components/ui/button';
import { Camera, CameraOff, SwitchCamera, Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface PaymentScannerProps {
  onScanComplete: (transactionId: string) => void;
  onCancel: () => void;
}

export default function PaymentScanner({ onScanComplete, onCancel }: PaymentScannerProps) {
  const {
    qrResults,
    isScanning,
    isActive,
    isSupported,
    error,
    isLoading,
    canStartScanning,
    startScanning,
    stopScanning,
    switchCamera,
    videoRef,
    canvasRef,
  } = useQRScanner({
    facingMode: 'environment',
    scanInterval: 100,
    maxResults: 1,
  });

  const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  // Auto-complete on first scan
  if (qrResults.length > 0 && qrResults[0].data) {
    onScanComplete(qrResults[0].data);
  }

  if (isSupported === false) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Camera not supported on this device. Please enter transaction ID manually.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h4 className="text-lg font-semibold mb-2 text-foreground">
          Scan Transaction Receipt
        </h4>
        <p className="text-sm text-muted-foreground">
          Point your camera at the QR code on your payment receipt
        </p>
      </div>

      {/* Camera Preview */}
      <div className="relative bg-black rounded-lg overflow-hidden" style={{ minHeight: '300px', aspectRatio: '4/3' }}>
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          playsInline
          muted
          style={{ display: isActive ? 'block' : 'none' }}
        />
        <canvas ref={canvasRef} style={{ display: 'none' }} />

        {!isActive && !isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-sm">Camera not active</p>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <Loader2 className="w-12 h-12 text-white animate-spin" />
          </div>
        )}

        {isScanning && (
          <div className="absolute top-4 left-4 bg-chart-1 text-white px-3 py-1 rounded-full text-sm font-medium">
            Scanning...
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error.message}
            {error.type === 'permission' && ' Please allow camera access to scan QR codes.'}
          </AlertDescription>
        </Alert>
      )}

      {/* Controls */}
      <div className="flex gap-2">
        {!isActive ? (
          <Button
            type="button"
            onClick={startScanning}
            disabled={!canStartScanning}
            className="flex-1 bg-chart-1 hover:bg-chart-1/90"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Starting...
              </>
            ) : (
              <>
                <Camera className="w-4 h-4 mr-2" />
                Start Camera
              </>
            )}
          </Button>
        ) : (
          <>
            <Button
              type="button"
              onClick={stopScanning}
              disabled={isLoading}
              variant="outline"
              className="flex-1"
            >
              <CameraOff className="w-4 h-4 mr-2" />
              Stop Camera
            </Button>
            {isMobile && (
              <Button
                type="button"
                onClick={switchCamera}
                disabled={isLoading}
                variant="outline"
                className="flex-1"
              >
                <SwitchCamera className="w-4 h-4 mr-2" />
                Switch
              </Button>
            )}
          </>
        )}
      </div>

      <Button
        type="button"
        onClick={onCancel}
        variant="ghost"
        className="w-full"
      >
        Cancel Scanning
      </Button>
    </div>
  );
}
