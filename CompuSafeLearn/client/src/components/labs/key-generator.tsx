import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Settings, Copy } from "lucide-react";
import { AsymmetricCrypto, type KeyPair } from "@/lib/crypto-utils";
import { useToast } from "@/hooks/use-toast";

interface KeyGeneratorProps {
  algorithm: string;
  onKeyPairGenerated?: (keyPair: KeyPair) => void;
}

export default function KeyGenerator({ algorithm, onKeyPairGenerated }: KeyGeneratorProps) {
  const [keyPair, setKeyPair] = useState<KeyPair | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerateKeys = async () => {
    setIsGenerating(true);
    
    try {
      // Simulate key generation delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newKeyPair = AsymmetricCrypto.generateKeyPair(algorithm);
      setKeyPair(newKeyPair);
      onKeyPairGenerated?.(newKeyPair);
      
      toast({
        title: "Key Pair Generated",
        description: `Successfully generated ${algorithm} key pair`,
      });
    } catch (error) {
      toast({
        title: "Key Generation Failed",
        description: error instanceof Error ? error.message : "Unknown error occurred",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied to Clipboard",
        description: `${type} copied successfully`,
      });
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Unable to copy to clipboard",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="bg-indigo-50 rounded-lg p-6 mb-6">
      <h4 className="text-lg font-semibold text-indigo-700 mb-4 flex items-center">
        <Settings className="mr-2" size={20} />
        Step 1: Generate Key Pair
      </h4>
      
      <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-4">
        <Button
          onClick={handleGenerateKeys}
          disabled={isGenerating}
          className="bg-indigo-600 hover:bg-indigo-700 text-white"
          data-testid="button-generate-keys"
        >
          <Settings className="mr-2" size={16} />
          {isGenerating ? "Generating..." : "Generate New Key Pair"}
        </Button>
        <p className="text-sm text-gray-600">This creates mathematically linked public and private keys</p>
      </div>

      {keyPair && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium text-gray-700">
                Public Key (Share freely)
              </Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(keyPair.publicKey, "Public key")}
                data-testid="button-copy-public-key"
              >
                <Copy size={14} />
              </Button>
            </div>
            <Textarea
              value={keyPair.publicKey}
              readOnly
              className="resize-none font-mono text-xs bg-green-50 border-green-200"
              rows={4}
              data-testid="text-public-key"
            />
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium text-gray-700">
                Private Key (Keep secret!)
              </Label>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(keyPair.privateKey, "Private key")}
                data-testid="button-copy-private-key"
              >
                <Copy size={14} />
              </Button>
            </div>
            <Textarea
              value={keyPair.privateKey}
              readOnly
              className="resize-none font-mono text-xs bg-red-50 border-red-200"
              rows={4}
              data-testid="text-private-key"
            />
          </div>
        </div>
      )}
    </div>
  );
}
